/** Text helpers for the markdown card: OpenUI Text is plain text, so markdown syntax is escaped. */

const SPECIAL = /([\\`*_{}[\]()#+\-.!|>~<])/g;

export function escapeMarkdown(text: string): string {
  return text.replace(SPECIAL, "\\$1");
}

/** A cell value as text: null is blank, lists join, numbers keep their JS form. */
export function cellText(value: unknown): string {
  if (value == null) return "";
  if (Array.isArray(value)) return value.map(cellText).join(", ");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export interface Column {
  label: string;
  data: unknown[];
}

/** A GFM table. Rows run to the longest column; shorter columns get blank cells. */
export function gfmTable(columns: Column[]): string {
  if (!columns.length) return "";
  const cell = (value: unknown) => escapeMarkdown(cellText(value)).replace(/\n/g, " ") || " ";
  const rows = Math.max(0, ...columns.map((column) => column.data.length));
  const numeric = columns.map((column) => column.data.length > 0 && column.data.every((v) => typeof v === "number"));
  const lines = [
    `| ${columns.map((column) => cell(column.label)).join(" | ")} |`,
    `| ${numeric.map((n) => (n ? "---:" : "---")).join(" | ")} |`,
  ];
  for (let row = 0; row < rows; row++) {
    lines.push(`| ${columns.map((column) => cell(column.data[row])).join(" | ")} |`);
  }
  return lines.join("\n");
}
