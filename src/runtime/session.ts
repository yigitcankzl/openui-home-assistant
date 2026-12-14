/**
 * One rendered program: lang-core's renderer runtime driven the way its reference headless driver
 * does it (render, then mount the first time or commit, then render again). Parsing, evaluation,
 * state, queries, mutations and actions all happen inside lang-core.
 *
 * Each frame also says what is still to come, so the renderer can hold the place of every piece:
 * statements referenced but not arrived (one placeholder each, where they will land), and
 * components that read a Query with no data yet (a skeleton instead of "0 of 0").
 */
import type { ActionEvent, ElementNode, OpenUIError, ParseResult } from "@openuidev/lang-core";
import { createRendererRuntime, type RendererRuntime, type RendererView, type ToolProviderInput } from "@openuidev/lang-core/runtime";
import { dataSources, evaluate } from "@openuidev/lang-core";
import { library } from "../library/library";
import type { Library } from "@openuidev/lang-core";

export interface SessionOptions {
  library?: Library;
  tools?: () => ToolProviderInput;
  onAction?: (event: ActionEvent) => void;
  onError?: (errors: OpenUIError[]) => void;
  /** A store write or query result needs a new frame. */
  onChange?: () => void;
  initialState?: () => Record<string, unknown> | undefined;
}

/** What is still to come in a frame. */
export interface Pending {
  /** Statements referenced but not arrived yet. */
  unresolved: Set<string>;
  /** Query statements with no data yet (still streaming, or the first fetch is running). */
  queries: Set<string>;
  /** Component ids whose own props read one of those queries, or a statement not arrived yet. */
  waiting: Set<string>;
  /** Non-component statements that read one, e.g. `tiles = @Each(lights.rows, ...)`. */
  waitingNames: Set<string>;
  /** Array-literal props, e.g. `Stack([a, b, Text("x")])`: the name written at each position (null
   *  for an inline expression), by component id and prop. Lets a placeholder take its slot. */
  slots: Map<string, Record<string, (string | null)[]>>;
  /** Components lang-core left out because a required prop is still null while streaming
   *  (`form = Form("x", buttons, …)` before `buttons` is complete), by id, with their type. */
  dropped: Map<string, string>;
}

export interface Frame {
  view: RendererView;
  root: ElementNode | null;
  result: ParseResult | null;
  pending: Pending;
}

export const NOTHING_PENDING: Pending = { unresolved: new Set(), queries: new Set(), waiting: new Set(), waitingNames: new Set(), slots: new Map(), dropped: new Map() };

export class Session {
  readonly runtime: RendererRuntime;
  private mounted = false;
  private stop: () => void;
  private disposed = false;
  errors: OpenUIError[] = [];

  constructor(options: SessionOptions = {}) {
    this.runtime = createRendererRuntime({
      library: options.library ?? library,
      toolProvider: () => options.tools?.() ?? null,
      initialState: () => options.initialState?.(),
      callbacks: () => ({
        onAction: options.onAction,
        onError: (errors) => {
          this.errors = errors;
          options.onError?.(errors);
        },
      }),
    });
    this.stop = this.runtime.subscribe(() => {
      if (!this.disposed) options.onChange?.();
    });
  }

  /** Render the response so far. `streaming` false ends the stream: queries run, the tail finalizes. */
  frame(response: string, streaming: boolean): Frame {
    this.runtime.render(response, streaming);
    if (!this.mounted) {
      this.mounted = true;
      this.runtime.mount();
    } else {
      this.runtime.commit();
    }
    const { view, tree } = this.runtime.render(response, streaming);
    const result = this.runtime.getParseResult();
    return { view, root: tree.root, result, pending: pendingOf(result, view) };
  }

  /** Query statements reading the given tools, so a state change can refetch only those. */
  queriesUsing(tools: Set<string>, view: RendererView): string[] {
    const result = this.runtime.getParseResult();
    return (result?.queryStatements ?? [])
      .filter((query) => query.toolAST && tools.has(String(evaluate(query.toolAST, view.evaluationContext))))
      .map((query) => query.statementId);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.stop();
    this.runtime.unmount();
  }
}

/** By parse result, one for streaming frames and one for settled ones (they wait on different things). */
const memos = [new WeakMap<object, Pending>(), new WeakMap<object, Pending>()];
/** Names an expression reads: not words inside strings (even one still streaming), not `.field`,
 *  `$state` or `@Builtin`. */
const identifiers = (text: string) =>
  text.replace(/"(?:[^"\\]|\\.)*(?:"|$)|'(?:[^'\\]|\\.)*(?:'|$)/g, '""').match(/(?<![.\w$@])[A-Za-z_]\w*/g) ?? [];

/** What is still to come: unresolved references, queries without data and what reads them. */
export function pendingOf(result: ParseResult | null, view: RendererView): Pending {
  if (!result) return NOTHING_PENDING;
  const snapshot = view.queryManager.getSnapshot();
  const queries = new Set<string>();
  for (const { statementId } of result.queryStatements ?? []) {
    const firstLoad = snapshot.__openui_loading.includes(statementId) && !snapshot.__openui_refetching.includes(statementId);
    if (view.isStreaming || !(statementId in snapshot) || firstLoad) queries.add(statementId);
  }
  const memo = memos[view.isStreaming ? 0 : 1];
  const cached = memo.get(result);
  if (cached && same(cached.queries, queries)) return cached;
  const unresolved = new Set(result.meta.unresolved);
  // Once the stream has ended, a name that never arrived will not: nothing waits for it.
  const toCome = view.isStreaming ? unresolved : new Set<string>();
  const waiting = new Set<string>();
  const waitingNames = new Set<string>();
  const slots = new Map<string, Record<string, (string | null)[]>>();
  const sources = safeSources(result);
  if (sources) {
    // A formula waits when it names a waiting query, a waiting formula or a statement still to come.
    const formulas = Object.entries(sources.formulas ?? {});
    for (let grew = true; grew; ) {
      grew = false;
      for (const [name, text] of formulas) {
        if (!waitingNames.has(name) && identifiers(text).some((id) => queries.has(id) || waitingNames.has(id) || toCome.has(id))) {
          waitingNames.add(name);
          grew = true;
        }
      }
    }
    for (const [id, component] of Object.entries(sources.components)) {
      const named: Record<string, (string | null)[]> = {};
      for (const [prop, source] of Object.entries(component.props)) {
        const names = arrayNames(source.expr);
        // A list written out (`[a, b, Text("x")]`): each item holds its own place, the parent does not wait.
        if (names) {
          named[prop] = names;
          continue;
        }
        // An action runs on click, so a query it names (`@Run(q)`) is no reason to wait.
        if (prop === "action") continue;
        if (source.queries.some((q) => queries.has(q)) || identifiers(source.expr).some((name) => toCome.has(name) || waitingNames.has(name))) waiting.add(id);
      }
      if (Object.keys(named).length) slots.set(id, named);
    }
  }
  const dropped = new Map<string, string>();
  for (const error of result.meta.errors ?? []) {
    const { statementId, component } = error as { statementId?: string; component?: string };
    if (error.code === "null-required" && statementId && component && (view.isStreaming || waiting.has(statementId))) dropped.set(statementId, component);
  }
  const pending = { unresolved, queries, waiting, waitingNames, slots, dropped };
  memo.set(result, pending);
  return pending;
}

function safeSources(result: ParseResult) {
  try {
    return dataSources(result);
  } catch {
    return null;
  }
}

const same = (a: Set<string>, b: Set<string>) => a.size === b.size && [...a].every((x) => b.has(x));

/** `[a, b, Text("x")]` (possibly still streaming, without its `]`) → ["a", "b", null]. */
export function arrayNames(expr: string): (string | null)[] | null {
  const text = expr.trim();
  if (!text.startsWith("[")) return null;
  const items: string[] = [];
  let depth = 0;
  let quote = false;
  let current = "";
  for (let i = 1; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      current += c;
      if (c === "\\") current += text[++i] ?? "";
      else if (c === '"') quote = false;
      continue;
    }
    if (c === '"') quote = true;
    else if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) {
      if (depth === 0) break;
      depth--;
    } else if (c === "," && depth === 0) {
      items.push(current);
      current = "";
      continue;
    }
    current += c;
  }
  if (current.trim()) items.push(current);
  return items.map((item) => (/^\s*[A-Za-z_]\w*\s*$/.test(item) ? item.trim() : null));
}
