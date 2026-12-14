/** Small DOM helpers shared by the renderer and the component drawers. */

export function div(className = ""): HTMLDivElement {
  const el = document.createElement("div");
  if (className) el.className = className;
  return el;
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

/** The HA element when the frontend has defined it, else the plain element our CSS themes. */
export function haElement(tag: string, fallback: string): HTMLElement {
  const node = document.createElement(customElements.get(tag) ? tag : fallback);
  node.classList.add(`oui-${fallback}`);
  if (fallback === "button") node.setAttribute("type", "button");
  return node;
}

export function option(label: string, value: string): HTMLOptionElement {
  const node = document.createElement("option");
  node.value = value;
  node.textContent = label;
  return node;
}

export function setAttr(node: Element, name: string, value: string | null): void {
  if (value === null) node.removeAttribute(name);
  else if (node.getAttribute(name) !== value) node.setAttribute(name, value);
}

export function setText(node: Element, text: string): void {
  if (node.textContent !== text) node.textContent = text;
}

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Make `parent`'s children exactly `els`, moving only what is out of place. */
export function sync(parent: Element, els: Element[]): void {
  els.forEach((node, index) => {
    const at = parent.children[index];
    if (at !== node) parent.insertBefore(node, at ?? null);
  });
  while (parent.children.length > els.length) parent.lastElementChild!.remove();
}

/** Set innerHTML only when the markup changed (leaves drawn from a string keep their nodes otherwise). */
export function setHtml(node: Element & { __ouiHtml?: string }, markup: string): void {
  if (node.__ouiHtml === markup) return;
  node.__ouiHtml = markup;
  node.innerHTML = markup;
}

export const str = (value: unknown): string => (value == null ? "" : String(value));
export const num = (value: unknown, fallback: number): number => (typeof value === "number" && Number.isFinite(value) ? value : fallback);
export const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : value == null ? [] : [value]);

export function humanize(name: string): string {
  const text = name.replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatNumber(value: unknown): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return str(value);
  return value.toLocaleString(undefined, { maximumFractionDigits: Math.abs(value) < 10 ? 2 : 1 });
}

/** Only http(s) and data: images and links; anything else is dropped. */
export function safeUrl(url: unknown): string {
  const text = str(url).trim();
  return /^(https?:|data:image\/|\/)/i.test(text) ? text : "";
}
