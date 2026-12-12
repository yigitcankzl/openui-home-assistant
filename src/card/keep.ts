/**
 * Keep: write the program into this card's own entry in the dashboard config, so the dashboard
 * stores it like any other card option. Works for dashboards in storage mode (the default).
 */
import type { Hass } from "../runtime/tools";
import type { OpenUICardConfig } from "./openui-card";

type Json = Record<string, unknown>;

/** The dashboard the card is on: `null` is the default dashboard. */
export function dashboardPath(pathname = location.pathname): string | null {
  const first = pathname.split("/").filter(Boolean)[0];
  return !first || first === "lovelace" ? null : first;
}

/** Replace the first card deep-equal to `card`, anywhere in views, sections and stacks. */
export function replaceCard(node: unknown, card: Json, next: Json): boolean {
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      if (JSON.stringify(node[i]) === JSON.stringify(card)) {
        node[i] = next;
        return true;
      }
      if (replaceCard(node[i], card, next)) return true;
    }
    return false;
  }
  if (node && typeof node === "object") return Object.values(node).some((value) => replaceCard(value, card, next));
  return false;
}

export async function keepProgram(hass: Hass, config: OpenUICardConfig, program: string, pathname?: string): Promise<OpenUICardConfig> {
  const urlPath = dashboardPath(pathname);
  const dashboard = await hass.callWS<Json>({ type: "lovelace/config", url_path: urlPath });
  const { demo: _demo, ...rest } = config;
  const next = { ...rest, program } as OpenUICardConfig;
  if (!replaceCard(dashboard, config as unknown as Json, next as unknown as Json)) {
    throw new Error("Could not find this card in the dashboard config (is the dashboard in YAML mode?).");
  }
  await hass.callWS({ type: "lovelace/config/save", url_path: urlPath, config: dashboard });
  return next;
}
