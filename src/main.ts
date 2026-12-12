/** Entry: defines the card and its editor, and lists the card in the dashboard card picker. */
import { OpenUICard } from "./card/openui-card";
import { OpenUICardEditor } from "./card/editor";

if (!customElements.get("openui-card")) customElements.define("openui-card", OpenUICard);
if (!customElements.get("openui-card-editor")) customElements.define("openui-card-editor", OpenUICardEditor);

const w = window as unknown as { customCards?: unknown[] };
w.customCards ??= [];
w.customCards.push({
  type: "openui-card",
  name: "OpenUI",
  description: "Ask for a screen in plain words. It streams in as native Home Assistant cards, and Keep saves it.",
  preview: true,
  documentationURL: "https://github.com/yigitcankzl/openui-home-assistant",
});
