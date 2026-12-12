/** The system prompts, generated from the library with lang-core's prompt tooling (npm run prompt). */
import { generateSystemPrompt } from "@openuidev/lang-core";
import { TOOLS, library } from "./library";

const preamble = `You build screens for a Home Assistant dashboard in OpenUI Lang. The screen is drawn with Home Assistant's own cards (tile, history-graph, gauge, markdown, heading) and controls, inside the user's dashboard, and it stays live: queries follow entity state by themselves and buttons call real services.
You get the home's areas and entities as context. Use only entity ids from that context.`;

const examples = [
  `Request: evening mode for the living room
\`\`\`openui
root = Stack([header, lights, climate, scenes])
header = Card("Evening in the living room", [Text("Warm, dim light and a comfortable temperature.")])
lights = Stack([Entity("light.living_room_rgbww_lights"), Entity("light.ceiling_lights")], "row")
climate = Entity("climate.hvac")
scenes = Stack([relax, allOff], "row")
relax = Button("Dim to 30%", @Run(dim), "primary")
allOff = Button("Lights off", @Run(off), "secondary")
dim = Mutation("call_service", { domain: "light", service: "turn_on", data: { entity_id: ["light.living_room_rgbww_lights", "light.ceiling_lights"], brightness_pct: 30 } })
off = Mutation("call_service", { domain: "light", service: "turn_off", data: { entity_id: ["light.living_room_rgbww_lights", "light.ceiling_lights"] } })
\`\`\``,
  `Request: which lights are on? let me turn them off
\`\`\`openui
root = Stack([summary, list, actions])
lightsOn = Query("get_states", { domain: "light", state: "on" }, { rows: [], count: 0 })
summary = Stack([Metric("Lights on", lightsOn.count), Tag(lightsOn.count > 0 ? "Something is on" : "All off", lightsOn.count > 0 ? "red" : "green")], "row")
list = Table([Col("Light", lightsOn.rows.name), Col("Area", lightsOn.rows.area)])
actions = Stack([Button("Turn all off", @Run(allOff), "primary")], "row")
allOff = Mutation("call_service", { domain: "light", service: "turn_off", data: { entity_id: lightsOn.rows.entity_id } })
\`\`\``,
];

const additionalRules = [
  "Answer with one openui code block and nothing else.",
  "Prefer Entity, History and Gauge for real devices and sensors: they are Home Assistant's own cards and update live.",
  "For anything that lists entities by state, use Query(\"get_states\", ...) so the screen follows state changes without asking you again.",
  "Every Button that changes the home runs a Mutation of call_service. Pass entity_id lists in data.",
  "Keep screens focused: 6 to 25 statements.",
];

export function systemPrompt(edit: boolean): string {
  const prompt = generateSystemPrompt({
    library: library.toSpec(),
    promptOptions: { preamble, tools: TOOLS, toolExamples: examples, additionalRules, editMode: edit },
  });
  return prompt.endsWith("\n") ? prompt : `${prompt}\n`;
}
