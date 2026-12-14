/**
 * The card's default library is OpenUI's own (react-ui 0.20.3 `openuiLibrary`, 82 components),
 * vendored in spec/react-ui-0.20.3/. These tests hold it to upstream: same names, signatures,
 * descriptions, groups, JSON Schema and system prompt, byte for byte.
 */
import { readFileSync } from "node:fs";
import { createLibrary } from "@openuidev/lang-core";
import { describe, expect, it } from "vitest";
import { OPENUI_DEFAULT_COMPONENTS, OPENUI_DEFAULT_GROUPS } from "../src/library/openui-default.generated";
import { HA_COMPONENTS, library } from "../src/library/library";

const dir = "spec/react-ui-0.20.3";
const upstream = JSON.parse(readFileSync(`${dir}/library.json`, "utf8"));
const promptOptions = JSON.parse(readFileSync(`${dir}/prompt-options.json`, "utf8"));
const upstreamPrompt = readFileSync(`${dir}/system-prompt.txt`, "utf8");

// The same 82 definitions, alone, the way react-ui builds openuiLibrary.
const defaults = createLibrary({ components: OPENUI_DEFAULT_COMPONENTS, componentGroups: OPENUI_DEFAULT_GROUPS, root: "Stack" });

/**
 * zod versions write the same schema two ways: whether a $def repeats its registry id, and whether
 * a union of plain types is `anyOf: [{type: a}, {type: b}]` or `type: [a, b]` (react-ui was built
 * with a newer zod than this repo's). Normalize both; everything else must be equal.
 */
const normalize = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(normalize);
  if (!value || typeof value !== "object") return value;
  const entries = Object.entries(value).filter(([key]) => key !== "id");
  const out: Record<string, unknown> = Object.fromEntries(entries.map(([key, v]) => [key, normalize(v)]));
  const any = out.anyOf as Record<string, unknown>[] | undefined;
  if (any?.every((item) => Object.keys(item).length === 1 && typeof item.type === "string")) {
    delete out.anyOf;
    out.type = any.map((item) => item.type);
  }
  return out;
};

describe("default library = react-ui 0.20.3 openuiLibrary", () => {
  const spec = defaults.toSpec();

  it("has the 82 upstream component names, in order", () => {
    expect(Object.keys(upstream.components)).toHaveLength(82);
    expect(Object.keys(spec.components)).toEqual(Object.keys(upstream.components));
  });

  it("has upstream's signature and description for every component", () => {
    for (const name of Object.keys(upstream.components)) expect({ name, ...spec.components[name] }).toEqual({ name, ...upstream.components[name] });
  });

  it("has upstream's groups, notes and root", () => {
    expect(spec.componentGroups).toEqual(upstream.componentGroups);
    expect(spec.root).toBe(upstream.root);
  });

  it("has upstream's JSON Schema (props, types, required, defaults)", () => {
    expect(normalize((spec as unknown as { schema: unknown }).schema)).toEqual(normalize(upstream.schema));
  });

  it("generates upstream's system prompt byte for byte", () => {
    expect(defaults.prompt(promptOptions)).toBe(upstreamPrompt);
  });
});

describe("the card's library = the 82 + Home Assistant components", () => {
  const spec = library.toSpec();

  it("keeps every upstream component with its upstream signature", () => {
    for (const name of Object.keys(upstream.components)) expect(spec.components[name]).toEqual(upstream.components[name]);
  });

  it("adds only Home Assistant components on top", () => {
    const extra = Object.keys(spec.components).filter((name) => !(name in upstream.components));
    expect(extra.sort()).toEqual(HA_COMPONENTS.map((c) => c.name).sort());
  });
});

describe("the card's system prompt", () => {
  it("lists every upstream signature line verbatim", async () => {
    const prompt = readFileSync("src/library/system_prompt.txt", "utf8");
    for (const [name, { signature, description }] of Object.entries(upstream.components) as [string, { signature: string; description: string }][]) {
      expect(prompt, name).toContain(description ? `${signature} — ${description}\n` : `${signature}\n`);
    }
  });

  it("is the committed output of npm run prompt", async () => {
    const { systemPrompt } = await import("../src/library/prompt");
    expect(readFileSync("src/library/system_prompt.txt", "utf8")).toBe(systemPrompt(false));
    expect(readFileSync("custom_components/openui/system_prompt_edit.txt", "utf8")).toBe(systemPrompt(true));
  });
});
