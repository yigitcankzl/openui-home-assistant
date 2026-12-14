/**
 * Streamed equals fresh, at every prefix. Each program is streamed into a card session and a
 * renderer forty times, in chunks of 1, 2, … 40 characters. After every chunk the
 * streamed state is compared with lang-core rendering the same text from scratch in a new session
 * and a new renderer:
 *  - the evaluated tree (lang-core's output) is identical, and
 *  - the drawn DOM is identical (same elements, same native card configs, same placeholders).
 * The number of comparisons is stamped into src/generated/prefix-equality.json.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { mergeStatements, type Library } from "@openuidev/lang-core";
import { afterAll, describe, expect, it } from "vitest";
import { Session } from "../../src/runtime/session";
import { TreeRenderer } from "../../src/render/renderer";
import { createFixtureLibrary, fixtureCases } from "../fixture";
import { fakeHass, stubHelpers } from "../fake-hass";

const hass = fakeHass();
const fixtureLibrary = createFixtureLibrary();

const corpus: { name: string; text: string; library?: Library }[] = [];
for (const { id, files } of fixtureCases()) {
  if (files["validation.json"]) continue;
  const text = files["chunks.json"] ? (JSON.parse(files["chunks.json"]) as string[]).join("") : files["patch.oui"] !== undefined ? mergeStatements(files["input.oui"], files["patch.oui"]) : files["input.oui"];
  corpus.push({ name: `fixture ${id}`, text, library: fixtureLibrary });
}
for (const { title, program } of JSON.parse(readFileSync("spec/react-ui-0.20.3/examples.json", "utf8")) as { title: string; program: string }[]) corpus.push({ name: `upstream ${title}`, text: program });
corpus.push({ name: "gallery", text: readFileSync("test/programs/gallery.oui", "utf8") });
for (const file of readdirSync("demos").filter((f) => f.endsWith(".json"))) {
  const demo = JSON.parse(readFileSync(`demos/${file}`, "utf8")) as { chunks: [number, string][] };
  corpus.push({ name: `demo ${file}`, text: demo.chunks.map(([, t]) => t).join("") });
}

/** The DOM as text, attributes sorted (an attribute set later is listed later, which is no change). */
function domText(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
  if (node.nodeType !== Node.ELEMENT_NODE) return "";
  const el = node as Element;
  // The one intended difference: a component that replaced its placeholder mid-stream keeps the
  // placeholder's min-height until the stream ends (src/render/renderer.ts); a fresh render has none.
  const value = (a: Attr) => (a.name === "style" ? a.value.replace(/min-height: [^;]+;? ?/, "").trim() : a.value);
  const attrs = [...el.attributes].map((a) => `${a.name}="${value(a)}"`).filter((a) => a !== 'style=""').sort().join(" ");
  return `<${el.localName} ${attrs}>${[...el.childNodes].map(domText).join("")}</${el.localName}>`;
}

/** Where two texts first differ, with some context. */
function around(a: string, b: string): string {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return `streamed: …${a.slice(Math.max(0, i - 200), i + 200)}…\nfresh:    …${b.slice(Math.max(0, i - 200), i + 200)}…`;
}

/** The tree as data: element types, props and values, no functions. */
const treeJson = (value: unknown) => JSON.stringify(value, (_k, v) => (typeof v === "function" ? undefined : v));

function fresh(text: string, library?: Library) {
  const root = document.createElement("div");
  const session = new Session({ library });
  const frame = session.frame(text, true);
  new TreeRenderer(root).render(frame.root, { helpers: stubHelpers(), hass, view: frame.view, pending: frame.pending });
  const out = { tree: treeJson(frame.root), dom: domText(root) };
  session.dispose();
  return out;
}

/** Chunk sizes 1 to 40 characters: forty different streaming paths through the same text.
 *  PREFIX_SIZES=3,7 runs a quick subset (and does not stamp). */
const quick = process.env.PREFIX_SIZES?.split(",").map(Number);
const SIZES = quick ?? Array.from({ length: 40 }, (_, i) => i + 1);
const stamp = { programs: corpus.length, chars: corpus.reduce((n, c) => n + c.text.length, 0), chunkSizes: "1..40", freshRenders: 0, comparisons: 0 };

describe("streamed equals fresh at every prefix", () => {
  for (const { name, text, library } of corpus) {
    it(name, async () => {
      // One streamed session and renderer per chunk size, all walked along the text together.
      const runs = SIZES.map((size) => ({ size, root: document.createElement("div"), session: new Session({ library }), renderer: undefined as TreeRenderer | undefined, helpers: stubHelpers() }));
      for (const run of runs) run.renderer = new TreeRenderer(run.root);
      for (let end = 1; end <= text.length; end++) {
        const due = runs.filter((run) => end % run.size === 0 || end === text.length);
        if (!due.length) continue;
        const prefix = text.slice(0, end);
        const want = fresh(prefix, library);
        stamp.freshRenders++;
        for (const run of due) {
          const frame = run.session.frame(prefix, true);
          run.renderer!.render(frame.root, { helpers: run.helpers, hass, view: frame.view, pending: frame.pending });
          const tree = treeJson(frame.root);
          if (tree !== want.tree) expect.fail(`${name} @${end} (chunks of ${run.size}): tree differs\n${around(tree, want.tree)}`);
          const dom = domText(run.root);
          if (dom !== want.dom) expect.fail(`${name} @${end} (chunks of ${run.size}): DOM differs\n${around(dom, want.dom)}`);
          stamp.comparisons++;
        }
        // Let the timers of the fresh render run (lang-core defers some work), or they pile up.
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      for (const run of runs) run.session.dispose();
    });
  }
});

afterAll(() => {
  if (quick) return;
  mkdirSync("src/generated", { recursive: true });
  writeFileSync("src/generated/prefix-equality.json", `${JSON.stringify(stamp, null, 2)}\n`);
});
