/**
 * Draws an evaluated OpenUI tree with Home Assistant's own cards and elements.
 *
 * Every frame walks the tree and keys each node by its path. A node whose key and kind match the
 * last frame keeps its element: native cards only get `setConfig` when their config changed, and
 * `hass` on every frame. Nothing is rebuilt, so a stream of frames only appends.
 */
import { isElementNode, parseStructuredRules, resolveStateField, validate, type ElementNode } from "@openuidev/lang-core";
import type { RendererView } from "@openuidev/lang-core/runtime";
import { cellText, escapeMarkdown, gfmTable, type Column } from "./markdown";

export interface CardElement extends HTMLElement {
  setConfig?(config: Record<string, unknown>): void;
  hass?: unknown;
}

/** What `window.loadCardHelpers()` resolves to; only the part we use. */
export interface CardHelpers {
  createCardElement(config: Record<string, unknown>): CardElement;
}

export interface RenderEnv {
  helpers: CardHelpers;
  hass: unknown;
  view: RendererView | null;
  /** Statements referenced but not arrived yet: one skeleton shows below the tree. */
  pending?: number;
  /** Compact look, like a phone's home app: tiles without their control strip, text without a
   *  card around it, and the first Metric drawn large as the screen's answer. */
  compact?: boolean;
}

export interface FrameStats {
  /** Elements in this frame. */
  elements: number;
  created: number;
  reused: number;
  /** Native cards whose config changed this frame. */
  configured: number;
}

type Mode = "card" | "inline";

interface Slot {
  kind: string;
  el: HTMLElement;
  /** Where children go, for containers. */
  body?: HTMLElement;
  /** Last config or prop signature, to skip no-op updates. */
  sig?: string;
  /** Latest node and form, read by event handlers attached once at creation. */
  node?: ElementNode;
  formName?: string;
}

interface Field {
  name: string;
  rules: unknown;
  value: () => unknown;
}

/** Leaves that are controls, not cards. In a card layout, neighbours share one ha-card. */
const CONTROLS = new Set(["Button", "Tag", "Input", "Select", "SelectItem"]);

/** Components the renderer draws. Anything else is a diagnostic card. */
export const KNOWN = new Set([
  "Stack", "Card", "Text", "Tag", "Metric", "Button", "Form", "Input", "Select", "SelectItem", "Table", "Col",
  "Entity", "History", "Gauge",
]);

const humanize = (name: string) => {
  const text = name.replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const str = (value: unknown) => (value == null ? "" : String(value));
const num = (value: unknown, fallback: number) => (typeof value === "number" && Number.isFinite(value) ? value : fallback);

export class TreeRenderer {
  private slots = new Map<string, Slot>();
  private next = new Map<string, Slot>();
  private stats: FrameStats = { elements: 0, created: 0, reused: 0, configured: 0 };
  private env!: RenderEnv;
  private heroDrawn = false;
  private fields = new Map<string, Field[]>();
  /** Validation messages by form ("" for page level), then field name. */
  private errors = new Map<string, Map<string, string>>();
  /** Component types this renderer had no mapping for, in the last frame. */
  unknown: string[] = [];

  constructor(
    readonly root: HTMLElement,
    /** Called when a control needs a new frame (a validation message appeared). */
    private readonly invalidate: () => void = () => {},
  ) {}

  render(tree: ElementNode | null, env: RenderEnv): FrameStats {
    this.env = env;
    this.next = new Map();
    this.fields = new Map();
    this.unknown = [];
    this.heroDrawn = false;
    this.stats = { elements: 0, created: 0, reused: 0, configured: 0 };
    const els = tree ? this.children([tree], "", "card", undefined) : [];
    if (env.pending && env.view?.isStreaming) els.push(this.skeleton());
    sync(this.root, els);
    this.slots = this.next;
    return { ...this.stats, elements: this.next.size };
  }

  /** The element drawn for a statement, for tests and the interaction runner. */
  find(statementId: string): HTMLElement | null {
    for (const slot of this.slots.values()) if (slot.node?.statementId === statementId) return slot.el;
    return null;
  }

  // ── Slots ──

  private slot(key: string, kind: string, create: () => Omit<Slot, "kind">): Slot {
    const old = this.slots.get(key);
    let slot: Slot;
    if (old && old.kind === kind) {
      slot = old;
      this.stats.reused++;
    } else {
      slot = { kind, ...create() };
      this.stats.created++;
    }
    this.next.set(key, slot);
    return slot;
  }

  /** A child key that stays the same across frames, unique within this frame. */
  private key(parent: string, child: unknown, index: number): string {
    const id = isElementNode(child) ? (child.componentId ?? `${child.typeName}${index}`) : `#${index}`;
    let key = `${parent}/${id}`;
    for (let n = 2; this.next.has(key); n++) key = `${parent}/${id}~${n}`;
    return key;
  }

  // ── Layout ──

  /** Children of a container. In card mode, neighbouring controls share one ha-card. */
  private children(items: unknown[], parent: string, mode: Mode, formName: string | undefined): HTMLElement[] {
    const flat = items.flat(Infinity).filter((item) => item != null && item !== false && item !== "");
    const out: HTMLElement[] = [];
    let group: Slot | null = null;
    let groupEls: HTMLElement[] = [];
    const close = () => {
      if (group) sync(group.body!, groupEls);
      group = null;
      groupEls = [];
    };
    flat.forEach((item, index) => {
      const key = this.key(parent, item, index);
      if (mode === "card" && isElementNode(item) && CONTROLS.has(item.typeName)) {
        if (!group) {
          group = this.slot(`${key}:group`, "group", () => {
            const el = document.createElement("ha-card");
            el.className = "oui-group";
            const body = div("oui-controls");
            el.append(body);
            return { el, body };
          });
          out.push(group.el);
        }
        groupEls.push(this.node(item, key, "inline", formName));
        return;
      }
      close();
      out.push(this.node(item, key, mode, formName));
    });
    close();
    return out;
  }

  private node(item: unknown, key: string, mode: Mode, formName: string | undefined): HTMLElement {
    if (!isElementNode(item)) return this.text(key, cellText(item), "body", mode);
    const p = item.props;
    switch (item.typeName) {
      case "Stack":
        return this.container(key, item, p.direction === "row" ? "row" : "column", mode, formName, p.children);
      case "Card":
        return this.titled(key, item, mode, formName);
      case "Form":
        return this.form(key, item, mode);
      case "Text":
        return this.text(key, str(p.text), p.variant === "heading" ? "heading" : "body", mode, item);
      case "Table":
        return this.table(key, item, columnsOf(p.columns), mode);
      case "Col":
        return this.table(key, item, columnsOf([item]), mode);
      case "Metric":
        return this.metric(key, item, mode);
      case "Button":
        return this.button(key, item, formName);
      case "Tag":
      case "SelectItem":
        return this.tag(key, item);
      case "Input":
        return this.input(key, item, formName);
      case "Select":
        return this.select(key, item, formName);
      case "Entity":
        if (!this.ready(str(p.entity_id), item)) return this.placeholder(key);
        return this.tile(key, item, str(p.entity_id));
      case "History": {
        const ids = (Array.isArray(p.entity_ids) ? p.entity_ids : []).map(str).filter((id) => this.ready(id, item));
        if (!ids.length) return this.placeholder(key);
        return this.card(key, item, { type: "history-graph", entities: ids, hours_to_show: num(p.hours, 24) });
      }
      case "Gauge":
        if (!this.ready(str(p.entity_id), item)) return this.placeholder(key);
        return this.card(key, item, { type: "gauge", entity: str(p.entity_id), min: num(p.min, 0), max: num(p.max, 100), needle: true });
      default:
        this.unknown.push(item.typeName);
        return this.card(key, item, { type: "markdown", content: `Unknown component **${escapeMarkdown(item.typeName)}**` });
    }
  }

  private container(key: string, node: ElementNode, direction: string, mode: Mode, formName: string | undefined, children: unknown): HTMLElement {
    // The direction is a class, not part of the kind: a stack whose "row" arrives late is kept.
    const slot = this.slot(key, `stack:${mode}`, () => {
      const el = div("");
      return { el, body: el };
    });
    slot.node = node;
    const className = `oui-stack-${direction} ${mode}`;
    if (slot.el.className !== className) slot.el.className = className;
    sync(slot.body!, this.children(Array.isArray(children) ? children : [], key, mode, formName));
    return slot.el;
  }

  /** Card(title, children): a native heading card over its children, like a dashboard section. */
  private titled(key: string, node: ElementNode, mode: Mode, formName: string | undefined): HTMLElement {
    const slot = this.slot(key, `titled:${mode}`, () => {
      const el = div(`oui-titled ${mode}`);
      const body = div(`oui-stack-column ${mode}`);
      el.append(body);
      return { el, body };
    });
    slot.node = node;
    const heading = this.card(`${key}:heading`, null, { type: "heading", heading: str(node.props.title), heading_style: "title" });
    const kids = this.children(Array.isArray(node.props.children) ? node.props.children : [], key, mode, formName);
    sync(slot.body!, [heading, ...kids]);
    return slot.el;
  }

  /** Form: an ha-card holding its fields. Fields inside write to this form's state. */
  private form(key: string, node: ElementNode, mode: Mode): HTMLElement {
    const slot = this.slot(key, `form:${mode}`, () => {
      const el = mode === "card" ? document.createElement("ha-card") : div("");
      el.className = `oui-form ${mode}`;
      el.setAttribute("role", "form");
      const body = div("oui-stack-column inline");
      el.append(body);
      return { el, body };
    });
    slot.node = node;
    const name = str(node.props.name);
    slot.el.setAttribute("aria-label", humanize(name));
    sync(slot.body!, this.children(Array.isArray(node.props.children) ? node.props.children : [], key, "inline", name));
    return slot.el;
  }

  // ── Native cards ──

  private card(key: string, node: ElementNode | null, config: Record<string, unknown>): HTMLElement {
    const sig = JSON.stringify(config);
    const kind = `card:${String(config.type)}`;
    const slot = this.slot(key, kind, () => ({ el: this.createCard(config), sig }));
    if (node) slot.node = node;
    if (slot.sig !== sig) {
      slot.sig = sig;
      this.stats.configured++;
      // An error card stays one whatever config it gets, so a card that failed is created again.
      let ok = slot.el.localName !== "hui-error-card";
      try {
        if (ok) (slot.el as CardElement).setConfig?.(config);
      } catch {
        ok = false;
      }
      if (!ok) {
        // HA cards throw on a config they reject; the helper then returns its error card.
        const fresh = this.createCard(config);
        slot.el.replaceWith(fresh);
        slot.el = fresh;
      }
    }
    (slot.el as CardElement).hass = this.env.hass;
    return slot.el;
  }

  /** A tile marked data-active while its entity is on, so a theme can light up active tiles. */
  private tile(key: string, node: ElementNode, entity: string): HTMLElement {
    const el = this.card(key, node, tileConfig(entity, !this.env.compact));
    const state = (this.env.hass as { states?: Record<string, { state?: string }> } | undefined)?.states?.[entity]?.state;
    el.toggleAttribute("data-active", isActive(state));
    return el;
  }

  private createCard(config: Record<string, unknown>): HTMLElement {
    const el = this.env.helpers.createCardElement(config);
    el.classList.add("oui-card");
    el.hass = this.env.hass;
    // A card that loaded late or failed asks its parent to rebuild it. Rebuild only that card:
    // let through, Lovelace would rebuild this whole OpenUI card and drop the stream.
    el.addEventListener("ll-rebuild", (event) => {
      event.stopPropagation();
      const slot = [...this.slots.values()].find((s) => s.el === el);
      if (!slot?.sig) return;
      const fresh = this.createCard(JSON.parse(slot.sig));
      el.replaceWith(fresh);
      slot.el = fresh;
    });
    return el;
  }

  /**
   * An entity id is drawn once it is complete: a well-formed id that exists, or any id once its
   * statement has finished (then the native card shows its own "entity not found" warning).
   */
  private ready(id: string, node: ElementNode): boolean {
    if (!/^[a-z_]+\.[a-z0-9_]+$/.test(id)) return false;
    const states = (this.env.hass as { states?: Record<string, unknown> } | undefined)?.states;
    return Boolean(states?.[id]) || !node.partial;
  }

  /** Where a card will land once its entity id has streamed in. */
  private placeholder(key: string): HTMLElement {
    return this.slot(key, "placeholder", () => ({ el: div("oui-skeleton small") })).el;
  }

  private text(key: string, text: string, variant: "body" | "heading", mode: Mode, node?: ElementNode): HTMLElement {
    if (mode === "card") {
      // The markdown and heading cards reject empty text: the first frames of `Text("` wait.
      if (!text.trim()) return this.placeholder(key);
      return variant === "heading"
        ? this.card(key, node ?? null, { type: "heading", heading: text, heading_style: "subtitle" })
        : this.card(key, node ?? null, { type: "markdown", content: escapeMarkdown(text), ...(this.env.compact ? { text_only: true } : {}) });
    }
    const slot = this.slot(key, `text:${variant}`, () => ({ el: div(`oui-text ${variant}`) }));
    if (node) slot.node = node;
    if (slot.el.textContent !== text) slot.el.textContent = text;
    return slot.el;
  }

  private table(key: string, node: ElementNode, columns: Column[], mode: Mode): HTMLElement {
    if (mode === "card") return this.card(key, node, { type: "markdown", content: gfmTable(columns) || " " });
    const slot = this.slot(key, "table", () => ({ el: document.createElement("table") }));
    slot.node = node;
    const sig = JSON.stringify(columns);
    if (slot.sig !== sig) {
      slot.sig = sig;
      slot.el.className = "oui-table";
      const rows = Math.max(0, ...columns.map((c) => c.data.length));
      const head = `<tr>${columns.map((c) => `<th>${escapeHtml(c.label)}</th>`).join("")}</tr>`;
      const body = Array.from({ length: rows }, (_, r) => `<tr>${columns.map((c) => `<td>${escapeHtml(cellText(c.data[r]))}</td>`).join("")}</tr>`).join("");
      slot.el.innerHTML = `<thead>${head}</thead><tbody>${body}</tbody>`;
    }
    return slot.el;
  }

  /** Metric: a themed element styled like HA's entity card (big value, secondary label). */
  private metric(key: string, node: ElementNode, mode: Mode): HTMLElement {
    const slot = this.slot(key, `metric:${mode}`, () => {
      const el = mode === "card" ? document.createElement("ha-card") : div("");
      el.className = `oui-metric ${mode}`;
      el.append(div("label"), div("value"));
      return { el };
    });
    slot.node = node;
    // Compact: the first Metric of the screen is its answer, drawn large.
    slot.el.classList.toggle("hero", Boolean(this.env.compact) && !this.heroDrawn);
    this.heroDrawn = true;
    const [label, value] = Array.from(slot.el.children) as HTMLElement[];
    const text = formatNumber(node.props.value);
    if (label.textContent !== str(node.props.label)) label.textContent = str(node.props.label);
    if (value.textContent !== text) value.textContent = text;
    return slot.el;
  }

  // ── Controls (HA elements when the frontend has them, themed fallbacks otherwise) ──

  private button(key: string, node: ElementNode, formName: string | undefined): HTMLElement {
    const slot = this.slot(key, "button", () => {
      const wrap = div("oui-button");
      const main = haElement("ha-button", "button");
      main.addEventListener("click", () => void this.press(slot, "action"));
      wrap.append(main);
      return { el: wrap };
    });
    slot.node = node;
    slot.formName = formName;
    const p = node.props;
    const main = slot.el.firstElementChild as HTMLElement & { disabled?: boolean };
    if (main.textContent !== str(p.label)) main.textContent = str(p.label);
    const secondary = p.variant === "secondary";
    // Compact: an outlined button vanishes on a wallpaper, a neutral filled one doesn't.
    main.setAttribute("appearance", secondary ? (this.env.compact ? "filled" : "outlined") : "accent");
    if (secondary && this.env.compact) main.setAttribute("variant", "neutral");
    else main.removeAttribute("variant");
    main.toggleAttribute("data-secondary", secondary);
    main.dataset.statement = node.statementId ?? "";
    main.disabled = Boolean(this.env.view?.isStreaming);
    // share: a second, quiet button that runs the share action.
    let share = slot.el.children[1] as (HTMLElement & { disabled?: boolean }) | undefined;
    if (p.share && !share) {
      share = haElement("ha-button", "button");
      share.setAttribute("appearance", "plain");
      share.addEventListener("click", () => void this.press(slot, "share"));
      slot.el.append(share);
    } else if (!p.share && share) {
      share.remove();
      share = undefined;
    }
    if (share) {
      share.textContent = shareLabel(p.share);
      share.disabled = main.disabled;
    }
    return slot.el;
  }

  private async press(slot: Slot, prop: "action" | "share"): Promise<void> {
    const view = this.env.view;
    const node = slot.node;
    if (!view || !node || view.isStreaming) return;
    const form = slot.formName;
    if (prop === "action" && form !== undefined && !this.validateForm(form)) return;
    const el = slot.el.firstElementChild as HTMLElement & { loading?: boolean };
    el.loading = true;
    try {
      await view.triggerAction(str(node.props.label), form, node.props[prop] as never);
    } finally {
      el.loading = false;
    }
  }

  private tag(key: string, node: ElementNode): HTMLElement {
    const slot = this.slot(key, "tag", () => ({ el: document.createElement("span") }));
    slot.node = node;
    const p = node.props;
    const text = node.typeName === "SelectItem" ? str(p.label) : str(p.text);
    slot.el.className = `oui-tag ${node.typeName === "Tag" ? str(p.color) || "gray" : "gray"}`;
    if (slot.el.textContent !== text) slot.el.textContent = text;
    return slot.el;
  }

  private field(node: ElementNode, formName: string | undefined) {
    const view = this.env.view!;
    const p = node.props;
    return resolveStateField(
      str(p.name),
      p.value,
      view.store,
      view.evaluationContext,
      (name) => view.getFieldValue(formName, name),
      (name, value) => view.setFieldValue(formName, undefined, name, value),
    );
  }

  /** A person typed or picked: bound `$variables` take the plain value, form fields record their type. */
  private write(slot: Slot, componentType: string, value: string): void {
    const view = this.env.view;
    if (!view || !slot.node) return;
    const field = this.field(slot.node, slot.formName);
    if (field.isReactive) field.setValue(value);
    else view.setFieldValue(slot.formName, componentType, str(slot.node.props.name), value);
    const errors = this.errors.get(slot.formName ?? "");
    if (errors?.delete(str(slot.node.props.name))) this.invalidate();
  }

  private input(key: string, node: ElementNode, formName: string | undefined): HTMLElement {
    const slot = this.slot(key, "input", () => {
      const wrap = div("oui-field");
      const el = haElement("ha-input", "input") as HTMLInputElement;
      el.addEventListener("input", () => this.write(slot, "input", el.value ?? ""));
      wrap.append(el, div("oui-error"));
      return { el: wrap };
    });
    slot.node = node;
    slot.formName = formName;
    const p = node.props;
    const el = slot.el.firstElementChild as HTMLInputElement;
    el.dataset.statement = node.statementId ?? "";
    const value = this.env.view ? str(this.field(node, formName).value) : str(p.value);
    if (el.value !== value) el.value = value;
    setAttr(el, "label", humanize(str(p.name)));
    setAttr(el, "placeholder", str(p.placeholder) || null);
    el.disabled = Boolean(this.env.view?.isStreaming);
    this.register(formName, node, () => (this.env.view ? this.field(node, formName).value : p.value));
    this.showError(slot, formName, str(p.name));
    return slot.el;
  }

  private select(key: string, node: ElementNode, formName: string | undefined): HTMLElement {
    const slot = this.slot(key, "select", () => {
      const wrap = div("oui-field");
      const el = haElement("ha-select", "select") as HTMLSelectElement;
      const pick = (value: string) => this.write(slot, "select", value);
      el.addEventListener("selected", (event) => pick(str((event as CustomEvent).detail?.value)));
      el.addEventListener("change", () => el.tagName === "SELECT" && pick(el.value));
      wrap.append(el, div("oui-error"));
      return { el: wrap };
    });
    slot.node = node;
    slot.formName = formName;
    const p = node.props;
    const el = slot.el.firstElementChild as HTMLSelectElement & { options: unknown };
    el.dataset.statement = node.statementId ?? "";
    const options = (Array.isArray(p.items) ? p.items : [])
      .filter(isElementNode)
      .map((item) => ({ value: str(item.props.value), label: str(item.props.label) || str(item.props.value) }));
    const sig = JSON.stringify(options);
    if (slot.sig !== sig) {
      slot.sig = sig;
      if (el.tagName === "SELECT") {
        el.replaceChildren(option("", ""), ...options.map((o) => option(o.label, o.value)));
      } else {
        (el as { options: unknown }).options = options;
      }
    }
    const value = this.env.view ? str(this.field(node, formName).value) : str(p.value);
    if (el.value !== value) el.value = value;
    setAttr(el, "label", humanize(str(p.name)));
    el.disabled = Boolean(this.env.view?.isStreaming);
    this.register(formName, node, () => (this.env.view ? this.field(node, formName).value : p.value));
    this.showError(slot, formName, str(p.name));
    return slot.el;
  }

  // ── Validation (spec section 5.4): a form submits only when every field passes ──

  private register(formName: string | undefined, node: ElementNode, value: () => unknown): void {
    if (formName === undefined) return;
    const list = this.fields.get(formName) ?? [];
    list.push({ name: str(node.props.name), rules: node.props.rules, value });
    this.fields.set(formName, list);
  }

  private validateForm(formName: string): boolean {
    const errors = new Map<string, string>();
    for (const field of this.fields.get(formName) ?? []) {
      if (!field.rules || typeof field.rules !== "object") continue;
      const error = validate(field.value(), parseStructuredRules(field.rules));
      if (error) errors.set(field.name, error);
    }
    this.errors.set(formName, errors);
    this.invalidate();
    return errors.size === 0;
  }

  private showError(slot: Slot, formName: string | undefined, name: string): void {
    const message = this.errors.get(formName ?? "")?.get(name) ?? "";
    const el = slot.el.firstElementChild as HTMLElement;
    const box = slot.el.lastElementChild as HTMLElement;
    el.toggleAttribute("invalid", Boolean(message));
    setAttr(el, "hint", message || null);
    if (box.textContent !== message) box.textContent = message;
  }

  private skeleton(): HTMLElement {
    const slot = this.slot("__skeleton", "skeleton", () => {
      const el = div("oui-skeleton");
      el.setAttribute("aria-hidden", "true");
      return { el };
    });
    return slot.el;
  }
}

// ── Mapping helpers ──

const INACTIVE = ["off", "closed", "locked", "idle", "standby", "paused", "unavailable", "unknown", "not_home"];

/** Whether an entity's state counts as on (lights on, covers open, climate running, media playing). */
export function isActive(state: string | undefined): boolean {
  return state !== undefined && !INACTIVE.includes(state);
}

/** Tile card for one entity, with the feature HA shows for its domain unless features are off. */
export function tileConfig(entity: string, features = true): Record<string, unknown> {
  const domain = entity.split(".")[0];
  const feature: Record<string, string> = {
    light: "light-brightness",
    climate: "target-temperature",
    cover: "cover-open-close",
    fan: "fan-speed",
  };
  const config: Record<string, unknown> = { type: "tile", entity };
  if (features && feature[domain]) {
    config.features = [{ type: feature[domain] }];
    config.features_position = "bottom";
  }
  return config;
}

function columnsOf(value: unknown): Column[] {
  return (Array.isArray(value) ? value : []).filter(isElementNode).map((col) => ({
    label: str(col.props.label),
    data: Array.isArray(col.props.data) ? col.props.data : [],
  }));
}

function shareLabel(share: unknown): string {
  const step = (share as { steps?: { type?: string; name?: string }[] } | null)?.steps?.[0];
  if (step?.type === "open_url") return "Open";
  if (step?.name === "CopyToClipboard") return "Copy";
  return "Share";
}

export function formatNumber(value: unknown): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return str(value);
  return value.toLocaleString(undefined, { maximumFractionDigits: Math.abs(value) < 10 ? 2 : 1 });
}

function div(className: string): HTMLDivElement {
  const el = document.createElement("div");
  if (className) el.className = className;
  return el;
}

/** The HA element when the frontend has defined it, else the plain element our CSS themes. */
function haElement(tag: string, fallback: string): HTMLElement {
  const el = document.createElement(customElements.get(tag) ? tag : fallback);
  el.classList.add(`oui-${fallback}`);
  if (fallback === "button") el.setAttribute("type", "button");
  return el;
}

function option(label: string, value: string): HTMLOptionElement {
  const el = document.createElement("option");
  el.value = value;
  el.textContent = label;
  return el;
}

function setAttr(el: Element, name: string, value: string | null): void {
  if (value === null) el.removeAttribute(name);
  else if (el.getAttribute(name) !== value) el.setAttribute(name, value);
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}

/** Make `parent`'s children exactly `els`, moving only what is out of place. */
export function sync(parent: HTMLElement, els: HTMLElement[]): void {
  els.forEach((el, index) => {
    const at = parent.children[index];
    if (at !== el) parent.insertBefore(el, at ?? null);
  });
  while (parent.children.length > els.length) parent.lastElementChild!.remove();
}
