/** The card's visual editor: Home Assistant's own ha-form with selectors. */
import { LitElement, html } from "lit";
import { DEFAULT_DOMAINS } from "../runtime/tools";
import { DEMOS } from "../runtime/demos";
import type { OpenUICardConfig } from "./openui-card";

const DOMAINS = [...new Set([...DEFAULT_DOMAINS, "lock", "vacuum", "button", "number", "select", "automation", "notify"])];

const SCHEMA = [
  { name: "title", selector: { text: {} } },
  {
    name: "demo",
    selector: { select: { mode: "dropdown", options: [{ value: "", label: "None" }, ...DEMOS.map((d) => ({ value: d.id, label: d.title }))] } },
  },
  {
    name: "allowed_domains",
    selector: { select: { multiple: true, custom_value: true, options: DOMAINS.map((d) => ({ value: d, label: d })) } },
  },
  { name: "show_source", selector: { boolean: {} } },
];

const LABELS: Record<string, string> = {
  title: "Title",
  demo: "Replay demo on load",
  allowed_domains: "Service domains this card may call",
  show_source: "Show the OpenUI Lang source",
};

export class OpenUICardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };
  hass?: unknown;
  _config?: OpenUICardConfig;

  setConfig(config: OpenUICardConfig): void {
    this._config = config;
  }

  protected render() {
    if (!this._config) return html``;
    const data = { allowed_domains: DEFAULT_DOMAINS, demo: "", ...this._config };
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${SCHEMA}
      .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
      @value-changed=${this.changed}
    ></ha-form>`;
  }

  private changed(event: CustomEvent<{ value: OpenUICardConfig }>): void {
    const config = { ...event.detail.value };
    if (!config.demo) delete config.demo;
    if (!config.title) delete config.title;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
