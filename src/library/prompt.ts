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
  `Request: is anything still on in the kitchen? let me switch it off
\`\`\`openui
root = Stack([summary, list, actions])
on = Query("get_states", { domain: ["light", "switch"], area: "kitchen", state: "on" }, { rows: [], count: 0 })
lights = @Filter(on.rows, "domain", "==", "light")
switches = @Filter(on.rows, "domain", "==", "switch")
summary = Stack([Metric("On in the kitchen", on.count), Tag(on.count > 0 ? "Something is on" : "All off", on.count > 0 ? "red" : "green")], "row")
list = Table([Col("Device", on.rows.name), Col("Type", on.rows.domain)])
actions = Stack([Button("Turn all off", Action([@Run(lightsOff), @Run(switchesOff)]), "primary")], "row")
lightsOff = Mutation("call_service", { domain: "light", service: "turn_off", data: { entity_id: lights.entity_id } })
switchesOff = Mutation("call_service", { domain: "switch", service: "turn_off", data: { entity_id: switches.entity_id } })
\`\`\``,
];

const additionalRules = [
  "Answer with one openui code block and nothing else.",
  "Prefer Entity, History and Gauge for real devices and sensors: they are Home Assistant's own cards and update live.",
  "For anything that lists entities by state, use Query(\"get_states\", ...) so the screen follows state changes without asking you again.",
  "Every Button that changes the home runs a Mutation of call_service. Pass entity_id lists in data.",
  "call_service may only use the domains the context lists under \"services this card may call\" (homeassistant.* is not allowed). Turning things off means one Mutation per domain, e.g. light.turn_off and switch.turn_off.",
  "Light colour temperature is color_temp_kelvin (e.g. 2700 for warm). color_temp and kelvin were removed from Home Assistant; never send them.",
  "Copy entity ids exactly from the context, domain included: a switch that powers lights stays switch.decorative_lights, never light.decorative_lights.",
  "Fan speed is fan.set_percentage with percentage 0-100; fan.set_speed does not exist.",
  "Query only the domains a person controls (light, switch, fan, media_player, climate, cover) unless they ask for sensors.",
  "Keep screens focused: 6 to 25 statements.",
];

// lang-core's generic sections are written for its chat library (FormControl, Input with a type
// argument, Select with rules). These say the same with this library's signatures.
const filtersSection = `## Interactive Filters

1. Declare a $variable with a default: \`$room = "living_room"\`
2. Bind it as the last argument of a Select or Input: \`Select("room", [SelectItem("living_room", "Living room"), SelectItem("kitchen", "Kitchen")], $room)\`
3. Read it in Query args or in @Filter: \`lights = Query("get_states", { domain: "light", area: $room }, { rows: [] })\`
4. When the person picks another value, $room updates and everything that reads it, including the Query, runs again.
5. Draw one card per row with @Each: \`cards = @Each(lights.rows, "l", Entity(l.entity_id))\`, then \`Stack(cards)\`.

Rules for $variables:
- $variables hold simple values (strings or numbers), not lists or objects.
- Queries use plain names: \`lights = Query(...)\`, never \`$lights = Query(...)\`.

`;

const formsSection = `## Forms

Form(name, children) groups fields. A Button inside a Form checks every field's rules before its action runs, and shows the messages.
\`\`\`
sceneForm = Form("scene", [nameField, roomField, save])
nameField = Input("name", "Scene name", $name, {required: true, minLength: 3})
roomField = Select("room", [SelectItem("living_room", "Living room"), SelectItem("bedroom", "Bedroom")], $room)
save = Button("Save", Action([@Run(saveScene), @Reset($name)]), "primary")
\`\`\`
Input is Input(name, placeholder, value, rules); Select is Select(name, items, value). Rules are an object: {required: true, minLength: 3, email: true, numeric: true}.

`;

/** Cut a `## Heading` section, up to the next `## ` heading, out of a generated prompt. */
function replaceSection(prompt: string, heading: string, replacement: string): string {
  const start = prompt.indexOf(`## ${heading}`);
  if (start < 0) return prompt;
  const next = prompt.indexOf("\n## ", start + 3);
  return `${prompt.slice(0, start)}${replacement}${prompt.slice(next < 0 ? prompt.length : next + 1)}`;
}

export function systemPrompt(edit: boolean): string {
  let prompt = generateSystemPrompt({
    library: library.toSpec(),
    promptOptions: { preamble, tools: TOOLS, toolExamples: examples, additionalRules, editMode: edit },
  });
  prompt = replaceSection(prompt, "Interactive Filters", filtersSection);
  prompt = replaceSection(prompt, "Forms", formsSection);
  prompt = prompt.replaceAll("TextContent(", "Text(");
  return prompt.endsWith("\n") ? prompt : `${prompt}\n`;
}
