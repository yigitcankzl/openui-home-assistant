/**
 * The OpenUI Lovelace card. Ask in plain words; the model's OpenUI Lang streams in and is drawn
 * with Home Assistant's own cards. Keep saves the program into this card's config, after which the
 * card renders from it on every load with no model call.
 */
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { mergeStatements, type ActionEvent, type Library, type OpenUIError } from "@openuidev/lang-core";
import { TreeRenderer, type CardHelpers } from "../render/renderer";
import { treeStyles } from "../render/styles";
import { Session, type Frame } from "../runtime/session";
import { DEFAULT_DOMAINS, LIVE_TOOLS, createTools, type Hass, type ServiceCall } from "../runtime/tools";
import { homeContext } from "../runtime/context";
import { DEMOS, demoById, replay, type Recording } from "../runtime/demos";
import { GenerateError, fetchLimits, generate, type GenerateRequest, type Limits } from "../runtime/model";
import { keepProgram } from "./keep";
import level1 from "../generated/conformance-level1.json";
import ui from "../generated/conformance-ui.json";

export interface OpenUICardConfig {
  type: string;
  title?: string;
  /** The kept OpenUI Lang program. Present means: render it, no model call. */
  program?: string;
  /** A replay demo to play when the card loads without a program. */
  demo?: string;
  allowed_domains?: string[];
  show_source?: boolean;
  /** Compact look: tiles without their control strip, plain text, the first Metric large. */
  compact?: boolean;
  /** Sized placeholders while a screen streams (default on). */
  placeholders?: boolean;
}

interface Stats {
  statements: number;
  reused: number;
  ms: number;
  frames: number;
}

const LIVE_THROTTLE_MS = 500;

export class OpenUICard extends LitElement {
  static properties = {
    _config: { state: true },
    _busy: { state: true },
    _status: { state: true },
    _stats: { state: true },
    _source: { state: true },
    _editing: { state: true },
    _live: { state: true },
    _limits: { state: true },
    _limited: { state: true },
  };

  _config!: OpenUICardConfig;
  _busy = false;
  _status = "";
  _stats: Stats = { statements: 0, reused: 0, ms: 0, frames: 0 };
  _source = "";
  _editing = false;
  /** null until the first live request says whether a model is configured. */
  _live: boolean | null = null;
  /** Live-answer limits on a public instance (null: none, or an older integration). */
  _limits: Limits | null = null;
  /** The last request was refused by a limit: point at the recorded answers. */
  _limited = false;

  private _hass?: Hass;
  private helpers?: CardHelpers;
  private session?: Session;
  private renderer?: TreeRenderer;
  /** The text the session renders: the program, or a program with a patch streaming onto it. */
  private response = "";
  private streaming = false;
  /** The settled program (what Keep saves). */
  private program = "";
  private frameHandle = 0;
  private liveTimer?: ReturnType<typeof setTimeout>;
  private run = 0;
  /** The replay demo on screen, if any. */
  private demoId = "";
  private cancel?: () => void;
  /** The last live stream, kept for recording demos: [ms since previous chunk, text]. */
  lastStream: Recording | null = null;
  /** Every stream of the last request: the answer, then a repair if lang-core reported errors. */
  streams: Recording[] = [];
  /** Another component library (the conformance run uses the spec's fixture library). */
  library?: Library;
  /** Other tools for Query and Mutation (the conformance run uses the fixture's tools). */
  toolProvider?: Record<string, (args: Record<string, unknown>) => unknown>;
  /** The last frame drawn: lang-core's parse result, the evaluated tree and what is pending. */
  frame?: Frame;
  /** The renderer's view of the screen (statement lookup, unknown components). */
  get screen(): TreeRenderer | undefined {
    return this.renderer;
  }

  static getConfigElement() {
    return document.createElement("openui-card-editor");
  }

  static getStubConfig(): Partial<OpenUICardConfig> {
    return { demo: "evening" };
  }

  setConfig(config: OpenUICardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    const previous = this._config;
    this._config = config;
    if (previous && previous.program === config.program && previous.demo === config.demo) return;
    if (this.helpers) this.start();
  }

  set hass(hass: Hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) {
      void fetchLimits(hass).then((limits) => {
        this._limits = limits;
        if (limits && (!limits.live || limits.model === false)) this._live = false;
      });
      return;
    }
    this.refreshLive();
    this.schedule();
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  getCardSize(): number {
    return Math.max(3, Math.ceil((this.renderRoot?.querySelector(".oui-screen")?.clientHeight ?? 150) / 50));
  }

  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.boot();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.cancel?.();
    cancelAnimationFrame(this.frameHandle);
    clearTimeout(this.liveTimer);
    this.session?.dispose();
    this.session = undefined;
  }

  private async boot(): Promise<void> {
    const load = (window as unknown as { loadCardHelpers?: () => Promise<CardHelpers> }).loadCardHelpers;
    this.helpers ??= load ? await load() : undefined;
    if (!this.helpers) {
      this._status = "This card needs Home Assistant's card helpers.";
      return;
    }
    await this.updateComplete;
    if (this.isConnected && !this.session) this.start();
  }

  /** A fresh session for this card's config: the kept program, a demo, or an empty screen. */
  private start(): void {
    this.cancel?.();
    this.session?.dispose();
    const screen = this.renderRoot.querySelector<HTMLElement>(".oui-screen");
    if (!screen || !this.helpers) return;
    this.renderer = new TreeRenderer(screen, () => this.schedule());
    this.session = this.newSession();
    this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 };
    this.program = this._config.program ?? "";
    this.response = this.program;
    this.streaming = false;
    this._source = this.program;
    this._editing = false;
    this._status = "";
    this.draw();
    const demo = demoById(this._config.demo);
    if (!this.program && demo) void this.playDemo(demo);
  }

  // ── Frames ──

  private newSession(): Session {
    return new Session({ library: this.library, tools: () => (this.toolProvider ?? this.tools) as never, onAction: (event) => this.onAction(event), onChange: () => this.schedule() });
  }

  private tools = createTools(() => this._hass, {
    allowedDomains: undefined,
    onServiceCall: (call) => this.onServiceCall(call),
  });

  private get allowedDomains(): string[] {
    return this._config?.allowed_domains?.length ? this._config.allowed_domains : DEFAULT_DOMAINS;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("_config")) {
      this.tools = createTools(() => this._hass, {
        allowedDomains: this.allowedDomains,
        onServiceCall: (call) => this.onServiceCall(call),
      });
    }
  }

  /** At most one frame per animation frame, however fast chunks or state changes arrive. */
  private schedule(): void {
    if (this.frameHandle) return;
    const tick = () => {
      cancelAnimationFrame(this.frameHandle);
      clearTimeout(timer);
      this.frameHandle = 0;
      this.draw();
    };
    // A hidden tab gets no animation frames; the timer keeps a stream moving there.
    const timer = setTimeout(tick, 100);
    this.frameHandle = requestAnimationFrame(tick);
  }

  private draw(): void {
    if (!this.session || !this.renderer || !this.helpers) return;
    const started = performance.now();
    const frame = (this.frame = this.session.frame(this.response, this.streaming));
    const drawn = this.renderer.render(frame.root, {
      helpers: this.helpers,
      hass: this._hass,
      view: frame.view,
      pending: frame.pending,
      placeholders: this._config?.placeholders !== false,
      compact: this._config?.compact,
    });
    const ms = performance.now() - started;
    const frames = this._stats.frames + 1;
    this._stats = {
      statements: frame.result?.meta.statementCount ?? 0,
      reused: this._stats.reused + drawn.reused,
      ms: this._stats.ms + (ms - this._stats.ms) / frames,
      frames,
    };
    if (this._config?.show_source || this.streaming) this._source = this.response;
  }

  /** State changed somewhere: refetch the queries that read `hass.states`, at most twice a second. */
  private refreshLive(): void {
    if (this.liveTimer || this.streaming || !this.session) return;
    this.liveTimer = setTimeout(() => {
      this.liveTimer = undefined;
      const view = this.session?.runtime.render(this.response, false).view;
      if (!view || !this.session) return;
      const ids = this.session.queriesUsing(LIVE_TOOLS, view);
      if (ids.length) view.queryManager.invalidate(ids);
    }, LIVE_THROTTLE_MS);
  }

  // ── Streams ──

  private begin(): number {
    this.cancel?.();
    this.demoId = "";
    this.run += 1;
    this._busy = true;
    this._status = "";
    this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 };
    return this.run;
  }

  async playDemo(demo: Recording): Promise<void> {
    const run = this.begin();
    this.demoId = demo.id;
    // A demo is a fresh program in a fresh session; an edit demo starts from the program it edited.
    this.session?.dispose();
    this.session = this.newSession();
    const base = demo.base ?? "";
    this.program = base;
    this.response = base;
    if (base) {
      this.streaming = false;
      this.draw();
    }
    this.streaming = true;
    let reply = "";
    let cancelled = false;
    this.cancel = () => (cancelled = true);
    const done = await replay(demo, (text) => {
      reply += text;
      // Like a live edit: later statements win over the program's while the patch streams.
      this.response = base ? `${base}\n${reply}` : reply;
      this.schedule();
    }, { cancelled: () => cancelled || run !== this.run });
    if (!done) return;
    const program = base ? mergeStatements(base, reply) : reply;
    const errors = this.finish(program);
    if (!demo.repair) return;
    // The recorded self-heal: the answer's errors went back to the model, this is its patch.
    this._busy = true;
    this._status = `Fixing ${errors.length} error${errors.length === 1 ? "" : "s"}…`;
    this.streaming = true;
    let patch = "";
    const healed = await replay({ ...demo, chunks: demo.repair }, (text) => {
      patch += text;
      this.response = `${program}\n${patch}`;
      this.schedule();
    }, { cancelled: () => cancelled || run !== this.run });
    if (!healed) return;
    this._status = "";
    this.finish(mergeStatements(program, patch));
  }

  /** Ask the model. With a program on screen this is an edit: the reply is a patch. */
  async ask(prompt: string): Promise<void> {
    if (!prompt.trim() || !this._hass) return;
    const base = this.program;
    this.streams = [];
    await this.stream({ prompt, context: homeContext(this._hass, this.allowedDomains), program: base || undefined }, base);
  }

  private async stream(request: GenerateRequest, base: string, retried = false): Promise<void> {
    const run = this.begin();
    if (!base) {
      this.session?.dispose();
      this.session = this.newSession();
    }
    let reply = "";
    const chunks: [number, string][] = [];
    let last = performance.now();
    this.streaming = true;
    this.response = base;
    this.schedule();
    try {
      const handle = generate(this._hass!, request, (text) => {
        if (run !== this.run) return;
        const now = performance.now();
        chunks.push([Math.round(now - last), text]);
        last = now;
        reply += text;
        // While a patch streams, later statements win over the program's, so the edit shows live.
        this.response = base ? `${base}\n${reply}` : reply;
        this.schedule();
      });
      this.cancel = handle.cancel;
      const { model, limits } = await handle.done;
      if (run !== this.run) return;
      this._live = true;
      this._limited = false;
      if (limits) this._limits = limits;
      this.lastStream = { id: "live", title: request.prompt, prompt: request.prompt, source: model, chunks };
      this.streams.push(this.lastStream);
    } catch (error) {
      if (run !== this.run) return;
      const message = error instanceof Error ? error.message : String(error);
      if (/No model configured/i.test(message)) this._live = false;
      if (error instanceof GenerateError && error.limits) this._limits = error.limits;
      this._limited = error instanceof GenerateError && error.limited;
      this.streaming = false;
      this.response = base;
      this._busy = false;
      this._status = message;
      this.schedule();
      return;
    }
    const program = base ? mergeStatements(base, reply) : reply;
    const errors = this.finish(program);
    // Self-heal: lang-core's errors go back to the model once, as an edit of what it wrote.
    if (errors.length && !retried) {
      this._status = `Fixing ${errors.length} error${errors.length > 1 ? "s" : ""}…`;
      await this.stream(
        { ...request, program, errors: errors.map(({ code, statementId, message, hint }) => ({ code, statementId, message, hint })) },
        program,
        true,
      );
    }
  }

  /** The stream ended: settle the program and return the errors a model should fix. */
  private finish(program: string): OpenUIError[] {
    this.streaming = false;
    this.program = program;
    this.response = program;
    this._busy = false;
    this._source = program;
    this.cancel = undefined;
    this.draw();
    // The commit after the final render reports errors; draw once more to collect them.
    this.draw();
    return (this.session?.errors ?? []).filter((error) => error.severity !== "warning" && error.source !== "query");
  }

  // ── Actions, toasts, Keep ──

  /** Every action is announced as a cancelable `openui-action` event first; a listener can handle it. */
  private onAction(event: ActionEvent): void {
    const announced = new CustomEvent("openui-action", { detail: event, bubbles: true, composed: true, cancelable: true });
    if (!this.dispatchEvent(announced)) return;
    if (event.type === "open_url") {
      window.open(String(event.params?.url ?? ""), "_blank", "noopener");
    } else if (event.type === "CopyToClipboard") {
      void navigator.clipboard?.writeText(String(event.params?.text ?? ""));
      this.toast("Copied to the clipboard");
    } else if (event.type === "continue_conversation") {
      const context = event.params?.context;
      const message = context === undefined ? event.humanFriendlyMessage : `${event.humanFriendlyMessage}\n(context: ${JSON.stringify(context)})`;
      if (this._live === false) this.toast(`Asked: "${event.humanFriendlyMessage}". Connect a model to answer follow-ups.`);
      else void this.ask(message);
    }
  }

  private onServiceCall({ domain, service, data, error }: ServiceCall): void {
    const target = data.entity_id ? ` → ${[data.entity_id].flat().join(", ")}` : "";
    this.toast(error ? `${domain}.${service} failed: ${error}` : `Called ${domain}.${service}${target}`);
  }

  private toast(message: string): void {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  async keep(): Promise<void> {
    if (!this._hass || !this.program) return;
    // Saving a dashboard is admin-only in Home Assistant (the public demo's visitors are not admins).
    if (this._hass.user?.is_admin === false) {
      void navigator.clipboard?.writeText(this.program);
      this._status = "Keep saves the dashboard, which needs an admin user. The program was copied to the clipboard.";
      return;
    }
    try {
      const next = await keepProgram(this._hass, this._config, this.program);
      this._config = next;
      this._editing = false;
      this.toast("Kept. This card now renders its saved program, with no model call.");
    } catch (error) {
      void navigator.clipboard?.writeText(this.program);
      this._status = `${error instanceof Error ? error.message : String(error)} The program was copied to the clipboard.`;
    }
  }

  // ── Chrome ──

  private submit(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const field = this.renderRoot.querySelector<HTMLInputElement>(".prompt-input");
    const prompt = field?.value ?? "";
    if (field) field.value = "";
    void this.ask(prompt);
  }

  protected render() {
    const kept = Boolean(this._config?.program) && this.program === this._config.program;
    const showPrompt = !kept || this._editing;
    const s = this._stats;
    return html`
      ${showPrompt ? this.renderPrompt() : nothing}
      <div class="oui-screen ${this._config?.compact ? "oui-compact" : ""}"></div>
      <div class="footer">
        <span class="counter" title="Statements parsed · card elements reused across frames · average ms per frame">
          ${kept ? "Saved program · no model call · " : ""}${s.statements} statements · ${s.reused} reused · ${s.ms.toFixed(1)} ms/frame
        </span>
        <span class="spacer"></span>
        ${this._config?.show_source || this._source
          ? html`<details class="source">
              <summary>OpenUI Lang</summary>
              <pre>${this._source}</pre>
            </details>`
          : nothing}
        ${kept && !this._editing
          ? html`<ha-button appearance="plain" size="s" @click=${() => (this._editing = true)}>Edit</ha-button>`
          : html`<ha-button size="s" ?disabled=${this._busy || !this.program || kept} @click=${() => this.keep()}>Keep</ha-button>`}
      </div>
      ${this.demoId === "tour" && this.program && !this._busy ? this.renderConformance() : nothing}
    `;
  }

  private renderPrompt() {
    return html`
      <ha-card class="prompt">
        <div class="head">
          <span class="title">${this._config?.title ?? "OpenUI"}</span>
          ${this.renderBadge()}
        </div>
        <div class="ask">
          <input
            class="prompt-input"
            @keydown=${(e: KeyboardEvent) => {
              // Keys stay here: the dashboard's own shortcuts must not see what is typed.
              e.stopPropagation();
              if (e.key === "Enter" && !e.isComposing) this.submit(e);
            }}
            placeholder=${this.program ? "Change this screen… e.g. add the kitchen lights" : "Ask for a screen… e.g. set up evening mode for the living room"}
            ?disabled=${this._busy}
            maxlength=${this._limits?.max_prompt ?? 2000}
            aria-label="Ask OpenUI"
          />
          <ha-button ?loading=${this._busy} @click=${this.submit}>${this.program ? "Change" : "Ask"}</ha-button>
        </div>
        <div class="demos ${this._limited ? "suggest" : ""}">
          <span class="hint">${this._limited ? "Recorded answers:" : "Replay:"}</span>
          ${DEMOS.map(
            (demo) => html`<button class="chip" ?disabled=${this._busy} @click=${() => this.playDemo(demo)}>${demo.title}</button>`,
          )}
        </div>
        ${this._status ? html`<div class="status">${this._status}</div>` : nothing}
      </ha-card>
    `;
  }

  private renderBadge() {
    const limits = this._limits;
    if (limits?.public && !limits.live) return html`<span class="badge">Recorded answers</span>`;
    if (this._live === false) return html`<span class="badge">Replay only</span>`;
    const left = limits?.left;
    if (left !== null && left !== undefined)
      return html`<span class="badge ${left ? "live" : ""}" title="Live answers left for you on this public demo">Live model · ${left} left</span>`;
    return this._live === true ? html`<span class="badge live">Live model</span>` : nothing;
  }

  private renderConformance() {
    const count = (r: { passed: number; failed: number }) => `${r.passed}/${r.passed + r.failed}`;
    return html`<div class="conformance">
      OpenUI 1.0 conformance, stamped by npm run conformance: level 1 ${count(level1)} · renderer ${count(ui.rendered)} ·
      level 2 interactions ${count(ui.level2)}
    </div>`;
  }

  static styles = [
    treeStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--vertical-stack-card-gap, 8px);
      }
      .prompt {
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      :is(.prompt, .footer) .head {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      :is(.prompt, .footer) .title {
        font-size: var(--ha-font-size-xl, 20px);
        font-weight: var(--ha-font-weight-normal, 400);
        color: var(--primary-text-color);
        flex: 1;
      }
      :is(.prompt, .footer) .badge {
        font-size: var(--ha-font-size-s, 12px);
        padding: 2px 8px;
        border-radius: 10px;
        color: var(--secondary-text-color);
        background: var(--secondary-background-color);
      }
      :is(.prompt, .footer) .badge.live {
        color: var(--success-color);
        background: color-mix(in srgb, var(--success-color, #43a047) 15%, transparent);
      }
      @container style(--openui-header: large) {
        :is(.prompt, .footer) .badge.live {
          color: #fff;
          background: color-mix(in srgb, var(--success-color) 70%, transparent);
        }
      }
      :is(.prompt, .footer) .ask {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .prompt-input {
        flex: 1;
        min-width: 0;
        font: inherit;
        font-size: var(--ha-font-size-m, 14px);
        height: 40px;
        padding: 0 16px;
        border-radius: 20px;
        border: 1px solid var(--divider-color);
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        outline: none;
      }
      .prompt-input::placeholder {
        color: var(--secondary-text-color);
      }
      .prompt-input:focus {
        border-color: var(--primary-color);
      }
      :is(.prompt, .footer) .demos {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      :is(.prompt, .footer) .hint {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
      :is(.prompt, .footer) .chip {
        font: inherit;
        font-size: var(--ha-font-size-s, 12px);
        height: 28px;
        padding: 0 12px;
        border-radius: 14px;
        border: 1px solid var(--divider-color);
        background: transparent;
        color: var(--primary-text-color);
        cursor: pointer;
      }
      :is(.prompt, .footer) .chip:hover:not(:disabled) {
        background: var(--secondary-background-color);
      }
      :is(.prompt, .footer) .chip:disabled {
        opacity: 0.5;
        cursor: default;
      }
      :is(.prompt, .footer) .demos.suggest .chip {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      :is(.prompt, .footer) .status {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 0 4px;
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
      :is(.prompt, .footer) .counter {
        font-variant-numeric: tabular-nums;
      }
      :is(.prompt, .footer) .spacer {
        flex: 1;
      }
      :is(.prompt, .footer) .source {
        width: 100%;
        order: 10;
      }
      :is(.prompt, .footer) .source summary {
        cursor: pointer;
      }
      :is(.prompt, .footer) .source pre {
        margin: 6px 0 0;
        padding: 10px 12px;
        max-height: 320px;
        overflow: auto;
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        font-size: 12px;
        white-space: pre-wrap;
        word-break: break-word;
      }
      /* A theme that sets openui-header: large gets the prompt as a page header, not a boxed card:
         section-style title, an iOS-like search field, glass pill chips (Chromium style queries;
         elsewhere the boxed card stays). */
      @container style(--openui-header: large) {
        .prompt {
          --ha-card-background: transparent;
          --ha-card-backdrop-filter: none;
          --ha-card-box-shadow: none;
          --ha-card-border-width: 0;
          padding: 4px 0 0;
          gap: 12px;
        }
        :is(.prompt, .footer) .title {
          font-size: var(--ha-heading-card-title-font-size, 22px);
          font-weight: var(--ha-heading-card-title-font-weight, 700);
          color: var(--ha-heading-card-title-color, var(--primary-text-color));
        }
        .prompt-input {
          height: 44px;
          border: none;
          border-radius: 12px;
          padding: 0 16px;
          font-size: var(--ha-font-size-l, 16px);
        }
        :is(.prompt, .footer) .ask ha-button {
          --ha-button-height: 44px;
        }
        :is(.prompt, .footer) .hint {
          display: none;
        }
        :is(.prompt, .footer) .chip {
          height: 34px;
          padding: 0 16px;
          border: none;
          border-radius: 17px;
          font-size: var(--ha-font-size-m, 14px);
          font-weight: var(--ha-font-weight-medium, 500);
          background: var(--secondary-background-color);
          backdrop-filter: var(--ha-card-backdrop-filter, none);
        }
      }
      .conformance {
        padding: 0 4px;
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
    `,
  ];
}
