/**
 * Every component of OpenUI's default library (82) and every Home Assistant component renders
 * through this renderer, from the gallery program and upstream's six example programs, and the
 * interactive ones work when clicked and typed into.
 */
import { readFileSync } from "node:fs";
import { isElementNode, type ElementNode } from "@openuidev/lang-core";
import { describe, expect, it } from "vitest";
import { HA_NAMES } from "../src/library/library";
import { draw } from "./draw";
import { tick } from "./fake-hass";

const upstream = JSON.parse(readFileSync("spec/react-ui-0.20.3/library.json", "utf8"));
const NAMES = Object.keys(upstream.components);
const examples = JSON.parse(readFileSync("spec/react-ui-0.20.3/examples.json", "utf8")) as { title: string; program: string }[];
const gallery = readFileSync("test/programs/gallery.oui", "utf8");

/** Component types in an evaluated tree. */
function types(value: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((v) => types(v, out));
  else if (isElementNode(value)) {
    out.add(value.typeName);
    Object.values(value.props).forEach((v) => types(v, out));
  } else if (value && typeof value === "object") Object.values(value).forEach((v) => types(v, out));
  return out;
}

const settle = async (n = 4) => {
  for (let i = 0; i < n; i++) await tick(0);
};

describe("all 82 default-library components render", () => {
  const { root, renderer, frame, session } = draw(gallery);
  const used = types(frame.root);

  it("the gallery program uses every one of the 82 and parses without errors", () => {
    expect(NAMES.filter((name) => !used.has(name))).toEqual([]);
    expect(session.errors.filter((e) => e.severity !== "warning")).toEqual([]);
  });

  it("draws them with no unknown component and no diagnostic", () => {
    expect(renderer.unknown).toEqual([]);
    expect(root.textContent).not.toContain("Unknown component");
  });

  it("draws charts as SVG with a mark per value and a text summary", () => {
    const charts = root.querySelectorAll("svg.oui-chart");
    expect(charts.length).toBe(9);
    const bar = charts[0];
    expect(bar.querySelectorAll("rect").length).toBe(14);
    expect(bar.getAttribute("aria-label")).toContain("Heating: Mon 5.1");
    expect(root.querySelector(".oui-legend")!.textContent).toContain("Lights");
  });

  it("draws layout, content and card blocks with their parts", () => {
    expect(root.querySelectorAll(".oui-tab").length).toBe(2);
    expect(root.querySelectorAll("details.oui-details").length).toBe(2);
    expect(root.querySelectorAll(".oui-steps li").length).toBe(3);
    expect(root.querySelectorAll(".oui-slide").length).toBe(3);
    expect(root.querySelectorAll(".oui-separator").length).toBe(1);
    expect(root.querySelector(".oui-code code")!.textContent).toContain("platform: demo");
    expect(root.querySelectorAll(".oui-card-item.SnippetCardItem").length).toBe(2);
    expect(root.querySelectorAll(".oui-card-item.CompositeCardItem button").length).toBe(1);
    expect(root.querySelector(".oui-metric-inline .trend.down")).not.toBeNull();
    expect(root.querySelector(".oui-entity-list .row.footer")!.textContent).toContain("2 devices");
    expect(root.querySelectorAll(".oui-table td .oui-tag").length).toBe(3);
  });

  it("draws upstream's six example programs", () => {
    for (const { title, program } of examples) {
      const run = draw(program);
      expect(run.renderer.unknown, title).toEqual([]);
      expect(run.root.children.length, title).toBeGreaterThan(0);
      expect(run.session.errors.filter((e) => e.severity !== "warning"), title).toEqual([]);
    }
  });
});

describe("the interactive components work", () => {
  it("Tabs switch on click and keep the pick", async () => {
    const { root } = draw(gallery);
    const tabs = root.querySelectorAll<HTMLButtonElement>(".oui-tab");
    expect(root.querySelector(".oui-tabpanel")!.textContent).toContain("Three lights");
    tabs[1].click();
    await settle();
    expect(root.querySelector(".oui-tabpanel")!.textContent).toContain("dim to 30%");
    expect(tabs[1].getAttribute("aria-selected")).toBe("true");
  });

  it("a Button with @Set opens the Modal, its Close button closes it", async () => {
    const { root, frame } = draw(gallery);
    expect(root.querySelector("dialog.oui-modal .oui-stack-column")!.children.length).toBe(0);
    [...root.querySelectorAll("button")].find((b) => b.textContent === "Open the modal")!.click();
    await settle();
    expect(frame.view.store.get("$showModal")).toBe(true);
    const dialog = root.querySelector("dialog.oui-modal")!;
    expect(dialog.textContent).toContain("2700 K");
    [...dialog.querySelectorAll("button")].find((b) => b.textContent === "Close")!.click();
    await settle();
    expect(frame.view.store.get("$showModal")).toBe(false);
  });

  it("form fields write the form state: slider, checkboxes, radios, switches, chips, option cards, select", async () => {
    const { root, frame } = draw(gallery);
    await settle();
    const get = (name: string) => frame.view.getFieldValue("scene", name);
    // Defaults are seeded once the stream is done.
    expect(get("brightness")).toEqual([30]);
    expect(get("mode")).toBe("warm");
    expect(get("days")).toEqual(["sat", "sun"]);
    const range = root.querySelector<HTMLInputElement>("input.oui-range")!;
    range.value = "70";
    range.dispatchEvent(new Event("input"));
    const checkbox = root.querySelectorAll<HTMLInputElement>(".oui-choices.checkbox input")[1];
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event("change"));
    const radio = root.querySelectorAll<HTMLInputElement>(".oui-choices.radio input")[1];
    radio.checked = true;
    radio.dispatchEvent(new Event("change"));
    const sw = root.querySelectorAll<HTMLInputElement>(".oui-choices.switch input")[0];
    sw.checked = true;
    sw.dispatchEvent(new Event("change"));
    root.querySelectorAll<HTMLButtonElement>(".oui-chip")[0].click();
    root.querySelectorAll<HTMLButtonElement>(".oui-option-cards .oui-option-card")[1].click();
    await settle();
    expect(get("brightness")).toEqual([70]);
    expect(get("include")).toMatchObject({ blinds: true });
    expect(get("mode")).toBe("cool");
    expect(get("extras")).toMatchObject({ music: true });
    expect(get("days")).toEqual(["sat", "sun", "mon"]);
    expect(get("style")).toBe("bright");
    expect(root.querySelectorAll(".oui-chip")[0].getAttribute("aria-pressed")).toBe("true");
  });

  it("a Form button checks the rules first and shows the message", async () => {
    const { root, events } = draw(gallery);
    await settle();
    const save = [...root.querySelectorAll("button")].find((b) => b.textContent === "Save scene")!;
    save.click();
    await settle();
    expect(events).toEqual([]);
    expect(root.querySelector(".oui-form .oui-error")!.textContent).not.toBe("");
    const input = root.querySelector<HTMLInputElement>(".oui-form input.oui-input")!;
    input.value = "Movie night";
    input.dispatchEvent(new Event("input"));
    await settle();
    save.click();
    await settle();
    expect(events).toMatchObject([{ type: "continue_conversation", humanFriendlyMessage: "Save scene", formName: "scene" }]);
  });

  it("a card block's action runs on click with the item as the message", async () => {
    const { root, events } = draw(gallery);
    root.querySelector<HTMLElement>(".oui-card-item.SnippetCardItem")!.click();
    await settle();
    expect(events).toMatchObject([{ type: "continue_conversation" }]);
  });

  it("an EditableTable counts changes, and Save Changes writes the rows to its field", async () => {
    const { root, frame, events } = draw(gallery);
    const cell = root.querySelector<HTMLInputElement>(".oui-editable input.oui-cell")!;
    cell.value = "Lounge";
    cell.dispatchEvent(new Event("input"));
    await settle();
    expect(root.querySelector(".oui-editable-foot .count")!.textContent).toBe("1 changed");
    [...root.querySelectorAll<HTMLButtonElement>(".oui-editable-foot button")].find((b) => b.textContent === "Save Changes")!.click();
    await settle();
    expect(frame.view.getFieldValue(undefined, "schedule")).toEqual([
      { id: "1", values: ["Lounge", 30, "warm"] },
      { id: "2", values: ["Kitchen", 80, "cool"] },
    ]);
    expect(events).toMatchObject([{ humanFriendlyMessage: "Save Changes" }]);
  });

  it("a bound Callout dismisses itself after 3 s by writing false", async () => {
    const { frame } = draw(`root = Stack([c])\n$shown = true\nc = Callout("success", "Saved", "Done.", $shown)\n`);
    expect(frame.view.store.get("$shown")).toBe(true);
    await tick(3100);
    expect(frame.view.store.get("$shown")).toBe(false);
  });

  it("IconButton and ListItem run their actions", async () => {
    const { root, events } = draw(gallery);
    root.querySelector<HTMLButtonElement>('button.oui-icon-button[aria-label="Refresh"]')!.click();
    [...root.querySelectorAll<HTMLButtonElement>(".oui-list-item button")][0].click();
    await settle();
    expect(events.map((e) => (e as { humanFriendlyMessage: string }).humanFriendlyMessage)).toEqual(["Refresh", "Turn off the kitchen"]);
  });
});

describe("Home Assistant components", () => {
  it("are all drawn as native cards", () => {
    const program = `root = Stack([${HA_NAMES.filter((n) => n !== "Metric").map((n) => `${n}(${n === "AreaCard" ? '"kitchen"' : /^(History|Glance|Entities|StatisticsGraph|Logbook|Calendar|MapCard)$/.test(n) ? '["light.bed_light"]' : '"light.bed_light"'})`).join(", ")}, Metric("Lights on", 2)])`;
    const { root, renderer, frame } = draw(program);
    expect(renderer.unknown).toEqual([]);
    expect(root.querySelectorAll("stub-card").length).toBe(HA_NAMES.length - 1);
    expect([...types(frame.root as ElementNode)].sort()).toEqual([...HA_NAMES, "Stack"].sort());
  });
});
