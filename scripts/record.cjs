// Ask the live model through the demo HA and save the stream as a replay demo.
//   node scripts/record.cjs <id> "<title>" "<prompt>"   (demo HA running with a model, see demo/)
// Saves demos/<id>.json and docs/shots/record-<id>.png. Never sees the model key: HA holds it.
const { writeFileSync } = require("node:fs");
const { chromium } = require(process.env.PLAYWRIGHT ?? "/home/kizil/Desktop/spinsmith/node_modules/playwright");

const [id, title, prompt] = process.argv.slice(2);
const base = process.env.HA_URL ?? "http://localhost:8123";

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--mute-audio"] });
  // HA's service worker reloads a fresh profile once it takes control; block it.
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, serviceWorkers: "block" });
  await page.goto(`${base}/openui-demo/openui`, { waitUntil: "networkidle" });
  const card = page.locator("openui-card").first();
  await card.locator(".prompt-input").fill(prompt);
  await card.locator(".prompt-input").press("Enter");
  await page.waitForFunction(() => {
    const find = (root) => root.querySelector("openui-card") ?? [...root.querySelectorAll("*")].map((el) => el.shadowRoot && find(el.shadowRoot)).find(Boolean);
    const el = find(document);
    return el && !el._busy && (el.lastStream || el._status);
  }, null, { timeout: 180000, polling: 500 });
  const result = await page.evaluate(() => {
    const find = (root) => root.querySelector("openui-card") ?? [...root.querySelectorAll("*")].map((el) => el.shadowRoot && find(el.shadowRoot)).find(Boolean);
    const el = find(document);
    return { stream: el.lastStream, status: el._status, program: el.program };
  });
  // A self-heal retry may follow the first stream: wait until the card stays idle.
  for (let idle = 0; idle < 6; ) {
    await page.waitForTimeout(500);
    const busy = await page.evaluate(() => {
      const find = (root) => root.querySelector("openui-card") ?? [...root.querySelectorAll("*")].map((el) => el.shadowRoot && find(el.shadowRoot)).find(Boolean);
      return find(document)._busy;
    });
    idle = busy ? 0 : idle + 1;
  }
  const after = await page.evaluate(() => {
    const find = (root) => root.querySelector("openui-card") ?? [...root.querySelectorAll("*")].map((el) => el.shadowRoot && find(el.shadowRoot)).find(Boolean);
    const el = find(document);
    return { program: el.program, errors: (el.session?.errors ?? []).map((e) => `${e.code} ${e.statementId ?? ""}`) };
  });
  console.log("errors after:", after.errors.join("; ") || "none");
  if (after.program !== result.program) console.log("self-healed program:\n" + after.program);
  await page.screenshot({ path: `docs/shots/record-${id}.png`, fullPage: true });
  await browser.close();
  if (!result.stream) throw new Error(result.status);
  writeFileSync(`demos/${id}.json`, `${JSON.stringify({ id, title, prompt, source: result.stream.source, chunks: result.stream.chunks }, null, 1)}\n`);
  console.log(`saved demos/${id}.json: ${result.stream.chunks.length} chunks from ${result.stream.source}; status: ${result.status || "ok"}`);
  console.log(result.program);
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
