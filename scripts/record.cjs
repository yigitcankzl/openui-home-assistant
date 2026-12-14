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

async function ask(page, text) {
  await page.evaluate(`${FIND}.lastStream = null`);
  const card = page.locator("openui-card").first();
  await card.locator(".prompt-input").fill(text);
  await card.locator(".prompt-input").press("Enter");
  await page.waitForFunction(`(() => { const el = ${FIND}; return el && !el._busy && (el.lastStream || el._status); })()`, null, { timeout: 180000, polling: 500 });
  const first = await page.evaluate(`(() => { const el = ${FIND}; return { stream: el.lastStream, status: el._status, program: el.program }; })()`);
  // A self-heal retry may follow the first stream: wait until the card stays idle.
  for (let idle = 0; idle < 6; ) {
    await page.waitForTimeout(500);
    idle = (await page.evaluate(`${FIND}._busy`)) ? 0 : idle + 1;
  }
  const after = await page.evaluate(`(() => { const el = ${FIND}; return { program: el.program, errors: (el.session?.errors ?? []).map((e) => e.code + " " + (e.statementId ?? "")) }; })()`);
  console.log(`[${text}] errors after: ${after.errors.join("; ") || "none"}`);
  if (after.program !== first.program) console.log("self-healed program:\n" + after.program);
  if (!first.stream) throw new Error(first.status);
  return { ...first, settled: after.program };
}

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--mute-audio"], executablePath: process.env.CHROMIUM || undefined });
  // HA's service worker reloads a fresh profile once it takes control; block it.
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, serviceWorkers: "block" });
  await page.goto(`${base}/openui-demo/openui`, { waitUntil: "networkidle" });
  await page.waitForFunction(`!!${FIND}`);
  const first = await ask(page, prompt);
  let demo = { id, title, prompt, source: first.stream.source, chunks: first.stream.chunks };
  if (editPrompt) {
    const edit = await ask(page, editPrompt);
    demo = { id, title, prompt: editPrompt, source: edit.stream.source, chunks: edit.stream.chunks, base: first.settled, basePrompt: prompt };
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
