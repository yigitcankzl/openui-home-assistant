import { describe, expect, it } from "vitest";
import { Session } from "../src/runtime/session";
import { TreeRenderer } from "../src/render/renderer";
import { fakeHass, stubHelpers } from "./fake-hass";

const PROGRAM = `root = Stack([title, lights, Stack([kpi, temp], "row"), actions, hist])
title = Card("Evening mode", [intro])
intro = Text("Dim the living room and warm the lights.")
lights = Stack([Entity("light.ceiling_lights"), Entity("light.kitchen_lights")], "row")
kpi = Metric("Lights on", 2)
temp = Gauge("sensor.outside_temperature", -10, 40)
actions = Stack([Button("Movie", null, "primary"), Button("All off", null, "secondary")], "row")
hist = History(["sensor.outside_temperature"], 24)
`;

function chunks(text: string, size: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < text.length; i += size) out.push(text.slice(i, i + size));
  return out;
}

/** Every element in the tree, in document order, without the skeleton. */
const all = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>("*")].filter((el) => !el.classList.contains("oui-skeleton") && el.closest("stub-card") === el || (!el.closest("stub-card") && !el.classList.contains("oui-skeleton")));

describe("streaming", () => {
  it("only appends: every element of a frame stays, in order, in every later frame", () => {
    const helpers = stubHelpers();
    const root = document.createElement("div");
    const renderer = new TreeRenderer(root);
    const session = new Session();
    const hass = fakeHass();
    let text = "";
    let previous: HTMLElement[] = [];
    let created = 0;
    let reused = 0;
    for (const chunk of chunks(PROGRAM, 9)) {
      text += chunk;
      const frame = session.frame(text, true);
      const stats = renderer.render(frame.root, { helpers, hass, view: frame.view, pending: frame.result?.meta.unresolved.length });
      created += stats.created;
      reused += stats.reused;
      const now = all(root);
      // Elements from earlier frames are all still here, in the same relative order.
      const kept = now.filter((el) => previous.includes(el));
      expect(kept).toEqual(previous.filter((el) => now.includes(el)));
      expect(previous.filter((el) => !now.includes(el)).filter((el) => el.isConnected === false && !el.classList.contains("oui-skeleton"))).toEqual([]);
      previous = now;
    }
    const final = session.frame(text, false);
    renderer.render(final.root, { helpers, hass, view: final.view });
    // Each native card was created once and then only reconfigured.
    const finalCards = root.querySelectorAll("stub-card").length;
    expect(helpers.created.length).toBe(finalCards);
    expect(reused).toBeGreaterThan(created * 3);
  });

  it("shows one skeleton below the tree for statements still to come, and none at the end", () => {
    const helpers = stubHelpers();
    const root = document.createElement("div");
    const renderer = new TreeRenderer(root);
    const session = new Session();
    let frame = session.frame(`root = Stack([a, b])\na = Text("first")\n`, true);
    renderer.render(frame.root, { helpers, hass: fakeHass(), view: frame.view, pending: frame.result?.meta.unresolved.length });
    expect(root.lastElementChild?.className).toBe("oui-skeleton");
    frame = session.frame(`root = Stack([a, b])\na = Text("first")\nb = Text("second")\n`, false);
    renderer.render(frame.root, { helpers, hass: fakeHass(), view: frame.view, pending: frame.result?.meta.unresolved.length });
    expect(root.querySelector(".oui-skeleton")).toBeNull();
  });

  it("updates a card's config in place as its statement streams", () => {
    const helpers = stubHelpers();
    const root = document.createElement("div");
    const renderer = new TreeRenderer(root);
    const session = new Session();
    const hass = fakeHass();
    const steps = [`root = Stack([t])\nt = Text("Hel`, `root = Stack([t])\nt = Text("Hello wor`, `root = Stack([t])\nt = Text("Hello world")\n`];
    const seen = new Set<Element>();
    for (const text of steps) {
      const frame = session.frame(text, true);
      renderer.render(frame.root, { helpers, hass, view: frame.view });
      seen.add(root.querySelector("stub-card")!);
    }
    expect(seen.size).toBe(1);
    expect(helpers.created).toHaveLength(1);
    expect(root.querySelector("stub-card")!.textContent).toContain("Hello world");
  });

  it("holds a card back until its entity id is complete, so HA never gets a config it rejects", () => {
    const helpers = stubHelpers();
    const root = document.createElement("div");
    const renderer = new TreeRenderer(root);
    const session = new Session();
    const hass = fakeHass();
    for (const text of [`root = Stack([g])\ng = Gauge("`, `root = Stack([g])\ng = Gauge("sensor.outside_temperature")\n`]) {
      const frame = session.frame(text, true);
      renderer.render(frame.root, { helpers, hass, view: frame.view });
    }
    expect(root.querySelector("hui-error-card")).toBeNull();
    expect(root.querySelector("stub-card")?.getAttribute("data-type")).toBe("gauge");
  });
});
