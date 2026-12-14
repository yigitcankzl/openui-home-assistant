// Ask the live model through the demo HA and save the stream as a replay demo.
//   node scripts/record.cjs <id> "<title>" "<prompt>" ["<edit prompt>"]   (demo HA running with a model, see demo/)
// With an edit prompt, the first answer becomes the demo's base and the edit's stream (a patch) is
// what replays. Saves demos/<id>.json exactly as the model streamed it, with the model id, and
// docs/shots/record-<id>.png. Never sees the model key: HA holds it.
const { writeFileSync } = require("node:fs");
const { chromium } = require(process.env.PLAYWRIGHT ?? "playwright");

const [id, title, prompt, editPrompt] = process.argv.slice(2);
const base = process.env.HA_URL ?? "http://localhost:8123";
const FIND = `(() => { const find = (root) => root.querySelector("openui-card") ?? [...root.querySelectorAll("*")].map((el) => el.shadowRoot && find(el.shadowRoot)).find(Boolean); return find(document); })()`;

// One request. Returns its first stream; a repair that followed (lang-core errors sent back) is reported.
async function askOnce(page, text) {
  const card = page.locator("openui-card").first();
  await card.locator(".prompt-input").fill(text);
  await card.locator(".prompt-input").press("Enter");
  await page.waitForFunction(`(() => { const el = ${FIND}; return el && el._busy; })()`, null, { timeout: 20000, polling: 100 }).catch(() => {});
  // Wait until the card stays idle (the answer, and a repair if one follows).
  for (let idle = 0; idle < 6; ) {
    await page.waitForTimeout(500);
    idle = (await page.evaluate(`${FIND}._busy`)) ? 0 : idle + 1;
  }
  return page.evaluate(`(() => { const el = ${FIND}; return { streams: el.streams, status: el._status, program: el.program, errors: (el.session?.errors ?? []).map((e) => e.code + " " + (e.statementId ?? "")) }; })()`);
}

// Ask until the model's first answer needs no repair (at most 3 takes; then the repair is kept
// too and replays after the answer, as it happened). Every take is logged.
async function ask(page, text, before) {
  for (let take = 1; ; take++) {
    if (before !== undefined) await page.evaluate(`(() => { const el = ${FIND}; el.setConfig({ ...el._config, program: ${JSON.stringify(before)} }); el._editing = true; return el.updateComplete; })()`);
    const out = await askOnce(page, text);
    const first = out.streams[0];
    if (!first) throw new Error(out.status || "no stream");
    console.log(`[${text}] take ${take}: ${first.chunks.length} chunks, ${out.streams.length > 1 ? `repaired (${out.streams.length - 1} repair stream)` : "no repair"}, errors after: ${out.errors.join("; ") || "none"}`);
    if (out.streams.length === 1 || take === 3) return { stream: first, settled: out.program, repair: out.streams[1]?.chunks };
    if (before === undefined) await page.reload({ waitUntil: "networkidle" }), await page.waitForFunction(`!!${FIND}`);
  }
}

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--mute-audio"], executablePath: process.env.CHROMIUM || undefined });
  // HA's service worker reloads a fresh profile once it takes control; block it.
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, serviceWorkers: "block" });
  await page.goto(`${base}/openui-demo/openui`, { waitUntil: "networkidle" });
  await page.waitForFunction(`!!${FIND}`);
  const first = await ask(page, prompt);
  let demo = { id, title, prompt, source: first.stream.source, chunks: first.stream.chunks, ...(first.repair ? { repair: first.repair } : {}) };
  if (editPrompt) {
    const edit = await ask(page, editPrompt, first.settled);
    demo = { id, title, prompt: editPrompt, source: edit.stream.source, chunks: edit.stream.chunks, ...(edit.repair ? { repair: edit.repair } : {}), base: first.settled, basePrompt: prompt };
    console.log(`edit patch:\n${edit.stream.chunks.map(([, t]) => t).join("")}`);
  }
  await page.screenshot({ path: `docs/shots/record-${id}.png`, fullPage: true });
  await browser.close();
  writeFileSync(`demos/${id}.json`, `${JSON.stringify(demo, null, 1)}\n`);
  console.log(`saved demos/${id}.json: ${demo.chunks.length} chunks from ${demo.source}`);
  console.log(demo.chunks.map(([, t]) => t).join(""));
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
