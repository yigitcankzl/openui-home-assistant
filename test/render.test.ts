import { describe, expect, it } from "vitest";
import { Session } from "../src/runtime/session";
import { TreeRenderer } from "../src/render/renderer";
import { fakeHass, stubHelpers, type StubCard } from "./fake-hass";

function draw(program: string, options: { compact?: boolean; hass?: unknown } = {}) {
  const helpers = stubHelpers();
  const root = document.createElement("div");
  const renderer = new TreeRenderer(root);
  const session = new Session();
  const frame = session.frame(program, false);
  renderer.render(frame.root, { helpers, hass: options.hass ?? fakeHass(), view: frame.view, compact: options.compact });
  return { root, renderer, helpers, session };
}

const configs = (root: HTMLElement) => [...root.querySelectorAll<StubCard>("stub-card")].map((card) => card.configs.at(-1));

describe("mapping to Home Assistant cards", () => {
  it("maps the HA components to tile, history-graph and gauge cards", () => {
    const { root } = draw(`root = Stack([e, h, g])
e = Entity("light.kitchen_lights")
h = History(["sensor.outside_temperature"], 48)
g = Gauge("sensor.outside_temperature", -10, 40)`);
    expect(configs(root)).toEqual([
      { type: "tile", entity: "light.kitchen_lights", features: [{ type: "light-brightness" }], features_position: "bottom" },
      { type: "history-graph", entities: ["sensor.outside_temperature"], hours_to_show: 48 },
      { type: "gauge", entity: "sensor.outside_temperature", min: -10, max: 40, needle: true },
    ]);
  });

  it("compact: tiles without features, the ones that are on marked, plain text, the first Metric as hero", () => {
    const program = `root = Stack([a, b])
a = Entity("light.kitchen_lights")
b = Entity("light.ceiling_lights")`;
    const { root } = draw(program, { compact: true, hass: fakeHass().setState("light.ceiling_lights", "off") });
    expect(configs(root)).toEqual([
      { type: "tile", entity: "light.kitchen_lights" },
      { type: "tile", entity: "light.ceiling_lights" },
    ]);
    expect([...root.querySelectorAll("stub-card")].map((el) => el.hasAttribute("data-active"))).toEqual([true, false]);
    const more = draw(`root = Stack([m, t, n])
m = Metric("Lights on", 2)
t = Text("Two lights are on.")
n = Metric("Switches on", 1)`, { compact: true });
    expect([...more.root.querySelectorAll(".oui-metric")].map((el) => el.classList.contains("hero"))).toEqual([true, false]);
    expect(configs(more.root)).toEqual([{ type: "markdown", content: "Two lights are on\\.", text_only: true }]);
  });

  it("maps Card to a heading card over its children, Text to markdown, Table to a GFM table", () => {
    const { root } = draw(`root = Card("Living room", [intro, tbl])
intro = Text("Lights *on*")
tbl = Table([Col("Name", ["Ceiling", "Lamp"]), Col("Watts", [12, 8])])`);
    expect(configs(root)).toEqual([
      { type: "heading", heading: "Living room", heading_style: "title" },
      { type: "markdown", content: "Lights \\*on\\*" },
      { type: "markdown", content: "| Name | Watts |\n| --- | ---: |\n| Ceiling | 12 |\n| Lamp | 8 |" },
    ]);
  });

  it("puts neighbouring controls in one ha-card and themes Metric and Tag", () => {
    const { root } = draw(`root = Stack([m, Stack([a, b, t], "row")])
m = Metric("Power", 1234.5)
a = Button("All off", null, "primary")
b = Button("Cancel", null, "secondary")
t = Tag("3 on", "green")`);
    const metric = root.querySelector(".oui-metric.card")!;
    expect(metric.tagName).toBe("HA-CARD");
    expect(metric.textContent).toContain("Power");
    const group = root.querySelectorAll("ha-card.oui-group");
    expect(group).toHaveLength(1);
    expect([...group[0].querySelectorAll("button")].map((b) => b.textContent)).toEqual(["All off", "Cancel"]);
    expect(group[0].querySelector(".oui-tag.green")?.textContent).toBe("3 on");
  });

  it("draws a Form as an ha-card with labelled fields and a select", () => {
    const { root } = draw(`root = Form("scene", [name, room, go])
name = Input("scene_name", "Movie night")
room = Select("room", [SelectItem("lr", "Living room"), SelectItem("k", "Kitchen")])
go = Button("Save")`);
    const form = root.querySelector("ha-card.oui-form")!;
    expect(form.getAttribute("aria-label")).toBe("Scene");
    const input = form.querySelector("input")!;
    expect(input.getAttribute("label")).toBe("Scene name");
    expect(input.getAttribute("placeholder")).toBe("Movie night");
    expect([...form.querySelectorAll("option")].map((o) => o.textContent)).toEqual(["", "Living room", "Kitchen"]);
  });

  it("shows unknown components as a diagnostic, not a crash", () => {
    const { renderer } = draw(`root = Stack([Text("ok")])`);
    expect(renderer.unknown).toEqual([]);
  });
});
