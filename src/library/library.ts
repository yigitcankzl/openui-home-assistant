/**
 * The card's component library: the 12 components of the OpenUI 1.0 fixture library (same names,
 * prop order and types as spec/fixtures/1.0/library.json), plus three Home Assistant components
 * that take entity ids and render the matching built-in card.
 */
import { createLibrary, defineAction, defineComponent, defineFunction, steps, action } from "@openuidev/lang-core";
import type { ToolSpec } from "@openuidev/lang-core";
import { reactive } from "@openuidev/lang-core/runtime";
import { z } from "zod/v4";

const anyList = z.array(z.any());
// The renderer owns drawing; lang-core only needs names and schemas.
const component = null;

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

const Stack = defineComponent({
  name: "Stack",
  description: "Lays out children in a column or a row",
  props: z.object({ children: anyList, direction: z.enum(["row", "column"]).optional() }),
  component,
});

const Card = defineComponent({
  name: "Card",
  description: "A titled container",
  props: z.object({ title: z.string(), children: anyList.optional() }),
  component,
});

const Text = defineComponent({
  name: "Text",
  description: "A run of text",
  props: z.object({ text: z.string(), variant: z.enum(["body", "heading"]).optional() }),
  component,
});

const Tag = defineComponent({
  name: "Tag",
  description: "A small colored label",
  props: z.object({ text: z.string(), color: z.enum(["gray", "green", "red"]).optional() }),
  component,
});

const Metric = defineComponent({
  name: "Metric",
  description: "A labeled number",
  props: z.object({ label: z.string(), value: z.number() }),
  component,
});

const Button = defineComponent({
  name: "Button",
  description: "A clickable button",
  props: z.object({
    label: z.string(),
    action: action().optional(),
    variant: z.enum(["primary", "secondary"]).optional(),
    share: z.union([CopyToClipboard.ref, steps.OpenUrl.ref]).optional(),
  }),
  component,
});

const Form = defineComponent({
  name: "Form",
  description: "Groups its inputs under a form name",
  props: z.object({ name: z.string(), children: anyList }),
  component,
});

const Input = defineComponent({
  name: "Input",
  description: "A text field",
  props: z.object({
    name: z.string(),
    placeholder: z.string().optional(),
    value: reactive(z.string().optional()),
    rules: z.looseObject({}).optional(),
  }),
  component,
});

const Select = defineComponent({
  name: "Select",
  description: "A dropdown",
  props: z.object({ name: z.string(), items: anyList, value: reactive(z.string().optional()) }),
  component,
});

const SelectItem = defineComponent({
  name: "SelectItem",
  description: "One option of a Select",
  props: z.object({ value: z.string(), label: z.string() }),
  component,
});

const Table = defineComponent({
  name: "Table",
  description: "A table built from columns",
  props: z.object({ columns: anyList }),
  component,
});

const Col = defineComponent({
  name: "Col",
  description: "One table column: a header and its cell values",
  props: z.object({ label: z.string(), data: anyList.optional() }),
  component,
});

// ── Home Assistant extension: each renders the built-in card of the same idea ──

const Entity = defineComponent({
  name: "Entity",
  description: "A Home Assistant entity as a tile card: name, state, and a tap to toggle or open it",
  props: z.object({ entity_id: z.string() }),
  component,
});

const History = defineComponent({
  name: "History",
  description: "A history graph of one or more entities over the last hours (default 24)",
  props: z.object({ entity_ids: z.array(z.string()), hours: z.number().optional() }),
  component,
});

const Gauge = defineComponent({
  name: "Gauge",
  description: "A gauge card for one numeric entity, between min and max (default 0 and 100)",
  props: z.object({ entity_id: z.string(), min: z.number().optional(), max: z.number().optional() }),
  component,
});

export const FIXTURE_COMPONENTS = [Stack, Card, Text, Tag, Metric, Button, Form, Input, Select, SelectItem, Table, Col];
export const HA_COMPONENTS = [Entity, History, Gauge];

export const library = createLibrary({
  components: [...FIXTURE_COMPONENTS, ...HA_COMPONENTS],
  componentGroups: [
    { name: "Layout", components: ["Stack", "Card", "Form"] },
    { name: "Content", components: ["Text", "Tag", "Metric", "Table", "Col"] },
    { name: "Controls", components: ["Button", "Input", "Select", "SelectItem"] },
    {
      name: "Home Assistant",
      components: ["Entity", "History", "Gauge"],
      notes: [
        "Use these for real entities: they render Home Assistant's own tile, history-graph and gauge cards and update live.",
        "Only use entity ids from the context you were given.",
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
