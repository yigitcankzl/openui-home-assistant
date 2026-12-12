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
