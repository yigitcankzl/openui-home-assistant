/**
 * Draws an evaluated OpenUI tree inside a Home Assistant dashboard.
 *
 * Every frame walks the tree and keys each node by its path. A node whose key and kind match the
 * last frame keeps its element: native cards only get `setConfig` when their config changed, and
 * `hass` on every frame. Nothing is rebuilt, so a stream of frames only appends.
 *
 * While a program streams, every statement that is referenced but not arrived gets a placeholder
 * sized for what it will become, in the slot where it will land; a component that reads a Query
 * with no data yet shows a skeleton of its own size, never a "0" from the query's defaults.
 *
 * What each component becomes is in ./components.ts (the 82 of OpenUI's default library and the
 * Home Assistant cards). This file is the frame loop, the keyed diff, forms and placeholders.
 */
import { isElementNode, parseStructuredRules, resolveStateField, validate, type ElementNode } from "@openuidev/lang-core";
import type { RendererView } from "@openuidev/lang-core/runtime";
import { NOTHING_PENDING, type Pending } from "../runtime/session";
import { DRAW, CONTROLS, placeholderHeight } from "./components";
import { div, str, sync } from "./dom";
import { escapeMarkdown } from "./markdown";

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
  /** What is still to come (from Session.frame). Placeholders and query skeletons come from it. */
  pending?: Pending;
  /** Draw placeholders and query skeletons (on unless a host turns them off). */
  placeholders?: boolean;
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
  /** Placeholders and query skeletons on screen. */
  placeholders: number;
}

/** "card": a dashboard section, where each leaf is its own card. "inline": inside a card. */
export type Mode = "card" | "inline";

export interface Slot {
  kind: string;
  el: HTMLElement;
  /** Where children go, for containers. */
  body?: HTMLElement;
  /** Last config or prop signature, to skip no-op updates. */
  sig?: string;
  /** Latest node and form, read by event handlers attached once at creation. */
  node?: ElementNode;
  formName?: string;
  /** Local UI state that survives frames: the open tab, a carousel position. */
  ui?: Record<string, unknown>;
}

interface Field {
  name: string;
  rules: unknown;
  value: () => unknown;
}

/** A placeholder for a statement still to come, standing in the tree where it will land. */
const PENDING = "__pending";

export class TreeRenderer {
  private slots = new Map<string, Slot>();
  private next = new Map<string, Slot>();
  private stats: FrameStats = { elements: 0, created: 0, reused: 0, configured: 0, placeholders: 0 };
  env!: RenderEnv;
  private heroDrawn = false;
  private fields = new Map<string, Field[]>();
  /** Validation messages by form ("" for page level), then field name. */
  private errors = new Map<string, Map<string, string>>();
  /** Component types this renderer had no mapping for, in the last frame. */
  unknown: string[] = [];
  private toMeasure: [HTMLElement, string][] = [];
  private held = new Set<HTMLElement>();
  /** True while a FormControl draws its control (the control then has no label of its own). */
  labelled = false;

  constructor(
    readonly root: HTMLElement,
    /** Called when a control needs a new frame (a validation message appeared, a tab was picked). */
    readonly invalidate: () => void = () => {},
  ) {}

  get pending(): Pending {
    return this.env.placeholders === false ? NOTHING_PENDING : (this.env.pending ?? NOTHING_PENDING);
  }

  get streaming(): boolean {
    return Boolean(this.env.view?.isStreaming);
  }

  render(tree: ElementNode | null, env: RenderEnv): FrameStats {
    // Elements first drawn last frame have a layout now: their heights size later placeholders.
    for (const [el, kind] of this.toMeasure) if (el.isConnected && el.offsetHeight && !el.style.minHeight) LEARNED.set(kind, el.offsetHeight);
    this.toMeasure = [];
    if (!env.view?.isStreaming) {
      for (const el of this.held) el.style.minHeight = "";
      this.held.clear();
    }
    this.env = env;
    this.next = new Map();
    this.fields = new Map();
    this.unknown = [];
    this.heroDrawn = false;
    this.stats = { elements: 0, created: 0, reused: 0, configured: 0, placeholders: 0 };
    const els = tree ? this.children([tree], "", "card", undefined) : [];
    sync(this.root, els);
    this.slots = this.next;
    return { ...this.stats, elements: this.next.size };
  }

  /** The element drawn for a statement, for tests and the interaction runner. */
  find(statementId: string): HTMLElement | null {
    for (const slot of this.slots.values()) if (slot.node?.statementId === statementId && slot.kind !== "group") return slot.el;
    return null;
  }

  // ── Slots ──

  slot(key: string, kind: string, create: () => Omit<Slot, "kind">): Slot {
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
    // A placeholder is keyed by its statement's name, like the component that replaces it.
    const id = isElementNode(child) ? (child.typeName === PENDING ? str(child.props.name) || `~${index}` : (child.componentId ?? `${child.typeName}${index}`)) : `#${index}`;
    let key = `${parent}/${id}`;
    for (let n = 2; this.next.has(key); n++) key = `${parent}/${id}~${n}`;
    return key;
  }

  // ── Layout ──

  /**
   * A list prop's items, with a placeholder in the slot of each statement still to come. `owner`
   * and `prop` find the names written in the list (`Stack([a, b, c])`) so the evaluated items can
   * be lined up with them: lang-core leaves an unresolved reference out of the list (spec 4.5).
   */
  withPending(items: unknown[], owner: ElementNode | null, prop: string): unknown[] {
    const pending = this.pending;
    const names = owner?.componentId ? pending.slots.get(owner.componentId)?.[prop] : undefined;
    if (!names) return items;
    // While streaming, a statement may be there but still evaluate to nothing (`table = Card(`).
    const streaming = Boolean(this.env.view?.isStreaming);
    if (!streaming && !pending.waitingNames.size && !pending.dropped.size) return items;
    // Line the items up with the names. lang-core leaves out a statement not arrived yet, one dropped
    // because a required prop is still null (it gets a placeholder of its own type), and one that
    // reads a name still streaming (`answer = Me`).
    const idOf = (item: unknown) => (isElementNode(item) ? item.statementId : undefined);
    const later = new Set(names);
    const out: unknown[] = [];
    let k = 0;
    for (const name of names) {
      if (name) later.delete(name);
      const item = items[k];
      const id = idOf(item);
      const left =
        name && (pending.unresolved.has(name) || k >= items.length || (id !== name && (pending.dropped.has(name) || (id !== undefined && later.has(id)))));
      if (left) {
        // After the stream, a statement that never arrived is left out (spec 4.5), not awaited.
        if (streaming) out.push(pendingNode(name, "pending", pending.dropped.get(name)));
        continue;
      }
      k++;
      const empty = item == null || (Array.isArray(item) && item.length === 0);
      out.push(name && empty && pending.waitingNames.has(name) ? pendingNode(name, "query") : item);
    }
    // Anything the names did not account for stays, after them.
    out.push(...items.slice(k));
    return out;
  }

  /** Children of a container. In card mode, neighbouring controls share one ha-card. */
  children(items: unknown[], parent: string, mode: Mode, formName: string | undefined): HTMLElement[] {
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
      if (mode === "card" && isElementNode(item) && CONTROLS.has(item.typeName) && !this.isWaiting(item)) {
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

  /** The children in one of a node's list props, with placeholders. */
  kids(node: ElementNode, prop: string, key: string, mode: Mode, formName: string | undefined): HTMLElement[] {
    const value = node.props[prop];
    const items = Array.isArray(value) ? value : value == null ? [] : [value];
    return this.children(this.withPending(items, node, prop), key, mode, formName);
  }

  isWaiting(node: ElementNode): boolean {
    return Boolean(node.componentId && this.pending.waiting.has(node.componentId));
  }

  node(item: unknown, key: string, mode: Mode, formName: string | undefined): HTMLElement {
    if (!isElementNode(item)) return this.plainText(key, item, mode);
    if (item.typeName === PENDING) return this.placeholder(key, str(item.props.name), str(item.props.reason), mode, (item.props.type as string | undefined) || undefined);
    // A Metric draws itself with its value pending (its exact height); others hold a placeholder.
    if (this.isWaiting(item) && item.typeName !== "Metric") return this.placeholder(key, item.componentId ?? "", "query", mode, item.typeName);
    const draw = DRAW[item.typeName];
    if (!draw) {
      this.unknown.push(item.typeName);
      return this.card(key, item, { type: "markdown", content: `Unknown component **${escapeMarkdown(item.typeName)}**` });
    }
    const was = this.slots.get(key);
    const el = draw(this, key, item, mode, formName);
    // Arrived shorter than its placeholder: keep the placeholder's height until the stream ends, so
    // what is below does not move up mid-stream. The screen settles once, after the last chunk.
    if (this.env.view?.isStreaming && was?.kind === "placeholder" && was.el !== el && was.el.style.height) {
      el.style.minHeight = was.el.style.height;
      this.held.add(el);
    }
    const kind = heightKey(item.typeName, mode, Boolean(this.env.compact));
    if (!LEARNED.has(kind) && !el.classList.contains("oui-skeleton")) this.toMeasure.push([el, kind]);
    return el;
  }

  /** A bare string or number in a children list. */
  private plainText(key: string, value: unknown, mode: Mode): HTMLElement {
    const text = Array.isArray(value) ? value.map(str).join(", ") : typeof value === "object" ? JSON.stringify(value) : str(value);
    if (mode === "card") return text.trim() ? this.card(key, null, { type: "markdown", content: escapeMarkdown(text) }) : this.placeholder(key, "", "pending", mode);
    const slot = this.slot(key, "plain", () => ({ el: div("oui-text") }));
    if (slot.el.textContent !== text) slot.el.textContent = text;
    return slot.el;
  }

  /**
   * Where a statement will land, sized for what it will become (from its type once known, else
   * from its name), so the cards around it do not move when it arrives.
   */
  placeholder(key: string, name: string, reason: string, mode: Mode, typeName?: string): HTMLElement {
    this.stats.placeholders++;
    const slot = this.slot(key, "placeholder", () => {
      const el = div("oui-skeleton");
      el.setAttribute("aria-hidden", "true");
      return { el };
    });
    const learned = typeName ? LEARNED.get(heightKey(typeName, mode, Boolean(this.env.compact))) : undefined;
    const height = learned ?? placeholderHeight(typeName, name, mode, Boolean(this.env.compact));
    const style = `${height}px`;
    if (slot.el.style.height !== style) slot.el.style.height = style;
    slot.el.dataset.reason = reason;
    slot.el.dataset.name = name;
    slot.el.classList.toggle("inline", mode === "inline");
    return slot.el;
  }

  // ── Native cards ──

  card(key: string, node: ElementNode | null, config: Record<string, unknown>): HTMLElement {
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
  ready(id: string, node: ElementNode): boolean {
    if (!/^[a-z_]+\.[a-z0-9_]+$/.test(id)) return false;
    return Boolean(this.states()?.[id]) || !node.partial;
  }

  states(): Record<string, { state?: string; attributes?: Record<string, unknown> }> | undefined {
    return (this.env.hass as { states?: Record<string, { state?: string; attributes?: Record<string, unknown> }> } | undefined)?.states;
  }

  /** Compact: the first Metric of the screen is its answer, drawn large. */
  takeHero(): boolean {
    const hero = Boolean(this.env.compact) && !this.heroDrawn;
    this.heroDrawn = true;
    return hero;
  }

  // ── Actions ──

  /** A button was pressed: validate its form first, then run the action through lang-core. */
  async press(slot: Slot, action: unknown, label: string, control?: HTMLElement & { loading?: boolean }): Promise<void> {
    const view = this.env.view;
    if (!view || !slot.node || view.isStreaming) return;
    const form = slot.formName;
    if (form !== undefined && !this.validateForm(form)) return;
    if (control) control.loading = true;
    try {
      await view.triggerAction(label, form, (action ?? undefined) as never);
    } finally {
      if (control) control.loading = false;
    }
  }

  // ── Fields and validation (spec section 5.4): a form submits only when every field passes ──

  field(node: ElementNode, formName: string | undefined, prop = "value") {
    const view = this.env.view!;
    const p = node.props;
    return resolveStateField(
      str(p.name),
      p[prop],
      view.store,
      view.evaluationContext,
      (name) => view.getFieldValue(formName, name),
      (name, value) => view.setFieldValue(formName, undefined, name, value),
    );
  }

  /** The field's current value: its binding or form state, else the given default. */
  value(node: ElementNode, formName: string | undefined, fallback?: unknown): unknown {
    if (!this.env.view) return node.props.value ?? fallback;
    const value = this.field(node, formName).value;
    return value === undefined || value === null ? fallback : value;
  }

  /** A person typed or picked: bound `$variables` take the plain value, form fields record their type. */
  write(slot: Slot, componentType: string, value: unknown): void {
    const view = this.env.view;
    if (!view || !slot.node) return;
    const field = this.field(slot.node, slot.formName);
    if (field.isReactive) field.setValue(value);
    else view.setFieldValue(slot.formName, componentType, str(slot.node.props.name), value);
    const errors = this.errors.get(slot.formName ?? "");
    if (errors?.delete(str(slot.node.props.name))) this.invalidate();
  }

  /** Persist a default (defaultValue, defaultChecked) once the stream is done, unless the person set one. */
  applyDefault(node: ElementNode, formName: string | undefined, componentType: string, defaultValue: unknown): void {
    const view = this.env.view;
    if (!view || defaultValue === undefined || defaultValue === null) return;
    const name = str(node.props.name);
    view.applyDefault({ formName, componentType, name, existingValue: view.getFieldValue(formName, name), defaultValue });
  }

  register(formName: string | undefined, node: ElementNode, value: () => unknown): void {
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

  /** The validation message for a field, or "". */
  errorFor(formName: string | undefined, name: string): string {
    return this.errors.get(formName ?? "")?.get(name) ?? "";
  }
}

/** A stand-in node for something still to come. */
function pendingNode(name: string, reason: "pending" | "query", type?: string): ElementNode {
  return { type: "element", typeName: PENDING, props: { name, reason, type }, partial: true, hasDynamicProps: false } as unknown as ElementNode;
}

/** Heights of components as drawn on this page, by type, mode and look: a placeholder for a component
 *  of a known type takes the height the same type really had (else the table's estimate). */
const LEARNED = new Map<string, number>();
const heightKey = (typeName: string, mode: Mode, compact: boolean) => `${typeName}|${mode}|${compact ? "c" : ""}`;

export { isActive, tileConfig } from "./ha-cards";
export { formatNumber, sync } from "./dom";
