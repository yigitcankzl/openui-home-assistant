import { describe, expect, it } from "vitest";
import { draw } from "./draw";
import { fakeHass, type StubCard } from "./fake-hass";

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

  it("maps every other Home Assistant component to its built-in card", () => {
    const { root, renderer } = draw(`root = Stack([Thermostat("climate.hvac"), LightDial("light.bed_light"), Humidifier("climate.hvac"), MediaControl("light.bed_light"), Weather("sensor.outside_temperature", "hourly"), AlarmPanel("light.bed_light"), EntityButton("switch.decorative_lights", "Deco"), Glance(["light.bed_light"], "Glance"), Entities(["light.bed_light", "switch.decorative_lights"], "Lights"), Sensor("sensor.outside_temperature", 12), StatisticsGraph(["sensor.outside_temperature"], "day", 7, "bar"), Statistic("sensor.outside_temperature", "mean", "yesterday"), Logbook(["light.bed_light"], 6), AreaCard("kitchen"), TodoList("light.bed_light"), Calendar(["light.bed_light"], "listWeek"), MapCard(["light.bed_light"], 2)])`);
    expect(renderer.unknown).toEqual([]);
    expect(configs(root).map((c) => c?.type)).toEqual([
      "thermostat", "light", "humidifier", "media-control", "weather-forecast", "alarm-panel", "button", "glance", "entities", "sensor",
      "statistics-graph", "statistic", "logbook", "area", "todo-list", "calendar", "map",
    ]);
    expect(configs(root)[11]).toEqual({ type: "statistic", entity: "sensor.outside_temperature", stat_type: "mean", period: { calendar: { period: "day", offset: -1 } } });
    expect(configs(root)[12]).toEqual({ type: "logbook", target: { entity_id: ["light.bed_light"] }, hours_to_show: 6 });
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
t = TextContent("Two lights are **on**.")
n = Metric("Switches on", 1)`, { compact: true });
    expect([...more.root.querySelectorAll(".oui-metric")].map((el) => el.classList.contains("hero"))).toEqual([true, false]);
    expect(configs(more.root)).toEqual([{ type: "markdown", content: "Two lights are **on**.", text_only: true }]);
  });

  it("draws text in a dashboard column as Home Assistant's markdown and heading cards, inside a Card as themed text", () => {
    const { root } = draw(`root = Stack([head, intro, card, tbl])
head = CardHeader("Living room")
intro = TextContent("Lights *on*")
card = Card([CardHeader("Inside", "a card"), TextContent("Plain **bold**", "large")])
tbl = Table([Col("Name", ["Ceiling", "Lamp"]), Col("Watts", [12, 8], "number")])`);
    expect(configs(root)).toEqual([
      { type: "heading", heading: "Living room", heading_style: "title" },
      { type: "markdown", content: "Lights *on*" },
      { type: "markdown", content: "| Name | Watts |\n| --- | ---: |\n| Ceiling | 12 |\n| Lamp | 8 |" },
    ]);
    const card = root.querySelector("ha-card.oui-card-box")!;
    expect(card.querySelector(".oui-card-header .title")!.textContent).toBe("Inside");
    expect(card.querySelector(".oui-text.large strong")!.textContent).toBe("bold");
  });

  it("puts neighbouring controls in one ha-card and themes Metric and Tag", () => {
    const { root } = draw(`root = Stack([m, Stack([a, b, t], "row")])
m = Metric("Power", 1234.5)
a = Button("All off", null, "primary")
b = Button("Cancel", null, "secondary", "destructive")
t = Tag("3 on", null, "sm", "success")`);
    const metric = root.querySelector(".oui-metric.card")!;
    expect(metric.tagName).toBe("HA-CARD");
    expect(metric.textContent).toContain("Power");
    const group = root.querySelectorAll("ha-card.oui-group");
    expect(group).toHaveLength(1);
    const buttons = [...group[0].querySelectorAll("button")];
    expect(buttons.map((b) => b.textContent)).toEqual(["All off", "Cancel"]);
    expect(buttons[1].getAttribute("variant")).toBe("danger");
    expect(group[0].querySelector(".oui-tag.success")?.textContent).toBe("3 on");
  });

  it("draws a Form with FormControls, labelled fields and its Buttons", () => {
    const { root } = draw(`root = Stack([f])
f = Form("scene", Buttons([Button("Save")]), [nameField, roomField])
nameField = FormControl("Scene name", Input("scene_name", "Movie night", "text", {required: true}), "At least 3 letters")
roomField = FormControl("Room", Select("room", [SelectItem("lr", "Living room"), SelectItem("k", "Kitchen")], "Pick a room"))`);
    const form = root.querySelector("ha-card.oui-form")!;
    expect(form.getAttribute("aria-label")).toBe("Scene");
    expect([...form.querySelectorAll(".oui-label")].map((l) => l.textContent)).toEqual(["Scene name *", "Room"]);
    const input = form.querySelector("input")!;
    expect(input.getAttribute("placeholder")).toBe("Movie night");
    expect(input.getAttribute("aria-label")).toBe("Scene name");
    expect(form.querySelector(".oui-hint")!.textContent).toBe("At least 3 letters");
    expect([...form.querySelectorAll("option")].map((o) => o.textContent)).toEqual(["Pick a room", "Living room", "Kitchen"]);
    expect(form.querySelector(".oui-buttons button")!.textContent).toBe("Save");
  });

  it("survives a component lang-core does not know (it reports it; the screen still draws)", () => {
    const { renderer, root } = draw(`root = Stack([Sparkle("x"), TextContent("still here")])`);
    expect(renderer.unknown).toEqual([]);
    expect(configs(root)).toEqual([{ type: "markdown", content: "still here" }]);
  });
});
