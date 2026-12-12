/**
 * Styles for the layout between native cards and for the themed fallbacks. Only HA theme variables:
 * the card follows the user's theme, light or dark. Fallback values apply outside Home Assistant.
 */
import { css } from "lit";

export const treeStyles = css`
  .oui-screen,
  .oui-stack-column {
    display: flex;
    flex-direction: column;
    gap: var(--vertical-stack-card-gap, var(--stack-card-gap, 8px));
    min-width: 0;
  }
  .oui-stack-row {
    display: flex;
    flex-direction: row;
    gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
    min-width: 0;
  }
  .oui-stack-row.card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  .oui-stack-row.inline {
    flex-wrap: wrap;
    align-items: center;
  }
  .oui-stack-column.inline {
    gap: 12px;
  }
  .oui-titled {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  /* A tile whose entity is on can take its own card colours from the theme (both optional). */
  .oui-screen {
    --oui-card-background: var(--ha-card-background, var(--card-background-color, #fff));
    --oui-text: var(--primary-text-color);
    --oui-text-2: var(--secondary-text-color);
  }
  .oui-card[data-active] {
    --ha-card-background: var(--openui-active-tile-background, var(--oui-card-background));
    --primary-text-color: var(--openui-active-tile-text-color, var(--oui-text));
    --secondary-text-color: var(--openui-active-tile-secondary-text-color, var(--oui-text-2));
  }

  /* Compact tiles flow in a grid of four, like a phone's home app; anything else takes a full row. */
  .oui-compact .oui-stack-column,
  .oui-compact.oui-screen {
    flex-direction: row;
    flex-wrap: wrap;
    column-gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
  }
  .oui-compact .oui-stack-column > *,
  .oui-compact.oui-screen > * {
    flex: 1 1 100%;
  }
  .oui-compact .oui-stack-column > hui-tile-card,
  .oui-compact.oui-screen > hui-tile-card,
  .oui-compact .oui-stack-row.card > hui-tile-card {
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
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button))) {
    --ha-card-background: transparent;
    --ha-card-backdrop-filter: none;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0;
  }
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button))) .oui-controls {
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
      transform: translateY(4px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
    }
  }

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
  .oui-form .oui-field {
    width: 100%;
  }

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
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.4;
  }
  .oui-metric .value {
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-4xl, 28px);
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }
  .oui-metric.inline .value {
    font-size: var(--ha-font-size-2xl, 22px);
  }

  .oui-text {
    color: var(--primary-text-color);
    line-height: 1.5;
    font-size: var(--ha-font-size-m, 14px);
    white-space: pre-wrap;
  }
  .oui-text.heading {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  .oui-tag {
    display: inline-flex;
    align-items: center;
    height: 24px;
    padding: 0 10px;
    border-radius: 12px;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--disabled-color, #9e9e9e) 22%, transparent);
  }
  .oui-tag.green {
      background: var(--success-color);
    }
    .oui-tag.red {
      background: var(--error-color);
    }
  }
  .oui-tag.green {
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
  }
  .oui-tag.red {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
  }

  @container style(--openui-header: large) {
    .oui-tag,
    .oui-tag.green,
    .oui-tag.red {
      color: #fff;
    }
    .oui-table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
  }
  .oui-table th {
    text-align: start;
    color: var(--secondary-text-color);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-table th,
  .oui-table td {
    padding: 6px 8px;
    border-bottom: 1px solid var(--divider-color);
  }

  .oui-button {
    display: inline-flex;
    gap: 4px;
  }
  .oui-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  /* Fields share a row; in a column they keep their own height. */
  .oui-stack-row > .oui-field,
  .oui-controls > .oui-field {
    flex: 1 1 200px;
  }
  .oui-field > ha-input,
  .oui-field > ha-select {
    width: 100%;
  }
  .oui-error {
    color: var(--error-color);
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
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  button.oui-button[data-secondary],
  button.oui-button[appearance="plain"] {
    background: transparent;
    color: var(--primary-color);
    box-shadow: inset 0 0 0 1px var(--divider-color);
  }
  button.oui-button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  input.oui-input,
  select.oui-select {
    font: inherit;
    height: 48px;
    padding: 0 12px;
    border: none;
    border-bottom: 1px solid var(--secondary-text-color);
    border-radius: 4px 4px 0 0;
    background: var(--input-fill-color, var(--secondary-background-color));
    color: var(--primary-text-color);
  }
  input.oui-input[invalid],
  select.oui-select[invalid] {
    border-bottom-color: var(--error-color);
  }

  .oui-skeleton {
    height: 72px;
    border-radius: var(--ha-card-border-radius, 12px);
    background: linear-gradient(
      90deg,
      var(--card-background-color, #fff) 0%,
      var(--secondary-background-color, #eee) 50%,
      var(--card-background-color, #fff) 100%
    );
    background-size: 200% 100%;
    animation: oui-shimmer 1.2s linear infinite;
    opacity: 0.7;
  }
  .oui-skeleton.small {
    height: 56px;
  }
  @keyframes oui-shimmer {
    from {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }
`;
