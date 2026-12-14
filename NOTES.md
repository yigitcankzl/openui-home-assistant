# Notes

## Field check (12 Dec 2026)

- openui.com/docs/integrations lists agent frameworks, chat frontends and renderers (Slack/Teams/Discord channels,
  SwiftUI, Jetpack Compose, Angular, Lynx, React Native, Vue, Svelte, Nuxt UI, …). No Home Assistant or Lovelace entry.
- `gh search repos "openui home assistant"`, `"openui lovelace"`, `"openui-lang home assistant"` and
  `"lovelace generative ui"`: no results.
- Code search for `@openuidev/lang-core` shows no Home Assistant project.

## Decisions

- **lang-core's renderer runtime.** `@openuidev/lang-core/runtime` (1.3.0) ships `createRendererRuntime`, the
  framework-free core react-lang is ported to. The card drives it exactly like lang-core's reference headless driver
  (`render → mount/commit → render`), so parsing, streaming, evaluation, state, queries, mutations and actions are all
  lang-core's. The renderer only draws the evaluated tree.
- **Stacks are not HA stack cards.** `hui-vertical-stack-card.setConfig` builds new child elements on every call, so a
  stack card re-created per frame would rebuild every child. The layout between cards is a flex container with the
  stack cards' own gap variables; the leaves are native cards that are reused across frames.
- **Skeleton vs spec 4.5.** The spec says an unresolved array element is left out of the tree, not shown as a hole. The
  tree follows that. While streaming, one skeleton sits *below* the tree when statements are still referenced but not
  arrived, and it is gone at stream end. It never takes a slot inside a container.
- **Text variant swap.** `Text("…", "heading")` streams its text before its variant, so the card can start as a
  markdown card and become a heading card when `"heading"` arrives. That is one element swap, once.
- **Children schemas.** Like the official libraries, `children` is `any[]` in the zod library (recursive unions would
  need lazy schemas). Signatures match `library.json` exactly; the conformance run uses `library.json` itself.
- **HA element names (frontend 20261125 / HA 2026.12.2).** `ha-textfield` is gone; the current elements are
  `ha-input`, `ha-select` (`options`, `selected` event), `ha-button` (webawesome: `appearance`, `variant`),
  `ha-assist-chip`. The renderer uses an HA element when `customElements.get(tag)` has it and a themed fallback
  otherwise.

## Findings in a real Home Assistant (2026.12.2)

- **Service worker reload.** A fresh browser profile is reloaded by HA's service worker a few seconds after the first
  load, which reset the card in the middle of a stream. The Playwright scripts open pages with
  `serviceWorkers: "block"`. Real users are not affected after their first visit.
- **`http:` in configuration.yaml.** HA 2026.12 shows "Confirm new HTTP server configuration" and reverts the block if
  nobody confirms. The demo config has no `http:` block; the hosting plan below says what to confirm.
- **`ll-rebuild`.** HA's error and lazy cards fire `ll-rebuild`; if it bubbles out, Lovelace rebuilds the whole
  OpenUI card. The renderer stops it and replaces only that one card.
- **Half-streamed entity ids.** `Entity("light.` would build a tile card with an empty entity, which throws
  "Specify an entity". A card is held back (a small skeleton in its place) until its entity id is well-formed and
  either exists or its statement is complete.
- **Demo areas.** The demo integration creates areas but leaves entities unassigned; areas have to be set on the
  devices (`config/device_registry/update`). `demo/setup.py` does that, and imports a week of hourly statistics for
  `sensor.home_energy_meter` and `sensor.outside_temperature`, because a fresh recorder has none.
- **Energy statistics.** The recorder builds hourly sums from its own 5-minute chain, which starts at the sensor's
  live state, not at imported hours. With the demo integration's `sensor.total_energy_kwh` (state 0) that gave a
  negative last day (-83 kWh) and a drop to 0 at the end of the chart. The demo now uses a template meter with a fixed
  reading, excluded from the recorder, whose imported week ends at that reading; the demo sensor is hidden.
- **Prompt cache.** The integration reads the prompt files once per process. After `npm run prompt`, restart HA.

## Model behaviour (qwen3-next-80b-instruct)

- Asked "what's on", it first called `homeassistant.turn_off` (outside the allowlist, refused with a toast) and listed
  sensors and update entities. The prompt now says to query controllable domains and to use one Mutation per domain,
  and `get_states` takes a list of domains. The recorded demo uses one Query, two `@Filter`s and two Mutations.
- lang-core's generated "Interactive Filters" and "Forms" sections use its chat library's signatures
  (`FormControl`, `Input` with a type argument). `systemPrompt()` swaps those two sections for ones written with this
  library's signatures; everything else is lang-core's output.
- The four demos are unedited model output. Prompts are in each `demos/*.json`.

## Replay by default

The card's stub config plays the Evening mode replay, so a new card shows something without a key. A live model is
used only when the integration has settings (config entry or `OPENUI_LLM_*` env vars); the badge says "Live model" or
"Replay only".

## Hosting plan (not deployed)

Target: `openui-ha.yigitcankzl.dev` → Caddy on the existing EC2 host → the demo container on `127.0.0.1:8123`.

```caddyfile
openui-ha.yigitcankzl.dev {
  reverse_proxy 127.0.0.1:8123
}
```

Caddy proxies websockets as is. Home Assistant needs, in `configuration.yaml`:

```yaml
http:
  use_x_forwarded_for: true
  trusted_proxies: [127.0.0.1, ::1]
```

On 2026.12 this triggers the "Confirm new HTTP server configuration" dialog once; confirm it in the UI within the
timeout or it is reverted. For a public demo, do not use `trusted_networks` with `allow_bypass_login` for the whole
internet: either a read-only non-admin demo user whose password is in the submission (Keep then shows its "copied to
clipboard" fallback, because saving a dashboard needs admin), or replay-only with no model settings so nobody spends
the key. Bind the container port to `127.0.0.1:8123:8123` so only Caddy reaches it. DNS: an A record in Cloudflare,
grey cloud.

## Round 2 (14 Dec 2026): decisions

- **The default library is upstream's, not ours.** `spec/react-ui-0.20.3/` vendors the 82 component schemas, the
  prompt options and the generated system prompt of `@openuidev/react-ui` 0.20.3 (`scripts/gen-default-spec.mjs`), and
  `scripts/gen-default-library.mjs` turns the schemas into `defineComponent` calls. `test/default-library.test.ts`
  asserts names, signatures, descriptions and JSON schemas equal upstream, and that our library's own prompt is
  byte-for-byte upstream's. The only schema difference is zod 4.4 vs 4.6 spelling (`id` keys, `anyOf` of plain types vs a
  type array); the test normalizes exactly those two.
- **Home Assistant components stay on top**, in their own prompt group: 21 components backed by built-in cards
  (tile, history-graph, gauge, thermostat, light, humidifier, media-control, weather-forecast, alarm-panel, button,
  glance, entities, sensor, statistics-graph, statistic, logbook, area, todo-list, calendar, map) plus `Metric`.
- **Where a default component goes native.** Text in a dashboard column (TextContent, MarkDownRenderer, plain Table,
  CardHeader without subtitle) is Home Assistant's markdown and heading cards; Callout is `ha-alert`; Button,
  Input, Select, switches, checkboxes and radios are `ha-*` elements when the frontend has them. Everything else
  (charts, card blocks, tabs, steps, carousel, chips, option cards, tables with components in cells) is themed HTML
  or SVG with Home Assistant's variables only (`--ha-card-*`, `--primary-color`, `--graph-color-N`, …), so a theme
  change (light, dark, the demo's glass theme) restyles it.
- **Placeholders hold slots.** `Session` reads lang-core's `dataSources()` per component: an array literal
  (`Stack([a, b, Text("x")])`) names the statement at each position, so a statement not arrived yet gets a
  placeholder exactly where it will land, sized by its component type (or a guess from its name). A component whose
  props read a Query with no data yet, or a formula that does (`@Each(q.rows, …)`), gets a skeleton instead of the
  query's defaults, so a count never shows "0" before the data is in. The tree itself still follows spec 4.5
  (unresolved array items are left out); placeholders are the renderer's business. `placeholders: false` turns them off.
- **Streamed equals fresh.** `npm run prefix` streams every program 40 ways (chunks of 1 to 40 characters) and after
  every chunk compares the evaluated tree and the drawn DOM with a fresh render of the same text. It found two real
  bugs (a control's label depended on whether it was attached yet; a choice group kept its first variant class).
  Pending timers of the fresh renders have to run between prefixes, or happy-dom keeps every render alive.
- **Conformance through the card.** `scripts/browser-conformance.cjs` runs the 59 level-1 cases and 12 level-2 cases
  through a real `<openui-card>` in Chromium: the level-1 comparison runs on the card session's own parse result
  (`src/conformance/level1.ts`, the same code `npm run conformance` uses on lang-core's parser), and level 2 types and
  clicks in the card's DOM with Playwright. It runs on a bare page with stub native cards (CI) and inside the demo
  Home Assistant (`HA_URL=…`). The card got three small hooks for it: a `library` and a `toolProvider` override, and
  actions announced as a cancelable `openui-action` event.
- **Live model on the public demo, off by default.** `custom_components/openui/limits.py`: on a public instance
  (`OPENUI_DEMO_PUBLIC=1`) live answers need `OPENUI_PUBLIC_LIVE=1`; then each client IP gets 5 an hour, the instance
  100 a day, the prompt 400 characters and the whole request 20 000. The client IP is `connection.remote`, which is
  the real visitor behind the proxy because the public config trusts the proxy's `X-Forwarded-For`. `openui/limits`
  tells the card what is left; the card shows "Live model · N left", caps the prompt field, and when refused points at
  the recorded answers. Counters are in memory; the nightly reset restarts Home Assistant, which clears them.
- **Placeholders through partial statements.** Streaming the recorded demos showed three ways lang-core leaves a list
  item out mid-stream besides "not arrived": a statement that reads a name still being typed (`answer = Me`), a
  component whose required prop is still null (`form = Form("x", buttons, …)` before `buttons`), and a statement that
  has started but is empty (`table = Card(`). The renderer lines items up with the written names by statement id and
  keeps a placeholder for each. A test streams every recorded demo and checks the root never loses a slot.
- **Placeholder heights.** First from a table by type (or by name), then the real height of the same type once one
  has been drawn on the page. A component that arrives shorter than its placeholder keeps the placeholder's height as
  a min-height until the stream ends, so nothing below moves up mid-stream; the screen settles once after the last
  chunk. This is the one intended difference between a streamed and a fresh render, and the prefix test ignores
  exactly that min-height. Query data that lands after the stream can still resize what reads it; the e2e test counts
  those moves separately (`movedAfterStream`) and does not fail on them.
- **E2E inside Home Assistant's tree.** Native cards read `hass`, config and `localize` from contexts that
  `home-assistant` provides; a test card mounted on `document.body` made them throw "reading 'config'". The e2e card is
  mounted in `home-assistant`'s shadow root. One page error remains on every page load,
  "Cannot read properties of undefined (reading 'addEventListener')", thrown inside the frontend's own `app.js`; it
  also appears before any OpenUI card is drawn.
- **Recordings.** All five demos re-recorded with the live model for the 82-component library. The recorder asks
  again (up to three takes) when the answer needed a repair, and keeps the repair when every take did; the replay
  shows it like the live path. The tour needed a repair in three takes once and none on the final recording.
- **A statement that never came.** The base of the recorded edit demo is the model's real evening answer, which
  names `climate` in the root but never defines it. While streaming it has a placeholder; once the stream ends the
  renderer leaves it out (spec 4.5) instead of shimmering forever, and nothing waits on it.
- **Thermostat in the compact grid.** In the demo dashboard's wrapped rows the thermostat card's own `:host` height of
  100% took the whole row (694 px for a 386 px card). Dial cards there now get `height: auto`; `scripts/shoot.cjs` logs
  their size.

## Public demo update (prepared, not applied)

Only the integration (`openui/`, which carries the built card) and `docker-compose.yml` (the live-model and limit
variables) change; `config/`, `config.pristine/`, `demo/`, `theme/`, `reset.sh` and the nightly cron stay as they are.
Live answers stay off unless `.env` next to the compose file has `OPENUI_PUBLIC_LIVE=1` and `model.env` holds a
model.

```sh
# here
scripts/deploy-bundle.sh                       # dist/openui-ha-deploy.tar.gz (no secrets)
scp dist/openui-ha-deploy.tar.gz HOST:~/openui-ha/
# on the host
cd ~/openui-ha
tar -czf rollback-$(date +%Y%m%d-%H%M).tar.gz -C openui-ha-deploy openui docker-compose.yml
rm -rf staging && mkdir staging && tar -C staging -xzf openui-ha-deploy.tar.gz
diff staging/openui-ha-deploy/docker-compose.yml openui-ha-deploy/docker-compose.yml   # only the OPENUI_* lines
rsync -a --delete staging/openui-ha-deploy/openui/ openui-ha-deploy/openui/
cp staging/openui-ha-deploy/docker-compose.yml openui-ha-deploy/
cd openui-ha-deploy && docker compose up -d ha && docker compose restart ha
# rollback
cd ~/openui-ha && tar -C openui-ha-deploy -xzf rollback-<stamp>.tar.gz && cd openui-ha-deploy && docker compose up -d ha && docker compose restart ha
```
