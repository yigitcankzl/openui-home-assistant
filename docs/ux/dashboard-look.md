# Demo dashboard look: references and proposals

Goal: a sections dashboard that looks like a carefully set up real home, not an AI product.
Rule: native HA only (theme YAML, sections view, heading cards, badges, section `background`,
optional Google Font loaded as a *Stylesheet* dashboard resource). No card-mod, no custom JS cards.
Researched 2026-12-13. Star counts are from the GitHub API on that date.

## What HA natively exposes (verified in frontend source)

- `ha-card`: `ha-card-background` / `card-background-color`, `ha-card-border-radius` (default `--ha-border-radius-lg` = 12px),
  `ha-card-border-width` (default 1px), `ha-card-border-color` (default `divider-color`), `ha-card-box-shadow` (default none),
  `ha-card-backdrop-filter`.
- Page: `lovelace-background`, `primary-background-color` (default light `#fafafa`, dark `#111111`),
  `card-background-color` (default `#ffffff` / `#1c1c1c`), `primary-color` (default `--ha-color-primary-40` = `#009ac7`).
- Type: `primary-font-family`, `ha-font-family-body`, `ha-card-header-font-family`; heading card has
  `ha-heading-card-title-font-size` (default 16px), `-title-font-weight`, `-title-color`, `-subtitle-*`.
- Sections view: per-section `theme`, per-section `background: {color, opacity}`, view `max_columns` (default 4),
  header `badges_position`, `layout`. Grid = 12 columns per section, 56px rows, 8px gaps, sections 320-500px wide.

## References

### 1. Official HA sections view + design system (the baseline people now copy)
- https://www.home-assistant.io/blog/2024/03/04/dashboard-chapter-1/ ,
  https://www.home-assistant.io/blog/2024/07/26/dashboard-chapter-2/ ,
  https://contributors.home-assistant.io/design/dashboards/ ,
  https://contributors.home-assistant.io/design/dashboards/heading-card/
- The design team's rules: tiles are "most of the time the right answer", two tiles per row, "follow the state" (don't invent
  colours for states that already have one), headings of one or two words, icons on every heading or on none, badges show
  status not controls, keep badges few. It works because the grid is strict and colour carries meaning only.
- Tokens: 4px spacing scale; radius sm 4 / md 8 / lg 12 / xl 16 / 2xl 20; Roboto in the app, Figtree on HA websites;
  weights 400 body, 500 actions, 700 headings; neutrals `#141414 #202020 #363636 ... #e6e6e6 #f3f3f3`.
- Reproducible natively: yes, it *is* native. Its weakness for video is that the default reads as "stock".

### 2. Graphite (TilmanGriesel/graphite, 483 stars, active 2026)
- https://github.com/TilmanGriesel/graphite
- Calm, neutral greys with a single warm orange accent, system font stack, generous 20px card radius, almost no shadow.
  Liked because it looks like a finished product while staying quiet; the accent is reserved for active things.
- Dark: base `rgb(16,18,21)`, card `rgb(35,36,43)`, text `rgb(228,228,231)` / `rgb(138,140,153)`, accent `rgb(224,138,0)`,
  card border transparent, shadow `0 3px 8px rgba(0,0,0,.12)`.
- Light: base `rgb(234,235,238)`, card `#fff`, border `rgb(224,224,224)`, shadow `1px 1px 1px rgba(0,0,30,.18)`,
  text `rgba(19,21,54,.95)`, accent `rgb(238,147,0)`. Radius 12/16/20, card = 20px.
- Reproducible natively: yes, it is a pure theme YAML.

### 3. Apple Home look via iOS Themes (basnijholt/lovelace-ios-themes, 894 stars, most-starred HA theme)
- https://github.com/basnijholt/lovelace-ios-themes
- The look many HA users imitate: a soft blurred wallpaper (`lovelace-background: center / cover no-repeat fixed url(/local/...)`),
  20px radius, borderless translucent cards (`ha-card-background: rgba(245,245,245,.4)`, `ha-card-border-width: 0`),
  Apple system colours (`primary-color #ff9409` systemOrange, switches `#34c759`, sliders `#007aff`, grey `#e5e5ea`).
- Apple Home itself: grouped background `#F2F2F7` (light) / `#000` and `#1C1C1E` cards (dark), active accessories become
  solid white tiles with a coloured icon, inactive ones stay muted; lights are yellow/orange, climate orange/blue.
- Reproducible natively: yes (a theme plus a local image in `/config/www`). Caution: translucent cards on a busy wallpaper
  are exactly the "glassy" look that was rejected; borrow the palette and radius, not the glass.

### 4. Material You (Nerwyn/material-you-theme, 493 stars, updated Dec 2026)
- https://github.com/Nerwyn/material-you-theme
- Full Material Design 3 implementation; default seed `#4C5C92` tonal palette, recommends Google Sans Flex or Figtree.
  Liked because it matches modern Android and feels coherent everywhere, including dialogs.
- Reproducible natively: only partly. The colour tokens work as a plain theme, but the README "strongly recommends" a
  companion JS module for component restyling and dynamic colour, which we cannot use. Useful trick it documents:
  load a Google Font as a dashboard resource of type *Stylesheet* (no JS).

### 5. Homio (iamtherufus/Homio, 590 stars; started as the r/homeassistant post "The wife approved the dashboard")
- https://github.com/iamtherufus/Homio , roundup: https://lazyadmin.nl/smart-home/home-assistant-dashboard-examples/
- Warm neutral dark (`primary-background-color #282828`, `#363636`, text `#fff` / `#d3d3d3`), Hanken Grotesk loaded from
  Google Fonts, thin light-weight icons, room photo backgrounds, flat square cards (`ha-card-border-radius: 0`).
  Praised as "calm and clean": few controls per room, one typeface, real photos instead of decoration.
- Reproducible natively: the theme and font yes; the layout relies on button-card, so only the palette/typography transfer.
- Also noted: Catppuccin (catppuccin/home-assistant, 521 stars, updated Dec 2026) overrides HA's own `--ha-color-*`
  tokens; its Latte flavour (`#eff1f5` base, `#4c4f69` text) is a tasteful pastel light option.

Common thread in what people praise: one neutral family, one accent, real typography, consistent radius,
flat or barely-there shadows, rooms as sections with short headings, colour only where state lives.
Note: most viral Reddit dashboards (floorplans, Bubble Card, Mushroom) depend on custom cards; we can only take their
palette and restraint, not their components.

## Proposal A: "Paper" (light, recommended for video)

Warm off-white, Apple Home / Graphite-light inspired. Light themes survive video compression better and look less "AI".
- Background: flat `#F2F1EE` (warm grey, no gradient, no image). `lovelace-background: "#F2F1EE"`.
- Cards: `#FFFFFF`, border `1px #E5E3DE`, shadow `0 1px 2px rgba(28,25,23,0.05)`, radius `16px`.
- Text: primary `#1C1B19`, secondary `#6B6A66`, divider `#E5E3DE`.
- Accent: `primary-color: "#C8641E"` (burnt orange, used sparingly; ~4:1 on white so icons/large text only).
  Keep HA's default state colours for lights/climate/sensors ("follow the state").
- Section `background`: off. Optional only for one "Now" section: `background: {color: "#C8641E", opacity: 6}`.
- Type: Figtree (HA's own web font) or Inter via Stylesheet resource; `primary-font-family` + `ha-font-family-body`.
  Heading title `ha-heading-card-title-font-size: 20px`, weight 600; subtitle 14px, `#6B6A66`.
- Layout: `max_columns: 3` at 1080p for breathing room; one room per section, 1-2 word headings, either every heading
  has an icon or none; 2-3 status badges per heading max.

## Proposal B: "Graphite Evening" (dark, warm charcoal)

Graphite-dark / Homio inspired, for a night-time scene. Neutral charcoal, never navy, no blue/cyan.
- Background: flat `#151514`. Cards `#222220`, border `1px rgba(255,255,255,0.06)`, shadow `none`, radius `20px`.
- Text: primary `#ECECEA`, secondary `#9A9A97` (5.6:1 on card), divider `rgba(255,255,255,0.08)`.
- Accent: `primary-color: "#E08A00"` (Graphite amber, ~5.9:1 on card). Secondary accent none.
- Optional per-section tint for the AI-generated section only: `background: {color: "#E08A00", opacity: 5}`.
- Type: Hanken Grotesk or Figtree; headings 600, 20px; body 400. Mixed-case labels, no all-caps tracking.
- Same layout rules as A.

Minimal theme YAML skeleton (fill values from A or B):
```yaml
openui-paper:
  lovelace-background: "#F2F1EE"
  primary-background-color: "#F2F1EE"
  card-background-color: "#FFFFFF"
  ha-card-background: "#FFFFFF"
  ha-card-border-radius: 16px
  ha-card-border-width: 1px
  ha-card-border-color: "#E5E3DE"
  ha-card-box-shadow: "0 1px 2px rgba(28,25,23,0.05)"
  primary-color: "#C8641E"
  accent-color: "#C8641E"
  primary-text-color: "#1C1B19"
  secondary-text-color: "#6B6A66"
  divider-color: "#E5E3DE"
  primary-font-family: "Figtree, Roboto, sans-serif"
  ha-font-family-body: var(--primary-font-family)
  ha-heading-card-title-font-size: 20px
  ha-heading-card-title-font-weight: 600
```

## Avoid

- Navy/indigo backgrounds, cyan or purple accents, radial glows, gradient blobs, neon outlines.
- Glass: translucent cards, `backdrop-filter` blur, wallpaper behind cards.
- Sparkle/magic-wand icons, "AI" badges, emoji in headings.
- More than one accent; recolouring states that HA already colours.
- Pure `#000` or pure `#fff` page backgrounds; heavy drop shadows; mixed radii.
- All-caps headings with wide letter-spacing; more than two font weights.
- Long headings, icons on only some headings, badge rows that overflow and scroll.
- Filler entities; every visible card should be part of the story the video tells.
