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
