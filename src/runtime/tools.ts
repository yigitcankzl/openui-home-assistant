/**
 * The tools Query and Mutation call, all in the browser through `hass`. Reads come from the state
 * `hass` already holds, history from the recorder over the websocket, writes from `callService`.
 */
export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities?: Record<string, { entity_id: string; area_id?: string | null; device_id?: string | null; hidden?: boolean }>;
  devices?: Record<string, { area_id?: string | null }>;
  areas?: Record<string, { area_id: string; name: string }>;
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  callWS<T = unknown>(message: Record<string, unknown>): Promise<T>;
  connection?: { subscribeMessage(cb: (event: unknown) => void, message: Record<string, unknown>): Promise<() => void> };
  themes?: { darkMode?: boolean };
  user?: { name?: string; is_admin?: boolean };
}

export const DEFAULT_DOMAINS = ["light", "switch", "climate", "cover", "fan", "scene", "script", "media_player", "input_*"];

/** Tools whose results come from `hass.states` and so follow state changes by themselves. */
export const LIVE_TOOLS = new Set(["get_states", "get_entity", "get_areas"]);

export interface ServiceCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
  /** Set when Home Assistant refused the call. */
  error?: string;
}

export interface ToolOptions {
  allowedDomains?: string[];
  onServiceCall?: (call: ServiceCall) => void;
}

type Args = Record<string, unknown>;

export function allowed(domain: string, patterns: string[]): boolean {
  return patterns.some((pattern) => (pattern.endsWith("*") ? domain.startsWith(pattern.slice(0, -1)) : domain === pattern));
}

export function areaOf(hass: Hass, entityId: string): string | null {
  const entry = hass.entities?.[entityId];
  if (!entry) return null;
  return entry.area_id ?? (entry.device_id ? (hass.devices?.[entry.device_id]?.area_id ?? null) : null);
}

export function stateRow(hass: Hass, entity: HassEntity) {
  const area = areaOf(hass, entity.entity_id);
  return {
    entity_id: entity.entity_id,
    name: String(entity.attributes.friendly_name ?? entity.entity_id),
    state: entity.state,
    domain: entity.entity_id.split(".")[0],
    area: area ? (hass.areas?.[area]?.name ?? area) : "",
    unit: String(entity.attributes.unit_of_measurement ?? ""),
  };
}

const list = (value: unknown): string[] =>
  (Array.isArray(value) ? value : typeof value === "string" ? [value] : []).map(String).filter(Boolean);

export function createTools(getHass: () => Hass | undefined, options: ToolOptions = {}) {
  const hass = () => {
    const current = getHass();
    if (!current) throw new Error("Home Assistant is not connected yet.");
    return current;
  };

  return {
    async get_states(args: Args) {
      const h = hass();
      // One domain, a list, or "light,switch".
      const domains = list(args.domain ?? args.domains).flatMap((d) => d.split(",")).map((d) => d.trim()).filter(Boolean);
      const area = args.area ? String(args.area).toLowerCase() : "";
      const state = args.state != null && args.state !== "" ? String(args.state) : "";
      const rows = Object.values(h.states)
        .filter((entity) => !domains.length || domains.includes(entity.entity_id.split(".")[0]))
        .filter((entity) => !state || entity.state === state)
        .filter((entity) => !h.entities?.[entity.entity_id]?.hidden)
        .map((entity) => stateRow(h, entity))
        .filter((row) => {
          if (!area) return true;
          const id = areaOf(h, row.entity_id) ?? "";
          return id.toLowerCase() === area || row.area.toLowerCase() === area;
        })
        .sort((a, b) => a.entity_id.localeCompare(b.entity_id));
      return { rows, count: rows.length };
    },

    async get_entity(args: Args) {
      const h = hass();
      const entity = h.states[String(args.entity_id ?? "")];
      if (!entity) throw new Error(`Unknown entity ${String(args.entity_id)}.`);
      return { ...stateRow(h, entity), attributes: entity.attributes };
    },

    async get_areas() {
      const rows = Object.values(hass().areas ?? {})
        .map((area) => ({ area_id: area.area_id, name: area.name }))
        .sort((a, b) => a.name.localeCompare(b.name));
      return { rows };
    },

    async get_history(args: Args) {
      const h = hass();
      const ids = list(args.entity_ids ?? args.entity_id);
      const hours = Math.min(Math.max(Number(args.hours) || 24, 1), 24 * 31);
      const period = ["5minute", "hour", "day", "week", "month"].includes(String(args.period)) ? String(args.period) : "hour";
      const end = new Date();
      const start = new Date(end.getTime() - hours * 3600_000);
      const periodMs = PERIOD_MS[period];
      // One period more, so the first period in the window has a sum to subtract from (HA's own `change` counts
      // the first period from zero).
      const fetched = (await h.callWS<Record<string, StatRow[]>>({
        type: "recorder/statistics_during_period",
        start_time: new Date(start.getTime() - periodMs).toISOString(),
        end_time: end.toISOString(),
        statistic_ids: ids,
        period,
        types: ["mean", "min", "max", "sum"],
      })) ?? {};
      const stats: Record<string, StatRow[]> = {};
      for (const [id, series] of Object.entries(fetched)) stats[id] = withChange(series ?? []).filter((r) => time(r.start) + periodMs > start.getTime());
      // Entities without long-term statistics fall back to their recorded states, bucketed by hour.
      const missing = ids.filter((id) => !stats?.[id]?.length);
      if (missing.length) {
        const history = await h.callWS<Record<string, { s: string; lu: number }[]>>({
          type: "history/history_during_period",
          start_time: start.toISOString(),
          end_time: end.toISOString(),
          entity_ids: missing,
          minimal_response: true,
          no_attributes: true,
        });
        for (const id of missing) stats[id] = hourly(history?.[id] ?? []);
      }
      const rows: Record<string, unknown>[] = [];
      const totals: Record<string, unknown>[] = [];
      for (const id of ids) {
        const series = stats?.[id] ?? [];
        const entity = h.states[id];
        const means = series.map((r) => r.mean).filter((v): v is number => typeof v === "number");
        const maxes = series.map((r) => r.max ?? r.mean).filter((v): v is number => typeof v === "number");
        for (const r of series) {
          rows.push({ entity_id: id, start: new Date(r.start).toISOString(), day: dayLabel(new Date(r.start)), mean: r.mean ?? null, min: r.min ?? null, max: r.max ?? null, change: r.change == null ? null : round(r.change) });
        }
        totals.push({
          entity_id: id,
          name: String(entity?.attributes.friendly_name ?? id),
          change: round(series.reduce((sum, r) => sum + (r.change ?? 0), 0)),
          mean: means.length ? round(means.reduce((a, b) => a + b, 0) / means.length) : null,
          max: maxes.length ? round(Math.max(...maxes)) : null,
          unit: String(entity?.attributes.unit_of_measurement ?? ""),
        });
      }
      return { rows, totals };
    },

    async call_service(args: Args) {
      const domain = String(args.domain ?? "");
      const service = String(args.service ?? "");
      const patterns = options.allowedDomains ?? DEFAULT_DOMAINS;
      if (!allowed(domain, patterns)) {
        throw new Error(`This card may not call ${domain}.${service}. Allowed domains: ${patterns.join(", ")}.`);
      }
      const data = args.data && typeof args.data === "object" ? (args.data as Record<string, unknown>) : {};
      try {
        await hass().callService(domain, service, data);
      } catch (error) {
        const message = (error as { message?: string })?.message ?? String(error);
        options.onServiceCall?.({ domain, service, data, error: message });
        throw new Error(`${domain}.${service} failed: ${message}`);
      }
      options.onServiceCall?.({ domain, service, data });
      return { ok: true };
    },
  };
}

const PERIOD_MS: Record<string, number> = { "5minute": 300_000, hour: 3600_000, day: 86_400_000, week: 7 * 86_400_000, month: 31 * 86_400_000 };
const time = (start: number | string) => (typeof start === "number" ? start : Date.parse(start));

/** Energy used per period from consecutive sums; null for the first period, which has nothing before it. */
export function withChange(series: StatRow[]): StatRow[] {
  const sorted = [...series].sort((a, b) => time(a.start) - time(b.start));
  return sorted.map((r, i) => {
    const before = sorted[i - 1]?.sum;
    return { ...r, change: typeof r.sum === "number" && typeof before === "number" ? r.sum - before : null };
  });
}

interface StatRow {
  start: number | string;
  mean?: number | null;
  min?: number | null;
  max?: number | null;
  sum?: number | null;
  change?: number | null;
}

/** Hourly mean/min/max from raw numeric states (`lu` is seconds since epoch). */
export function hourly(states: { s: string; lu: number }[]): StatRow[] {
  const buckets = new Map<number, number[]>();
  for (const { s, lu } of states) {
    const value = Number(s);
    if (s === "" || !Number.isFinite(value)) continue;
    const hour = Math.floor(lu / 3600) * 3600_000;
    buckets.set(hour, [...(buckets.get(hour) ?? []), value]);
  }
  return [...buckets].sort(([a], [b]) => a - b).map(([start, values]) => ({
    start,
    mean: round(values.reduce((a, b) => a + b, 0) / values.length),
    min: Math.min(...values),
    max: Math.max(...values),
    change: null,
  }));
}

/** "2026-12-05 Sat": reads as a date and sorts as one. */
export function dayLabel(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const weekday = date.toLocaleDateString("en", { weekday: "short" });
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${weekday}`;
}

const round = (value: number) => Math.round(value * 100) / 100;
