import { describe, expect, it } from "vitest";
import { Session } from "../src/runtime/session";
import { TreeRenderer } from "../src/render/renderer";
import { createTools } from "../src/runtime/tools";
import { fakeHass, stubHelpers, tick } from "./fake-hass";
import { DEMOS } from "../src/runtime/demos";

const PROGRAM = `root = Stack([title, lights, Stack([kpi, temp], "row"), actions, hist])
title = Card([CardHeader("Evening mode"), intro])
intro = TextContent("Dim the living room and warm the lights.")
lights = Stack([Entity("light.ceiling_lights"), Entity("light.kitchen_lights")], "row")
kpi = Metric("Lights on", 2)
temp = Gauge("sensor.outside_temperature", -10, 40)
actions = Buttons([Button("Movie", null, "primary"), Button("All off", null, "secondary")], "row")
hist = History(["sensor.outside_temperature"], 24)
`;

function chunks(text: string, size: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < text.length; i += size) out.push(text.slice(i, i + size));
  return out;
}

function setup(hass = fakeHass()) {
  const helpers = stubHelpers();
  const root = document.createElement("div");
  const renderer = new TreeRenderer(root);
  const tools = createTools(() => hass);
  const session = new Session({ tools: () => tools as never });
  const frame = (text: string, streaming: boolean) => {
    const f = session.frame(text, streaming);
    const stats = renderer.render(f.root, { helpers, hass, view: f.view, pending: f.pending });
    return { ...f, stats };
  };
  return { helpers, root, renderer, session, frame };
}

/** Every element in the tree that is not a placeholder, in document order. */
const shown = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>("*")].filter((el) => !el.closest(".oui-skeleton") && !el.closest("stub-card > *"));
const slots = (root: HTMLElement) => [...root.firstElementChild!.children].map((el) => (el.classList.contains("oui-skeleton") ? `skeleton:${(el as HTMLElement).dataset.name}` : el.localName));

describe("streaming", () => {
  it("only appends: every element of a frame stays, in order, in every later frame", () => {
    const { root, frame, helpers } = setup();
    let text = "";
    let previous: HTMLElement[] = [];
    let created = 0;
    let reused = 0;
    for (const chunk of chunks(PROGRAM, 9)) {
      text += chunk;
      const { stats } = frame(text, true);
      created += stats.created;
      reused += stats.reused;
      const now = shown(root);
      const kept = now.filter((el) => previous.includes(el));
      expect(kept).toEqual(previous.filter((el) => now.includes(el)));
      previous = now;
    }
    frame(text, false);
    // Each native card was created once and then only reconfigured.
    expect(helpers.created.length).toBe(root.querySelectorAll("stub-card").length);
    expect(reused).toBeGreaterThan(created * 3);
  });

  it("never loses a slot of the root while a recorded demo streams", () => {
    for (const demo of DEMOS.filter((d) => !d.base)) {
      const { root, frame } = setup();
      const program = demo.chunks.map(([, text]) => text).join("");
      let text = "";
      let most = 0;
      for (const chunk of chunks(program, 5)) {
        text += chunk;
        frame(text, true);
        const count = root.firstElementChild?.children.length ?? 0;
        expect(count, `${demo.id} after ${text.length} chars`).toBeGreaterThanOrEqual(most);
        most = Math.max(most, count);
      }
    }
  });

  it("holds the slot of every statement still to come with a placeholder sized for it", () => {
    const { root, frame } = setup();
    frame(`root = Stack([title, chart, actions])\ntitle = CardHeader("Energy")\n`, true);
    expect(slots(root)).toEqual(["stub-card", "skeleton:chart", "skeleton:actions"]);
    const [, chart, actions] = [...root.firstElementChild!.children] as HTMLElement[];
    expect(chart.style.height).toBe("300px");
    expect(actions.style.height).toBe("56px");
    // The chart lands in its placeholder's slot; the slot below still waits.
    frame(`root = Stack([title, chart, actions])\ntitle = CardHeader("Energy")\nchart = BarChart(["Mon"], [Series("kWh", [3])])\n`, true);
    expect(slots(root)).toEqual(["stub-card", "ha-card", "skeleton:actions"]);
    frame(`root = Stack([title, chart, actions])\ntitle = CardHeader("Energy")\nchart = BarChart(["Mon"], [Series("kWh", [3])])\nactions = Buttons([Button("Refresh")])\n`, false);
    expect(root.querySelector(".oui-skeleton")).toBeNull();
  });

  it("places a placeholder inside nested containers too, between the children that arrived", () => {
    const { root, frame } = setup();
    frame(`root = Stack([Card([head, body, foot])])\nhead = CardHeader("A")\nfoot = TextContent("C")\n`, true);
    const card = root.querySelector("ha-card.oui-card-box")!;
    expect([...card.children].map((el) => (el.classList.contains("oui-skeleton") ? "skeleton" : el.className.split(" ")[0]))).toEqual(["oui-card-header", "skeleton", "oui-text"]);
  });

  it("shows a skeleton, not the query's defaults, for what reads a Query that has no data yet", async () => {
    const { root, frame } = setup();
    const program = `root = Stack([answer, tiles])
lights = Query("get_states", { domain: "light", state: "on" }, { rows: [] })
answer = Metric("lights on", @Count(lights.rows))
tiles = Stack(@Each(lights.rows, "l", Entity(l.entity_id)), "row")
`;
    frame(program, true);
    // While streaming the query has not run: no "0". The Metric shows its label with a shimmer for
    // the value (its own height), the tiles a skeleton.
    expect(root.querySelector(".oui-metric .label")!.textContent).toBe("lights on");
    expect(root.querySelector(".oui-metric .value.pending")!.textContent).toBe("\u00a0");
    expect([...root.querySelectorAll<HTMLElement>(".oui-skeleton")].map((el) => el.dataset.reason)).toEqual(["query"]);
    frame(program, false);
    await tick(0);
    await tick(0);
    frame(program, false);
    expect(root.querySelector(".oui-skeleton")).toBeNull();
    expect(root.querySelector(".oui-metric .value:not(.pending)")!.textContent).toBe("2");
    expect(root.querySelectorAll("stub-card").length).toBe(2);
  });

  it("holds the slot of an @Each statement over a query with no data", () => {
    const { root, frame } = setup();
    frame(`root = Stack([title, list])
q = Query("get_states", { domain: "light" }, { rows: [] })
title = CardHeader("Lights")
list = @Each(q.rows, "l", Entity(l.entity_id))
`, true);
    expect(slots(root)).toEqual(["stub-card", "skeleton:list"]);
  });

  it("updates a card's config in place as its statement streams", () => {
    const { root, frame, helpers } = setup();
    const steps = [`root = Stack([t])\nt = TextContent("Hel`, `root = Stack([t])\nt = TextContent("Hello wor`, `root = Stack([t])\nt = TextContent("Hello world")\n`];
    const seen = new Set<Element>();
    for (const text of steps) {
      frame(text, true);
      seen.add(root.querySelector("stub-card")!);
    }
    expect(seen.size).toBe(1);
    expect(helpers.created).toHaveLength(1);
    expect(root.querySelector("stub-card")!.textContent).toContain("Hello world");
  });

  it("holds a card back until its entity id is complete, so HA never gets a config it rejects", () => {
    const { root, frame } = setup();
    for (const text of [`root = Stack([g])\ng = Gauge("`, `root = Stack([g])\ng = Gauge("sensor.outside_temperature")\n`]) frame(text, true);
    expect(root.querySelector("hui-error-card")).toBeNull();
    expect(root.querySelector("stub-card")?.getAttribute("data-type")).toBe("gauge");
  });

  it("holds the slot of a component left out for a required prop that has not arrived", () => {
    const { root, frame } = setup();
    // Form's buttons is required: until `buttons` arrives lang-core drops the form from the list.
    frame(`root = Stack([form, answer])\nform = Form("plan", buttons, [name])\nname = FormControl("Name", Input("name"))\nanswer = Metric("Lights", 2)\n`, true);
    expect(slots(root)).toEqual(["skeleton:form", "ha-card"]);
    expect((root.querySelector(".oui-skeleton") as HTMLElement).style.height).toBe("300px");
    // `buttons` has started but is not complete yet: still a placeholder.
    frame(`root = Stack([form, answer])\nform = Form("plan", buttons, [name])\nname = FormControl("Name", Input("name"))\nanswer = Metric("Lights", 2)\nbuttons = Butt`, true);
    expect(slots(root)).toEqual(["skeleton:form", "ha-card"]);
    frame(`root = Stack([form, answer])\nform = Form("plan", buttons, [name])\nname = FormControl("Name", Input("name"))\nanswer = Metric("Lights", 2)\nbuttons = Buttons([Button("Save")])\n`, false);
    expect(root.querySelector(".oui-skeleton")).toBeNull();
    expect(root.querySelector("form, .oui-form")).not.toBeNull();
  });

  it("keeps a placeholder's height on what replaced it until the stream ends", () => {
    const { root, frame } = setup();
    frame(`root = Stack([note, more])\n`, true);
    const placeholder = root.querySelector<HTMLElement>(".oui-skeleton")!;
    const program = `root = Stack([note, more])\nnote = TextContent("Short")\nmore = TextContent("x")\n`;
    frame(program, true);
    const held = root.firstElementChild!.firstElementChild as HTMLElement;
    expect(held.classList.contains("oui-skeleton")).toBe(false);
    expect(held.style.minHeight).toBe(placeholder.style.height);
    frame(program, false);
    expect(held.style.minHeight).toBe("");
  });

  it("stops waiting for a statement that never arrived once the stream ends", () => {
    const { root, frame } = setup();
    const program = `root = Stack([note, climate])\nnote = TextContent("Evening")\n`;
    frame(program, true);
    expect(slots(root)).toEqual(["stub-card", "skeleton:climate"]);
    frame(program, false);
    expect(root.querySelector(".oui-skeleton")).toBeNull();
  });

  it("does not hold back a button whose action runs a query", () => {
    const { root, frame } = setup();
    frame(`root = Stack([b, more])\nq = Query("get_states", {domain: "light"}, {rows: []})\nb = Button("Refresh", Action([@Run(q)]))\n`, true);
    expect(root.querySelector("ha-button, button")?.textContent).toContain("Refresh");
  });

  it("can turn placeholders off", () => {
    const helpers = stubHelpers();
    const root = document.createElement("div");
    const renderer = new TreeRenderer(root);
    const session = new Session();
    const f = session.frame(`root = Stack([a, b])\na = TextContent("first")\n`, true);
    renderer.render(f.root, { helpers, hass: fakeHass(), view: f.view, pending: f.pending, placeholders: false });
    expect(root.querySelector(".oui-skeleton")).toBeNull();
  });
});
