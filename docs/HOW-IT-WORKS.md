# How OpenUI for Home Assistant works

The README is the short version. This page has the detail.

## Judge quick start (Docker, one command)

```sh
git clone https://github.com/yigitcankzl/openui-home-assistant && cd openui-home-assistant
docker compose -f demo/docker-compose.yml up -d
```

Open <http://localhost:8123>. The first boot takes about a minute: it onboards a demo user and seeds the dashboard.
Browsers on local networks log straight in, and the OpenUI dashboard opens first. Then:

1. Click a **Replay** chip (Evening mode, What's on, Energy this week, Spec tour, Edit: add a gauge). These are recorded model streams
   replayed with their original timing, so no key is needed.
2. In **What's on**, press the button that turns everything off. The demo lights really turn off, and a toast names the
   service that was called.
3. Press **Keep**, then reload the page. The card renders the saved program with no model call ("Saved program · no
   model call" in the footer).

For a live model, copy `demo/model.env.example` to `demo/model.env` and fill in an OpenAI-compatible base URL, model
and key, then `docker compose -f demo/docker-compose.yml up -d` again. The key stays on the server.
`docker compose -f demo/docker-compose.yml down` stops it.

## Live demo

**<https://openui-ha.yigitcankzl.dev>** opens straight into the demo dashboard, no login. It is a real Home Assistant
(2026.12.2) with the integration and the demo platform's devices. It plays the recorded answers; a live model there is
switchable and off by default (see [Live model on the public demo](#live-model-on-the-public-demo)). Every visitor shares one home: what you turn off comes back five minutes later, and the whole home
resets every night. Visitors are not admins, so Keep is off there; try it in the Docker demo below.

## Install in your Home Assistant

### HACS (custom repository)

1. HACS → ⋮ → Custom repositories → add `https://github.com/yigitcankzl/openui-home-assistant`, category
   **Integration**.
2. Install **OpenUI for Home Assistant**, restart Home Assistant.
3. Settings → Devices & services → Add integration → **OpenUI**: base URL (OpenAI-compatible), model, API key.

### Manual

1. Copy `custom_components/openui` into your config folder (`<config>/custom_components/openui`).
2. Restart Home Assistant, then add the **OpenUI** integration as above. Without a key you can instead add a bare
   `openui:` line to `configuration.yaml` and set `OPENUI_LLM_API_BASE`, `OPENUI_LLM_API_KEY` and `OPENUI_LLM_MODEL`
   in the environment, or use replay demos only.

### Add the card

The integration serves the card's JavaScript itself and adds it to every page, so there is no Lovelace resource to
add. Edit a dashboard → Add card → **OpenUI**. The visual editor has a title, a replay demo to play on load, the
service domains the card may call (default `light`, `switch`, `climate`, `cover`, `fan`, `scene`, `script`,
`media_player`, `input_*`) and a switch to show the OpenUI Lang source. YAML:

```yaml
type: custom:openui-card
title: Ask your home
allowed_domains: [light, switch, climate, scene]
```

Keep needs a dashboard in storage mode (the default) and an admin user, because it saves the dashboard config.

## How it works

```mermaid
flowchart LR
  subgraph Browser["Dashboard (browser)"]
    Card["openui-card (Lit)"] --> Runtime["lang-core renderer runtime<br/>parse · stream · evaluate · state · actions"]
    Runtime --> Tree["evaluated tree"] --> Diff["keyed diff<br/>(src/render)"]
    Diff --> Native["21 built-in cards · markdown · heading<br/>ha-button · ha-input · ha-select · ha-alert<br/>themed HTML / SVG"]
    Runtime <--> Tools["tools via hass<br/>get_states · get_entity · get_history · get_areas · call_service"]
  end
  subgraph HA["Home Assistant"]
    Integration["openui integration<br/>config flow · serves the JS"] --> WS["openui/generate<br/>websocket subscription"]
    WS --> Model["OpenAI-compatible model"]
    State["state machine · recorder · services"]
  end
  Card -- "prompt + home context<br/>(program + errors on edit/repair)" --> WS
  WS -- "chunks" --> Card
  Tools <--> State
```

- **No own parser.** Parsing, streaming, evaluation, `$state`, forms, queries, mutations, actions and incremental
  edits are `@openuidev/lang-core` 1.3. The card drives its renderer runtime (`createRendererRuntime`) the same way
  lang-core's reference headless driver does: `src/runtime/session.ts`.
- **The renderer** (`src/render/renderer.ts`) walks the evaluated tree and keys each node by its path. Same key and
  kind as last frame: the element is reused, `setConfig` runs only if the config changed, `hass` is passed on. Leaves
  that are controls share one `ha-card`. While statements are still referenced but not arrived, each one has a
  placeholder in the slot it will take, sized for its component type; anything that reads a Query with no data yet
  shows a skeleton instead of the query's defaults (see [Streaming](#streaming)).
- **The model path** never puts a key in the browser. The card sends the prompt and a compact home context (areas and
  entity lines, capped) over the `openui/generate` websocket subscription; the integration calls the model and streams
  the deltas back. With a program on screen the request is an edit and the reply is a patch, merged with
  `mergeStatements` when it ends. If lang-core reports errors, they go back to the model once (`message` + `hint`).
- **The system prompt** is generated from the library with lang-core's `generateSystemPrompt`
  (`npm run prompt`) and committed: `src/library/system_prompt.txt` and `system_prompt_edit.txt`.

## Component mapping

The library is OpenUI's default library, the 82 components of `@openuidev/react-ui` 0.20.3 with upstream's
signatures, descriptions and schemas (vendored in `spec/react-ui-0.20.3/`, checked by
`test/default-library.test.ts`), plus a Home Assistant group. Where Home Assistant has a card or element for a
component, the card uses it; the rest is HTML or SVG styled only with Home Assistant's theme variables.

| Group | Components | In Home Assistant |
| --- | --- | --- |
| Layout | Stack, Tabs, TabItem, Accordion, AccordionItem, Steps, StepsItem, Carousel, Separator, Modal | Stack is a flex column/row with the stack cards' gap variables (HA's stack cards rebuild their children on every `setConfig`). Tabs, accordion (`<details>`), steps, a scroll-snap carousel and a `<dialog>` modal bound to `$state`, themed. |
| Content | Card, CardHeader, TextContent, MarkDownRenderer, Callout, TextCallout, Image, ImageBlock, ImageGallery, CodeBlock, InlineHeader | In a dashboard column, text is Home Assistant's `markdown` card and a header its `heading` card; inside a Card it is themed text in that `ha-card`. Callout is `ha-alert` (a bound `visible` dismisses after 3 s, like upstream). Images, gallery, code with copy. |
| Tables | Table, Col, EditableTable | A plain table in a column is a `markdown` card with a GFM table; with components in cells, or inside a card, a themed table. EditableTable edits cells in place, counts changes, Reset / Save Changes. |
| Charts | BarChart, LineChart, AreaChart, RadarChart, HorizontalBarChart, Series, PieChart, RadialChart, SingleStackedBarChart, Slice, ScatterChart, ScatterSeries, Point | SVG in an `ha-card`, colours `--graph-color-1…8` (Home Assistant's chart palette), a legend, a `<title>` per mark and a text summary for screen readers. Grouped/stacked, linear/natural/step, pie/donut/semicircle. |
| Forms | Form, FormControl, Label, Input, TextArea, Select, SelectItem, DatePicker, Slider, CheckBoxGroup, CheckBoxItem, RadioGroup, RadioItem, SwitchGroup, SwitchItem, Chips, ChipItem, OptionCards, OptionCard | Form is an `ha-card`; its buttons check the rules first. Input, TextArea and Select are `ha-input`, `ha-textarea` and `ha-select`; switches, checkboxes and radios are `ha-switch`, `ha-checkbox`, `ha-radio` when the frontend has them, else themed native controls. Slider, date range, chips and option cards are themed. All write lang-core's form state and `$bindings`. |
| Buttons | Button, Buttons, IconButton | `ha-button` (appearance and variant from upstream's variant/type/size); a row of controls shares one `ha-card`. |
| Data display | TagBlock, Tag, Icon, EntityList, ListBlock, ListItem | Tags as Home Assistant badges in the success/warning/error/info colours, icons as `ha-icon` (Lucide names mapped to MDI), lists themed. |
| Card blocks | SnippetCardBlock … VisualCardItem, Text, BoldText, IconText, ImageText, ImageTextLarge, MetricIndicatorInline, MetricIndicatorWithStrikethrough | Grids or carousels of `ha-card`s; a block's action runs when an item is clicked. |
| Home Assistant | Entity, History, Gauge, Thermostat, LightDial, Humidifier, MediaControl, Weather, AlarmPanel, EntityButton, Glance, Entities, Sensor, StatisticsGraph, Statistic, Logbook, AreaCard, TodoList, Calendar, MapCard, Metric | The built-in `tile`, `history-graph`, `gauge`, `thermostat`, `light`, `humidifier`, `media-control`, `weather-forecast`, `alarm-panel`, `button`, `glance`, `entities`, `sensor`, `statistics-graph`, `statistic`, `logbook`, `area`, `todo-list`, `calendar` and `map` cards, created with `loadCardHelpers().createCardElement()` and handed `hass` on every update. Metric is an `ha-card` laid out like the entity card. |

Colours come only from theme variables, so light, dark and custom themes all apply. When the frontend has not
defined an `ha-*` element, the renderer falls back to a plain element themed with the same variables.

## Streaming

- **A placeholder per pending slot.** `Session` reads lang-core's `dataSources()` per component: an array literal
  (`Stack([a, b, Text("x")])`) names the statement at each position, so a statement that has not arrived gets a
  placeholder exactly where it will land. Its height comes from the component type once the statement's type is known,
  else from its name (`chart`, `tiles`, `title`, …), and once a type has been drawn on the page, from that type's real
  height. On by default; `placeholders: false` in the card config turns them off.
- **Query skeletons.** A component whose props read a Query with no data yet, or a formula that does
  (`@Each(q.rows, …)`), shows a skeleton, never the query's defaults: a count never reads "0" before the data is in. A
  `Metric` keeps its label and shimmers where the number goes.
- **Streamed equals fresh.** `npm run prefix` streams each program 40 ways (chunks of 1 to 40 characters) and after
  every chunk compares the evaluated tree and the drawn DOM with a fresh render of the same text
  (`test/prefix/prefix-equality.test.ts`, count stamped in `src/generated/prefix-equality.json`).
- **No shown section moves while chunks arrive.** `scripts/e2e.cjs` samples every drawn element's position on every
  animation frame inside a real Home Assistant and fails if one that is already shown moves while the stream runs.
  Query data that lands after the stream may resize what reads it (a list of tiles growing to its real length); the
  test reports those moves separately.

## Live model on the public demo

`custom_components/openui/limits.py`. On a public instance (`OPENUI_DEMO_PUBLIC=1`) live answers are off unless
`OPENUI_PUBLIC_LIVE=1`. Then each visitor IP gets `OPENUI_LIMIT_PER_IP_HOUR` (5) answers an hour, the instance
`OPENUI_LIMIT_PER_DAY` (100) a day, a prompt is capped at `OPENUI_MAX_PROMPT_CHARS` (400) characters and a request at
`OPENUI_MAX_REQUEST_CHARS` (20 000). The visitor IP is `connection.remote`, the real client behind the proxy because the
public config trusts the proxy's `X-Forwarded-For`. The `openui/limits` websocket command tells the card what is left:
the badge reads "Live model · N left", and when a limit is hit the card says which and offers the recorded answers.
Counters live in memory and reset with the nightly restart. Tests: `tests/test_websocket.py`.

## Tests and where each number comes from

| Number | Command | Stamp |
| --- | --- | --- |
| Level 1 59/59, renderer 55/55, level 2 12/12 (Node, happy-dom) | `npm run conformance` | `src/generated/conformance-level1.json`, `conformance-ui.json` |
| The same 71 cases through a real `<openui-card>` in Chromium | `npm run conformance:browser` | `src/generated/conformance-browser.json` |
| The same 71 cases inside a real Home Assistant | `scripts/ha-e2e.sh` | `src/generated/conformance-browser-ha.json` |
| Streamed-equals-fresh comparisons | `npm run prefix` | `src/generated/prefix-equality.json` |
| E2E against Home Assistant, frame cost per demo | `scripts/ha-e2e.sh` | `src/generated/e2e-ha.json` |
| 82 components equal to upstream react-ui 0.20.3 | `npm test` (`test/default-library.test.ts`) | |
| Integration, limits | pytest in the Home Assistant image (below) | |

CI (`.github/workflows/ci.yml`) runs typecheck, unit tests, conformance, the bundle check, browser conformance, the
prefix run and pytest on every push.

## Conformance

Level 1 checks lang-core's parser and evaluator with the fixture's own library (`spec/fixtures/1.0`, copied unchanged,
MIT); the browser run does the same comparison on the card session's own parse result (`src/conformance/level1.ts`).
The renderer check renders every fixture with a non-null root without throwing and without an unknown component.
Level 2 replays every `interactions.json` case by typing into the rendered inputs and clicking the rendered buttons,
then compares events, state and tool calls. The card got three small hooks for it: a `library` and a `toolProvider`
override, and actions announced as a cancelable `openui-action` event.

## Screenshots

From the Docker demo (Home Assistant 2026.12.2), taken by `scripts/shoot.cjs` and `scripts/shoot-picker.cjs`. The
demo dashboard uses a plain Home Assistant theme (demo/config/configuration.yaml) and the card's `compact: true`
option; colours come from theme variables only.

| | |
| --- | --- |
| ![Evening mode, mid-stream: a placeholder in each of the seven slots](shots/evening-2-mid.png) | ![What's on, before the button](shots/whats-on-3-done.png) |
| Mid-stream: the root has arrived, each of its seven statements has a placeholder sized for it | What's on: the answer first, then each device that is on as its own tile, live |
| ![What's on, after Turn all off](shots/whats-on-4-after-click.png) | ![Energy this week](shots/energy-3-done.png) |
| What's on, after **Turn all off**: two real service calls, the Query refetched by itself | Energy this week: `get_history` per day, drawn as a BarChart and a Table |
| ![Spec tour](shots/tour-3-done.png) | ![Kept program after reload](shots/evening-4-kept-reload.png) |
| Spec tour: Form, `$room` bound to `ha-select`, `@Filter`, `@Each` of tiles, `@Reset`, `@Run`, conformance stamp | After **Keep** and a reload: rendered from the card config, no model call |
| ![The card picker](shots/card-picker.png) | ![The visual editor](shots/card-editor.png) |
| The card picker entry with its live preview | The visual editor: replay demo and the service-domain allowlist |

All 82 default components and the Home Assistant cards inside Home Assistant: [light](shots/gallery-light.png),
[dark](shots/gallery-dark.png) (`test/programs/gallery.oui`, taken by the e2e run).

The five replay demos in `demos/` are real streams from a live model (`qwen3-next-80b-instruct`, through the
integration), recorded with `scripts/record.cjs` and replayed with their original chunk timing.

## Development

```sh
npm install
npm run typecheck && npm test        # vitest with a fake hass and stubbed card helpers
npm run conformance                  # level 1, renderer check, level 2 (happy-dom)
npm run conformance:browser          # the same 71 cases through a real <openui-card> in Chromium
npm run prefix                       # streamed equals fresh at every prefix, 40 chunk sizes
scripts/ha-e2e.sh                    # demo Home Assistant in Docker: conformance inside HA + e2e, then stops it
npm run prompt                       # regenerate the system prompts
npm run build                        # custom_components/openui/www/openui-card.js
docker run --rm -e PYTHONDONTWRITEBYTECODE=1 -v "$PWD":/repo -w /repo --entrypoint sh \
  ghcr.io/home-assistant/home-assistant:2026.12.2 -c "pip install -q pytest pytest-asyncio && python -m pytest tests -q"
```

```text
custom_components/openui/  integration: config flow, websocket stream, serves the card (www/)
src/library/               the 82 upstream components (generated) + Home Assistant components, the prompts
spec/                      OpenUI 1.0 fixtures, react-ui 0.20.3 schemas and prompt (vendored, MIT)
src/conformance/           the level-1 comparison, shared by the Node and browser runs
src/runtime/               lang-core session, hass tools, model stream, replay demos, home context
src/render/                tree → HA cards and elements (keyed diff), styles
src/card/                  the Lovelace card, Keep, the visual editor
demos/                     recorded streams      demo/  Docker demo Home Assistant
test/  tests/              vitest and pytest     scripts/  conformance, prompt, record, e2e, shoot
deploy/                    the public demo (scripts/deploy-bundle.sh packs it for a host behind a proxy)
```

Limits: Keep needs a storage-mode dashboard and an admin user; `Stack` is a themed flex layout rather than a stack
card, so child cards are reused while streaming.

MIT licensed.
