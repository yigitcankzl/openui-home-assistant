// OpenUI 1.0 conformance through the real <openui-card> element in Chromium.
//   npm run build && node scripts/browser-conformance.cjs          (a bare page with stub HA cards)
//   HA_URL=http://localhost:8123 node scripts/browser-conformance.cjs   (inside a running Home Assistant)
// For every case a card element is created with the spec's fixture library and the case's program
// (streaming cases stream chunk by chunk through the card). Level 1 compares the card session's own
// parse result with expected.json (src/conformance/level1.ts) and checks the card drew a screen.
// Level 2 types into and clicks the card's rendered DOM with Playwright, then compares the host
// events, state and tool calls. Results go to src/generated/conformance-browser.json.
const { readFileSync, readdirSync, writeFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const { isDeepStrictEqual } = require("node:util");
const { chromium } = require(process.env.PLAYWRIGHT ?? "playwright");

const FIX = "spec/fixtures/1.0";
const HA = process.env.HA_URL;
const spec = JSON.parse(readFileSync(join(FIX, "library.json"), "utf8"));
const dirs = (p) => readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const cases = dirs(FIX).flatMap((area) =>
  dirs(join(FIX, area)).map((name) => {
    const folder = join(FIX, area, name);
    return { id: `${area}/${name}`, area, files: Object.fromEntries(readdirSync(folder).map((f) => [f, readFileSync(join(folder, f), "utf8")])) };
  }),
);
const json = (v) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
const same = (a, b) => isDeepStrictEqual(json(a), json(b));

// A page with no Home Assistant: stub native cards (a div that shows its config) and a fake hass.
const BARE = `<!doctype html><html><head><meta charset="utf-8"></head><body><div id="host"></div><script type="module">
class StubCard extends HTMLElement { setConfig(c) { this.dataset.type = c.type; this.textContent = JSON.stringify(c); } }
customElements.define("stub-card", StubCard);
window.loadCardHelpers = async () => ({ createCardElement(c) { const el = document.createElement("stub-card"); el.setConfig(c); return el; } });
window.__hass = { states: {}, areas: {}, entities: {}, devices: {}, user: { is_admin: true }, callService: async () => {}, callWS: async () => null, connection: { subscribeMessage: async () => () => {} } };
window.__mod = await import("/openui-card.js");
</script></body></html>`;

// In the page: mount one card for a case and wait until it settled.
const MOUNT = async ({ id, program, chunks, tools }) => {
  const mod = window.__mod;
  window.__level1 ??= new mod.Level1(window.__spec);
  document.querySelector("openui-card.conformance")?.remove();
  window.__events = [];
  window.__toolCalls = [];
  window.__toolResults = tools;
  const card = document.createElement("openui-card");
  card.classList.add("conformance");
  card.library = window.__level1.library;
  card.toolProvider = new Proxy({}, {
    get: (_t, name) => typeof name === "string" && name in window.__toolResults
      ? async (args) => (window.__toolCalls.push({ tool: name, args: JSON.parse(JSON.stringify(args ?? {})) }), JSON.parse(JSON.stringify(window.__toolResults[name])))
      : undefined,
    has: (_t, name) => name in window.__toolResults,
    ownKeys: () => Object.keys(window.__toolResults),
    getOwnPropertyDescriptor: (_t, name) => (name in window.__toolResults ? { enumerable: true, configurable: true } : undefined),
  });
  card.addEventListener("openui-action", (e) => {
    e.preventDefault();
    window.__events.push(JSON.parse(JSON.stringify(e.detail)));
  });
  card.setConfig({ type: "custom:openui-card", title: id, ...(program ? { program } : {}) });
  card.hass = window.__hass ?? document.querySelector("home-assistant").hass;
  (document.getElementById("host") ?? document.body).append(card);
  window.__card = card;
  const until = async (ok) => {
    for (let i = 0; i < 200 && !ok(); i++) await new Promise((r) => setTimeout(r, 20));
  };
  await until(() => card.frame);
  if (chunks) {
    await card.playDemo({ id, title: id, prompt: id, source: "fixture", chunks: chunks.map((t) => [0, t]) });
  }
  await until(() => !card._busy);
  for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 30));
};

const LEVEL1 = ({ id, expected, statements }) => {
  const card = window.__card;
  const diffs = window.__level1.check(id, expected, card.frame.result, statements ?? undefined);
  const screen = card.shadowRoot.querySelector(".oui-screen");
  return { diffs, unknown: card.screen.unknown, drawn: screen.children.length };
};

const STATE = (keys) => Object.fromEntries(keys.map((k) => [k, JSON.parse(JSON.stringify(window.__card.frame.view.store.get(k) ?? null))]));

(async () => {
  const browser = await chromium.launch({ headless: true, args: ["--mute-audio"], executablePath: process.env.CHROMIUM || undefined });
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 }, serviceWorkers: "block" });
  page.on("pageerror", (e) => console.error("page error:", e.message));
  let mode;
  if (HA) {
    mode = `Home Assistant at ${HA}`;
    await page.goto(`${HA}/openui-demo/openui`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => customElements.get("openui-card"));
    // The card module HA loaded, so the card element and the conformance code share one lang-core.
    await page.evaluate(async () => {
      const url = performance.getEntriesByType("resource").map((e) => e.name).find((n) => n.includes("/openui/openui-card.js"));
      window.__mod = await import(url);
    });
  } else {
    mode = "bare page, stub native cards";
    const bundle = readFileSync("custom_components/openui/www/openui-card.js");
    await page.route("http://openui.test/**", (route) => {
      const url = new URL(route.request().url());
      if (url.pathname === "/openui-card.js") return route.fulfill({ body: bundle, contentType: "text/javascript" });
      return route.fulfill({ body: BARE, contentType: "text/html" });
    });
    await page.goto("http://openui.test/");
    await page.waitForFunction(() => window.__mod);
  }
  await page.evaluate((s) => (window.__spec = s), spec);

  const results = { mode, level1: { passed: 0, failed: 0 }, rendered: { passed: 0, failed: 0 }, level2: { passed: 0, failed: 0 } };
  const fail = (kind, id, diffs) => {
    results[kind].failed++;
    console.error(`FAIL ${kind} ${id}`);
    for (const d of diffs) console.error(`  ${String(d).slice(0, 600)}`);
  };

  for (const { id, files } of cases) {
    // Level 1
    if (files["validation.json"]) {
      const diffs = await page.evaluate((f) => window.__mod.checkValidation(f), files);
      diffs.length ? fail("level1", id, diffs) : results.level1.passed++;
    } else {
      const expected = JSON.parse(files["expected.json"]);
      const chunks = files["chunks.json"] ? JSON.parse(files["chunks.json"]) : null;
      let program = files["input.oui"];
      let statements = null;
      if (files["patch.oui"] !== undefined) {
        program = await page.evaluate(([a, b]) => window.__mod.mergeStatements(a, b), [files["input.oui"], files["patch.oui"]]);
        statements = await page.evaluate((p) => window.__mod.statementNames(p), program);
      }
      await page.evaluate(MOUNT, { id, program: chunks ? null : program, chunks, tools: {} });
      const { diffs, unknown, drawn } = await page.evaluate(LEVEL1, { id, expected, statements });
      diffs.length ? fail("level1", id, diffs) : results.level1.passed++;
      if (expected.root != null) {
        const problems = [...(unknown.length ? [`unknown components ${unknown}`] : []), ...(drawn ? [] : ["nothing drawn"])];
        problems.length ? fail("rendered", id, problems) : results.rendered.passed++;
      }
    }

    // Level 2: real typing and clicking in the card's DOM
    if (!files["interactions.json"]) continue;
    const { interactions: steps, expected } = JSON.parse(files["interactions.json"]);
    const tools = {};
    let i = 0;
    for (; i < steps.length && "tool" in steps[i]; i++) tools[steps[i].tool] = steps[i].result;
    await page.evaluate(MOUNT, { id, program: files["input.oui"], chunks: null, tools });
    const diffs = [];
    for (; i < steps.length; i++) {
      const s = steps[i];
      if ("tool" in s) {
        await page.evaluate(([name, result]) => (window.__toolResults[name] = result), [s.tool, s.result]);
        continue;
      }
      const [target, text] = "type" in s ? s.type : [s.click, ""];
      const slot = await page.evaluateHandle((t) => window.__card.screen.find(t), target);
      const control = slot.asElement() && (await slot.asElement().$("type" in s ? "input, textarea, select" : "button"));
      if (!control) {
        diffs.push(`step ${i}: nothing rendered for ${target}`);
        break;
      }
      if ("type" in s) {
        const tag = await control.evaluate((el) => el.localName);
        if (tag === "select") await control.selectOption(text);
        else await control.fill(text);
      } else await control.click();
      await page.waitForTimeout(150);
    }
    const events = await page.evaluate(() => window.__events);
    const want = expected.events ?? [];
    const eventsOk = want.length === events.length && want.every((w, k) => Object.entries(w).every(([key, v]) => same(v, events[k][key])));
    if (!eventsOk) diffs.push(`events: expected ${JSON.stringify(want)}, got ${JSON.stringify(events)}`);
    const state = await page.evaluate(STATE, Object.keys(expected.state ?? {}));
    for (const [key, v] of Object.entries(expected.state ?? {})) if (!same(v, state[key])) diffs.push(`state ${key}: expected ${JSON.stringify(v)}, got ${JSON.stringify(state[key])}`);
    const calls = (await page.evaluate(() => window.__toolCalls)).filter((c, k, all) => k === 0 || !same(c, all[k - 1]));
    if (expected.toolCalls && !same(expected.toolCalls, calls)) diffs.push(`toolCalls: expected ${JSON.stringify(expected.toolCalls)}, got ${JSON.stringify(calls)}`);
    diffs.length ? fail("level2", `${id}#interactions`, diffs) : results.level2.passed++;
  }
  await browser.close();
  results.browser = `chromium ${browser.version()}`;
  for (const k of ["level1", "rendered", "level2"]) console.log(`${k.padEnd(9)} ${results[k].passed} pass, ${results[k].failed} fail`);
  console.log(`(${mode})`);
  if (!HA) writeFileSync("src/generated/conformance-browser.json", `${JSON.stringify(results, null, 2)}\n`);
  else writeFileSync("src/generated/conformance-browser-ha.json", `${JSON.stringify(results, null, 2)}\n`);
  if (results.level1.failed + results.rendered.failed + results.level2.failed) process.exit(1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
