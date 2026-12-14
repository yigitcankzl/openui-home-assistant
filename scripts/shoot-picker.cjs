// The card picker entry (with its live preview) and the visual editor, in the demo HA.
//   node scripts/shoot-picker.cjs docs/shots   (demo HA running; the click hits the section's add-card button at 1280x1000)
const { chromium } = require(process.env.PLAYWRIGHT ?? "playwright");
const out = process.argv[2] ?? "docs/shots";
(async () => {
  const b = await chromium.launch({ headless: true, args: ["--mute-audio"], executablePath: process.env.CHROMIUM || undefined });
  const p = await b.newPage({ viewport: { width: 1280, height: 1000 }, serviceWorkers: "block" });
  await p.goto("http://localhost:8123/openui-demo/openui?edit=1", { waitUntil: "networkidle" });
  await p.waitForTimeout(3000);
  await p.mouse.click(353, 576);
  await p.waitForTimeout(2500);
  await p.getByText("By card", { exact: true }).click();
  await p.waitForTimeout(2500);
  await p.getByPlaceholder("Search cards").click();
  await p.keyboard.type("OpenUI", { delay: 60 });
  await p.waitForTimeout(4000);
  await p.screenshot({ path: `${out}/card-picker.png` });
  const card = p.locator("hui-card-picker button.overlay[aria-label=OpenUI]").first();
  console.log("picker entries:", await p.locator("hui-card-picker").getByText("OpenUI", { exact: true }).count());
  await card.click();
  await p.waitForTimeout(5000);
  await p.screenshot({ path: `${out}/card-editor.png` });
  console.log("editor present:", await p.evaluate(() => {
    const find = (r) => r.querySelector("openui-card-editor") ?? [...r.querySelectorAll("*")].map((e) => e.shadowRoot && find(e.shadowRoot)).find(Boolean);
    return !!find(document);
  }));
  await b.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
