// End-to-end tests against a real Home Assistant (the demo container, see demo/ and scripts/ha-e2e.sh).
//   HA_URL=http://localhost:8123 node scripts/e2e.cjs
// Each test drives the real card in Home Assistant's frontend with Playwright: real hass, real
// card helpers, real ha-* elements and native cards. Results go to src/generated/e2e-ha.json;
// screenshots to docs/shots/.
const { readFileSync, writeFileSync } = require("node:fs");
const { chromium } = require(process.env.PLAYWRIGHT ?? "playwright");

const base = process.env.HA_URL ?? "http://localhost:8123";
const shots = "docs/shots";
const demos = Object.fromEntries(["evening", "whats-on", "energy", "tour", "evening-edit"].map((id) => [id, JSON.parse(readFileSync(`demos/${id}.json`, "utf8"))]));
const gallery = readFileSync("test/programs/gallery.oui", "utf8");

// In the page: a card in an overlay over the dashboard, with Home Assistant's live hass.
const MOUNT = async (config) => {
  window.__host?.remove();
  const host = document.createElement("div");
  host.id = "oui-e2e";
  host.style.cssText = "position:fixed;inset:0;overflow:auto;z-index:10;padding:24px 16px;box-sizing:border-box;background:var(--lovelace-background, var(--primary-background-color));";
  const inner = document.createElement("div");
  inner.style.cssText = "max-width:960px;margin:0 auto;";
  host.append(inner);
  // Inside Home Assistant's own tree: native cards read hass, config and localize from the
  // contexts it provides, which a card mounted outside it would not get.
  const ha = document.querySelector("home-assistant");
  ha.shadowRoot.append(host);
  window.__host = host;
  const card = document.createElement("openui-card");
  card.setConfig({ type: "custom:openui-card", ...config });
  card.hass = ha.hass;
  inner.append(card);
  window.__card = card;
  // Like a dashboard: hand the card every new hass.
  clearInterval(window.__hassTimer);
  window.__hassTimer = setInterval(() => {
    if (card.hass !== ha.hass) card.hass = ha.hass;
  }, 100);
  for (let i = 0; i < 100 && !card.frame; i++) await new Promise((r) => setTimeout(r, 50));
};

// In the page: every frame, where each shown section sits relative to the screen's top.
// A section is any element in the screen that is not a placeholder; it "moves" when its top changes
// after it was first shown. Returns the moves (and samples placeholders and frames on the way).
const WATCH = () => {
  const card = window.__card;
  const screen = card.shadowRoot.querySelector(".oui-screen");
  const first = new WeakMap();
  const moved = new WeakSet();
  const moves = [];
  const settleMoves = [];
  let maxSkeletons = 0;
  let sawPartial = false;
  let frames = 0;
  window.__watch = { moves, settleMoves, get maxSkeletons() { return maxSkeletons; }, get frames() { return frames; }, get sawPartial() { return sawPartial; }, stop: false };
  const height = new WeakMap();
  const name = (el) => `${el.localName}.${[...el.classList].join(".")}${el.dataset?.name ? `[${el.dataset.name}]` : ""}`;
  const tick = () => {
    if (window.__watch.stop) return;
    frames++;
    // What changed height this frame (to name the cause of a move).
    const grew = [];
    for (const el of screen.querySelectorAll(".oui-skeleton, .oui-screen > *, .oui-stack > *, .oui-controls > *")) {
      const h = Math.round(el.getBoundingClientRect().height);
      const was = height.get(el);
      height.set(el, h);
      if (was !== undefined && Math.abs(was - h) > 1 && grew.length < 3) grew.push(`${name(el)} ${was}->${h}`);
    }
    const top = screen.getBoundingClientRect().top;
    const skeletons = screen.querySelectorAll(".oui-skeleton").length;
    maxSkeletons = Math.max(maxSkeletons, skeletons);
    if (skeletons && screen.querySelectorAll(":scope *:not(.oui-skeleton)").length) sawPartial = true;
    for (const el of screen.querySelectorAll("*")) {
      if (el.closest(".oui-skeleton") || !el.isConnected) continue;
      const rect = el.getBoundingClientRect();
      if (!rect.height) continue;
      const y = Math.round((rect.top - top) * 2) / 2;
      const seen = first.get(el);
      if (seen === undefined) first.set(el, y);
      else if (Math.abs(seen - y) > 1 && !moved.has(el)) {
        moved.add(el);
        // While chunks arrive vs after the stream (Query data arrives then and may resize what reads it).
        const list = card._busy ? moves : settleMoves;
        if (list.length < 12) list.push(`${name(el)} ${seen} -> ${y}${grew.length ? ` (resized: ${grew.join(", ")})` : ""}`);
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const results = [];
async function test(name, fn) {
  const started = Date.now();
  try {
    const detail = await fn();
    results.push({ name, ok: true, ms: Date.now() - started, ...(detail ? { detail } : {}) });
    console.log(`ok    ${name}${detail ? `  ${JSON.stringify(detail)}` : ""}`);
  } catch (error) {
    results.push({ name, ok: false, error: String(error.message ?? error).slice(0, 500) });
    console.log(`FAIL  ${name}\n      ${String(error.message ?? error).slice(0, 500)}`);
  }
}
const assert = (ok, message) => {
  if (!ok) throw new Error(message);
};
const state = (page, id) => page.evaluate((e) => document.querySelector("home-assistant").hass.states[e]?.state, id);
const idle = (page) => page.waitForFunction(() => window.__card && !window.__card._busy && window.__card.frame, null, { timeout: 60000 });

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--mute-audio"], executablePath: process.env.CHROMIUM || undefined });
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, serviceWorkers: "block" });
  page.on("pageerror", (e) => console.error("page error:", e.message, "@", String(e.stack ?? "").split("\n").slice(1, 3).join(" ").trim()));
  await page.goto(`${base}/openui-demo/openui`, { waitUntil: "networkidle" });
  const version = await page.evaluate(() => document.querySelector("home-assistant").hass.config.version);

  await test("the dashboard's card loads with Home Assistant's card helpers", async () => {
    const card = page.locator("openui-card").first();
    await card.locator(".prompt").waitFor({ timeout: 20000 });
    const status = await card.evaluate((el) => el._status);
    assert(!/card helpers/.test(status), status);
    await page.screenshot({ path: `${shots}/e2e-dashboard.png` });
  });

  const frameCost = {};
  for (const id of ["evening", "whats-on", "energy", "tour"]) {
    await test(`${id}: streams with a placeholder per pending slot; no shown section moves while chunks arrive`, async () => {
      await page.evaluate(MOUNT, {});
      await page.evaluate(WATCH);
      await page.evaluate((demo) => window.__card.playDemo(demo), demos[id]);
      await idle(page);
      await page.waitForTimeout(1500); // native cards that load data (history, statistics) settle
      const watch = await page.evaluate(() => {
        window.__watch.stop = true;
        const c = window.__card;
        return { moves: window.__watch.moves, settleMoves: window.__watch.settleMoves, maxSkeletons: window.__watch.maxSkeletons, sawPartial: window.__watch.sawPartial, frames: c._stats.frames, ms: c._stats.ms, statements: c._stats.statements, left: c.shadowRoot.querySelectorAll(".oui-skeleton").length, errorCards: c.shadowRoot.querySelectorAll("hui-error-card").length };
      });
      frameCost[id] = Math.round(watch.ms * 100) / 100;
      assert(watch.maxSkeletons > 0 && watch.sawPartial, "no placeholder was shown next to drawn content while streaming");
      assert(watch.left === 0, `${watch.left} placeholders left after the stream`);
      assert(watch.errorCards === 0, `${watch.errorCards} error cards`);
      assert(watch.moves.length === 0, `sections moved while chunks arrived: ${watch.moves.join("; ")}`);
      await page.screenshot({ path: `${shots}/e2e-${id}.png`, fullPage: false });
      return { frames: watch.frames, msPerFrame: frameCost[id], maxPlaceholders: watch.maxSkeletons, movedAfterStream: watch.settleMoves.length };
    });
  }

  await test("a Query shows a skeleton while it loads, never its defaults, then Home Assistant's count", async () => {
    const program = `root = Stack([answer, tiles])
lights = Query("get_states", {domain: "light", state: "on"}, {rows: [], count: 0})
answer = Metric("Lights on", lights.count)
tiles = Stack(@Each(lights.rows, "l", Entity(l.entity_id)), "row", "s", "stretch", "start", true)
`;
    await page.evaluate(() => {
      window.__seen = [];
      const obs = new MutationObserver(() => {
        const m = window.__card?.shadowRoot?.querySelector(".oui-metric .value");
        if (m) window.__seen.push(m.textContent);
      });
      window.__obs = obs;
    });
    await page.evaluate(MOUNT, { program });
    await page.evaluate(() => window.__obs.observe(window.__card.shadowRoot, { subtree: true, childList: true, characterData: true }));
    await page.waitForFunction(() => window.__card.shadowRoot.querySelector(".oui-metric .value"), null, { timeout: 10000 });
    const want = await page.evaluate(() => Object.values(document.querySelector("home-assistant").hass.states).filter((e) => e.entity_id.startsWith("light.") && e.state === "on").length);
    const shown = await page.evaluate(() => window.__card.shadowRoot.querySelector(".oui-metric .value").textContent);
    const seen = await page.evaluate(() => window.__seen.filter((v) => v.trim()));
    assert(shown === String(want), `shows ${shown}, Home Assistant has ${want} lights on`);
    assert(want === 0 || !seen.includes("0"), `showed 0 on the way: ${seen}`);
    return { lightsOn: want };
  });

  await test("a Button runs a Mutation that turns a real light on, and the tile follows", async () => {
    await page.evaluate(() => document.querySelector("home-assistant").hass.callService("light", "turn_off", { entity_id: "light.bed_light" }));
    await page.waitForFunction(() => document.querySelector("home-assistant").hass.states["light.bed_light"].state === "off");
    const program = `root = Stack([tile, go])
on = Mutation("call_service", {domain: "light", service: "turn_on", data: {entity_id: "light.bed_light"}})
tile = Entity("light.bed_light")
go = Button("Turn on the bed light", Action([@Run(on)]), "primary")
`;
    await page.evaluate(MOUNT, { program });
    await page.locator("#oui-e2e ha-button, #oui-e2e button.oui-button", { hasText: "Turn on the bed light" }).first().click();
    await page.waitForFunction(() => document.querySelector("home-assistant").hass.states["light.bed_light"].state === "on", null, { timeout: 10000 });
    await page.waitForTimeout(500);
    const active = await page.evaluate(() => window.__card.shadowRoot.querySelector("hui-tile-card")?.hasAttribute("data-active"));
    assert(active, "the tile is not marked on");
    return { state: await state(page, "light.bed_light") };
  });

  await test("form fields type and validate in Home Assistant's own inputs", async () => {
    const program = `root = Stack([f])
f = Form("scene", Buttons([Button("Save", @ToAssistant("Save"), "primary")]), [FormControl("Scene name", Input("name", "Movie night", "text", {required: true, minLength: 3}))])
`;
    await page.evaluate(MOUNT, { program });
    await page.evaluate(() => {
      window.__events = [];
      window.__card.addEventListener("openui-action", (e) => (e.preventDefault(), window.__events.push(e.detail)));
    });
    const save = page.locator("#oui-e2e ha-button, #oui-e2e button.oui-button", { hasText: "Save" }).first();
    await save.click();
    await page.waitForTimeout(300);
    assert((await page.evaluate(() => window.__events.length)) === 0, "submitted an empty required field");
    await page.locator("#oui-e2e input").first().fill("Movie night");
    await save.click();
    await page.waitForTimeout(300);
    const events = await page.evaluate(() => window.__events.map((e) => ({ type: e.type, form: e.formState })));
    assert(events.length === 1 && JSON.stringify(events[0].form).includes("Movie night"), JSON.stringify(events));
  });

  await test("an edit streams as a patch onto the program on screen and merges", async () => {
    const demo = demos["evening-edit"];
    await page.evaluate(MOUNT, {});
    await page.evaluate((d) => window.__card.playDemo(d), demo);
    await idle(page);
    const out = await page.evaluate(() => ({ program: window.__card.program, errors: window.__card.session.errors.filter((e) => e.severity !== "warning").length }));
    const patch = demo.chunks.map(([, t]) => t).join("");
    const merged = await page.evaluate(async ([a, b]) => {
      const url = performance.getEntriesByType("resource").map((e) => e.name).find((n) => n.includes("/openui/openui-card.js"));
      return (await import(url)).mergeStatements(a, b);
    }, [demo.base, patch]);
    assert(out.program === merged, "the program on screen is not base + patch");
    await page.waitForTimeout(1500);
    const left = await page.evaluate(() => window.__card.shadowRoot.querySelectorAll(".oui-skeleton").length);
    assert(left === 0, `${left} placeholders left after the edit`);
    await page.screenshot({ path: `${shots}/e2e-edit.png` });
    return { baseStatements: demo.base.split("\n").filter(Boolean).length, patchStatements: patch.split("\n").filter((l) => /^\$?\w+\s*=/.test(l)).length };
  });

  await test("Keep saves the program into the dashboard; a reload renders it with no model call", async () => {
    const before = await page.evaluate(() => document.querySelector("home-assistant").hass.callWS({ type: "lovelace/config", url_path: "openui-demo" }));
    try {
      await page.evaluate(MOUNT, { demo: "evening" });
      await page.evaluate(() => window.__host.remove());
      const card = page.locator("openui-card").first();
      await card.evaluate((el, demo) => el.playDemo(demo), demos.evening);
      await page.waitForFunction(() => {
        const find = (root) => root.querySelector("openui-card") ?? [...root.querySelectorAll("*")].map((el) => el.shadowRoot && find(el.shadowRoot)).find(Boolean);
        const el = find(document);
        return el && !el._busy && el.program;
      }, null, { timeout: 30000 });
      await card.evaluate((el) => el.keep());
      await page.reload({ waitUntil: "networkidle" });
      await page.locator("openui-card").first().locator(".footer").waitFor();
      await page.waitForTimeout(1500);
      const footer = await page.locator("openui-card").first().locator(".counter").textContent();
      assert(/Saved program · no model call/.test(footer), footer);
      await page.screenshot({ path: `${shots}/e2e-kept-reload.png` });
    } finally {
      await page.evaluate((config) => document.querySelector("home-assistant").hass.callWS({ type: "lovelace/config/save", url_path: "openui-demo", config }), before);
      await page.reload({ waitUntil: "networkidle" });
    }
  });

  for (const [scheme, theme] of [["dark", "OpenUI Home"], ["light", "default"]]) {
    await test(`all 82 default-library components and the Home Assistant cards draw inside Home Assistant (${scheme})`, async () => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.evaluate(([t, dark]) => document.querySelector("home-assistant").dispatchEvent(new CustomEvent("settheme", { detail: { theme: t, dark } })), [theme, scheme === "dark"]);
      await page.waitForTimeout(800);
      await page.evaluate(MOUNT, { program: gallery });
      await page.waitForTimeout(2500);
      const out = await page.evaluate(() => ({ unknown: window.__card.screen.unknown, errorCards: window.__card.shadowRoot.querySelectorAll("hui-error-card").length, charts: window.__card.shadowRoot.querySelectorAll("svg.oui-chart").length }));
      assert(out.unknown.length === 0, `unknown: ${out.unknown}`);
      assert(out.errorCards === 0, `${out.errorCards} error cards`);
      assert(out.charts === 9, `${out.charts} charts`);
      // The whole page of the overlay, top to bottom.
      const height = await page.evaluate(() => window.__host.scrollHeight);
      await page.setViewportSize({ width: 1280, height: Math.min(height + 48, 12000) });
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${shots}/gallery-${scheme}.png` });
      await page.setViewportSize({ width: 1280, height: 1000 });
    });
  }

  await browser.close();
  const passed = results.filter((r) => r.ok).length;
  console.log(`\n${passed}/${results.length} passed against Home Assistant ${version}`);
  writeFileSync("src/generated/e2e-ha.json", `${JSON.stringify({ homeAssistant: version, passed, total: results.length, frameCostMs: frameCost, results }, null, 2)}\n`);
  if (passed !== results.length) process.exit(1);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
