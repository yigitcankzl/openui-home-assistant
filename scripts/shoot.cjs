// Screenshots of the demo HA: each replay demo at start, mid-stream and finished, a button that
// changes a real demo light, and a Keep + reload.
//   node scripts/shoot.cjs   (demo HA running, see demo/)
const { chromium } = require(process.env.PLAYWRIGHT ?? "playwright");

const base = process.env.HA_URL ?? "http://localhost:8123";
const out = "docs/shots";
const DEMOS = ["evening", "whats-on", "energy", "tour"].map((id) => {
  const demo = require(`../demos/${id}.json`);
  return { ...demo, ms: demo.chunks.reduce((sum, [delay]) => sum + delay, 0), button: process.env.BUTTON ?? "off" };
});

const deep = `const find = (root, sel) => root.querySelector(sel) ?? [...root.querySelectorAll("*")].map((el) => el.shadowRoot && find(el.shadowRoot, sel)).find(Boolean);`;
const cardState = (page) => page.evaluate(`(() => { ${deep} const c = find(document, "openui-card"); return { busy: c._busy, frames: c._stats.frames, status: c._status, program: c.program }; })()`);
const lightState = (page, id) => page.evaluate(`document.querySelector("home-assistant").hass.states["${id}"].state`);
const log = (...args) => console.log(...args);

const lightsOn = (page) =>
  page.evaluate(`(async () => {
    const hass = document.querySelector("home-assistant").hass;
    await hass.callService("light", "turn_on", { entity_id: ["light.ceiling_lights", "light.living_room_rgbww_lights", "light.kitchen_lights"] });
    await hass.callService("switch", "turn_on", { entity_id: "switch.decorative_lights" });
  })()`);

async function open(browser, scheme = "light") {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1100 }, colorScheme: scheme, serviceWorkers: "block" });
  await page.goto(`${base}/openui-demo/openui`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  return page;
}

async function playDemo(page, demo, name) {
  const card = page.locator("openui-card").first();
  await page.screenshot({ path: `${out}/${name}-1-start.png` });
  await card.locator(".chip", { hasText: demo.title }).click();
  // Mid-stream: wait for about half the recorded time.
  await page.waitForTimeout(demo.ms * 0.45);
  await page.screenshot({ path: `${out}/${name}-2-mid.png`, fullPage: true });
  for (let i = 0; i < 240 && (await cardState(page)).busy; i++) await page.waitForTimeout(250);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/${name}-3-done.png`, fullPage: true });
  const state = await cardState(page);
  log(`${name}: ${state.frames} frames, status "${state.status}"`);
  // Dial cards should be dial-sized: their height, for the record.
  const dials = await page.evaluate(`(() => { ${deep} const c = find(document, "openui-card"); return [...c.shadowRoot.querySelectorAll("hui-thermostat-card, hui-gauge-card, hui-light-card")].map((el) => el.localName + " " + Math.round(el.getBoundingClientRect().width) + "x" + Math.round(el.getBoundingClientRect().height) + " line " + getComputedStyle(el.parentElement).alignContent); })()`);
  if (dials.length) log(`${name} dials: ${dials.join(", ")}`);
}

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--mute-audio"], executablePath: process.env.CHROMIUM || undefined });
  for (const demo of DEMOS) {
    const page = await open(browser);
    if (demo === DEMOS[0]) await lightsOn(page).then(() => page.waitForTimeout(1000));
    await playDemo(page, demo, demo.id);
    if (demo.id === "whats-on") {
      // A real service call: the demo's lights go off.
      const before = await lightState(page, "light.ceiling_lights");
      await page.locator("openui-card").first().locator("ha-button", { hasText: demo.button }).first().click();
      await page.waitForTimeout(2500);
      const after = await lightState(page, "light.ceiling_lights");
      log(`button "${demo.button}": light.ceiling_lights ${before} -> ${after}`);
      await page.screenshot({ path: `${out}/whats-on-4-after-click.png`, fullPage: true });
      // Lights back on, so the later shots show a lived-in home.
      await lightsOn(page);
    }
    if (demo.id === "evening") {
      // Keep saves the program into the dashboard; a reload renders it with no model call.
      await page.locator("openui-card").first().locator("ha-button", { hasText: "Keep" }).click();
      await page.waitForTimeout(1500);
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForTimeout(3000);
      await page.screenshot({ path: `${out}/evening-4-kept-reload.png`, fullPage: true });
      const kept = await cardState(page);
      log(`kept: reload shows ${kept.program ? kept.program.split("\n").length : 0} program lines, status "${kept.status}"`);
      // Put the demo dashboard back.
      const dashboard = JSON.stringify(require("../demo/dashboard.json"));
      await page.evaluate(`document.querySelector("home-assistant").hass.callWS({ type: "lovelace/config/save", url_path: "openui-demo", config: ${dashboard} })`);
    }
    await page.close();
  }
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
