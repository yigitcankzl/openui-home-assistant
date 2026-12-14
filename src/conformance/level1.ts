/**
 * OpenUI 1.0 conformance, level 1: compare a parse result with a fixture case's expected.json.
 * Comparison rules: spec/fixtures/1.0/README.md. No Node APIs: the same code runs in
 * scripts/conformance.ts (lang-core's parser) and inside the card in a browser (the card's own
 * session), see scripts/browser-conformance.cjs.
 */
import {
  createLibrary,
  createParser,
  createStore,
  defineAction,
  defineComponent,
  evaluate,
  evaluateRoot,
  jsonToOpenUI,
  markReactive,
  parseStructuredRules,
  validate,
  type ElementNode,
  type EvaluationContext,
  type Library,
  type LibraryJSONSchema,
  type OpenUIError,
  type ParseResult,
} from "@openuidev/lang-core";
import * as z from "zod/v4";

type Dict = Record<string, unknown>;
type Params = { properties?: Dict };

export interface FixtureSpec {
  root: string;
  schema: LibraryJSONSchema & { $defs: Record<string, Params>; functions?: Record<string, Params>; actions?: Record<string, { params: Params }> };
  components: Record<string, { signature: string; description: string }>;
}

/** Only the prop keys matter, plus the reactive mark on props whose signature says `$binding`. */
function props({ properties = {} }: Params, bindable = new Set<string>()) {
  return z.object(
    Object.fromEntries(
      Object.keys(properties).map((key) => {
        const schema = z.any();
        if (bindable.has(key)) markReactive(schema);
        return [key, schema];
      }),
    ),
  );
}

/** The fixture library, built the way lang-core's own conformance runners build it. */
export function libraryFromSpec(spec: FixtureSpec): Library {
  const library = createLibrary({
    components: Object.entries(spec.components).map(([name, { signature, description }]) =>
      defineComponent({
        name,
        description,
        props: props(spec.schema.$defs[name], new Set([...signature.matchAll(/(\w+)\??: \$binding</g)].map((m) => m[1]))),
        component: null,
      }),
    ),
    actions: Object.entries(spec.schema.actions ?? {}).map(([name, action]) => defineAction({ name, description: "", params: props(action.params) })) as never,
    root: spec.root,
  });
  return { ...library, toJSONSchema: () => spec.schema } as Library;
}

const json = <T>(value: T): T => (value === undefined ? value : JSON.parse(JSON.stringify(value)));
export const same = (a: unknown, b: unknown): boolean => JSON.stringify(sortKeys(json(a))) === JSON.stringify(sortKeys(json(b)));
function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") return Object.fromEntries(Object.keys(value).sort().map((k) => [k, sortKeys((value as Dict)[k])]));
  return value;
}

type Ev = (ast: unknown) => unknown;

export class Level1 {
  readonly library: Library;
  private functions: EvaluationContext["functions"];
  private actionParams: Record<string, string[]>;

  constructor(readonly spec: FixtureSpec) {
    this.library = libraryFromSpec(spec);
    this.functions = { Upper: { ...spec.schema.functions?.Upper, fn: ({ text }: Dict) => String(text ?? "").toUpperCase() } } as never;
    this.actionParams = Object.fromEntries(
      Object.entries(spec.schema.actions ?? {}).map(([name, action]) => [name, Object.keys(action.params.properties ?? {})]),
    );
  }

  parse(text: string): ParseResult {
    return createParser(this.spec.schema, this.spec.root).parse(text);
  }

  private summarizeAction(step: Dict, ev: Ev): Dict {
    switch (step.type) {
      case "continue_conversation":
        return { action: "ToAssistant", args: step.context == null ? [step.message] : [step.message, step.context] };
      case "open_url":
        return { action: "OpenUrl", args: [step.url] };
      case "set":
        return { action: "Set", args: [step.target, ev(step.valueAST) ?? null] };
      case "reset":
        return { action: "Reset", args: step.targets };
      case "run":
        return { action: "Run", args: [step.statementId] };
      default: {
        const params = (step.params as Dict) ?? {};
        const keys = this.actionParams[step.name as string] ?? Object.keys(params);
        return { action: step.name, args: keys.map((key) => this.summarize(params[key], ev)) };
      }
    }
  }

  /** An evaluated tree in the fixtures' comparison shape. */
  summarize(value: unknown, ev: Ev): unknown {
    if (value == null || typeof value !== "object") return value ?? null;
    if (Array.isArray(value)) return value.map((item) => this.summarize(item, ev));
    const node = value as Dict;
    if (node.type === "element") {
      const entries = Object.entries(node.props as Dict)
        .map(([key, prop]) => [key, this.summarize(prop, ev)] as const)
        .filter(([, summarized]) => summarized !== null);
      return { type: node.typeName, props: Object.fromEntries(entries) };
    }
    if (Array.isArray(node.steps)) return { actions: (node.steps as Dict[]).map((step) => this.summarizeAction(step, ev)) };
    if (node.__reactive === "assign") return { $binding: node.target };
    return Object.fromEntries(Object.entries(node).map(([key, prop]) => [key, this.summarize(prop, ev)]));
  }

  /** Evaluate a parse result the way the fixtures do: fresh store, queries at their defaults. */
  evaluate(result: ParseResult) {
    const store = createStore();
    store.initialize(result.stateDeclarations ?? {}, {});
    const ctx: EvaluationContext = {
      getState: (name) => store.get(name) ?? null,
      resolveRef: (name) => {
        const query = result.queryStatements.find((item) => item.statementId === name);
        if (query) return query.defaultsAST ? evaluate(query.defaultsAST, ctx) : null;
        const mutation = result.mutationStatements.some((item) => item.statementId === name);
        return mutation ? { status: "idle", data: null, error: null } : null;
      },
      functions: this.functions,
      actions: this.spec.schema.actions,
    };
    const runtimeErrors: OpenUIError[] = [];
    const tree = evaluateRoot(result, { ctx, library: this.library, store, errors: runtimeErrors });
    const errorObjects = [...result.meta.errors.map((error) => ({ source: "parser", ...error, path: error.path || undefined })), ...runtimeErrors];
    return {
      tree,
      root: this.summarize(tree, (ast) => evaluate(ast as never, ctx)),
      errors: errorObjects.map(({ code, statementId }) => ({ code, statementId })),
      errorObjects,
      unresolved: result.meta.unresolved,
      orphans: result.meta.orphaned,
      incomplete: result.meta.incomplete,
      state: json(result.stateDeclarations ?? {}),
    };
  }

  /** Differences between a parse result and expected.json; empty means the case passes. */
  check(id: string, expected: Dict, result: ParseResult, statements?: string[]): string[] {
    const actual: Dict = { ...this.evaluate(result), statements };
    const diffs = Object.entries(COMPARE)
      .filter(([key, ok]) => (key in expected || !OPTIONAL.includes(key)) && !ok(expected[key], actual[key]))
      .map(([key]) => `${key}: expected ${JSON.stringify(expected[key])}, got ${JSON.stringify(actual[key])}`);
    if (id.includes("-roundtrip-") && actual.tree) {
      const text = jsonToOpenUI(actual.tree as ElementNode, this.library);
      const again = this.evaluate(this.parse(text)).root;
      if (!same(again, expected.root)) diffs.push(`roundtrip: ${JSON.stringify(text)} parses to ${JSON.stringify(again)}`);
    }
    return diffs;
  }
}

/** Statement names of a merged program, in order (editing cases compare them). */
export const statementNames = (program: string): string[] => program.split("\n").flatMap((line) => /^(\$?\w+)\s*=(?!=)/.exec(line)?.[1] ?? []);

/** A validation case: rules and values against lang-core's validators. */
export function checkValidation(files: Record<string, string>): string[] {
  const { cases } = JSON.parse(files["validation.json"]) as { cases: { rules: unknown; value: unknown; valid: boolean }[] };
  return cases.flatMap(({ rules, value, valid }, index) => {
    const error = validate(value, parseStructuredRules(rules));
    if ((error === undefined) === valid) return [];
    return [`case ${index} ${JSON.stringify(rules)} ${JSON.stringify(value)}: got ${JSON.stringify(error)}`];
  });
}

function claims(expected: Dict[], actual: object[]): boolean {
  const pool = [...actual] as Dict[];
  return [...expected]
    .sort((a, b) => Object.keys(b).length - Object.keys(a).length)
    .every((entry) => {
      const index = pool.findIndex((item) => Object.entries(entry).every(([key, value]) => same(value, item[key] ?? null)));
      return index !== -1 && pool.splice(index, 1).length === 1;
    });
}

const asSet = (value: unknown) => (Array.isArray(value) ? [...new Set(value)].sort() : value);
const COMPARE: Record<string, (want: unknown, got: unknown) => boolean> = {
  root: same,
  errors: (want, got) => (want as Dict[]).length === (got as Dict[]).length && claims(want as Dict[], got as Dict[]),
  unresolved: (want, got) => same(asSet(want), asSet(got)),
  orphans: (want, got) => same(asSet(want), asSet(got)),
  incomplete: same,
  state: same,
  statements: same,
  errorObjects: (want, got) => claims(want as Dict[], got as Dict[]),
};
const OPTIONAL = ["state", "statements", "errorObjects"];
