# Status (12 Dec 2026)

Everything in the brief's eight phases works. Each phase was checked in Home Assistant 2026.12.2 (Docker demo) where it
has a visible side. Things not done or worked around are in [NOTES.md](NOTES.md).

## Phases

| # | Phase | State | Commits |
| --- | --- | --- | --- |
| 1 | Field re-check, scaffold (Vite lib build, TS, vitest, lang-core 1.3.0, Lit), integration and README skeletons | done. No Home Assistant renderer exists in the field (NOTES.md) | `ddb74c4` |
| 2 | Library (12 fixture components with exact signatures + Entity, History, Gauge), generated prompt, level 1 | done. 59/59 | `7e3fd6f`, prompt in `2ab2340` |
| 3 | Renderer: mapping, keyed append-only diff, rAF-coalesced frames, skeleton, theme-only styles | done | `ed4ff00`, `d5445b5` |
| 4 | Tool provider: live Query through `hass`, Mutation with domain allowlist + toast, `$state` forms, level 2 | done. Renderer 55/55, level 2 12/12 | `a799f2a` |
| 5 | Integration: config flow, `openui/generate` websocket stream, env fallback, static path + extra JS URL | done. pytest 12/12 | `6587593` |
| 6 | Card: prompt box, replay demos, live stream with source, Keep, follow-up edit (merge), self-heal (1 retry), picker entry, visual editor | done. Picker and editor checked in real HA | `2ab2340` |
| 7 | Docker demo HA, live recordings, Playwright screenshots, real light toggled, polish | done | `42b4f01`, `3d90eaf`, `e0eabbf` |
| 8 | README: pitch, judge quick start, HACS + manual, Mermaid diagram, mapping table, conformance per area, limits | done | `258836a`, `05f28aa` |

Real HA checks (Docker, HA 2026.12.2, frontend 20261125):

- The four replay demos stream and finish without errors. The live model (`qwen3-next-80b-instruct` through the
  integration) streams the same screens. A run is about 2–3 s and 115–350 chunks.
- What's on → **Turn All Off**: `light.ceiling_lights` went `on -> off`, along with two service-call toasts
  (`light.turn_off` and `switch.turn_off`). The Query refetched by itself and the screen shows 0 / "All off".
- Keep then a reload: the card shows the saved program ("Saved program · no model call") with 50 lines of program.
- The card picker shows "OpenUI" with a live preview. The visual editor (`openui-card-editor`) opens with the replay
  demo select and the domain allowlist.

## Conformance

`npm run conformance` stamps the counts into `src/generated/` and the Spec tour demo shows them.

| Area | Level 1 |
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

- Renderer check: **55/55** (every fixture with a non-null root renders through this renderer without throwing and
  without an unknown component).
- Level 2 interactions: **12/12** (each `interactions.json` case is driven through the rendered DOM by typing into
  inputs and clicking buttons).

## Tests

| Suite | Count |
| --- | --- |
| vitest `test/render.test.ts` | 5 |
| vitest `test/stream.test.ts` | 4 |
| vitest `test/card.test.ts` | 8 |
| vitest `test/tools.test.ts` | 1 |
| vitest `test/conformance.test.ts` | 67 (55 renderer + 12 level 2) |
| **TypeScript total** | **85 passed** |
| pytest `tests/test_websocket.py` (fake upstream, fake hass) | **12 passed** |

No test touches the network. `tsc --noEmit` is clean.

## Screenshots (`docs/shots/`)

| File | What |
| --- | --- |
| `evening-1-start.png`, `evening-2-mid.png`, `evening-3-done.png` | Evening mode replay: start, mid-stream (skeleton below finished cards), done |
| `evening-4-kept-reload.png` | After Keep + reload, rendered from the card config, no model call |
| `evening-dark-1-start.png`, `evening-dark-2-mid.png`, `evening-dark-3-done.png` | Same in the dark theme |
| `whats-on-1-start.png`, `whats-on-2-mid.png`, `whats-on-3-done.png` | What's on replay |
| `whats-on-4-after-click.png` | After Turn All Off: lights off, service toasts |
| `energy-1-start.png`, `energy-2-mid.png`, `energy-3-done.png` | Energy this week: Metric, history-graph, per-day Table |
| `tour-1-start.png`, `tour-2-mid.png`, `tour-3-done.png` | Spec tour: Form, `ha-input`, `ha-select` bound to `$room`, `@Filter`, `@Each` tiles, `@Reset`, `@Run`, conformance stamp |
| `record-whats-on.png`, `record-energy.png`, `record-tour.png` | Live prompts typed into the card, streamed from the live model |
| `card-picker.png`, `card-editor.png` | Card picker entry with preview; visual editor |

## Component kinds

- **Native card** (`loadCardHelpers().createCardElement`, `hass` on every update):
  - `Card` → heading card plus children;
  - `Text` → markdown card, or a heading card for the heading variant;
  - `Table`/`Col` → markdown GFM table;
  - `Entity` → tile, with the domain's feature;
  - `History` → history-graph;
  - `Gauge` → gauge.
- **HA element**:
  - `Button` → `ha-button`;
  - `Input` → `ha-input`;
  - `Select`/`SelectItem` → `ha-select`.
  - `Form` is an `ha-card` container.
- **Themed fallback**:
  - `Metric` → `ha-card` laid out like an entity card;
  - `Tag` → a badge styled with theme variables;
  - `Stack` → a flex layout using the stack cards' gap variables, because HA stack cards rebuild their children on
    `setConfig`;
  - plain `<button>`, `<input>` and `<select>` when the HA elements are not defined.

Colours come only from theme variables.

## Commands

```sh
npm install --no-audit --no-fund
npm run typecheck                    # tsc --noEmit
npm test                             # vitest, 85 tests
npm run conformance                  # level 1 59/59, renderer 55/55, level 2 12/12
npm run prompt                       # regenerate system_prompt*.txt (restart HA afterwards)
npm run build                        # custom_components/openui/www/openui-card.js

# Python tests, inside the HA image (no local HA install)
docker run --rm -e PYTHONDONTWRITEBYTECODE=1 -v "$PWD":/repo -w /repo --entrypoint sh \
  ghcr.io/home-assistant/home-assistant:stable \
  -c "pip install -q pytest pytest-asyncio && python -m pytest tests -q"

# Demo Home Assistant (http://localhost:8123, auto-onboarded, OpenUI dashboard first)
cd demo && docker compose up -d                     # replay only
OPENUI_ENV_FILE=/path/to/model.env docker compose up -d   # with a live model (OPENUI_LLM_* vars)
docker compose down

# With the demo running (Playwright from PLAYWRIGHT=..., default the spinsmith checkout)
node scripts/record.cjs <id> "<title>" "<prompt>"   # record a live stream into demos/<id>.json
node scripts/shoot.cjs                              # docs/shots: demos, click, Keep + reload, dark
node scripts/shoot-picker.cjs                       # docs/shots: card picker and editor
```

## Not done / known limits

- Not deployed. The hosting plan (Caddy on EC2, `openui-ha.yigitcankzl.dev`) is in NOTES.md.
- Keep needs a storage-mode dashboard and an admin user. Otherwise it copies the program to the clipboard.
- Demos are unedited model output. The model sometimes gives a weaker screen (for example, a Refresh button that is
  not needed). Prompts are in `demos/*.json`.
