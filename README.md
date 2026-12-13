# OpenUI for Home Assistant

**Ask your home for a screen. It streams in as Home Assistant's own cards, stays live, and Keep makes it a normal
dashboard card.**

An [OpenUI](https://www.openui.com) renderer for Home Assistant dashboards, built for the Burn The Chat buildathon
(Renderer track). You add the OpenUI card to any dashboard and type "set up evening mode for the living room". A model
writes OpenUI Lang, and as each statement completes the card draws it with Home Assistant's real tile, history-graph,
gauge, markdown and heading cards and its own `ha-button`, `ha-input` and `ha-select` elements, in your theme.

![The evening-mode demo, finished](docs/shots/evening-3-done.png)

- **Native.** Every component that has a Home Assistant card or element uses it, created with
  `loadCardHelpers().createCardElement()` and handed `hass` on every update. The table below says which are native and
  which are themed fallbacks.
- **Live.** `Query("get_states", …)` reads `hass.states` and refetches by itself when an entity changes. No model call.
  `Mutation("call_service", …)` calls real services, limited to a domain allowlist, with a toast for each call.
- **Kept.** Keep writes the OpenUI Lang program into the card's own config. On reload the card renders from it with
  no model call, and a follow-up prompt edits it with lang-core's incremental merge.
- **Conformant.** The OpenUI 1.0 fixture suite: level 1 59/59, renderer check 55/55, level 2 interactions 12/12
  (see [Conformance](#conformance)).
- **Streams well.** A keyed tree diff reuses card elements across frames and only calls `setConfig` when a card's config
  changed. Layout is append-only, frames are coalesced to one per animation frame, and the footer counts statements,
  reused elements and ms per frame.

## Video

[![OpenUI for Home Assistant, the 61 second story](https://img.youtube.com/vi/psOQxfjjaao/maxresdefault.jpg)](https://youtu.be/psOQxfjjaao)

<https://youtu.be/psOQxfjjaao>, 61 s: a screen streams in, Dim really dims, an edit adds only a gauge, Keep survives a
reload, What's on turns everything off live, and the OpenUI Lang behind it.

## Live demo

**<https://openui-ha.yigitcankzl.dev>** opens straight into the demo dashboard, no login. It is a real Home Assistant
(2026.12.2) with the integration and the demo platform's devices, running the replay demos (no live model on the
public instance). Every visitor shares one home: what you turn off comes back five minutes later, and the whole home
resets every night. Visitors are not admins, so Keep is off there; try it in the Docker demo below.

## Judge quick start (Docker, one command)

```sh
git clone https://github.com/yigitcankzl/openui-home-assistant && cd openui-home-assistant
docker compose -f demo/docker-compose.yml up -d
```

Open <http://localhost:8123>. The first boot takes about a minute: it onboards a demo user and seeds the dashboard.
Browsers on local networks log straight in, and the OpenUI dashboard opens first. Then:

1. Click a **Replay** chip (Evening mode, What's on, Energy this week, Spec tour). These are recorded model streams
   replayed with their original timing, so no key is needed.
2. In **What's on**, press the button that turns everything off. The demo lights really turn off, and a toast names the
   service that was called.
3. Press **Keep**, then reload the page. The card renders the saved program with no model call ("Saved program · no
   model call" in the footer).

For a live model, copy `demo/model.env.example` to `demo/model.env` and fill in an OpenAI-compatible base URL, model
and key, then `docker compose -f demo/docker-compose.yml up -d` again. The key stays on the server.
`docker compose -f demo/docker-compose.yml down` stops it.

## Screenshots

From the Docker demo (Home Assistant 2026.12.2), taken by `scripts/shoot.cjs` and `scripts/shoot-picker.cjs`. The
demo dashboard uses a plain Home Assistant theme (demo/config/configuration.yaml) and the card's `compact: true`
option; colours come from theme variables only.

| | |
| --- | --- |
| ![Evening mode, mid-stream: the answer and note are in, one skeleton below](docs/shots/evening-2-mid.png) | ![What's on, before the button](docs/shots/whats-on-3-done.png) |
| Mid-stream: finished cards stay put, one skeleton waits below | What's on: the answer first, then each device that is on as its own tile, live |
| ![What's on, after Turn all off](docs/shots/whats-on-4-after-click.png) | ![Energy this week](docs/shots/energy-3-done.png) |
| What's on, after **Turn all off**: two real service calls, the Query refetched by itself | Energy this week: statistics through `get_history`, a `history-graph` card, a table per day |
| ![Spec tour](docs/shots/tour-3-done.png) | ![Kept program after reload](docs/shots/evening-4-kept-reload.png) |
| Spec tour: Form, `$room` bound to `ha-select`, `@Filter`, `@Each` of tiles, `@Reset`, `@Run`, conformance stamp | After **Keep** and a reload: rendered from the card config, no model call |
| ![The card picker](docs/shots/card-picker.png) | ![The visual editor](docs/shots/card-editor.png) |
| The card picker entry with its live preview | The visual editor: replay demo and the service-domain allowlist |

The four replay demos in `demos/` are real streams from a live model (`qwen3-next-80b-instruct`, through the
integration), recorded with `scripts/record.cjs` and replayed with their original chunk timing.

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
    Diff --> Native["tile · history-graph · gauge · markdown · heading<br/>ha-button · ha-input · ha-select"]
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
  that are controls share one `ha-card`. While statements are still referenced but not arrived, one shimmer skeleton
  sits below the tree; it never takes a slot inside the tree (spec 4.5).
- **The model path** never puts a key in the browser. The card sends the prompt and a compact home context (areas and
  entity lines, capped) over the `openui/generate` websocket subscription; the integration calls the model and streams
  the deltas back. With a program on screen the request is an edit and the reply is a patch, merged with
  `mergeStatements` when it ends. If lang-core reports errors, they go back to the model once (`message` + `hint`).
- **The system prompt** is generated from the library with lang-core's `generateSystemPrompt`
  (`npm run prompt`) and committed: `src/library/system_prompt.txt` and `system_prompt_edit.txt`.

## Component mapping

| OpenUI | Home Assistant | Kind |
| --- | --- | --- |
| `Stack(children, direction)` | flex column/row with the stack cards' gap variables (HA's stack cards rebuild their children on every `setConfig`) | layout |
| `Card(title, children)` | `heading` card (title style) over the children, like a dashboard section | native card |
| `Text(text, variant)` | `markdown` card (escaped); `heading` variant → `heading` card. Inside a form: themed text | native card |
| `Table(columns)` / `Col(label, data)` | `markdown` card with a GFM table, re-rendered when Query rows change. Inside a form: themed table | native card |
| `Metric(label, value)` | `ha-card` laid out like the entity card (secondary label, large value) | themed fallback |
| `Tag(text, color)` | badge styled with theme variables (`--success-color`, `--error-color`) | themed fallback |
| `Button(label, action, variant, share)` | `ha-button` (`accent` / `outlined`, loading while a mutation runs); share → a plain `ha-button` | HA element |
| `Form(name, children)` | `ha-card` holding its fields; buttons inside validate the rules first | native container |
| `Input(name, placeholder, value, rules)` | `ha-input` with label, placeholder, `invalid` + hint for rule errors | HA element |
| `Select(name, items, value)` / `SelectItem` | `ha-select` with `options` | HA element |
| `Entity(entity_id)` | `tile` card with the domain's feature (brightness, target temperature, cover, fan speed) | native card |
| `History(entity_ids, hours)` | `history-graph` card | native card |
| `Gauge(entity_id, min, max)` | `gauge` card with needle | native card |

Controls next to each other in a stack share one `ha-card`, so a row of buttons looks like a Home Assistant card. When
the frontend has not defined `ha-button`, `ha-input` or `ha-select`, the renderer falls back to plain elements themed
with the same variables. Colours come only from theme variables, so light and dark themes both work.

## Conformance

```sh
npm install && npm run conformance
```

| Area | Level 1 (lang-core, fixture library) |
| --- | --- |
| actions | 10/10 |
| editing | 5/5 |
| entry | 7/7 |
| errors | 12/12 |
| evaluation | 9/9 |
| grammar | 7/7 |
| state | 5/5 |
| streaming | 4/4 |
| **total** | **59/59** |

- **Renderer check, 55/55.** Every fixture with a non-null root renders through this renderer against a fake `hass`
  without throwing and without an unknown component (`test/conformance.test.ts`).
- **Level 2, 12/12.** Every `interactions.json` case is replayed by typing into the rendered inputs and clicking the
  rendered buttons, then events, state and tool calls are compared.

Level 1 checks the upstream parser and evaluator with the fixture's own library (`spec/fixtures/1.0`, copied unchanged,
MIT). The other two check this renderer. The counts are stamped into `src/generated/` and shown under the Spec tour
demo.

## Development

```sh
npm install
npm run typecheck && npm test        # vitest with a fake hass and stubbed card helpers
npm run conformance                  # level 1, renderer check, level 2
npm run prompt                       # regenerate the system prompts
npm run build                        # custom_components/openui/www/openui-card.js
docker run --rm -e PYTHONDONTWRITEBYTECODE=1 -v "$PWD":/repo -w /repo --entrypoint sh \
  ghcr.io/home-assistant/home-assistant:stable -c "pip install -q pytest pytest-asyncio && python -m pytest tests -q"
```

```text
custom_components/openui/  integration: config flow, websocket stream, serves the card (www/)
src/library/               the component library and the generated prompts
src/runtime/               lang-core session, hass tools, model stream, replay demos, home context
src/render/                tree → HA cards and elements (keyed diff), styles
src/card/                  the Lovelace card, Keep, the visual editor
demos/                     recorded streams      demo/  Docker demo Home Assistant
test/  tests/              vitest and pytest     scripts/  conformance, prompt, record, shoot
deploy/                    the public demo (scripts/deploy-bundle.sh packs it for a host behind a proxy)
```

Limits: Keep needs a storage-mode dashboard and an admin user; `Stack` is a themed flex layout rather than a stack
card, so child cards are reused while streaming.

MIT licensed.
