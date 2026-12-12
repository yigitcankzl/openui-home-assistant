/** The compact home description sent with a prompt: areas and entity lines, capped in size. */
import { allowed, stateRow, type Hass } from "./tools";

const READ_DOMAINS = ["sensor", "binary_sensor", "weather", "person", "sun"];
const SKIP = ["update.", "device_tracker.", "event.", "button.", "image.", "tts.", "stt.", "conversation.", "zone."];

export function homeContext(hass: Hass, allowedDomains: string[], maxChars = 12000): string {
  const areas = Object.values(hass.areas ?? {}).map((area) => `${area.area_id}=${area.name}`);
  const rank = (domain: string) => (allowed(domain, allowedDomains) ? 0 : READ_DOMAINS.includes(domain) ? 1 : 2);
  const rows = Object.values(hass.states)
    .filter((entity) => !SKIP.some((prefix) => entity.entity_id.startsWith(prefix)))
    .filter((entity) => !hass.entities?.[entity.entity_id]?.hidden)
    .map((entity) => stateRow(hass, entity))
    .sort((a, b) => rank(a.domain) - rank(b.domain) || a.entity_id.localeCompare(b.entity_id));
  const lines = [
    `areas: ${areas.join(", ") || "none"}`,
    `services this card may call: domains ${allowedDomains.join(", ")}`,
    "entities (entity_id | name | state | area):",
  ];
  let size = lines.join("\n").length;
  let dropped = 0;
  for (const row of rows) {
    const line = `${row.entity_id} | ${row.name} | ${row.state}${row.unit ? ` ${row.unit}` : ""} | ${row.area}`;
    if (size + line.length + 1 > maxChars) {
      dropped++;
      continue;
    }
    lines.push(line);
    size += line.length + 1;
  }
  if (dropped) lines.push(`(${dropped} more entities not listed; get_states returns them)`);
  return lines.join("\n");
}
