/**
 * Styles for the layout between native cards and for everything drawn as themed HTML and SVG.
 * Only Home Assistant theme variables: the card follows the user's theme, light or dark. Fallback
 * values apply outside Home Assistant.
 */
import { css } from "lit";

export const treeStyles = css`
  .oui-screen {
    --oui-card-background: var(--ha-card-background, var(--card-background-color, #fff));
    --oui-text: var(--primary-text-color, #212121);
    --oui-text-2: var(--secondary-text-color, #727272);
    --oui-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --oui-sunk: var(--secondary-background-color, #f5f5f5);
    --oui-radius: var(--ha-card-border-radius, 12px);
    --oui-gap: var(--vertical-stack-card-gap, var(--stack-card-gap, 8px));
    --oui-chart-1: var(--graph-color-1, #4269d0);
    --oui-chart-2: var(--graph-color-2, #f4bd4a);
    --oui-chart-3: var(--graph-color-3, #ff725c);
    --oui-chart-4: var(--graph-color-4, #6cc5b0);
    --oui-chart-5: var(--graph-color-5, #a463f2);
    --oui-chart-6: var(--graph-color-6, #ff8ab7);
    --oui-chart-7: var(--graph-color-7, #9c6b4e);
    --oui-chart-8: var(--graph-color-8, #97bbf5);
    color: var(--oui-text);
  }

  /* ── Layout ── */
  .oui-screen,
  .oui-stack-column {
    display: flex;
    flex-direction: column;
    gap: var(--oui-gap);
    min-width: 0;
  }
  .oui-stack-row {
    display: flex;
    flex-direction: row;
    gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
    min-width: 0;
  }
  .oui-stack-row.wrap {
    flex-wrap: wrap;
  }
  .oui-stack-row.card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  .oui-stack-row.card.wrap > * {
    flex: 1 1 220px;
  }
  .oui-stack-row.inline {
    flex-wrap: wrap;
    align-items: center;
  }
  .oui-stack-row.inline > .oui-card-box,
  .oui-stack-row.inline > .oui-chart-box {
    flex: 1 1 240px;
  }
  .oui-stack-column.inline {
    gap: 12px;
  }
  /* Dial cards scale with their width; in a full-width column they stay dial-sized. */
  .oui-stack-column > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card),
  .oui-screen > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card) {
    width: 100%;
    max-width: 420px;
  }
  .oui-titled {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  /* A tile whose entity is on can take its own card colours from the theme (both optional). */
  .oui-card[data-active] {
    --ha-card-background: var(--openui-active-tile-background, var(--oui-card-background));
    --primary-text-color: var(--openui-active-tile-text-color, var(--oui-text));
    --secondary-text-color: var(--openui-active-tile-secondary-text-color, var(--oui-text-2));
  }

  /* Compact tiles flow in a grid of four, like a phone's home app; anything else takes a full row. */
  .oui-compact .oui-stack-column.card,
  .oui-compact.oui-screen {
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
    column-gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
  }
  .oui-compact .oui-stack-column.card > *,
  .oui-compact.oui-screen > * {
    flex: 1 1 100%;
  }
  .oui-compact .oui-stack-column.card > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card),
  .oui-compact.oui-screen > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card) {
    flex: 0 1 420px;
    align-self: flex-start;
    /* The card's own :host height of 100% would take the whole wrapped row's height here. */
    height: auto;
  }
  .oui-compact .oui-stack-column.card > hui-tile-card,
  .oui-compact.oui-screen > hui-tile-card,
  .oui-compact .oui-stack-row.card > hui-tile-card,
  .oui-compact .oui-stack-row.card > .oui-skeleton {
    flex: 0 1 calc((100% - 3 * var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px))) / 4);
  }

  /* Compact: the screen's answer, a large number with its label beside it, no card around it. */
  .oui-compact .oui-metric.hero {
    --ha-card-background: transparent;
    --ha-card-backdrop-filter: none;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: 14px;
    padding: 4px 4px 2px;
  }
  .oui-compact .oui-metric.hero .value {
    order: -1;
    font-size: 64px;
    font-weight: var(--ha-font-weight-bold, 700);
    letter-spacing: -0.03em;
    line-height: 1.05;
    text-decoration: underline;
    text-decoration-color: var(--primary-color);
    text-decoration-thickness: 6px;
    text-underline-offset: 10px;
  }
  .oui-compact .oui-metric.hero .label {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--oui-text);
  }
  /* Compact: a row of only buttons sits on the page, not in a card. */
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button, .oui-buttons))) {
    --ha-card-background: transparent;
    --ha-card-backdrop-filter: none;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0;
  }
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button, .oui-buttons))) .oui-controls {
    padding: 4px 0;
  }

  /* New cards fade in once, where they land. Nothing above them moves. */
  .oui-screen > *,
  .oui-stack-column > *,
  .oui-stack-row > *,
  .oui-controls > * {
    animation: oui-in var(--ha-animation-duration-normal, 250ms) ease-out;
  }
  @keyframes oui-in {
    from {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
    }
  }

  /* ── Placeholders: sized for what they will become ── */
  .oui-skeleton {
    min-height: 8px;
    border-radius: var(--oui-radius);
    background: linear-gradient(90deg, var(--oui-card-background) 0%, var(--oui-sunk) 50%, var(--oui-card-background) 100%);
    background-size: 200% 100%;
    animation: oui-shimmer 1.2s linear infinite;
    opacity: 0.7;
    box-sizing: border-box;
  }
  .oui-skeleton.inline {
    border-radius: 8px;
    background: linear-gradient(90deg, transparent 0%, var(--oui-sunk) 50%, transparent 100%);
    background-size: 200% 100%;
  }
  @keyframes oui-shimmer {
    from {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }

  /* ── Surfaces ── */
  ha-card.oui-card-box,
  ha-card.oui-tabs,
  ha-card.oui-accordion,
  ha-card.oui-steps,
  ha-card.oui-carousel,
  ha-card.oui-chart-box,
  ha-card.oui-table-box,
  ha-card.oui-code,
  ha-card.oui-gallery,
  ha-card.oui-image-box,
  ha-card.oui-list,
  ha-card.oui-entity-list,
  ha-card.oui-text,
  ha-card.oui-md,
  ha-card.oui-text-callout,
  ha-card.oui-inline-header,
  ha-card.oui-card-header,
  ha-card.oui-block,
  ha-card.oui-value-text {
    display: block;
    padding: 16px;
    box-sizing: border-box;
  }
  .oui-card-box {
    display: flex;
    min-width: 0;
    gap: 12px;
  }
  .oui-card-box.inline {
    padding: 12px;
    border-radius: 10px;
    border: 1px solid var(--oui-divider);
  }
  .oui-card-box.sunk {
    background: var(--oui-sunk);
    border-color: transparent;
    border-radius: var(--oui-radius);
    padding: 16px;
  }
  .oui-card-box.clear {
    border: none;
    padding: 0;
  }
  .oui-heading,
  .oui-card-header .title {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-normal, 400);
    line-height: 1.3;
    color: var(--oui-text);
  }
  .oui-card-header .subtitle,
  .oui-inline-header .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-m, 14px);
    margin-top: 2px;
  }
  .oui-inline-header .title {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  /* ── Text ── */
  .oui-text,
  .oui-md {
    color: var(--oui-text);
    line-height: 1.5;
    font-size: var(--ha-font-size-m, 14px);
    overflow-wrap: anywhere;
  }
  .oui-text > :first-child,
  .oui-md > :first-child {
    margin-top: 0;
  }
  .oui-text > :last-child,
  .oui-md > :last-child {
    margin-bottom: 0;
  }
  .oui-text.small {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-text.large {
    font-size: var(--ha-font-size-xl, 20px);
  }
  .oui-text.small-heavy {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 600);
  }
  .oui-text.large-heavy {
    font-size: var(--ha-font-size-2xl, 24px);
    font-weight: var(--ha-font-weight-bold, 600);
    line-height: 1.25;
  }
  .oui-text.heading {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-md a {
    color: var(--primary-color);
  }
  .oui-md code {
    font-family: var(--ha-font-family-code, monospace);
    font-size: 0.9em;
    padding: 1px 4px;
    border-radius: 4px;
    background: var(--oui-sunk);
  }
  .oui-md pre {
    padding: 8px 12px;
    border-radius: 8px;
    background: var(--oui-sunk);
    overflow: auto;
  }
  .oui-md blockquote {
    margin: 8px 0;
    padding-left: 12px;
    border-left: 3px solid var(--oui-divider);
    color: var(--oui-text-2);
  }
  .oui-md table {
    border-collapse: collapse;
  }
  .oui-md th,
  .oui-md td {
    padding: 4px 8px;
    border-bottom: 1px solid var(--oui-divider);
    text-align: start;
  }
  .oui-md ul,
  .oui-md ol {
    padding-inline-start: 20px;
  }
  .oui-md.oui-variant-sunk {
    background: var(--oui-sunk);
    border-radius: 10px;
    padding: 12px;
  }
  .oui-md.oui-variant-card {
    border: 1px solid var(--oui-divider);
    border-radius: 10px;
    padding: 12px;
  }

  /* ── Callouts ── */
  div.oui-div[alert-type] {
    padding: 12px 16px;
    border-radius: 8px;
    border-left: 4px solid var(--info-color, #039be5);
    background: color-mix(in srgb, var(--info-color, #039be5) 12%, transparent);
  }
  div.oui-div[alert-type="success"] {
    border-color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 12%, transparent);
  }
  div.oui-div[alert-type="warning"] {
    border-color: var(--warning-color, #ffa600);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent);
  }
  div.oui-div[alert-type="error"] {
    border-color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
  }
  div.oui-div[alert-type] .title,
  .oui-text-callout .title {
    font-weight: var(--ha-font-weight-medium, 500);
    margin-bottom: 2px;
  }
  .oui-text-callout {
    border-left: 4px solid var(--oui-divider);
    padding: 10px 14px;
    border-radius: 6px;
    background: var(--oui-sunk);
  }
  ha-card.oui-text-callout {
    border-left-width: 4px;
  }
  .oui-text-callout.info {
    border-left-color: var(--info-color, #039be5);
  }
  .oui-text-callout.success {
    border-left-color: var(--success-color, #43a047);
  }
  .oui-text-callout.warning {
    border-left-color: var(--warning-color, #ffa600);
  }
  .oui-text-callout.danger {
    border-left-color: var(--error-color, #db4437);
  }

  /* ── Images ── */
  .oui-image-box {
    display: block;
  }
  .oui-image {
    display: block;
    max-width: 100%;
    border-radius: 10px;
  }
  .oui-image.wide {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }
  .oui-image-missing {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 120px;
    border-radius: 10px;
    background: var(--oui-sunk);
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-gallery .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }
  .oui-image.thumb {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    cursor: zoom-in;
  }

  /* ── Code ── */
  .oui-code-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
    margin-bottom: 6px;
  }
  .oui-code pre {
    margin: 0;
    padding: 12px;
    border-radius: 8px;
    background: var(--code-editor-background-color, var(--oui-sunk));
    overflow: auto;
    font-family: var(--ha-font-family-code, monospace);
    font-size: 13px;
    line-height: 1.5;
  }
  .oui-link-button {
    font: inherit;
    border: none;
    background: none;
    color: var(--primary-color);
    cursor: pointer;
    padding: 2px 4px;
  }

  /* ── Tabs, accordion, steps, carousel, separator, modal ── */
  .oui-tabbar {
    display: flex;
    gap: 4px;
    border-bottom: 1px solid var(--oui-divider);
    margin-bottom: 12px;
    overflow-x: auto;
  }
  .oui-tab {
    font: inherit;
    font-weight: var(--ha-font-weight-medium, 500);
    padding: 8px 14px;
    border: none;
    background: none;
    color: var(--oui-text-2);
    cursor: pointer;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
  }
  .oui-tab[aria-selected="true"] {
    color: var(--primary-color);
    border-bottom-color: var(--primary-color);
  }
  .oui-tabpanel {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .oui-details {
    border-bottom: 1px solid var(--oui-divider);
  }
  .oui-details:last-child {
    border-bottom: none;
  }
  .oui-details summary {
    cursor: pointer;
    padding: 12px 0;
    font-weight: var(--ha-font-weight-medium, 500);
    list-style: none;
    display: flex;
    justify-content: space-between;
  }
  .oui-details summary::after {
    content: "⌄";
    color: var(--oui-text-2);
    transition: transform 0.2s;
  }
  .oui-details[open] summary::after {
    transform: rotate(180deg);
  }
  .oui-details > .oui-stack-column {
    padding-bottom: 12px;
  }
  ha-card.oui-accordion {
    padding: 0 16px;
  }
  .oui-steps ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .oui-steps li {
    display: flex;
    gap: 12px;
  }
  .oui-steps .num {
    flex: none;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: var(--ha-font-weight-medium, 500);
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    color: var(--primary-color);
  }
  .oui-steps .title {
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 28px;
  }
  .oui-steps .details {
    color: var(--oui-text-2);
  }
  .oui-carousel {
    position: relative;
  }
  .oui-carousel:has(.oui-nav) .oui-track {
    margin: 0 40px;
  }
  .oui-track {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: thin;
  }
  .oui-slide {
    flex: 0 0 min(280px, 85%);
    scroll-snap-align: start;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid var(--oui-divider);
    box-sizing: border-box;
  }
  .oui-carousel.sunk .oui-slide {
    border: none;
    background: var(--oui-sunk);
  }
  .oui-nav {
    position: absolute;
    top: 50%;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--oui-divider);
    background: var(--oui-card-background);
    color: var(--oui-text);
    cursor: pointer;
    font-size: 20px;
    line-height: 1;
    transform: translateY(-50%);
  }
  .oui-nav.prev {
    left: 0;
  }
  .oui-nav.next {
    right: 0;
  }
  .oui-separator.horizontal {
    height: 1px;
    background: var(--oui-divider);
    align-self: stretch;
  }
  .oui-separator.vertical {
    width: 1px;
    align-self: stretch;
    min-height: 24px;
    background: var(--oui-divider);
  }
  dialog.oui-modal {
    border: none;
    border-radius: var(--ha-dialog-border-radius, 24px);
    padding: 20px 24px 24px;
    background: var(--mdc-theme-surface, var(--oui-card-background));
    color: var(--oui-text);
    width: min(520px, 92vw);
    box-shadow: var(--ha-card-box-shadow, 0 8px 24px rgba(0, 0, 0, 0.3));
  }
  dialog.oui-modal[data-size="sm"] {
    width: min(400px, 92vw);
  }
  dialog.oui-modal[data-size="lg"] {
    width: min(760px, 94vw);
  }
  dialog.oui-modal::backdrop {
    background: var(--dialog-backdrop-color, rgba(0, 0, 0, 0.45));
  }
  .oui-modal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  dialog.oui-modal img {
    max-width: 100%;
    border-radius: 10px;
  }

  /* ── Tables ── */
  .oui-table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--oui-text);
  }
  .oui-table th {
    text-align: start;
    color: var(--oui-text-2);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-table th,
  .oui-table td {
    padding: 8px;
    border-bottom: 1px solid var(--oui-divider);
    vertical-align: middle;
  }
  .oui-table .number {
    text-align: end;
    font-variant-numeric: tabular-nums;
  }
  .oui-table-box {
    overflow-x: auto;
  }
  .oui-cell {
    font: inherit;
    width: 100%;
    min-width: 80px;
    box-sizing: border-box;
    padding: 6px 8px;
    border: 1px solid transparent;
    border-radius: 6px;
    background: var(--oui-sunk);
    color: var(--oui-text);
  }
  .oui-cell:focus {
    outline: none;
    border-color: var(--primary-color);
  }
  .oui-editable-foot {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
  }
  .oui-editable-foot .count {
    flex: 1;
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }

  /* ── Charts ── */
  .oui-chart {
    display: block;
    overflow: visible;
  }
  /* Drawn at about its own size (600 units wide): on a wide card the text stays text-sized. */
  .oui-chart:not(.bar1d) {
    max-width: 680px;
  }
  .oui-chart .grid {
    stroke: var(--oui-divider);
    stroke-width: 1;
  }
  .oui-chart .base {
    stroke: var(--oui-text-2);
    stroke-width: 1;
    opacity: 0.6;
  }
  .oui-chart .track {
    stroke: var(--oui-sunk);
  }
  .oui-chart text {
    fill: var(--oui-text-2);
    font-size: 12px;
    font-family: inherit;
  }
  .oui-chart text.title {
    fill: var(--oui-text);
    font-size: 13px;
  }
  .oui-chart text.total {
    fill: var(--oui-text);
    font-size: 28px;
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-chart rect:hover,
  .oui-chart path.slice:hover,
  .oui-chart circle:hover {
    opacity: 0.8;
  }
  .oui-chart.bar1d {
    height: 28px;
  }
  .oui-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin-top: 8px;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-legend span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .oui-legend i {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    display: inline-block;
  }
  .oui-legend b {
    color: var(--oui-text);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-summary {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }

  /* ── Controls ── */
  .oui-group .oui-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
  }
  .oui-form.card {
    padding: 16px;
  }
  .oui-form .oui-field,
  .oui-form-control {
    width: 100%;
  }
  .oui-form-control {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }
  .oui-controls > .oui-form-control {
    flex: 1 1 240px;
  }
  .oui-label {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--oui-text);
  }
  .oui-hint {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-hint:empty {
    display: none;
  }
  .oui-button {
    display: inline-flex;
    gap: 4px;
  }
  .oui-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .oui-buttons.column {
    flex-direction: column;
    align-items: stretch;
  }
  .oui-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .oui-stack-row > .oui-field,
  .oui-controls > .oui-field {
    flex: 1 1 200px;
  }
  .oui-field > ha-input,
  .oui-field > ha-select,
  .oui-field > ha-textarea {
    width: 100%;
  }
  .oui-error {
    color: var(--error-color, #db4437);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-error:empty,
  .oui-field > ha-input + .oui-error,
  .oui-field > ha-select + .oui-error {
    display: none;
  }

  /* Themed fallbacks, used only when the frontend has not defined its own element. */
  button.oui-button {
    font: inherit;
    font-weight: var(--ha-font-weight-medium, 500);
    height: 40px;
    padding: 0 16px;
    border: none;
    border-radius: 20px;
    cursor: pointer;
    background: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }
  button.oui-button[data-secondary],
  button.oui-button[appearance="plain"] {
    background: transparent;
    color: var(--primary-color, #03a9f4);
    box-shadow: inset 0 0 0 1px var(--oui-divider);
  }
  button.oui-button[appearance="plain"] {
    box-shadow: none;
  }
  button.oui-button[variant="danger"] {
    color: var(--error-color, #db4437);
  }
  button.oui-button[size="small"] {
    height: 32px;
    padding: 0 12px;
  }
  button.oui-button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  input.oui-input,
  select.oui-select,
  textarea.oui-textarea {
    font: inherit;
    min-height: 48px;
    padding: 0 12px;
    border: none;
    border-bottom: 1px solid var(--oui-text-2);
    border-radius: 4px 4px 0 0;
    background: var(--input-fill-color, var(--oui-sunk));
    color: var(--oui-text);
    box-sizing: border-box;
  }
  textarea.oui-textarea {
    padding: 10px 12px;
    resize: vertical;
  }
  input.oui-input[invalid],
  select.oui-select[invalid],
  textarea.oui-textarea[invalid] {
    border-bottom-color: var(--error-color, #db4437);
  }
  input.oui-input:focus,
  select.oui-select:focus,
  textarea.oui-textarea:focus {
    outline: none;
    border-bottom: 2px solid var(--primary-color);
  }
  .oui-date {
    display: flex;
    gap: 8px;
  }
  .oui-date input {
    flex: 1;
  }
  .oui-slider {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .oui-slider-head {
    display: flex;
    justify-content: space-between;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-slider-head .readout {
    color: var(--oui-text);
    font-variant-numeric: tabular-nums;
  }
  .oui-range {
    width: 100%;
    accent-color: var(--primary-color);
  }
  .oui-choices {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .oui-choices.card {
    border: 1px solid var(--oui-divider);
    border-radius: 10px;
    padding: 4px 12px;
  }
  .oui-choices.sunk {
    background: var(--oui-sunk);
    border-radius: 10px;
    padding: 4px 12px;
  }
  .oui-choice {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 0;
    cursor: pointer;
  }
  .oui-choices.switch .oui-choice {
    flex-direction: row-reverse;
    justify-content: space-between;
  }
  .oui-choice input {
    accent-color: var(--primary-color);
    width: 18px;
    height: 18px;
    margin: 0;
  }
  .oui-choice input.switch {
    appearance: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--switch-unchecked-track-color, var(--oui-divider));
    position: relative;
    cursor: pointer;
    transition: background 0.2s;
  }
  .oui-choice input.switch::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--switch-unchecked-button-color, #fafafa);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: left 0.2s;
  }
  .oui-choice input.switch:checked {
    background: var(--switch-checked-track-color, var(--primary-color));
  }
  .oui-choice input.switch:checked::after {
    left: 18px;
    background: var(--switch-checked-button-color, #fff);
  }
  .oui-choice-text .title {
    color: var(--oui-text);
  }
  .oui-choice-text .description {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-choice-text .description:empty {
    display: none;
  }
  .oui-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .oui-chip {
    font: inherit;
    font-size: var(--ha-font-size-m, 14px);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 14px;
    border-radius: 16px;
    border: 1px solid var(--oui-divider);
    background: transparent;
    color: var(--oui-text);
    cursor: pointer;
  }
  .oui-chip[aria-pressed="true"],
  .oui-option-card[aria-pressed="true"] {
    border-color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    color: var(--primary-color);
  }
  .oui-chip .oui-icon {
    --mdc-icon-size: 18px;
  }
  .oui-option-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 8px;
  }
  .oui-option-card {
    font: inherit;
    text-align: start;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 12px;
    border-radius: 12px;
    border: 1px solid var(--oui-divider);
    background: transparent;
    color: var(--oui-text);
    cursor: pointer;
  }
  .oui-option-card .title {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-option-card .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-option-image {
    width: 100%;
    border-radius: 8px;
  }
  .oui-icon-button {
    font: inherit;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: transparent;
    color: var(--oui-text);
    --mdc-icon-size: 22px;
  }
  .oui-icon-button:hover {
    background: var(--oui-sunk);
  }
  .oui-icon-button.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .oui-icon-button.secondary {
    box-shadow: inset 0 0 0 1px var(--oui-divider);
  }
  .oui-icon-button.square {
    border-radius: 10px;
  }
  .oui-icon-button.small,
  .oui-icon-button.extra-small {
    width: 32px;
    height: 32px;
    --mdc-icon-size: 18px;
  }
  .oui-icon-button:disabled {
    opacity: 0.5;
  }

  /* ── Data display ── */
  .oui-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 24px;
    padding: 0 10px;
    border-radius: 12px;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--oui-text);
    background: color-mix(in srgb, var(--disabled-color, #9e9e9e) 22%, transparent);
    white-space: nowrap;
    --mdc-icon-size: 14px;
  }
  .oui-tag.sm {
    height: 20px;
    padding: 0 8px;
  }
  .oui-tag.lg {
    height: 30px;
    padding: 0 12px;
    font-size: var(--ha-font-size-m, 14px);
  }
  .oui-tag.success {
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
  }
  .oui-tag.danger {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
  }
  .oui-tag.warning {
    color: var(--warning-color, #ffa600);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
  }
  .oui-tag.info {
    color: var(--info-color, #039be5);
    background: color-mix(in srgb, var(--info-color, #039be5) 18%, transparent);
  }
  @container style(--openui-header: large) {
    .oui-group .oui-tag {
      color: #fff;
    }
  }
  .oui-tag-block {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .oui-icon-wrap {
    display: inline-flex;
    color: var(--state-icon-color, var(--oui-text-2));
  }
  .oui-icon.letter {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    font-size: 11px;
    font-weight: 600;
    background: var(--oui-sunk);
  }
  .oui-entity-list .row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--oui-divider);
  }
  .oui-entity-list .row:last-child {
    border-bottom: none;
  }
  .oui-entity-list.small .row {
    padding: 4px 0;
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-entity-list .header,
  .oui-entity-list .footer {
    color: var(--oui-text-2);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-entity-list .right.number {
    font-variant-numeric: tabular-nums;
  }
  .oui-list {
    display: flex;
    flex-direction: column;
  }
  .oui-list-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--oui-divider);
  }
  .oui-list-item:last-child {
    border-bottom: none;
  }
  .oui-list-item .lead .num {
    display: inline-flex;
    width: 24px;
    height: 24px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--oui-sunk);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-list-item .lead .dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--primary-color);
  }
  .oui-list-item .lead img {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    object-fit: cover;
  }
  .oui-list-item .text {
    flex: 1;
    min-width: 0;
  }
  .oui-list-item .subtitle,
  .oui-mini-list .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-mini-list {
    margin: 0;
    padding-inline-start: 18px;
  }

  /* ── Card building blocks ── */
  .oui-card-block {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: var(--oui-gap);
  }
  .oui-card-block.SnippetCardBlock {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .oui-card-block.carousel {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
  }
  .oui-card-block.carousel > * {
    flex: 0 0 min(260px, 80%);
    scroll-snap-align: start;
  }
  .oui-card-item {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 14px 16px;
    box-sizing: border-box;
    min-width: 0;
  }
  .oui-card-item.inline {
    border: 1px solid var(--oui-divider);
    border-radius: 12px;
  }
  .oui-card-item.clickable {
    cursor: pointer;
  }
  .oui-card-item.clickable:hover {
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary-color) 40%, transparent);
  }
  .oui-card-item .content {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
  }
  .oui-card-item .snippet {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .oui-card-item .snippet .rhs {
    text-align: end;
  }
  .oui-card-item .bottom {
    padding-top: 4px;
  }
  .oui-card-item .context.gray {
    margin: -14px -16px;
    padding: 14px 16px;
    background: var(--oui-sunk);
    height: 100%;
  }
  .oui-card-item .context .title {
    font-weight: var(--ha-font-weight-medium, 500);
    margin-bottom: 4px;
  }
  .oui-card-item .bg {
    position: absolute;
    inset: -14px -16px;
    width: calc(100% + 32px);
    height: calc(100% + 28px);
    object-fit: cover;
    opacity: 0.35;
  }
  .oui-card-item.VisualCardItem {
    min-height: 120px;
    justify-content: flex-end;
  }
  .oui-card-item .visual {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: flex-start;
  }
  .oui-card-item .footer {
    border-top: 1px solid var(--oui-divider);
    padding-top: 8px;
  }
  .oui-card-item .body {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .oui-value-text .value {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--oui-text);
  }
  .oui-value-text .value.bold {
    font-weight: var(--ha-font-weight-bold, 600);
  }
  .oui-value-text .value.lg {
    font-size: var(--ha-font-size-2xl, 24px);
  }
  .oui-value-text .value.md.bold {
    font-size: var(--ha-font-size-l, 16px);
  }
  .oui-value-text .value.sm {
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-value-text .value.xs {
    font-size: 11px;
  }
  .oui-value-text .value.number {
    font-variant-numeric: tabular-nums;
  }
  .oui-value-text .subtext,
  .oui-metric-inline + .subtext {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-value-text .subtext.metric {
    color: var(--success-color, #43a047);
  }
  .oui-icon-text {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .oui-icon-text.vertical {
    flex-direction: column;
    align-items: flex-start;
  }
  .oui-icon-text .title {
    color: var(--oui-text);
  }
  .oui-icon-text .title.bold {
    font-weight: var(--ha-font-weight-bold, 600);
  }
  .oui-icon-text .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-icon-text img,
  .oui-icon-text .oui-image-missing {
    border-radius: 8px;
    object-fit: cover;
    min-height: 0;
  }
  .oui-icon-text.large img,
  .oui-icon-text.large .oui-image-missing {
    width: 100% !important;
    height: 120px !important;
  }
  .oui-icon-text .badge {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--oui-sunk);
    color: var(--oui-text-2);
    --mdc-icon-size: 22px;
  }
  .oui-icon-text .badge.s,
  .oui-icon-text .badge.sm,
  .oui-icon-text .badge.xs {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 16px;
  }
  .oui-icon-text .badge.l,
  .oui-icon-text .badge.lg,
  .oui-icon-text .badge.xl {
    width: 52px;
    height: 52px;
    --mdc-icon-size: 28px;
  }
  .oui-icon-text .badge.info {
    color: var(--info-color, #039be5);
    background: color-mix(in srgb, var(--info-color, #039be5) 16%, transparent);
  }
  .oui-icon-text .badge.success {
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 16%, transparent);
  }
  .oui-icon-text .badge.warning {
    color: var(--warning-color, #ffa600);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
  }
  .oui-icon-text .badge.danger {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
  }
  .oui-icon-text .badge.inverted,
  .oui-icon-text .badge.filled {
    color: var(--text-primary-color, #fff);
    background: var(--primary-color);
  }
  .oui-icon-text .badge.soft {
    color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
  }
  .oui-metric-inline {
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
  }
  .oui-metric-inline .value {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-bold, 600);
    font-variant-numeric: tabular-nums;
  }
  .oui-metric-inline .previous {
    color: var(--oui-text-2);
  }
  .oui-metric-inline .trend {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-metric-inline .trend.up {
    color: var(--success-color, #43a047);
  }
  .oui-metric-inline .trend.down {
    color: var(--error-color, #db4437);
  }

  /* ── Metric (Home Assistant group): like the entity card ── */
  .oui-metric.card {
    padding: 12px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .oui-metric.inline {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .oui-metric .label {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.4;
  }
  .oui-metric .value {
    color: var(--oui-text);
    font-size: var(--ha-font-size-4xl, 28px);
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }
  .oui-metric .value.pending {
    min-width: 2.2ch;
    align-self: flex-start;
    border-radius: 8px;
    background: linear-gradient(90deg, var(--oui-sunk) 0%, color-mix(in srgb, var(--oui-text) 14%, transparent) 50%, var(--oui-sunk) 100%);
    background-size: 200% 100%;
    animation: oui-shimmer 1.2s linear infinite;
  }
  .oui-metric.inline .value {
    font-size: var(--ha-font-size-2xl, 22px);
  }
`;
