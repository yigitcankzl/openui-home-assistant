/**
 * What each component becomes in a Home Assistant dashboard.
 *
 * - The Home Assistant components (./ha-cards.ts) and the text blocks that stand alone in a
 *   dashboard column are Home Assistant's own cards: tile, thermostat, history-graph, markdown,
 *   heading, ...
 * - Controls use Home Assistant's elements when the frontend has them (ha-button, ha-input,
 *   ha-select, ha-switch, ha-checkbox, ha-radio, ha-alert, ha-icon) and themed fallbacks otherwise.
 * - Everything else of OpenUI's default library (charts, card blocks, tabs, steps, ...) is HTML
 *   and SVG inside ha-card surfaces, styled only with Home Assistant's theme variables (styles.ts),
 *   so light and dark themes both work.
 *
 * The conformance fixtures' library has a few components with the same names and other props
 * (Card(title, children), Text(text, variant), Tag(text, color), Form(name, children)); those are
 * told apart by their props and drawn too.
 */
import { isElementNode, type ElementNode } from "@openuidev/lang-core";
import type { Mode, Slot, TreeRenderer } from "./renderer";
import { cartesian, datasetsOf, pie, radar, radial, scatter, seriesOf, stackedBar } from "./charts";
import { div, el, escapeHtml, formatNumber, haElement, humanize, list, num, option, safeUrl, setAttr, setHtml, setText, str, sync } from "./dom";
import { HA_DRAW, HA_HEIGHT } from "./ha-cards";
import { categoryIcon, mdiIcon } from "./icons";
import { cellText, escapeMarkdown, gfmTable, type Column } from "./markdown";
import { markdown } from "./md";

export type Draw = (r: TreeRenderer, key: string, node: ElementNode, mode: Mode, form?: string) => HTMLElement;

/** Leaves that are controls, not cards. In a card layout, neighbours share one ha-card. */
export const CONTROLS = new Set([
  "Button", "Buttons", "IconButton", "Tag", "TagBlock", "Icon", "Label", "Input", "TextArea", "Select", "SelectItem", "DatePicker", "Slider",
  "CheckBoxGroup", "RadioGroup", "SwitchGroup", "Chips", "FormControl",
]);

const t = (value: unknown) => escapeHtml(str(value));
const props = (value: unknown): Record<string, unknown> => (isElementNode(value) ? value.props : ((value as Record<string, unknown>) ?? {}));
const has = (node: ElementNode, prop: string) => Object.prototype.hasOwnProperty.call(node.props, prop) && node.props[prop] !== undefined;

// ── Surfaces ──

/** An element that is a card in a dashboard column and a plain block inside a card. */
function surface(r: TreeRenderer, key: string, kind: string, node: ElementNode, mode: Mode, className: string, build?: (el: HTMLElement) => Partial<Slot>): Slot {
  const slot = r.slot(key, `${kind}:${mode}`, () => {
    const node = mode === "card" ? document.createElement("ha-card") : div();
    return { el: node, ...(build?.(node) ?? {}) };
  });
  slot.node = node;
  const cls = `${className} ${mode}`;
  if (slot.el.className !== cls) slot.el.className = cls;
  return slot;
}

/** A leaf drawn from markup: the markup is set only when it changed. */
function leaf(r: TreeRenderer, key: string, kind: string, node: ElementNode, mode: Mode, className: string, markup: string): HTMLElement {
  const slot = surface(r, key, kind, node, mode, className);
  setHtml(slot.el, markup);
  return slot.el;
}

/** A container: a surface whose body holds children. */
function box(r: TreeRenderer, key: string, kind: string, node: ElementNode, mode: Mode, className: string, children: HTMLElement[]): HTMLElement {
  const slot = surface(r, key, kind, node, mode, className);
  sync(slot.el, children);
  return slot.el;
}

const GAP: Record<string, string> = { none: "0px", xs: "4px", s: "8px", m: "12px", l: "16px", xl: "24px", "2xl": "32px" };
const ALIGN: Record<string, string> = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" };
const JUSTIFY: Record<string, string> = { start: "flex-start", center: "center", end: "flex-end", between: "space-between", around: "space-around", evenly: "space-evenly" };

function flex(target: HTMLElement, p: Record<string, unknown>): void {
  const style = target.style;
  const gap = GAP[str(p.gap)] ?? "";
  if (style.gap !== gap) style.gap = gap;
  const align = ALIGN[str(p.align)] ?? "";
  if (style.alignItems !== align) style.alignItems = align;
  const justify = JUSTIFY[str(p.justify)] ?? "";
  if (style.justifyContent !== justify) style.justifyContent = justify;
  target.classList.toggle("wrap", p.wrap === true);
}

// ── Layout ──

const Stack: Draw = (r, key, node, mode, form) => {
  // The direction is a class, not part of the kind: a stack whose "row" arrives late is kept.
  const slot = r.slot(key, `stack:${mode}`, () => ({ el: div() }));
  slot.node = node;
  const cls = `oui-stack-${node.props.direction === "row" ? "row" : "column"} ${mode}`;
  if (!slot.el.classList.contains(cls.split(" ")[0]) || !slot.el.classList.contains(mode)) slot.el.className = cls;
  flex(slot.el, node.props);
  sync(slot.el, r.kids(node, "children", key, mode, form));
  return slot.el;
};

/** Card: the fixture library's Card(title, children) is a heading card over its children. */
const Card: Draw = (r, key, node, mode, form) => {
  if (has(node, "title")) {
    const slot = r.slot(key, `titled:${mode}`, () => {
      const el = div(`oui-titled ${mode}`);
      const body = div(`oui-stack-column ${mode}`);
      el.append(body);
      return { el, body };
    });
    slot.node = node;
    const heading = mode === "card" ? r.card(`${key}:heading`, null, { type: "heading", heading: str(node.props.title), heading_style: "title" }) : headingEl(r, `${key}:heading`, str(node.props.title));
    sync(slot.body!, [heading, ...r.kids(node, "children", key, mode, form)]);
    return slot.el;
  }
  const variant = str(node.props.variant) || "card";
  const outer = mode === "card" && variant === "card" ? "card" : "inline";
  const slot = surface(r, key, "card", node, outer, `oui-card-box ${variant} oui-stack-${node.props.direction === "row" ? "row" : "column"}`);
  flex(slot.el, node.props);
  sync(slot.el, r.kids(node, "children", key, "inline", form));
  return slot.el;
};

function headingEl(r: TreeRenderer, key: string, text: string): HTMLElement {
  const slot = r.slot(key, "heading", () => ({ el: div("oui-heading") }));
  setText(slot.el, text);
  return slot.el;
}

const Tabs: Draw = (r, key, node, mode, form) => {
  const slot = surface(r, key, "tabs", node, mode, "oui-tabs", (el) => {
    const bar = div("oui-tabbar");
    bar.setAttribute("role", "tablist");
    const panel = div("oui-tabpanel");
    panel.setAttribute("role", "tabpanel");
    el.append(bar, panel);
    return { body: panel, ui: {} };
  });
  const items = list(node.props.items).filter(isElementNode);
  const values = items.map((item, i) => str(item.props.value) || String(i));
  const ui = slot.ui!;
  // While streaming the newest tab shows, until the person picks one.
  if (!ui.picked || !values.includes(str(ui.active))) ui.active = r.streaming ? values[values.length - 1] : (values.includes(str(ui.active)) ? ui.active : values[0]);
  const bar = slot.el.firstElementChild as HTMLElement;
  const buttons = items.map((item, i) => {
    const value = values[i];
    let button = bar.children[i] as HTMLButtonElement | undefined;
    if (!button) {
      button = el("button", "oui-tab");
      button.type = "button";
      button.setAttribute("role", "tab");
      button.addEventListener("click", () => {
        ui.active = button!.dataset.value;
        ui.picked = true;
        r.invalidate();
      });
    }
    button.dataset.value = value;
    setText(button, str(item.props.trigger) || value);
    button.setAttribute("aria-selected", String(value === ui.active));
    return button;
  });
  sync(bar, buttons);
  const active = items[values.indexOf(str(ui.active))];
  sync(slot.body!, active ? r.kids(active, "content", `${key}/${str(ui.active)}`, "inline", form) : []);
  return slot.el;
};

const TabItem: Draw = (r, key, node, mode, form) => box(r, key, "tabitem", node, mode, "oui-stack-column", r.kids(node, "content", key, "inline", form));

const Accordion: Draw = (r, key, node, mode, form) => {
  const slot = surface(r, key, "accordion", node, mode, "oui-accordion");
  sync(slot.el, list(node.props.items).filter(isElementNode).map((item, i) => AccordionItem(r, `${key}/${str(item.props.value) || i}`, item, "inline", form)));
  return slot.el;
};

const AccordionItem: Draw = (r, key, node, mode, form) => {
  const slot = r.slot(key, `accordionitem:${mode}`, () => {
    const details = el("details", "oui-details");
    const summary = el("summary");
    const body = div("oui-stack-column inline");
    details.append(summary, body);
    if (mode === "card") {
      const card = document.createElement("ha-card");
      card.className = "oui-accordion card";
      card.append(details);
      return { el: card, body };
    }
    return { el: details, body };
  });
  slot.node = node;
  const summary = slot.el.querySelector("summary")!;
  setText(summary, str(node.props.trigger) || str(node.props.value));
  sync(slot.body!, r.kids(node, "content", key, "inline", form));
  return slot.el;
};

const Steps: Draw = (r, key, node, mode) => {
  const items = list(node.props.items).map(props);
  return leaf(r, key, "steps", node, mode, "oui-steps", `<ol>${items.map((p, i) => `<li><span class="num">${i + 1}</span><div><div class="title">${t(p.title)}</div><div class="details">${markdown(str(p.details))}</div></div></li>`).join("")}</ol>`);
};

const StepsItem: Draw = (r, key, node, mode) => leaf(r, key, "stepsitem", node, mode, "oui-steps", `<ol><li><span class="num">•</span><div><div class="title">${t(node.props.title)}</div><div class="details">${markdown(str(node.props.details))}</div></div></li></ol>`);

const Carousel: Draw = (r, key, node, mode, form) => {
  const slot = surface(r, key, "carousel", node, mode, `oui-carousel ${str(node.props.variant) || "card"}`, (el) => {
    const track = div("oui-track");
    const prev = el.ownerDocument.createElement("button");
    const next = el.ownerDocument.createElement("button");
    prev.className = "oui-nav prev";
    next.className = "oui-nav next";
    prev.type = next.type = "button";
    prev.setAttribute("aria-label", "Previous");
    next.setAttribute("aria-label", "Next");
    prev.textContent = "‹";
    next.textContent = "›";
    prev.addEventListener("click", () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" }));
    el.append(track, prev, next);
    return { body: track };
  });
  const slides = list(node.props.children).map((slide, i) => {
    const s = r.slot(`${key}/slide${i}`, "slide", () => ({ el: div("oui-slide oui-stack-column inline") }));
    s.el.tabIndex = 0;
    sync(s.el, r.children(list(slide), `${key}/slide${i}`, "inline", form));
    return s.el;
  });
  sync(slot.body!, slides);
  return slot.el;
};

const Separator: Draw = (r, key, node) => {
  const slot = r.slot(key, "separator", () => ({ el: div() }));
  slot.node = node;
  const vertical = node.props.orientation === "vertical";
  slot.el.className = `oui-separator ${vertical ? "vertical" : "horizontal"}`;
  if (node.props.decorative) {
    slot.el.removeAttribute("role");
    slot.el.setAttribute("aria-hidden", "true");
  } else {
    slot.el.setAttribute("role", "separator");
    slot.el.setAttribute("aria-orientation", vertical ? "vertical" : "horizontal");
    slot.el.removeAttribute("aria-hidden");
  }
  return slot.el;
};

/** Modal: a native <dialog>, open while its bound boolean is true; closing writes false back. */
const Modal: Draw = (r, key, node, _mode, form) => {
  const slot = r.slot(key, "modal", () => {
    const dialog = el("dialog", "oui-modal");
    const head = div("oui-modal-head");
    const title = div("oui-heading");
    const close = el("button", "oui-icon-button");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.textContent = "✕";
    head.append(title, close);
    const body = div("oui-stack-column inline");
    dialog.append(head, body);
    const shut = () => {
      if (slot.node && r.env.view) r.field(slot.node, slot.formName, "open").setValue(false);
      r.invalidate();
    };
    close.addEventListener("click", () => {
      (dialog as HTMLDialogElement).close?.();
      shut();
    });
    dialog.addEventListener("cancel", shut);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close.click();
    });
    return { el: dialog, body };
  });
  slot.node = node;
  slot.formName = form;
  const dialog = slot.el as HTMLDialogElement;
  dialog.dataset.size = str(node.props.size) || "md";
  setText(dialog.querySelector(".oui-heading")!, str(node.props.title));
  const open = r.env.view ? Boolean(r.field(node, form, "open").value) : Boolean(node.props.open);
  if (open && !dialog.open) {
    if (dialog.isConnected && dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
    queueMicrotask(() => {
      if (dialog.isConnected && !dialog.open) dialog.showModal?.();
    });
  } else if (!open && dialog.open) dialog.close?.();
  if (!open) dialog.removeAttribute("open");
  sync(slot.body!, open ? r.kids(node, "children", key, "inline", form) : []);
  return slot.el;
};

// ── Content ──

const CardHeader: Draw = (r, key, node, mode) => {
  if (mode === "card" && !node.props.subtitle && str(node.props.title).trim()) return r.card(key, node, { type: "heading", heading: str(node.props.title), heading_style: "title" });
  return leaf(r, key, "cardheader", node, mode, "oui-card-header", `<div class="title">${t(node.props.title)}</div>${node.props.subtitle ? `<div class="subtitle">${t(node.props.subtitle)}</div>` : ""}`);
};

/** Text that stands alone in a dashboard column is Home Assistant's markdown card. */
function textBlock(r: TreeRenderer, key: string, node: ElementNode, mode: Mode, md: string, size: string, escape: boolean): HTMLElement {
  if (mode === "card" && (size === "" || size === "default")) {
    if (!md.trim()) return r.placeholder(key, node.componentId ?? "", "pending", mode, node.typeName);
    return r.card(key, node, { type: "markdown", content: escape ? escapeMarkdown(md) : md, ...(r.env.compact ? { text_only: true } : {}) });
  }
  return leaf(r, key, "textblock", node, mode, `oui-text oui-md ${size || "default"}`, escape ? `<p>${t(md)}</p>` : markdown(md));
}

const TextContent: Draw = (r, key, node, mode) => textBlock(r, key, node, mode, str(node.props.text), str(node.props.size), false);

const MarkDownRenderer: Draw = (r, key, node, mode) => {
  const variant = str(node.props.variant) || "clear";
  const md = str(node.props.textMarkdown);
  if (mode === "card" && variant !== "sunk") return textBlock(r, key, node, mode, md, "", false);
  return leaf(r, key, "markdown", node, mode, `oui-md oui-variant-${variant}`, markdown(md));
};

const ALERT: Record<string, string> = { info: "info", warning: "warning", error: "error", danger: "error", success: "success", neutral: "info" };

/** Callout: ha-alert. A bound `visible` hides it, and like upstream it dismisses itself after 3 s. */
const Callout: Draw = (r, key, node, _mode, form) => {
  const slot = r.slot(key, "callout", () => {
    const alert = haElement("ha-alert", "div");
    return { el: alert, ui: {} };
  });
  slot.node = node;
  const p = node.props;
  const variant = str(p.variant) || "info";
  const alert = slot.el;
  setAttr(alert, "alert-type", ALERT[variant] ?? "info");
  alert.dataset.variant = variant;
  if (alert.localName === "ha-alert") {
    setAttr(alert, "title", str(p.title) || null);
    setText(alert, str(p.description));
  } else {
    setHtml(alert, `<div class="title">${t(p.title)}</div><div>${markdown(str(p.description))}</div>`);
  }
  const bound = has(node, "visible") && r.env.view ? r.field(node, form, "visible") : null;
  const visible = bound ? bound.value !== false : p.visible !== false;
  alert.hidden = !visible;
  const ui = slot.ui!;
  if (bound?.isReactive && bound.value === true && !ui.timer && !r.streaming) {
    ui.timer = setTimeout(() => {
      ui.timer = undefined;
      if (slot.node) r.field(slot.node, form, "visible").setValue(false);
      r.invalidate();
    }, 3000);
  }
  return alert;
};

const TextCallout: Draw = (r, key, node, mode) =>
  leaf(r, key, "textcallout", node, mode, `oui-text-callout ${str(node.props.variant) || "neutral"}`, `${node.props.title ? `<div class="title">${t(node.props.title)}</div>` : ""}${node.props.description ? `<div class="oui-md">${markdown(str(node.props.description))}</div>` : ""}`);

function image(src: unknown, alt: unknown, className: string): string {
  const url = safeUrl(src);
  if (!url) return `<div class="${className} oui-image-missing" role="img" aria-label="${t(alt)}"><span>${t(alt) || "Image"}</span></div>`;
  return `<img class="${className}" src="${escapeHtml(url)}" alt="${t(alt)}" loading="lazy">`;
}

const Image: Draw = (r, key, node, mode) => leaf(r, key, "image", node, mode, "oui-image-box", image(node.props.src, node.props.alt, "oui-image"));
const ImageBlock: Draw = (r, key, node, mode) => leaf(r, key, "imageblock", node, mode, "oui-image-box block", image(node.props.src, node.props.alt, "oui-image wide"));

const ImageGallery: Draw = (r, key, node, mode) => {
  const slot = surface(r, key, "gallery", node, mode, "oui-gallery", (el) => {
    el.addEventListener("click", (event) => {
      const img = (event.target as HTMLElement).closest("img");
      if (!img) return;
      const dialog = el.querySelector("dialog") as HTMLDialogElement | null;
      if (!dialog) return;
      dialog.querySelector("img")!.setAttribute("src", img.getAttribute("src") ?? "");
      dialog.querySelector(".details")!.textContent = img.dataset.details ?? "";
      dialog.showModal?.();
    });
    return {};
  });
  const images = list(node.props.images).map((i) => props(i));
  setHtml(
    slot.el,
    `<div class="grid">${images.map((i) => image(i.src, i.alt, "oui-image thumb").replace("<img ", `<img data-details="${t(i.details)}" `)).join("")}</div><dialog class="oui-modal" onclick="this.close()"><img alt=""><div class="details"></div></dialog>`,
  );
  return slot.el;
};

const CodeBlock: Draw = (r, key, node, mode) => {
  const slot = surface(r, key, "code", node, mode, "oui-code", (el) => {
    const head = div("oui-code-head");
    const lang = el.ownerDocument.createElement("span");
    const copy = el.ownerDocument.createElement("button");
    copy.type = "button";
    copy.className = "oui-link-button";
    copy.textContent = "Copy";
    copy.addEventListener("click", () => void navigator.clipboard?.writeText(slot.node ? str(slot.node.props.codeString) : ""));
    head.append(lang, copy);
    const pre = el.ownerDocument.createElement("pre");
    pre.append(el.ownerDocument.createElement("code"));
    el.append(head, pre);
    return {};
  });
  setText(slot.el.querySelector(".oui-code-head span")!, str(node.props.language));
  setText(slot.el.querySelector("code")!, str(node.props.codeString));
  return slot.el;
};

const InlineHeader: Draw = (r, key, node, mode) =>
  leaf(r, key, "inlineheader", node, mode, "oui-inline-header", `<div class="title">${t(node.props.heading)}</div>${node.props.description ? `<div class="subtitle">${t(node.props.description)}</div>` : ""}`);

// ── Tables ──

function columnsOf(value: unknown): (Column & { type: string })[] {
  return list(value).filter(isElementNode).map((col) => ({ label: str(col.props.label), data: list(col.props.data), type: str(col.props.type) }));
}

const Table: Draw = (r, key, node, mode) => {
  const columns = has(node, "columns") ? columnsOf(node.props.columns) : columnsOf([node]);
  const components = columns.some((c) => c.data.some(isElementNode));
  // A table of plain values in a dashboard column is Home Assistant's markdown card.
  if (mode === "card" && !components) return r.card(key, node, { type: "markdown", content: gfmTable(columns) || " " });
  const slot = surface(r, key, "table", node, mode, "oui-table-box", (el) => {
    const table = el.ownerDocument.createElement("table");
    table.className = "oui-table";
    el.append(table);
    return {};
  });
  const table = slot.el.firstElementChild as HTMLTableElement;
  const rows = Math.max(0, ...columns.map((c) => c.data.length));
  if (!components) {
    setHtml(
      table,
      `<thead><tr>${columns.map((c) => `<th class="${c.type}">${t(c.label)}</th>`).join("")}</tr></thead><tbody>${Array.from({ length: rows }, (_, i) => `<tr>${columns.map((c) => `<td class="${c.type}">${t(cellText(c.data[i]))}</td>`).join("")}</tr>`).join("")}</tbody>`,
    );
    return slot.el;
  }
  // Cells that are components (Tag, Button) are drawn as components.
  setHtml(table, `<thead><tr>${columns.map((c) => `<th class="${c.type}">${t(c.label)}</th>`).join("")}</tr></thead><tbody></tbody>`);
  const body = table.tBodies[0];
  const trs = Array.from({ length: rows }, (_, i) => {
    const tr = r.slot(`${key}/row${i}`, "tr", () => ({ el: el("tr") })).el;
    sync(
      tr,
      columns.map((c, j) => {
        const td = r.slot(`${key}/row${i}/c${j}`, "td", () => ({ el: el("td") })).el;
        td.className = c.type;
        const cell = c.data[i];
        sync(td, isElementNode(cell) ? [r.node(cell, `${key}/row${i}/c${j}/v`, "inline", undefined)] : []);
        if (!isElementNode(cell)) setText(td, cellText(cell));
        return td;
      }),
    );
    return tr;
  });
  sync(body, trs);
  return slot.el;
};

/** EditableTable: inputs per cell, a changed-cell count, Reset and Save Changes (writes the field). */
const EditableTable: Draw = (r, key, node, mode, form) => {
  const slot = surface(r, key, "editable", node, mode, "oui-table-box oui-editable", (el) => {
    const table = el.ownerDocument.createElement("table");
    table.className = "oui-table";
    const foot = div("oui-editable-foot");
    el.append(table, foot);
    return { ui: { edits: {} as Record<string, string> } };
  });
  slot.formName = form;
  const p = node.props;
  const columns = list(p.columns).map(props);
  const data = list(p.data).map(props);
  const edits = slot.ui!.edits as Record<string, string>;
  const table = slot.el.querySelector("table")!;
  const sig = JSON.stringify([columns, data]);
  if (slot.sig !== sig) {
    slot.sig = sig;
    table.replaceChildren();
    const head = table.createTHead().insertRow();
    columns.forEach((c) => {
      const th = document.createElement("th");
      th.textContent = str(c.header) || str(c.key);
      if (c.width) th.style.width = `${num(c.width, 0)}px`;
      head.append(th);
    });
    const tbody = table.createTBody();
    data.forEach((row) => {
      const tr = tbody.insertRow();
      list(row.values).forEach((value, j) => {
        const c = columns[j] ?? {};
        const td = tr.insertCell();
        const id = `${str(row.id)}:${j}`;
        let input: HTMLInputElement | HTMLSelectElement;
        if (c.type === "select") {
          input = document.createElement("select");
          input.append(...list(c.options).map(props).map((o) => option(str(o.label), str(o.value))));
        } else {
          input = document.createElement("input");
          input.type = c.type === "number" ? "number" : c.type === "date-single" ? "date" : c.type === "url" ? "url" : "text";
        }
        input.className = "oui-cell";
        input.value = edits[id] ?? str(value);
        input.addEventListener("input", () => {
          edits[id] = input.value;
          r.invalidate();
        });
        input.addEventListener("change", () => {
          edits[id] = input.value;
          r.invalidate();
        });
        td.append(input);
      });
    });
  }
  const changed = data.reduce((n, row) => n + list(row.values).filter((v, j) => edits[`${str(row.id)}:${j}`] !== undefined && edits[`${str(row.id)}:${j}`] !== str(v)).length, 0);
  const foot = slot.el.querySelector(".oui-editable-foot")! as HTMLElement & { __built?: boolean };
  if (!foot.__built) {
    foot.__built = true;
    const count = el("span", "count");
    const reset = haElement("ha-button", "button");
    reset.setAttribute("appearance", "plain");
    reset.textContent = "Reset";
    reset.addEventListener("click", () => {
      for (const k of Object.keys(edits)) delete edits[k];
      slot.sig = undefined;
      r.invalidate();
    });
    const save = haElement("ha-button", "button");
    save.textContent = "Save Changes";
    save.addEventListener("click", () => {
      const n = slot.node!;
      const rows = list(n.props.data).map(props).map((row) => ({ id: str(row.id), values: list(row.values).map((v, j) => edits[`${str(row.id)}:${j}`] ?? v) }));
      r.env.view?.setFieldValue(slot.formName, "EditableTable", str(n.props.name), rows);
      void r.press(slot, undefined, "Save Changes", save);
    });
    foot.append(count, reset, save);
  }
  setText(foot.querySelector(".count")!, changed ? `${changed} changed` : "");
  for (const b of foot.querySelectorAll<HTMLElement & { disabled?: boolean }>(".oui-button")) b.disabled = r.streaming || !changed;
  return slot.el;
};

// ── Charts ──

const chart =
  (kind: "bar" | "line" | "area" | "hbar"): Draw =>
  (r, key, node, mode) =>
    leaf(r, key, "chart", node, mode, "oui-chart-box", cartesian(kind, node.props.labels, seriesOf(node.props.series), node.props));

const summary = (text: string) => `<div class="oui-summary">${text}</div>`;

// ── Forms ──

/** The fixture library's Form(name, children); the default library's Form(name, buttons, fields). */
const Form: Draw = (r, key, node, mode) => {
  const slot = r.slot(key, `form:${mode}`, () => {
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
  const children = has(node, "children")
    ? r.kids(node, "children", key, "inline", name)
    : [...r.kids(node, "fields", `${key}/fields`, "inline", name), ...r.kids(node, "buttons", `${key}/buttons`, "inline", name)];
  sync(slot.body!, children);
  return slot.el;
};

const FormControl: Draw = (r, key, node, _mode, form) => {
  const slot = r.slot(key, "formcontrol", () => {
    const wrap = div("oui-form-control");
    const label = el("label", "oui-label");
    const body = div("oui-control-body");
    const hint = div("oui-hint");
    wrap.append(label, body, hint);
    return { el: wrap, body };
  });
  slot.node = node;
  const input = node.props.input;
  const required = isElementNode(input) && Boolean((input.props.rules as { required?: boolean } | undefined)?.required);
  const label = slot.el.firstElementChild as HTMLElement;
  setText(label, `${str(node.props.label)}${required ? " *" : ""}`);
  setText(slot.el.lastElementChild!, str(node.props.hint));
  // Drawn under this FormControl's label, the control shows no floating label of its own.
  r.labelled = true;
  const drawn = isElementNode(input) ? [r.node(input, `${key}/input`, "inline", form)] : [];
  r.labelled = false;
  sync(slot.body!, drawn);
  // The label names the control for assistive technology.
  const control = slot.body!.querySelector<HTMLElement>("input, textarea, select, ha-input, ha-select, ha-textarea");
  if (control && !control.closest(".oui-choices")) setAttr(control, "aria-label", str(node.props.label));
  return slot.el;
};

const Label: Draw = (r, key, node) => {
  const slot = r.slot(key, "label", () => ({ el: el("label", "oui-label") }));
  slot.node = node;
  setText(slot.el, str(node.props.text));
  return slot.el;
};

/** A field wrapper: the control, then its validation message. */
function fieldSlot(r: TreeRenderer, key: string, kind: string, node: ElementNode, form: string | undefined, make: (slot: () => Slot) => HTMLElement): Slot {
  const slot: Slot = r.slot(key, kind, () => {
    const wrap = div("oui-field");
    wrap.append(make(() => slot), div("oui-error"));
    return { el: wrap, ui: {} };
  });
  slot.node = node;
  slot.formName = form;
  return slot;
}

function showError(r: TreeRenderer, slot: Slot, form: string | undefined, name: string): void {
  const message = r.errorFor(form, name);
  const control = slot.el.firstElementChild as HTMLElement;
  const box = slot.el.lastElementChild as HTMLElement;
  control.toggleAttribute("invalid", Boolean(message));
  setAttr(control, "hint", message || null);
  setText(box, message);
}

const Input: Draw = (r, key, node, _mode, form) => {
  const slot = fieldSlot(r, key, "input", node, form, (get) => {
    const input = haElement("ha-input", "input") as HTMLInputElement;
    input.addEventListener("input", () => r.write(get(), "input", input.value ?? ""));
    return input;
  });
  const p = node.props;
  const input = slot.el.firstElementChild as HTMLInputElement;
  input.dataset.statement = node.statementId ?? "";
  const value = str(r.value(node, form, ""));
  if (input.value !== value) input.value = value;
  setAttr(input, "label", has(node, "type") || r.labelled ? null : humanize(str(p.name)));
  setAttr(input, "placeholder", str(p.placeholder) || null);
  setAttr(input, "type", ["email", "password", "number", "url"].includes(str(p.type)) ? str(p.type) : null);
  (input as { disabled: boolean }).disabled = r.streaming;
  r.register(form, node, () => r.value(node, form));
  showError(r, slot, form, str(p.name));
  return slot.el;
};

const TextArea: Draw = (r, key, node, _mode, form) => {
  const slot = fieldSlot(r, key, "textarea", node, form, (get) => {
    const area = haElement("ha-textarea", "textarea") as HTMLTextAreaElement;
    area.addEventListener("input", () => r.write(get(), "textarea", area.value ?? ""));
    return area;
  });
  const p = node.props;
  const area = slot.el.firstElementChild as HTMLTextAreaElement;
  area.dataset.statement = node.statementId ?? "";
  const value = str(r.value(node, form, ""));
  if (area.value !== value) area.value = value;
  setAttr(area, "placeholder", str(p.placeholder) || null);
  setAttr(area, "rows", String(num(p.rows, 3)));
  area.disabled = r.streaming;
  r.register(form, node, () => r.value(node, form));
  showError(r, slot, form, str(p.name));
  return slot.el;
};

const Select: Draw = (r, key, node, _mode, form) => {
  const slot = fieldSlot(r, key, "select", node, form, (get) => {
    const select = haElement("ha-select", "select") as HTMLSelectElement;
    const pick = (value: string) => r.write(get(), "select", value);
    select.addEventListener("selected", (event) => pick(str((event as CustomEvent).detail?.value)));
    select.addEventListener("change", () => select.tagName === "SELECT" && pick(select.value));
    return select;
  });
  const p = node.props;
  const select = slot.el.firstElementChild as HTMLSelectElement & { options: unknown };
  select.dataset.statement = node.statementId ?? "";
  const options = list(p.items)
    .filter(isElementNode)
    .map((item) => ({ value: str(item.props.value), label: str(item.props.label) || str(item.props.value) }));
  const sig = JSON.stringify([options, p.placeholder]);
  if (slot.sig !== sig) {
    slot.sig = sig;
    if (select.tagName === "SELECT") select.replaceChildren(option(str(p.placeholder), ""), ...options.map((o) => option(o.label, o.value)));
    else (select as { options: unknown }).options = options;
  }
  const value = str(r.value(node, form, ""));
  if (select.value !== value) select.value = value;
  setAttr(select, "label", r.labelled ? null : humanize(str(p.name)));
  select.disabled = r.streaming;
  r.register(form, node, () => r.value(node, form));
  showError(r, slot, form, str(p.name));
  return slot.el;
};

const SelectItem: Draw = (r, key, node) => tag(r, key, node, str(node.props.label) || str(node.props.value), "neutral", undefined, "md");

const DatePicker: Draw = (r, key, node, _mode, form) => {
  const range = node.props.mode === "range";
  const slot = fieldSlot(r, key, `date:${range}`, node, form, (get) => {
    const wrap = div("oui-date");
    const make = (part: string) => {
      const input = document.createElement("input");
      input.type = "date";
      input.className = "oui-input";
      input.dataset.part = part;
      input.addEventListener("change", () => {
        const inputs = wrap.querySelectorAll("input");
        r.write(get(), "datepicker", range ? { from: inputs[0].value, to: inputs[1].value } : input.value);
      });
      return input;
    };
    wrap.append(make("from"));
    if (range) wrap.append(make("to"));
    return wrap;
  });
  const value = r.value(node, form, range ? {} : "");
  const inputs = slot.el.querySelectorAll("input");
  const parts = range ? [str((value as { from?: string }).from), str((value as { to?: string }).to)] : [str(value)];
  inputs.forEach((input, i) => {
    if (input.value !== parts[i]) input.value = parts[i] ?? "";
    input.disabled = r.streaming;
  });
  r.register(form, node, () => r.value(node, form));
  showError(r, slot, form, str(node.props.name));
  return slot.el;
};

const Slider: Draw = (r, key, node, _mode, form) => {
  const p = node.props;
  const defaults = list(p.defaultValue).map((v) => num(v, num(p.min, 0)));
  const count = Math.max(1, Math.min(2, defaults.length || list(p.value).length || 1));
  const slot = fieldSlot(r, key, `slider:${count}`, node, form, (get) => {
    const wrap = div("oui-slider");
    const head = div("oui-slider-head");
    head.append(el("span", "name"), el("span", "readout"));
    wrap.append(head);
    for (let i = 0; i < count; i++) {
      const range = document.createElement("input");
      range.type = "range";
      range.className = "oui-range";
      range.addEventListener("input", () => {
        const values = [...wrap.querySelectorAll<HTMLInputElement>("input")].map((input) => Number(input.value));
        r.write(get(), "slider", count === 2 ? [Math.min(...values), Math.max(...values)] : values);
      });
      wrap.append(range);
    }
    return wrap;
  });
  r.applyDefault(node, form, "slider", defaults.length ? defaults : undefined);
  const values = list(r.value(node, form, defaults.length ? defaults : [num(p.min, 0)])).map((v) => num(v, num(p.min, 0)));
  const step = p.variant === "discrete" ? num(p.step, 1) : num(p.step, (num(p.max, 100) - num(p.min, 0)) / 100);
  slot.el.querySelectorAll<HTMLInputElement>("input").forEach((input, i) => {
    input.min = String(num(p.min, 0));
    input.max = String(num(p.max, 100));
    input.step = String(step || "any");
    const v = String(values[i] ?? values[0] ?? num(p.min, 0));
    if (input.value !== v) input.value = v;
    input.disabled = r.streaming;
    setAttr(input, "aria-label", `${str(p.label) || humanize(str(p.name))}${count === 2 ? (i ? " to" : " from") : ""}`);
  });
  setText(slot.el.querySelector(".name")!, str(p.label) || humanize(str(p.name)));
  setText(slot.el.querySelector(".readout")!, values.slice(0, count).map(formatNumber).join(" – "));
  r.register(form, node, () => r.value(node, form));
  showError(r, slot, form, str(p.name));
  return slot.el;
};

/** A group of checkboxes, radios or switches: one element per item, values by item. */
function choiceGroup(r: TreeRenderer, key: string, node: ElementNode, form: string | undefined, kind: "checkbox" | "radio" | "switch"): HTMLElement {
  const p = node.props;
  const items = list(p.items).map(props);
  const slot = fieldSlot(r, key, `group:${kind}`, node, form, () => div("oui-choices"));
  const box = slot.el.firstElementChild as HTMLElement;
  setAttr(box, "class", `oui-choices ${kind} ${str(p.variant) || "clear"}`);
  // Defaults: defaultChecked per item (checkbox, switch) or defaultValue (radio).
  const seeded = kind === "radio" ? p.defaultValue : Object.fromEntries(items.filter((i) => i.defaultChecked !== undefined).map((i) => [str(i.name), Boolean(i.defaultChecked)]));
  r.applyDefault(node, form, kind === "radio" ? "radiogroup" : kind === "switch" ? "switchgroup" : "checkboxgroup", kind === "radio" ? seeded : Object.keys(seeded as object).length ? seeded : undefined);
  const value = r.value(node, form, kind === "radio" ? "" : {});
  const rows = items.map((item, i) => {
    const id = kind === "radio" ? str(item.value) : str(item.name);
    const row = r.slot(`${key}/i${i}`, `choice:${kind}`, () => {
      const label = el("label", "oui-choice");
      const control = haElement(kind === "switch" ? "ha-switch" : kind === "radio" ? "ha-radio" : "ha-checkbox", "input") as HTMLInputElement;
      if (control.localName === "input") control.type = kind === "radio" ? "radio" : "checkbox";
      if (kind === "switch") control.classList.add("switch");
      const text = div("oui-choice-text");
      text.append(div("title"), div("description"));
      label.append(control, text);
      control.addEventListener("change", () => {
        const current = r.value(slot.node!, slot.formName, kind === "radio" ? "" : {});
        const itemId = control.dataset.item ?? "";
        if (kind === "radio") r.write(slot, "radiogroup", itemId);
        else r.write(slot, kind === "switch" ? "switchgroup" : "checkboxgroup", { ...(current as object), [itemId]: Boolean(control.checked) });
      });
      return { el: label };
    });
    const control = row.el.firstElementChild as HTMLInputElement;
    control.dataset.item = id;
    const checked = kind === "radio" ? str(value) === id : Boolean((value as Record<string, unknown>)?.[id]);
    if (control.checked !== checked) control.checked = checked;
    control.disabled = r.streaming;
    setText(row.el.querySelector(".title")!, str(item.label));
    setText(row.el.querySelector(".description")!, str(item.description));
    return row.el;
  });
  sync(box, rows);
  r.register(form, node, () => {
    const v = r.value(node, form);
    // A required group needs at least one item on.
    return kind === "radio" ? v : Object.values((v as Record<string, boolean>) ?? {}).some(Boolean) ? v : "";
  });
  showError(r, slot, form, str(p.name));
  return slot.el;
}

const CheckBoxGroup: Draw = (r, key, node, _mode, form) => choiceGroup(r, key, node, form, "checkbox");
const RadioGroup: Draw = (r, key, node, _mode, form) => choiceGroup(r, key, node, form, "radio");
const SwitchGroup: Draw = (r, key, node, _mode, form) => choiceGroup(r, key, node, form, "switch");

/** Chips and OptionCards: toggle buttons, one or many selected. */
function selectable(r: TreeRenderer, key: string, node: ElementNode, form: string | undefined, kind: "chips" | "cards"): HTMLElement {
  const p = node.props;
  const multiple = p.type === "multiple";
  const items = list(p.items).filter(isElementNode);
  const slot = fieldSlot(r, key, `${kind}:${multiple}`, node, form, () => div(kind === "chips" ? "oui-chips" : "oui-option-cards"));
  r.applyDefault(node, form, kind, p.defaultValue ?? undefined);
  const value = r.value(node, form, multiple ? [] : "");
  const selected = new Set(list(value).map(str));
  const box = slot.el.firstElementChild as HTMLElement;
  const buttons = items.map((item, i) => {
    const b = r.slot(`${key}/i${i}`, `${kind}-item`, () => {
      const button = el("button", kind === "chips" ? "oui-chip" : "oui-option-card");
      button.type = "button";
      button.addEventListener("click", () => {
        const id = button.dataset.value ?? "";
        const current = new Set(list(r.value(slot.node!, slot.formName, multiple ? [] : "")).map(str));
        if (multiple) {
          if (current.has(id)) current.delete(id);
          else current.add(id);
          r.write(slot, kind, [...current]);
        } else r.write(slot, kind, current.has(id) ? "" : id);
      });
      return { el: button };
    });
    const ip = item.props;
    const button = b.el as HTMLButtonElement;
    button.dataset.value = str(ip.value);
    button.setAttribute("aria-pressed", String(selected.has(str(ip.value))));
    button.disabled = r.streaming || ip.disabled === true;
    const icon = kind === "chips" ? ip.icon : ip.topContent;
    const top = isElementNode(icon) ? (icon.typeName === "Image" ? image(icon.props.src, icon.props.alt, "oui-option-image") : iconHtml(icon.props.name, icon.props.category)) : "";
    setHtml(button, kind === "chips" ? `${top}<span>${t(ip.label)}</span>` : `${top}<span class="title">${t(ip.title)}</span>${ip.subtitle ? `<span class="subtitle">${t(ip.subtitle)}</span>` : ""}`);
    return button;
  });
  sync(box, buttons);
  r.register(form, node, () => {
    const v = r.value(node, form);
    return Array.isArray(v) && !v.length ? "" : v;
  });
  showError(r, slot, form, str(p.name));
  return slot.el;
}

const Chips: Draw = (r, key, node, _mode, form) => selectable(r, key, node, form, "chips");
const OptionCards: Draw = (r, key, node, _mode, form) => selectable(r, key, node, form, "cards");
const ChipItem: Draw = (r, key, node) => tag(r, key, node, str(node.props.label), "neutral", node.props.icon, "md");
const OptionCard: Draw = (r, key, node, mode) =>
  leaf(r, key, "optioncard", node, mode, "oui-option-card static", `<span class="title">${t(node.props.title)}</span>${node.props.subtitle ? `<span class="subtitle">${t(node.props.subtitle)}</span>` : ""}`);

const CheckBoxItem: Draw = (r, key, node, mode) => leaf(r, key, "checkboxitem", node, mode, "oui-choice static", `<input type="checkbox" disabled ${node.props.defaultChecked ? "checked" : ""}><div class="oui-choice-text"><div class="title">${t(node.props.label)}</div><div class="description">${t(node.props.description)}</div></div>`);
const RadioItem: Draw = (r, key, node, mode) => leaf(r, key, "radioitem", node, mode, "oui-choice static", `<input type="radio" disabled><div class="oui-choice-text"><div class="title">${t(node.props.label)}</div><div class="description">${t(node.props.description)}</div></div>`);
const SwitchItem: Draw = (r, key, node, mode) => leaf(r, key, "switchitem", node, mode, "oui-choice static", `<input type="checkbox" class="switch" disabled ${node.props.defaultChecked ? "checked" : ""}><div class="oui-choice-text"><div class="title">${t(node.props.label)}</div><div class="description">${t(node.props.description)}</div></div>`);

// ── Buttons ──

const SIZE: Record<string, string> = { "extra-small": "small", small: "small", medium: "medium", large: "large" };

const Button: Draw = (r, key, node, _mode, form) => {
  const slot = r.slot(key, "button", () => {
    const wrap = div("oui-button");
    const main = haElement("ha-button", "button") as HTMLElement & { loading?: boolean };
    main.addEventListener("click", () => {
      const n = slot.node!;
      void r.press(slot, n.props.action, str(n.props.label), main);
    });
    wrap.append(main);
    return { el: wrap };
  });
  slot.node = node;
  slot.formName = form;
  const p = node.props;
  const main = slot.el.firstElementChild as HTMLElement & { disabled?: boolean };
  setText(main, str(p.label));
  const variant = str(p.variant) || "primary";
  const compact = Boolean(r.env.compact);
  // Compact: an outlined button vanishes on a wallpaper, a neutral filled one doesn't.
  const appearance = variant === "tertiary" ? "plain" : variant === "secondary" ? (compact ? "filled" : "outlined") : "accent";
  setAttr(main, "appearance", appearance);
  setAttr(main, "variant", p.type === "destructive" ? "danger" : variant === "secondary" && compact ? "neutral" : null);
  setAttr(main, "size", SIZE[str(p.size)] ?? null);
  main.toggleAttribute("data-secondary", variant !== "primary");
  main.dataset.statement = node.statementId ?? "";
  main.disabled = r.streaming;
  // The fixture library's share: a second, quiet button that runs the share action.
  let share = slot.el.children[1] as (HTMLElement & { disabled?: boolean }) | undefined;
  if (p.share && !share) {
    share = haElement("ha-button", "button");
    share.setAttribute("appearance", "plain");
    share.addEventListener("click", () => {
      const n = slot.node!;
      void r.press(slot, n.props.share, str(n.props.label), share);
    });
    slot.el.append(share);
  } else if (!p.share && share) {
    share.remove();
    share = undefined;
  }
  if (share) {
    setText(share, shareLabel(p.share));
    share.disabled = main.disabled;
  }
  return slot.el;
};

function shareLabel(share: unknown): string {
  const step = (share as { steps?: { type?: string; name?: string }[] } | null)?.steps?.[0];
  if (step?.type === "open_url") return "Open";
  if (step?.name === "CopyToClipboard") return "Copy";
  return "Share";
}

const Buttons: Draw = (r, key, node, _mode, form) => {
  const slot = r.slot(key, "buttons", () => ({ el: div() }));
  slot.node = node;
  slot.el.className = `oui-buttons ${node.props.direction === "column" ? "column" : "row"}`;
  sync(slot.el, r.kids(node, "buttons", key, "inline", form));
  return slot.el;
};

function iconHtml(name: unknown, category?: unknown): string {
  const icon = mdiIcon(name, category);
  return customElements.get("ha-icon")
    ? `<ha-icon class="oui-icon" icon="${escapeHtml(icon)}" data-fallback="${escapeHtml(categoryIcon(category))}"></ha-icon>`
    : `<span class="oui-icon letter" aria-hidden="true">${t(str(name).charAt(0).toUpperCase() || "•")}</span>`;
}

const IconButton: Draw = (r, key, node, _mode, form) => {
  const slot = r.slot(key, "iconbutton", () => {
    const button = el("button", "oui-icon-button");
    button.type = "button";
    button.addEventListener("click", () => {
      const n = slot.node!;
      void r.press(slot, n.props.action, str(n.props.name));
    });
    return { el: button };
  });
  slot.node = node;
  slot.formName = form;
  const p = node.props;
  const button = slot.el as HTMLButtonElement;
  const icon = props(p.icon);
  setHtml(button, iconHtml(icon.name ?? p.icon, icon.category));
  setAttr(button, "aria-label", str(p.name));
  setAttr(button, "title", str(p.name));
  button.className = `oui-icon-button ${str(p.variant) || "secondary"} ${str(p.shape) || "circle"} ${str(p.size) || "medium"}`;
  button.dataset.statement = node.statementId ?? "";
  button.disabled = r.streaming;
  return slot.el;
};

// ── Data display ──

function tag(r: TreeRenderer, key: string, node: ElementNode, text: string, variant: string, icon: unknown, size: string): HTMLElement {
  const slot = r.slot(key, "tag", () => ({ el: document.createElement("span") }));
  slot.node = node;
  slot.el.className = `oui-tag ${variant} ${size}`;
  const ic = isElementNode(icon) ? iconHtml(icon.props.name, icon.props.category) : "";
  setHtml(slot.el, `${ic}<span>${t(text)}</span>`);
  return slot.el;
}

const COLOR: Record<string, string> = { green: "success", red: "danger", gray: "neutral" };

const Tag: Draw = (r, key, node) => {
  const p = node.props;
  const variant = has(node, "color") ? (COLOR[str(p.color)] ?? "neutral") : str(p.variant) || "neutral";
  return tag(r, key, node, str(p.text), variant, p.icon, str(p.size) || "md");
};

const TagBlock: Draw = (r, key, node, mode) =>
  leaf(r, key, "tagblock", node, mode === "card" ? "inline" : mode, "oui-tag-block", list(node.props.tags).map((text) => `<span class="oui-tag neutral ${t(node.props.size) || "md"}"><span>${t(text)}</span></span>`).join(""));

const Icon: Draw = (r, key, node) => {
  const slot = r.slot(key, "icon", () => ({ el: el("span", "oui-icon-wrap") }));
  slot.node = node;
  setHtml(slot.el, iconHtml(node.props.name, node.props.category));
  slot.el.setAttribute("role", "img");
  slot.el.setAttribute("aria-label", str(node.props.name));
  return slot.el;
};

function entityRow(row: unknown, cls = ""): string {
  const p = props(row);
  return `<div class="row ${cls}"><span class="left">${t(p.left)}</span><span class="right ${p.rightVariant === "number" ? "number" : ""}">${t(p.right)}</span></div>`;
}

const EntityList: Draw = (r, key, node, mode) => {
  const p = node.props;
  const small = p.size === "small";
  return leaf(
    r,
    key,
    "entitylist",
    node,
    mode,
    `oui-entity-list ${small ? "small" : ""}`,
    `${!small && p.header ? entityRow(p.header, "header") : ""}${list(p.rows).map((row) => entityRow(row)).join("")}${!small && p.footer ? entityRow(p.footer, "footer") : ""}`,
  );
};

function listItem(r: TreeRenderer, key: string, node: ElementNode, index: number, variant: string): HTMLElement {
  const slot = r.slot(key, "listitem", () => {
    const row = div("oui-list-item");
    row.append(div("lead"), div("text"));
    return { el: row };
  });
  slot.node = node;
  const p = node.props;
  const image = props(p.image);
  setHtml(slot.el.firstElementChild!, variant === "image" && safeUrl(image.src) ? `<img src="${escapeHtml(safeUrl(image.src))}" alt="${t(image.alt)}" loading="lazy">` : variant === "number" ? `<span class="num">${index + 1}</span>` : `<span class="dot"></span>`);
  setHtml(slot.el.children[1], `<div class="title">${t(p.title)}</div>${p.subtitle ? `<div class="subtitle">${t(p.subtitle)}</div>` : ""}`);
  let button = slot.el.children[2] as (HTMLElement & { disabled?: boolean }) | undefined;
  if (p.actionLabel || p.action) {
    if (!button) {
      button = haElement("ha-button", "button");
      button.setAttribute("appearance", "plain");
      button.addEventListener("click", () => {
        const n = slot.node!;
        void r.press(slot, n.props.action, str(n.props.actionLabel) || str(n.props.title), button);
      });
      slot.el.append(button);
    }
    setText(button, str(p.actionLabel) || "Open");
    button.disabled = r.streaming;
  } else button?.remove();
  return slot.el;
}

const ListBlock: Draw = (r, key, node, mode) => {
  const slot = surface(r, key, "listblock", node, mode, `oui-list ${str(node.props.size) || "default"}`);
  const variant = str(node.props.variant) || "number";
  sync(slot.el, list(node.props.items).filter(isElementNode).map((item, i) => listItem(r, `${key}/${item.componentId ?? i}`, item, i, variant)));
  return slot.el;
};

const ListItem: Draw = (r, key, node, mode) => {
  const item = listItem(r, `${key}/item`, node, 0, "dot");
  return box(r, key, "listitemwrap", node, mode, "oui-list", [item]);
};

// ── Card building blocks ──

/** The fixture library's Text(text, variant) is a text block; the default library's Text is a value with subtext. */
const Text: Draw = (r, key, node, mode) => {
  if (has(node, "text")) return textBlock(r, key, node, mode, str(node.props.text), node.props.variant === "heading" ? "heading" : "", true);
  return leaf(r, key, "valuetext", node, mode, "oui-value-text", valueText(node.props, false));
};

function valueText(p: Record<string, unknown>, bold: boolean): string {
  const size = str(p.size) || "md";
  return `<div class="value ${size} ${p.variant === "number" ? "number" : ""} ${bold ? "bold" : ""}">${t(p.value)}</div>${p.subtext ? `<div class="subtext ${str(p.subtextVariant) || "text"}">${t(p.subtext)}</div>` : ""}`;
}

const BoldText: Draw = (r, key, node, mode) => leaf(r, key, "valuetext", node, mode, "oui-value-text", valueText(node.props, true));

function iconText(p: Record<string, unknown>): string {
  const icon = props(p.icon);
  const variant = str(p.iconVariant) || "neutral";
  const size = str(p.iconSize) || "m";
  return `<div class="oui-icon-text ${p.layout === "vertical" ? "vertical" : ""}"><span class="badge ${variant} ${size}">${iconHtml(icon.name ?? p.icon, icon.category)}</span><div><div class="title ${p.bold ? "bold" : ""}">${t(p.title)}</div>${p.subtitle ? `<div class="subtitle">${t(p.subtitle)}</div>` : ""}</div></div>`;
}

function imageText(p: Record<string, unknown>, large: boolean): string {
  const size = large ? 96 : num(p.imageSize, 40);
  const url = safeUrl(p.src);
  const img = url ? `<img src="${escapeHtml(url)}" alt="${t(p.alt)}" style="width:${size}px;height:${size}px" loading="lazy">` : `<span class="oui-image-missing" style="width:${size}px;height:${size}px"></span>`;
  return `<div class="oui-icon-text ${p.layout === "vertical" || large ? "vertical" : ""} ${large ? "large" : ""}">${img}<div><div class="title ${p.bold ? "bold" : ""}">${t(p.title)}</div>${p.subtitle ? `<div class="subtitle">${t(p.subtitle)}</div>` : ""}</div></div>`;
}

function trend(p: Record<string, unknown>): string {
  const tr = props(p.trend);
  if (!tr.direction) return "";
  const up = tr.direction === "up";
  return `<span class="trend ${up ? "up" : "down"}">${up ? "▲" : "▼"} ${t(formatNumber(tr.value))}</span>`;
}

const metricInline = (p: Record<string, unknown>) => `<div class="oui-metric-inline"><span class="value">${t(p.value)}</span>${trend(p)}</div>${p.subtext ? `<div class="subtext">${t(p.subtext)}</div>` : ""}`;
const metricStrike = (p: Record<string, unknown>) =>
  `<div class="oui-metric-inline"><span class="value">${t(p.value)}</span>${p.previousValue ? `<s class="previous">${t(p.previousValue)}</s>` : ""}${trend(p)}</div>${p.subtext ? `<div class="subtext">${t(p.subtext)}</div>` : ""}`;

/** Inline building blocks drawn as markup (inside card items, or alone). */
function blockHtml(value: unknown): string {
  if (!isElementNode(value)) return value == null ? "" : `<div class="oui-md">${markdown(str(value))}</div>`;
  const p = value.props;
  switch (value.typeName) {
    case "Text":
      return has(value, "text") ? `<div class="oui-text">${t(p.text)}</div>` : `<div class="oui-value-text">${valueText(p, false)}</div>`;
    case "BoldText":
      return `<div class="oui-value-text">${valueText(p, true)}</div>`;
    case "IconText":
      return iconText(p);
    case "ImageText":
      return imageText(p, false);
    case "ImageTextLarge":
      return imageText(p, true);
    case "MetricIndicatorInline":
      return metricInline(p);
    case "MetricIndicatorWithStrikethrough":
      return metricStrike(p);
    case "Image":
      return image(p.src, p.alt, "oui-image wide");
    case "Tag":
      return `<span class="oui-tag ${str(p.variant) || "neutral"} ${str(p.size) || "md"}">${isElementNode(p.icon) ? iconHtml(p.icon.props.name, p.icon.props.category) : ""}<span>${t(p.text)}</span></span>`;
    case "TagBlock":
      return `<div class="oui-tag-block">${list(p.tags).map((x) => `<span class="oui-tag neutral ${str(p.size) || "md"}"><span>${t(x)}</span></span>`).join("")}</div>`;
    case "EntityList":
      return `<div class="oui-entity-list ${p.size === "small" ? "small" : ""}">${list(p.rows).map((row) => entityRow(row)).join("")}</div>`;
    case "ListBlock":
      return `<ol class="oui-mini-list">${list(p.items).map((i) => `<li>${t(props(i).title)}${props(i).subtitle ? ` <span class="subtitle">${t(props(i).subtitle)}</span>` : ""}</li>`).join("")}</ol>`;
    case "BarChart":
      return cartesian("bar", p.labels, seriesOf(p.series), p);
    case "LineChart":
      return cartesian("line", p.labels, seriesOf(p.series), p);
    case "AreaChart":
      return cartesian("area", p.labels, seriesOf(p.series), p);
    default:
      return "";
  }
}

const inlineBlock =
  (kind: string): Draw =>
  (r, key, node, mode) =>
    leaf(r, key, kind, node, mode, `oui-block ${kind}`, blockHtml(node));

/** A card item: drawn from its parts; clickable when its block has an action. */
function cardItem(r: TreeRenderer, key: string, item: ElementNode, mode: Mode, block: ElementNode | null, form?: string): HTMLElement {
  const p = item.props;
  let markup = "";
  let label = str(p.id);
  switch (item.typeName) {
    case "SnippetCardItem":
      markup = `<div class="snippet">${blockHtml(p.lhs)}<div class="rhs">${blockHtml(p.rhs)}</div></div>`;
      label ||= str(props(p.lhs).title);
      break;
    case "OverviewCardItem":
      markup = `${blockHtml(p.top)}${p.bottom ? `<div class="bottom">${blockHtml(p.bottom)}</div>` : ""}`;
      label ||= str(props(p.top).title ?? props(p.top).value);
      break;
    case "ContextCardItem": {
      const bg = safeUrl(p.bgImageSrc);
      const title = isElementNode(p.title) ? blockHtml(p.title) : `<div class="title">${t(p.title)}</div>`;
      markup = `${bg ? `<img class="bg" src="${escapeHtml(bg)}" alt="${t(p.bgImageAlt)}" loading="lazy">` : ""}<div class="context ${p.bgColor === "gray" ? "gray" : ""}">${title}${p.body ? `<div class="oui-md">${markdown(str(p.body))}</div>` : ""}</div>`;
      label ||= isElementNode(p.title) ? str(p.title.props.text) : str(p.title);
      break;
    }
    case "CompositeCardItem": {
      const footer = props(p.footer);
      markup = `${p.header ? `<div class="header">${blockHtml(p.header)}</div>` : ""}<div class="body">${list(p.body).map(blockHtml).join("")}</div>${footer.price ? `<div class="footer">${blockHtml(footer.price)}</div>` : ""}`;
      label ||= str(props(p.header).title ?? props(p.header).value);
      break;
    }
    case "VisualCardItem": {
      const bg = safeUrl(p.bgImageSrc);
      markup = `${bg ? `<img class="bg" src="${escapeHtml(bg)}" alt="${t(p.bgImageAlt)}" loading="lazy">` : ""}<div class="visual">${isElementNode(p.tag) ? blockHtml(p.tag) : ""}${blockHtml(p.body)}</div>`;
      label ||= str(props(p.body).value);
      break;
    }
  }
  const action = block?.props.action;
  const slot = r.slot(key, `carditem:${mode}`, () => {
    const card = mode === "card" ? document.createElement("ha-card") : div();
    const content = div("content");
    card.append(content);
    card.addEventListener("click", (event) => {
      if ((event.target as HTMLElement).closest(".oui-button")) return;
      if (slot.ui?.action) void r.press(slot, slot.ui.action, str(slot.ui.label));
    });
    card.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && slot.ui?.action) {
        event.preventDefault();
        void r.press(slot, slot.ui.action, str(slot.ui.label));
      }
    });
    return { el: card, ui: {} };
  });
  slot.node = item;
  slot.formName = form;
  slot.ui = { action, label };
  slot.el.className = `oui-card-item ${item.typeName} ${mode} ${action ? "clickable" : ""}`;
  if (action) {
    slot.el.tabIndex = 0;
    slot.el.setAttribute("role", "button");
  } else {
    slot.el.removeAttribute("tabindex");
    slot.el.removeAttribute("role");
  }
  setHtml(slot.el.firstElementChild!, markup);
  // A composite card's footer button is a real button.
  const footerButton = item.typeName === "CompositeCardItem" ? props(p.footer).button : undefined;
  const children = [slot.el.firstElementChild as HTMLElement];
  if (isElementNode(footerButton)) children.push(Button(r, `${key}/button`, footerButton, "inline", form));
  sync(slot.el, children);
  return slot.el;
}

const cardBlock: Draw = (r, key, node, mode, form) => {
  const layout = str(node.props.layout) || "grid";
  const slot = r.slot(key, `cardblock:${mode}`, () => ({ el: div() }));
  slot.node = node;
  slot.el.className = `oui-card-block ${node.typeName} ${layout} ${mode}`;
  const gap = node.props.gap;
  const gapCss = typeof gap === "number" ? `${gap}px` : (GAP[str(gap)] ?? "");
  if (slot.el.style.gap !== gapCss) slot.el.style.gap = gapCss;
  const items = r.withPending(list(node.props.items), node, "items");
  sync(
    slot.el,
    items.map((item, i) => {
      if (!isElementNode(item) || item.typeName === "__pending") return r.node(item, `${key}/~${i}`, mode, form);
      return cardItem(r, `${key}/${item.componentId ?? i}`, item, mode, node, form);
    }),
  );
  return slot.el;
};

const cardItemAlone: Draw = (r, key, node, mode, form) => cardItem(r, key, node, mode, null, form);

// ── The table ──

const dataSummary =
  (fn: (p: Record<string, unknown>) => string): Draw =>
  (r, key, node, mode) =>
    leaf(r, key, "summary", node, mode, "oui-block", summary(fn(node.props)));

export const DRAW: Record<string, Draw> = {
  // Layout
  Stack,
  Tabs,
  TabItem,
  Accordion,
  AccordionItem,
  Steps,
  StepsItem,
  Carousel,
  Separator,
  Modal,
  // Content
  Card,
  CardHeader,
  TextContent,
  MarkDownRenderer,
  Callout,
  TextCallout,
  Image,
  ImageBlock,
  ImageGallery,
  CodeBlock,
  InlineHeader,
  // Tables
  Table,
  Col: Table,
  EditableTable,
  // Charts
  BarChart: chart("bar"),
  LineChart: chart("line"),
  AreaChart: chart("area"),
  HorizontalBarChart: chart("hbar"),
  RadarChart: (r, key, node, mode) => leaf(r, key, "chart", node, mode, "oui-chart-box", radar(node.props.labels, seriesOf(node.props.series))),
  Series: dataSummary((p) => `<b>${t(p.category)}</b> ${list(p.values).map((v) => t(v ?? "–")).join(", ")}`),
  PieChart: (r, key, node, mode) => leaf(r, key, "chart", node, mode, "oui-chart-box", pie(node.props.labels, node.props.values, node.props.variant, node.props.appearance)),
  RadialChart: (r, key, node, mode) => leaf(r, key, "chart", node, mode, "oui-chart-box", radial(node.props.labels, node.props.values)),
  SingleStackedBarChart: (r, key, node, mode) => leaf(r, key, "chart", node, mode, "oui-chart-box", stackedBar(node.props.labels, node.props.values)),
  Slice: dataSummary((p) => `<b>${t(p.category)}</b> ${t(formatNumber(p.value))}`),
  ScatterChart: (r, key, node, mode) => leaf(r, key, "chart", node, mode, "oui-chart-box", scatter(datasetsOf(node.props.datasets), node.props.xLabel, node.props.yLabel)),
  ScatterSeries: dataSummary((p) => `<b>${t(p.name)}</b> ${list(p.points).length} points`),
  Point: dataSummary((p) => `(${t(formatNumber(p.x))}, ${t(formatNumber(p.y))}${p.z === undefined ? "" : `, ${t(formatNumber(p.z))}`})`),
  // Forms
  Form,
  FormControl,
  Label,
  Input,
  TextArea,
  Select,
  SelectItem,
  DatePicker,
  Slider,
  CheckBoxGroup,
  CheckBoxItem,
  RadioGroup,
  RadioItem,
  SwitchGroup,
  SwitchItem,
  ChipItem,
  Chips,
  OptionCard,
  OptionCards,
  // Buttons
  Button,
  Buttons,
  IconButton,
  // Data display
  TagBlock,
  Tag,
  Icon,
  EntityList,
  ListBlock,
  ListItem,
  // Cards
  Text,
  BoldText,
  IconText: inlineBlock("icontext"),
  ImageText: inlineBlock("imagetext"),
  ImageTextLarge: inlineBlock("imagetextlarge"),
  MetricIndicatorInline: inlineBlock("metricinline"),
  MetricIndicatorWithStrikethrough: inlineBlock("metricstrike"),
  SnippetCardItem: cardItemAlone,
  SnippetCardBlock: cardBlock,
  OverviewCardItem: cardItemAlone,
  OverviewCardBlock: cardBlock,
  ContextCardItem: cardItemAlone,
  ContextCardBlock: cardBlock,
  CompositeCardItem: cardItemAlone,
  CompositeCardBlock: cardBlock,
  VisualCardItem: cardItemAlone,
  VisualCardBlock: cardBlock,
  // Home Assistant
  ...HA_DRAW,
};

/** Heights for placeholders by component type (what a statement will become, once known). */
const TYPE_HEIGHT: Record<string, number> = {
  Stack: 120, Tabs: 260, TabItem: 200, Accordion: 160, AccordionItem: 56, Steps: 180, StepsItem: 56, Carousel: 240, Separator: 12, Modal: 8,
  Card: 180, CardHeader: 48, TextContent: 48, MarkDownRenderer: 96, Callout: 64, TextCallout: 72, Image: 200, ImageBlock: 220, ImageGallery: 220, CodeBlock: 150, InlineHeader: 44,
  Table: 200, Col: 160, EditableTable: 260,
  BarChart: 300, LineChart: 300, AreaChart: 300, RadarChart: 360, HorizontalBarChart: 260, PieChart: 330, RadialChart: 330, SingleStackedBarChart: 90, ScatterChart: 320,
  Form: 260, FormControl: 84, Input: 56, TextArea: 96, Select: 56, DatePicker: 56, Slider: 64, CheckBoxGroup: 120, RadioGroup: 120, SwitchGroup: 120, Chips: 48, OptionCards: 140,
  Button: 56, Buttons: 56, IconButton: 48, TagBlock: 40, Tag: 32, Icon: 32, EntityList: 160, ListBlock: 180, ListItem: 60,
  Text: 48, BoldText: 48, IconText: 56, ImageText: 56, ImageTextLarge: 140, MetricIndicatorInline: 48, MetricIndicatorWithStrikethrough: 48,
  SnippetCardBlock: 160, OverviewCardBlock: 160, ContextCardBlock: 180, CompositeCardBlock: 260, VisualCardBlock: 220,
};

const BY_NAME: [RegExp, number, number][] = [
  [/chart|graph|history|trend|plot|energy|usage/i, 300, 300],
  [/gauge|dial|thermostat|climate|hvac|heat/i, 200, 200],
  [/tiles?$|lights?$|lamps?|devices?|entit|switch|fans?$|covers?|blinds|plugs?/i, 120, 64],
  [/title|header|heading|^head/i, 48, 48],
  [/answer|metric|kpi|stat|count|total|sum|hero|big/i, 86, 90],
  [/note|text|intro|desc|summary|message|hint|info|tip|explain/i, 48, 40],
  [/actions?$|buttons?$|btns?$|cta|controls?$|toolbar/i, 56, 56],
  [/form|fields?$/i, 260, 260],
  [/table|list|rows|days|log/i, 200, 200],
  [/tabs?$/i, 260, 260],
  [/callout|alert|warning|banner/i, 64, 64],
  [/image|photo|img|picture|gallery/i, 220, 220],
  [/weather|forecast/i, 220, 220],
  [/media|player|music|tv/i, 170, 170],
  [/calendar|agenda|events/i, 440, 440],
  [/map|where|location/i, 320, 320],
];

/** How tall a placeholder should be: by the component it will be, else by its statement name. */
export function placeholderHeight(typeName: string | undefined, name: string, mode: Mode, compact: boolean): number {
  const base = name.replace(/\.\d+$/, "");
  // A button row inside a card is one ha-button tall.
  if (mode === "inline" && (typeName ? /^(Button|Buttons|IconButton)$/.test(typeName) : /actions?$|buttons?$|btns?$|cta|toolbar/i.test(base))) return 40;
  if (typeName && HA_HEIGHT[typeName]) return HA_HEIGHT[typeName][compact ? 1 : 0];
  if (typeName && TYPE_HEIGHT[typeName]) return mode === "inline" ? Math.min(TYPE_HEIGHT[typeName], 320) : TYPE_HEIGHT[typeName];
  for (const [pattern, normal, small] of BY_NAME) if (pattern.test(base)) return compact ? small : normal;
  return 96;
}
