/**
 * One rendered program: lang-core's renderer runtime driven the way its reference headless driver
 * does it (render, then mount the first time or commit, then render again). Parsing, evaluation,
 * state, queries, mutations and actions all happen inside lang-core.
 */
import type { ActionEvent, ElementNode, OpenUIError, ParseResult } from "@openuidev/lang-core";
import { createRendererRuntime, type RendererRuntime, type RendererView, type ToolProviderInput } from "@openuidev/lang-core/runtime";
import { evaluate } from "@openuidev/lang-core";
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

export interface Frame {
  view: RendererView;
  root: ElementNode | null;
  result: ParseResult | null;
}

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
    return { view, root: tree.root, result: this.runtime.getParseResult() };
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
