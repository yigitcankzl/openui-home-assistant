/**
 * The card's component library: OpenUI's default library (react-ui 0.20.3 `openuiLibrary`, all 82
 * components with upstream's exact signatures, generated from spec/react-ui-0.20.3) plus Home
 * Assistant components that take entity ids and render Home Assistant's own cards.
 */
import { createLibrary, defineAction, defineComponent, defineFunction } from "@openuidev/lang-core";
import type { ToolSpec } from "@openuidev/lang-core";
import { z } from "zod/v4";
import { OPENUI_DEFAULT_COMPONENTS, OPENUI_DEFAULT_GROUPS } from "./openui-default.generated";

// The renderer owns drawing; lang-core only needs names and schemas.
const component = null;
const ids = z.array(z.string());

export const Upper = defineFunction({
  name: "Upper",
  description: "The text in upper case",
  params: z.object({ text: z.string() }),
  returns: z.string(),
  fn: ({ text }) => String(text ?? "").toUpperCase(),
});

export const CopyToClipboard = defineAction({
  name: "CopyToClipboard",
  description: "Copies text to the clipboard",
  params: z.object({ text: z.string() }),
});

// ── Home Assistant: each renders the built-in card of the same idea and stays live ──

const ha = (name: string, description: string, props: z.ZodObject) => defineComponent({ name, description, props, component });

export const HA_COMPONENTS = [
  ha("Metric", "The screen's answer: a labeled number, drawn like Home Assistant's entity card. The label reads on from the number.", z.object({ label: z.string(), value: z.number() })),
  ha("Entity", "A Home Assistant entity as a tile card: name, state, and a tap to toggle or open it", z.object({ entity_id: z.string() })),
  ha("History", "A history graph of one or more entities over the last hours (default 24)", z.object({ entity_ids: ids, hours: z.number().optional() })),
  ha("Gauge", "A gauge card for one numeric entity, between min and max (default 0 and 100)", z.object({ entity_id: z.string(), min: z.number().optional(), max: z.number().optional() })),
  ha("Thermostat", "The thermostat card: a dial to set a climate entity's target temperature", z.object({ entity_id: z.string() })),
  ha("LightDial", "The light card: a big brightness dial for one light", z.object({ entity_id: z.string() })),
  ha("Humidifier", "The humidifier card: a dial for a humidifier's target humidity", z.object({ entity_id: z.string() })),
  ha("MediaControl", "The media control card for a media_player: artwork, title, play/pause, volume", z.object({ entity_id: z.string() })),
  ha("Weather", "The weather forecast card for a weather entity", z.object({ entity_id: z.string(), forecast: z.enum(["daily", "hourly"]).optional() })),
  ha("AlarmPanel", "The alarm panel card: arm and disarm an alarm_control_panel with a keypad", z.object({ entity_id: z.string() })),
  ha("EntityButton", "A big button card that toggles one entity (a light, switch, scene or script)", z.object({ entity_id: z.string(), name: z.string().optional() })),
  ha("Glance", "A glance card: several entities in one row, icon and state each", z.object({ entity_ids: ids, title: z.string().optional() })),
  ha("Entities", "An entities card: a titled list of entities with their toggles and states", z.object({ entity_ids: ids, title: z.string().optional() })),
  ha("Sensor", "A sensor card: the current value and a small graph of the last hours (default 24)", z.object({ entity_id: z.string(), hours: z.number().optional() })),
  ha("StatisticsGraph", "A statistics graph of long-term statistics: energy per day, temperature per hour", z.object({ entity_ids: ids, period: z.enum(["5minute", "hour", "day", "week", "month"]).optional(), days: z.number().optional(), chart_type: z.enum(["line", "bar"]).optional() })),
  ha("Statistic", "One statistic of an entity over a calendar period, e.g. the change of an energy meter today", z.object({ entity_id: z.string(), stat_type: z.enum(["change", "mean", "min", "max"]).optional(), period: z.enum(["today", "yesterday", "this_week", "last_week", "this_month"]).optional() })),
  ha("Logbook", "A logbook card: what happened to these entities in the last hours (default 24)", z.object({ entity_ids: ids, hours: z.number().optional() })),
  ha("AreaCard", "An area card: the area's picture or icon with its sensors and lights", z.object({ area_id: z.string() })),
  ha("TodoList", "A to-do list card for a todo entity, with add and check off", z.object({ entity_id: z.string() })),
  ha("Calendar", "A calendar card with the events of calendar entities", z.object({ entity_ids: ids, view: z.enum(["dayGridMonth", "dayGridDay", "listWeek"]).optional() })),
  ha("MapCard", "A map card with the location of person, device_tracker or zone entities", z.object({ entity_ids: ids, hours: z.number().optional() })),
];

export const HA_NAMES = HA_COMPONENTS.map((c) => c.name);

export const library = createLibrary({
  components: [...OPENUI_DEFAULT_COMPONENTS, ...HA_COMPONENTS],
  componentGroups: [
    ...OPENUI_DEFAULT_GROUPS,
    {
      name: "Home Assistant",
      components: HA_NAMES,
      notes: [
        "- These render Home Assistant's own cards and update live. Use them for real devices and sensors.",
        "- Only use entity ids from the context you were given, domain included.",
      ],
    },
  ],
  functions: [Upper],
  actions: [CopyToClipboard],
  root: "Stack",
  id: "openui-home-assistant",
});

const obj = (properties: Record<string, unknown>, required: string[] = []) => ({ type: "object", properties, required });
const stateRow = obj({ entity_id: { type: "string" }, name: { type: "string" }, state: { type: "string" }, domain: { type: "string" }, area: { type: "string" }, unit: { type: "string" } });

/** The tools Query/Mutation can call. Implemented in the browser through `hass` (src/runtime/tools.ts). */
export const TOOLS: ToolSpec[] = [
  {
    name: "get_states",
    description: "Entities with their current state. Filter by domain (\"light\", or a list like [\"light\", \"switch\", \"fan\"]), area id and/or state (\"on\"). Updates live.",
    inputSchema: obj({ domain: { anyOf: [{ type: "string" }, { type: "array", items: { type: "string" } }] }, area: { type: "string" }, state: { type: "string" } }),
    outputSchema: obj({ rows: { type: "array", items: stateRow }, count: { type: "number" } }),
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_entity",
    description: "One entity: state, name, unit and attributes. Updates live.",
    inputSchema: obj({ entity_id: { type: "string" } }, ["entity_id"]),
    outputSchema: obj({ entity_id: { type: "string" }, name: { type: "string" }, state: { type: "string" }, unit: { type: "string" }, attributes: { type: "object" } }),
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_history",
    description: "Statistics for entities over the last hours. For energy meters (kWh) use change, the energy used in that period; mean/min/max are only for measurements like temperature. period is \"hour\" (default), \"day\" or \"week\". rows has one row per entity per period (start, day label, mean, min, max, change); totals has one row per entity.",
    inputSchema: obj({ entity_ids: { type: "array", items: { type: "string" } }, hours: { type: "number" }, period: { type: "string", enum: ["hour", "day", "week"] } }, ["entity_ids"]),
    outputSchema: obj({
      rows: { type: "array", items: obj({ entity_id: { type: "string" }, start: { type: "string" }, day: { type: "string" }, mean: { type: "number" }, min: { type: "number" }, max: { type: "number" }, change: { type: "number" } }) },
      totals: { type: "array", items: obj({ entity_id: { type: "string" }, name: { type: "string" }, change: { type: "number" }, mean: { type: "number" }, max: { type: "number" }, unit: { type: "string" } }) },
    }),
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_areas",
    description: "The home's areas.",
    inputSchema: obj({}),
    outputSchema: obj({ rows: { type: "array", items: obj({ area_id: { type: "string" }, name: { type: "string" } }) } }),
    annotations: { readOnlyHint: true },
  },
  {
    name: "call_service",
    description: "Call a Home Assistant service, e.g. { domain: \"light\", service: \"turn_off\", data: { entity_id: [\"light.kitchen\"] } }. Use with Mutation.",
    inputSchema: obj({ domain: { type: "string" }, service: { type: "string" }, data: { type: "object" } }, ["domain", "service"]),
    outputSchema: obj({ ok: { type: "boolean" } }),
    annotations: { destructiveHint: false },
  },
];
