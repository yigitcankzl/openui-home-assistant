/**
 * Conformance through the real renderer (level 1 itself is scripts/conformance.ts):
 * - every fixture with a non-null root renders against a fake hass without throwing and without an
 *   unknown component;
 * - every interactions.json case (level 2) is replayed by typing into the rendered inputs and
 *   clicking the rendered buttons, then the host events, state and tool calls are compared.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { afterAll, describe, expect, it } from "vitest";
import { mergeStatements, type ActionEvent } from "@openuidev/lang-core";
import { Session } from "../src/runtime/session";
import { TreeRenderer } from "../src/render/renderer";
import { createFixtureLibrary, fixtureCases, loadFixtureSpec } from "./fixture";
import { fakeHass, stubHelpers, tick } from "./fake-hass";

type Dict = Record<string, unknown>;
const spec = loadFixtureSpec();
const library = createFixtureLibrary(spec);
const json = (v: unknown) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
const same = (a: unknown, b: unknown) => isDeepStrictEqual(json(a), json(b));
const str = JSON.stringify;

function programOf(files: Record<string, string>): string {
  if (files["chunks.json"]) return (JSON.parse(files["chunks.json"]) as string[]).join("");
  if (files["patch.oui"] !== undefined) return mergeStatements(files["input.oui"], files["patch.oui"]);
  return files["input.oui"];
}

/** A mounted program: lang-core session, the HA renderer, re-rendered on every store or query change. */
function mountProgram(program: string, tools: Dict, events: Dict[]) {
  const root = document.createElement("div");
  document.body.append(root);
  const helpers = stubHelpers();
  const hass = fakeHass();
  let renderer!: TreeRenderer;
  const draw = () => {
    const frame = session.frame(program, false);
    renderer.render(frame.root, { helpers, hass, view: frame.view });
    return frame;
  };
  const session: Session = new Session({
    library,
    tools: () => tools as never,
    onAction: (event: ActionEvent) => events.push(event as unknown as Dict),
    onChange: () => queueMicrotask(draw),
  });
  renderer = new TreeRenderer(root, () => queueMicrotask(draw));
  const frame = draw();
  return { root, renderer, session, draw, frame, unmount: () => (session.dispose(), root.remove()) };
}

const settle = async () => {
  for (let k = 0; k < 5; k++) await tick(0);
};

const results = { rendered: { passed: 0, failed: 0 }, level2: { passed: 0, failed: 0 } };
const cases = fixtureCases();

describe("renderer check: every fixture with a root renders natively", () => {
  for (const { id, files } of cases) {
    if (files["validation.json"] || JSON.parse(files["expected.json"]).root == null) continue;
    it(id, () => {
      let ok = false;
      try {
        const mounted = mountProgram(programOf(files), {}, []);
        expect(mounted.frame.root).not.toBeNull();
        expect(mounted.renderer.unknown).toEqual([]);
        expect(mounted.root.children.length).toBeGreaterThan(0);
        mounted.unmount();
        ok = true;
      } finally {
        results.rendered[ok ? "passed" : "failed"]++;
      }
    });
  }
});

describe("level 2: interactions through the rendered Form, Input and Button", () => {
  for (const { id, files } of cases) {
    if (!files["interactions.json"]) continue;
    it(`${id}#interactions`, async () => {
      const { interactions: steps, expected } = JSON.parse(files["interactions.json"]) as { interactions: Dict[]; expected: Dict };
      const events: Dict[] = [];
      const toolCalls: Dict[] = [];
      const tools: Record<string, (args: Dict) => Promise<unknown>> = {};
      const setTool = (name: string, result: unknown) => {
        tools[name] = async (args) => (toolCalls.push({ tool: name, args: json(args) }), json(result));
      };
      let i = 0;
      for (; i < steps.length && "tool" in steps[i]; i++) setTool(steps[i].tool as string, steps[i].result);
      const mounted = mountProgram(files["input.oui"], tools, events);
      const diffs: string[] = [];
      try {
        await settle();
        for (; i < steps.length; i++) {
          const s = steps[i];
          if ("tool" in s) {
            setTool(s.tool as string, s.result);
            continue;
          }
          const [target, text] = "type" in s ? (s.type as [string, string]) : [s.click as string, ""];
          const el = mounted.renderer.find(target);
          const control = el?.querySelector<HTMLInputElement>("type" in s ? "input, select" : "button");
          if (!control) {
            diffs.push(`step ${i}: nothing rendered for ${target}`);
            break;
          }
          if ("type" in s) {
            control.value = text;
            control.dispatchEvent(new Event("input", { bubbles: true }));
          } else control.click();
          await settle();
        }
        const want = (expected.events as Dict[]) ?? [];
        const eventsOk = want.length === events.length && want.every((w, k) => Object.entries(w).every(([key, v]) => same(v, events[k][key])));
        if (!eventsOk) diffs.push(`events: expected ${str(want)}, got ${str(json(events))}`);
        const store = mounted.frame.view.store;
        for (const [key, v] of Object.entries((expected.state as Dict) ?? {})) {
          if (!same(v, store.get(key))) diffs.push(`state ${key}: expected ${str(v)}, got ${str(store.get(key))}`);
        }
        const calls = toolCalls.filter((c, k) => k === 0 || !same(c, toolCalls[k - 1]));
        if (expected.toolCalls && !same(expected.toolCalls, calls)) diffs.push(`toolCalls: expected ${str(expected.toolCalls)}, got ${str(calls)}`);
      } finally {
        mounted.unmount();
        results.level2[diffs.length ? "failed" : "passed"]++;
      }
      if (diffs.length) expect.fail(diffs.join("\n"));
    });
  }
});

afterAll(() => {
  // Stamped for the card's spec tour footer. Only a full run of this file writes it.
  if (results.rendered.passed + results.rendered.failed === 0) return;
  mkdirSync("src/generated", { recursive: true });
  writeFileSync("src/generated/conformance-ui.json", `${JSON.stringify(results, null, 2)}\n`);
});

