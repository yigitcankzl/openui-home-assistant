import { describe, expect, it } from "vitest";
import { createTools } from "../src/runtime/tools";
import { fakeHass } from "./fake-hass";

const DAY = 86_400_000;

describe("get_history", () => {
  it("counts energy per period from sums, never the first period from zero", async () => {
    const now = Date.now();
    // A meter that already read 4000 kWh before the window, then 10 kWh a day.
    const sums = [4000, 4010, 4020, 4030].map((sum, i) => ({ start: now - (4 - i) * DAY, sum }));
    const hass = fakeHass({ ws: (m) => (m.type === "recorder/statistics_during_period" ? { "sensor.meter": sums } : null) });
    const tools = createTools(() => hass);
    const result = (await tools.get_history({ entity_ids: ["sensor.meter"], hours: 72, period: "day" })) as unknown as {
      rows: { change: number | null }[];
      totals: { change: number }[];
    };
    expect(result.rows.map((r) => r.change)).toEqual([10, 10, 10]);
    expect(result.totals[0].change).toBe(30);
    // No sum before the first period: unknown, not the whole meter reading.
    const first = (await createTools(() => fakeHass({ ws: () => ({ "sensor.meter": sums.slice(1) }) })).get_history({
      entity_ids: ["sensor.meter"],
      hours: 72,
      period: "day",
    })) as unknown as { rows: { change: number | null }[] };
    expect(first.rows.map((r) => r.change)).toEqual([null, 10, 10]);
  });
});
