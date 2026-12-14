import { beforeAll, describe, expect, it } from "vitest";
import "../src/main";
import type { OpenUICard } from "../src/card/openui-card";
import { fakeHass, installHelpers, settle, type FakeHass } from "./fake-hass";

let helpers: ReturnType<typeof installHelpers>;
beforeAll(() => {
  helpers = installHelpers();
});

async function mount(config: Record<string, unknown>, hass: FakeHass = fakeHass()) {
  const card = document.createElement("openui-card") as OpenUICard;
  card.setConfig({ type: "custom:openui-card", ...config });
  card.hass = hass;
  document.body.append(card);
  await settle();
  return card;
}

const screen = (card: OpenUICard) => card.shadowRoot!.querySelector(".oui-screen")!;

const WHATS_ON = `root = Stack([list, off])
lightsOn = Query("get_states", { domain: "light", state: "on" }, { rows: [] })
list = Table([Col("On now", lightsOn.rows.name)])
count = Metric("Lights on", @Count(lightsOn.rows))
off = Stack([count, Button("All off", @Run(allOff))])
allOff = Mutation("call_service", { domain: "light", service: "turn_off", data: { entity_id: lightsOn.rows.entity_id } })
`;

describe("the card", () => {
  it("renders a kept program from its config with no model call", async () => {
    const hass = fakeHass();
    const card = await mount({ program: `root = Stack([Entity("light.bed_light"), TextContent("Saved")])\n` }, hass);
    const types = [...screen(card).querySelectorAll("stub-card")].map((el) => (el as HTMLElement).dataset.type);
    expect(types).toEqual(["tile", "markdown"]);
    expect(hass.subscriptions).toEqual([]);
    expect(card.shadowRoot!.querySelector(".prompt")).toBeNull();
    card.remove();
  });

  it("keeps a Query live: a state change re-renders without the model", async () => {
    let hass = fakeHass();
    const card = await mount({ program: WHATS_ON }, hass);
    expect(screen(card).querySelector(".oui-metric .value")!.textContent).toBe("2");
    expect(screen(card).textContent).toContain("Kitchen Lights");
    hass = hass.setState("light.kitchen_lights", "off");
    card.hass = hass;
    await settle(8);
    expect(screen(card).querySelector(".oui-metric .value")!.textContent).toBe("1");
    expect(screen(card).querySelector("stub-card")!.textContent).not.toContain("Kitchen Lights");
    expect(hass.subscriptions).toEqual([]);
    card.remove();
  });

  it("runs a Mutation through callService with the evaluated args", async () => {
    const hass = fakeHass();
    const toasts: string[] = [];
    const card = await mount({ program: WHATS_ON }, hass);
    card.addEventListener("hass-notification", (e) => toasts.push((e as CustomEvent).detail.message));
    const button = [...screen(card).querySelectorAll("button")].find((b) => b.textContent === "All off")!;
    button.click();
    await settle();
    expect(hass.serviceCalls).toEqual([
      { domain: "light", service: "turn_off", data: { entity_id: ["light.ceiling_lights", "light.kitchen_lights"] } },
    ]);
    expect(toasts[0]).toContain("light.turn_off");
    card.remove();
  });

  it("refuses a service domain outside the allowlist", async () => {
    const hass = fakeHass();
    const card = await mount(
      { allowed_domains: ["switch"], program: `root = Stack([Button("Lock", @Run(m))])\nm = Mutation("call_service", { domain: "lock", service: "unlock", data: {} })\n` },
      hass,
    );
    screen(card).querySelector("button")!.click();
    await settle();
    expect(hass.serviceCalls).toEqual([]);
    card.remove();
  });

  it("streams a live answer, then Keep saves it and a reload renders it with no model call", async () => {
    const reply = [`root = Stack([t, `, `e])\nt = TextContent("Evening")\n`, `e = Entity("light.ceiling_lights")\n`];
    const dashboard = { views: [{ title: "Home", sections: [{ cards: [{ type: "custom:openui-card" }] }] }] };
    let saved: Record<string, unknown> | null = null;
    const hass = fakeHass({
      stream: (_message, emit) => {
        reply.forEach((text, i) => setTimeout(() => emit({ type: "chunk", text }), 20 * i));
        setTimeout(() => emit({ type: "done", model: "test-model" }), 80);
      },
      ws: (message) => {
        if (message.type === "lovelace/config") return structuredClone(dashboard);
        if (message.type === "lovelace/config/save") saved = message.config as Record<string, unknown>;
        return null;
      },
    });
    const card = await mount({}, hass);
    await card.ask("set up evening mode");
    await settle();
    expect(hass.subscriptions[0]).toMatchObject({ type: "openui/generate", prompt: "set up evening mode" });
    expect(String(hass.subscriptions[0].context)).toContain("light.ceiling_lights | Ceiling Lights | on | Living Room");
    expect([...screen(card).querySelectorAll("stub-card")].map((el) => (el as HTMLElement).dataset.type)).toEqual(["markdown", "tile"]);

    await card.keep();
    const program = (saved as unknown as typeof dashboard).views[0].sections[0].cards[0] as { program?: string };
    expect(program.program).toContain(`e = Entity("light.ceiling_lights")`);
    card.remove();

    const fresh = fakeHass();
    const reloaded = await mount(program, fresh);
    expect([...screen(reloaded).querySelectorAll("stub-card")].map((el) => (el as HTMLElement).dataset.type)).toEqual(["markdown", "tile"]);
    expect(fresh.subscriptions).toEqual([]);
    reloaded.remove();
  });

  it("does not try to save the dashboard for a user who is not an admin", async () => {
    const calls: string[] = [];
    const hass = fakeHass({
      stream: (_message, emit) => {
        emit({ type: "chunk", text: `root = Stack([m])\nm = Metric("Lights on", 2)\n` });
        emit({ type: "done" });
      },
      ws: (message) => {
        calls.push(String(message.type));
        return null;
      },
    });
    (hass as { user?: { is_admin?: boolean } }).user = { is_admin: false };
    const card = await mount({}, hass);
    await card.ask("lights");
    await settle();
    await card.keep();
    expect(calls.filter((type) => type.startsWith("lovelace/"))).toEqual([]);
    expect(card.shadowRoot?.textContent).toContain("needs an admin user");
    card.remove();
  });

  it("sends lang-core errors back to the model once, as an edit", async () => {
    const replies = [`root = Stack([m])\nm = Metric("Broken")\n`, `m = Metric("Fixed", 3)\n`];
    const hass = fakeHass({
      stream: (_message, emit) => {
        emit({ type: "chunk", text: replies.shift() ?? "" });
        emit({ type: "done" });
      },
    });
    const card = await mount({}, hass);
    await card.ask("a metric");
    await settle();
    expect(hass.subscriptions).toHaveLength(2);
    expect(hass.subscriptions[1]).toMatchObject({ program: `root = Stack([m])\nm = Metric("Broken")\n` });
    expect((hass.subscriptions[1].errors as { code: string }[])[0].code).toBe("missing-required");
    expect(screen(card).querySelector(".oui-metric .value")!.textContent).toBe("3");
    card.remove();
  });

  it("repairs an unknown component inside a form too", async () => {
    const replies = [
      `root = Stack([f])\nf = Form("x", Buttons([Button("Save")]), [FormControl("Name", TextInput("name"))])\n`,
      `f = Form("x", Buttons([Button("Save")]), [FormControl("Name", Input("name"))])\n`,
    ];
    const hass = fakeHass({
      stream: (_message, emit) => {
        emit({ type: "chunk", text: replies.shift() ?? "" });
        emit({ type: "done" });
      },
    });
    const card = await mount({}, hass);
    await card.ask("a form");
    await settle();
    expect(hass.subscriptions).toHaveLength(2);
    expect((hass.subscriptions[1].errors as { code: string }[]).map((e) => e.code)).toContain("unknown-component");
    card.remove();
  });

  it("replays a recorded demo with no model", async () => {
    const hass = fakeHass();
    const card = await mount({ demo: "evening" }, hass);
    await settle(30);
    expect(screen(card).children.length).toBeGreaterThan(0);
    expect(hass.subscriptions).toEqual([]);
    expect(helpers.created.length).toBeGreaterThan(0);
    card.remove();
  });
});

describe("live answers on a public instance", () => {
  it("shows how many live answers are left and points at recorded answers when refused", async () => {
    const limits = { public: true, live: true, left: 1, max_prompt: 400, model: true };
    const hass = fakeHass({
      ws: (message) => (message.type === "openui/limits" ? limits : null),
      stream: (_message, emit) => emit({ type: "error", message: "You have used this hour's live answers (5).", limited: true, limits: { ...limits, left: 0 } }),
    });
    const card = await mount({}, hass);
    await settle();
    expect(card.shadowRoot!.querySelector(".badge")!.textContent).toContain("1 left");
    expect(card.shadowRoot!.querySelector<HTMLInputElement>(".prompt-input")!.maxLength).toBe(400);
    await card.ask("lights");
    await settle();
    expect(card.shadowRoot!.querySelector(".badge")!.textContent).toContain("0 left");
    expect(card.shadowRoot!.querySelector(".demos.suggest .hint")!.textContent).toBe("Recorded answers:");
    expect(card.shadowRoot!.querySelector(".status")!.textContent).toContain("live answers");
    card.remove();
  });

  it("says recorded answers only when the public instance has live answers off", async () => {
    const hass = fakeHass({ ws: (message) => (message.type === "openui/limits" ? { public: true, live: false, left: null, max_prompt: 400, model: true } : null) });
    const card = await mount({}, hass);
    await settle();
    expect(card.shadowRoot!.querySelector(".badge")!.textContent).toBe("Recorded answers");
    card.remove();
  });
});
