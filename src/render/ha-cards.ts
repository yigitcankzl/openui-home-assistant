/**
 * The Home Assistant components: each becomes the built-in card of the same idea, created with
 * `loadCardHelpers().createCardElement()` and handed `hass` on every frame, so it is live.
 * A card is held back (a placeholder in its place) until its entity ids have streamed in whole.
 */
import type { ElementNode } from "@openuidev/lang-core";
import type { Mode, TreeRenderer } from "./renderer";
import { formatNumber, list, num, setText, str } from "./dom";

type Draw = (r: TreeRenderer, key: string, node: ElementNode, mode: Mode, form?: string) => HTMLElement;

const INACTIVE = ["off", "closed", "locked", "idle", "standby", "paused", "unavailable", "unknown", "not_home"];

/** Whether an entity's state counts as on (lights on, covers open, climate running, media playing). */
export function isActive(state: string | undefined): boolean {
  return state !== undefined && !INACTIVE.includes(state);
}

/** Tile card for one entity, with the feature HA shows for its domain unless features are off. */
export function tileConfig(entity: string, features = true): Record<string, unknown> {
  const domain = entity.split(".")[0];
  const feature: Record<string, string> = {
    light: "light-brightness",
    climate: "target-temperature",
    cover: "cover-open-close",
    fan: "fan-speed",
  };
  const config: Record<string, unknown> = { type: "tile", entity };
  if (features && feature[domain]) {
    config.features = [{ type: feature[domain] }];
    config.features_position = "bottom";
  }
  return config;
}

/** One entity id prop: the card once the id is complete, a placeholder before. */
const one =
  (config: (id: string, p: Record<string, unknown>, r: TreeRenderer) => Record<string, unknown>): Draw =>
  (r, key, node, mode) => {
    const id = str(node.props.entity_id);
    if (!r.ready(id, node)) return r.placeholder(key, node.componentId ?? "", "pending", mode, node.typeName);
    return r.card(key, node, config(id, node.props, r));
  };

/** A list of entity ids: the complete ones are drawn, the card waits for the first. */
const many =
  (config: (ids: string[], p: Record<string, unknown>) => Record<string, unknown>): Draw =>
  (r, key, node, mode) => {
    const ids = list(node.props.entity_ids).map(str).filter((id) => r.ready(id, node));
    if (!ids.length) return r.placeholder(key, node.componentId ?? "", "pending", mode, node.typeName);
    return r.card(key, node, config(ids, node.props));
  };

const PERIODS: Record<string, Record<string, unknown>> = {
  today: { calendar: { period: "day" } },
  yesterday: { calendar: { period: "day", offset: -1 } },
  this_week: { calendar: { period: "week" } },
  last_week: { calendar: { period: "week", offset: -1 } },
  this_month: { calendar: { period: "month" } },
};

export const HA_DRAW: Record<string, Draw> = {
  Metric: (r, key, node, mode) => {
    const slot = r.slot(key, `metric:${mode}`, () => {
      const el = mode === "card" ? document.createElement("ha-card") : document.createElement("div");
      el.className = `oui-metric ${mode}`;
      el.append(Object.assign(document.createElement("div"), { className: "label" }), Object.assign(document.createElement("div"), { className: "value" }));
      return { el };
    });
    slot.node = node;
    slot.el.classList.toggle("hero", r.takeHero());
    const [label, value] = Array.from(slot.el.children) as HTMLElement[];
    setText(label, str(node.props.label));
    // Reading a Query with no data yet: a shimmer where the number goes, never the query's defaults.
    const waiting = r.isWaiting(node);
    value.classList.toggle("pending", waiting);
    setText(value, waiting ? "\u00a0" : formatNumber(node.props.value));
    return slot.el;
  },
  Entity: (r, key, node, mode) => {
    const id = str(node.props.entity_id);
    if (!r.ready(id, node)) return r.placeholder(key, node.componentId ?? "", "pending", mode, "Entity");
    const el = r.card(key, node, tileConfig(id, !r.env.compact));
    // Marked while its entity is on, so a theme can light up active tiles.
    el.toggleAttribute("data-active", isActive(r.states()?.[id]?.state));
    return el;
  },
  History: many((ids, p) => ({ type: "history-graph", entities: ids, hours_to_show: num(p.hours, 24) })),
  Gauge: one((id, p) => ({ type: "gauge", entity: id, min: num(p.min, 0), max: num(p.max, 100), needle: true })),
  Thermostat: one((id) => ({ type: "thermostat", entity: id })),
  LightDial: one((id) => ({ type: "light", entity: id })),
  Humidifier: one((id) => ({ type: "humidifier", entity: id })),
  MediaControl: one((id) => ({ type: "media-control", entity: id })),
  Weather: one((id, p) => ({ type: "weather-forecast", entity: id, show_forecast: true, forecast_type: p.forecast === "hourly" ? "hourly" : "daily" })),
  AlarmPanel: one((id) => ({ type: "alarm-panel", entity: id, states: ["arm_home", "arm_away"] })),
  EntityButton: one((id, p) => ({ type: "button", entity: id, show_state: true, tap_action: { action: "toggle" }, ...(p.name ? { name: str(p.name) } : {}) })),
  Glance: many((ids, p) => ({ type: "glance", entities: ids, ...(p.title ? { title: str(p.title) } : {}) })),
  Entities: many((ids, p) => ({ type: "entities", entities: ids, ...(p.title ? { title: str(p.title) } : {}) })),
  Sensor: one((id, p) => ({ type: "sensor", entity: id, graph: "line", hours_to_show: num(p.hours, 24) })),
  StatisticsGraph: many((ids, p) => ({
    type: "statistics-graph",
    entities: ids,
    period: str(p.period) || "hour",
    days_to_show: num(p.days, 7),
    chart_type: p.chart_type === "bar" ? "bar" : "line",
  })),
  Statistic: one((id, p) => ({ type: "statistic", entity: id, stat_type: str(p.stat_type) || "change", period: PERIODS[str(p.period)] ?? PERIODS.today })),
  Logbook: many((ids, p) => ({ type: "logbook", target: { entity_id: ids }, hours_to_show: num(p.hours, 24) })),
  AreaCard: (r, key, node, mode) => {
    const id = str(node.props.area_id);
    const areas = (r.env.hass as { areas?: Record<string, unknown> } | undefined)?.areas;
    if (!/^[a-z0-9_]+$/.test(id) || (node.partial && !areas?.[id])) return r.placeholder(key, node.componentId ?? "", "pending", mode, "AreaCard");
    return r.card(key, node, { type: "area", area: id });
  },
  TodoList: one((id) => ({ type: "todo-list", entity: id })),
  Calendar: many((ids, p) => ({ type: "calendar", entities: ids, initial_view: str(p.view) || "dayGridMonth" })),
  MapCard: many((ids, p) => ({ type: "map", entities: ids, hours_to_show: num(p.hours, 0) })),
};

/** Heights of the cards above, for their placeholders (non-compact, then compact). */
export const HA_HEIGHT: Record<string, [number, number]> = {
  Metric: [86, 90],
  Entity: [112, 64],
  History: [240, 240],
  Gauge: [180, 180],
  Thermostat: [400, 400],
  LightDial: [340, 340],
  Humidifier: [400, 400],
  MediaControl: [170, 170],
  Weather: [220, 220],
  AlarmPanel: [440, 440],
  EntityButton: [150, 150],
  Glance: [110, 110],
  Entities: [210, 210],
  Sensor: [170, 170],
  StatisticsGraph: [320, 320],
  Statistic: [100, 100],
  Logbook: [260, 260],
  AreaCard: [210, 210],
  TodoList: [280, 280],
  Calendar: [440, 440],
  MapCard: [320, 320],
};
