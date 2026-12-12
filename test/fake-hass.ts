/** A fake `hass` and stubbed card helpers: enough Home Assistant for the card to run in happy-dom. */
import type { CardHelpers } from "../src/render/renderer";
import type { Hass, HassEntity } from "../src/runtime/tools";

export interface FakeHass extends Hass {
  serviceCalls: { domain: string; service: string; data?: Record<string, unknown> }[];
  wsCalls: Record<string, unknown>[];
  subscriptions: Record<string, unknown>[];
  /** Change one entity the way HA does: a new states object with a new entity object. */
  setState(entityId: string, state: string, attributes?: Record<string, unknown>): FakeHass;
}

const entity = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id,
  state,
  attributes: { friendly_name: entity_id.split(".")[1].replace(/_/g, " "), ...attributes },
});

export function fakeHass(overrides: { ws?: (message: Record<string, unknown>) => unknown; stream?: (message: Record<string, unknown>, emit: (event: unknown) => void) => void } = {}): FakeHass {
  const serviceCalls: FakeHass["serviceCalls"] = [];
  const wsCalls: FakeHass["wsCalls"] = [];
  const subscriptions: FakeHass["subscriptions"] = [];
  const make = (states: Record<string, HassEntity>): FakeHass => ({
    states,
    areas: { living_room: { area_id: "living_room", name: "Living Room" }, kitchen: { area_id: "kitchen", name: "Kitchen" } },
    entities: {
      "light.ceiling_lights": { entity_id: "light.ceiling_lights", area_id: "living_room" },
      "light.kitchen_lights": { entity_id: "light.kitchen_lights", area_id: "kitchen" },
      "light.bed_light": { entity_id: "light.bed_light", area_id: null },
    },
    devices: {},
    serviceCalls,
    wsCalls,
    subscriptions,
    async callService(domain, service, data) {
      serviceCalls.push({ domain, service, data });
    },
    async callWS<T>(message: Record<string, unknown>) {
      wsCalls.push(message);
      return (overrides.ws?.(message) ?? null) as T;
    },
    connection: {
      async subscribeMessage(cb, message) {
        subscriptions.push(message);
        queueMicrotask(() => overrides.stream?.(message, cb));
        return () => {};
      },
    },
    setState(entityId, state, attributes) {
      const old = states[entityId];
      return make({ ...states, [entityId]: entity(entityId, state, { ...old?.attributes, ...attributes }) });
    },
  });
  return make({
    "light.ceiling_lights": entity("light.ceiling_lights", "on", { friendly_name: "Ceiling Lights" }),
    "light.kitchen_lights": entity("light.kitchen_lights", "on", { friendly_name: "Kitchen Lights" }),
    "light.bed_light": entity("light.bed_light", "off", { friendly_name: "Bed Light" }),
    "switch.decorative_lights": entity("switch.decorative_lights", "on", { friendly_name: "Decorative Lights" }),
    "climate.hvac": entity("climate.hvac", "cool", { friendly_name: "Hvac", temperature: 21 }),
    "sensor.outside_temperature": entity("sensor.outside_temperature", "15.6", { unit_of_measurement: "°C" }),
  });
}

/** A stand-in native card: records every config it gets and the hass it was handed. */
export class StubCard extends HTMLElement {
  configs: Record<string, unknown>[] = [];
  hass: unknown;
  setConfig(config: Record<string, unknown>) {
    if (config.type === "gauge" && !config.entity) throw new Error("Entity required");
    this.configs.push(config);
    this.dataset.type = String(config.type);
    this.textContent = JSON.stringify(config);
  }
}
if (!customElements.get("stub-card")) customElements.define("stub-card", StubCard);

export function stubHelpers(): CardHelpers & { created: Record<string, unknown>[] } {
  const created: Record<string, unknown>[] = [];
  return {
    created,
    createCardElement(config) {
      created.push(config);
      const el = document.createElement("stub-card") as StubCard;
      try {
        el.setConfig(config);
      } catch {
        // Like HA: a rejected config gives an error card.
        return document.createElement("hui-error-card");
      }
      return el;
    },
  };
}

export function installHelpers(): ReturnType<typeof stubHelpers> {
  const helpers = stubHelpers();
  (window as unknown as { loadCardHelpers: () => Promise<CardHelpers> }).loadCardHelpers = async () => helpers;
  return helpers;
}

export const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

/** Let frames, queries and microtasks run. */
export async function settle(rounds = 6) {
  for (let i = 0; i < rounds; i++) await tick(120);
}
