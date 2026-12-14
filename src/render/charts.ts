/**
 * The default library's charts as SVG markup. Colours are CSS variables (--oui-chart-N, which
 * follow Home Assistant's --graph-color-N), text uses the theme's text colours, so light and dark
 * themes both work. Every mark has a <title> for a hover tooltip and the SVG has a text summary.
 */
import { escapeHtml, formatNumber, list, num, str } from "./dom";

export interface Series {
  category: string;
  values: (number | null)[];
}

const W = 600;
const color = (i: number) => `var(--oui-chart-${(i % 8) + 1})`;
const t = (text: unknown) => escapeHtml(str(text));
const fmt = (v: number) => formatNumber(Math.round(v * 100) / 100);

export function seriesOf(value: unknown): Series[] {
  return list(value).flatMap((item) => {
    const props = (item as { props?: Record<string, unknown> })?.props;
    if (!props) return [];
    return [{ category: str(props.category), values: list(props.values).map((v) => (typeof v === "number" && Number.isFinite(v) ? v : null)) }];
  });
}

/** Round tick values covering [min, max]. */
export function ticks(min: number, max: number, count = 5): number[] {
  if (!(max > min)) {
    max = min + 1;
  }
  const raw = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  const out: number[] = [];
  for (let v = Math.floor(min / step) * step; v <= max + step * 0.5; v += step) out.push(Math.round(v / step) * step);
  if (out[out.length - 1] < max) out.push(out[out.length - 1] + step);
  return out;
}

function legend(names: string[]): string {
  if (names.length < 2) return "";
  return `<div class="oui-legend">${names.map((name, i) => `<span><i style="background:${color(i)}"></i>${t(name)}</span>`).join("")}</div>`;
}

function svg(height: number, body: string, summary: string): string {
  return `<svg class="oui-chart" viewBox="0 0 ${W} ${height}" width="100%" role="img" aria-label="${t(summary)}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
}

function summaryOf(labels: string[], series: Series[]): string {
  return series.map((s) => `${s.category}: ${labels.map((l, i) => `${l} ${s.values[i] ?? "-"}`).join(", ")}`).join("; ");
}

function path(points: [number, number][], variant: string): string {
  if (!points.length) return "";
  if (variant === "step") {
    return points.map(([x, y], i) => (i === 0 ? `M${x},${y}` : `H${x}V${y}`)).join("");
  }
  if (variant === "natural" && points.length > 2) {
    // Monotone-ish cubic: control points a third of the way, flattened at the ends.
    let d = `M${points[0][0]},${points[0][1]}`;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      const dx = (x1 - x0) / 3;
      const prev = points[i - 2] ?? points[i - 1];
      const next = points[i + 1] ?? points[i];
      const s0 = (y1 - prev[1]) / Math.max(1, x1 - prev[0]);
      const s1 = (next[1] - y0) / Math.max(1, next[0] - x0);
      d += `C${x0 + dx},${y0 + s0 * dx} ${x1 - dx},${y1 - s1 * dx} ${x1},${y1}`;
    }
    return d;
  }
  return points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join("");
}

/** BarChart, LineChart, AreaChart (vertical) and HorizontalBarChart. */
export function cartesian(
  kind: "bar" | "line" | "area" | "hbar",
  labelsIn: unknown,
  series: Series[],
  options: { variant?: unknown; xLabel?: unknown; yLabel?: unknown; height?: unknown } = {},
): string {
  const labels = list(labelsIn).map(str);
  const n = Math.max(labels.length, ...series.map((s) => s.values.length), 0);
  const stacked = options.variant === "stacked";
  const horizontal = kind === "hbar";
  const rowH = 28;
  const height = horizontal ? Math.max(120, n * Math.max(rowH, series.length * 14 + 10) + 50) : Math.max(140, Math.min(480, num(options.height, 240)));
  const sums = Array.from({ length: n }, (_, i) => series.reduce((s, ser) => s + Math.max(0, ser.values[i] ?? 0), 0));
  const values = series.flatMap((s) => s.values.filter((v): v is number => v !== null));
  const maxV = stacked ? Math.max(0, ...sums) : Math.max(0, ...values);
  const minV = Math.min(0, ...values);
  const scale = ticks(minV, maxV || 1);
  const lo = scale[0];
  const hi = scale[scale.length - 1];
  const left = horizontal ? 120 : 48;
  const bottom = options.xLabel ? 44 : 28;
  const top = 10;
  const right = 12;
  const plotW = W - left - right;
  const plotH = height - top - bottom;
  const parts: string[] = [];
  const val = (v: number) => (horizontal ? left + ((v - lo) / (hi - lo)) * plotW : top + plotH - ((v - lo) / (hi - lo)) * plotH);
  // Grid and value axis.
  for (const tick of scale) {
    const p = val(tick);
    parts.push(
      horizontal
        ? `<line class="grid" x1="${p}" x2="${p}" y1="${top}" y2="${top + plotH}"/><text class="axis" x="${p}" y="${height - bottom + 16}" text-anchor="middle">${fmt(tick)}</text>`
        : `<line class="grid" x1="${left}" x2="${W - right}" y1="${p}" y2="${p}"/><text class="axis" x="${left - 6}" y="${p + 4}" text-anchor="end">${fmt(tick)}</text>`,
    );
  }
  const band = (horizontal ? plotH : plotW) / Math.max(1, n);
  // Category labels fit their band: a label gets about 7 units a character, and when even a short
  // label cannot fit, only every k-th one is shown.
  const longest = Math.max(1, ...labels.map((l) => l.length));
  const every = horizontal ? 1 : Math.max(1, Math.ceil((Math.min(longest, 10) * 7 + 8) / band));
  const room = horizontal ? 16 : Math.max(3, Math.floor((band * every - 8) / 7));
  labels.forEach((label, i) => {
    if (i % every) return;
    const c = (horizontal ? top : left) + band * (i + 0.5);
    const shown = label.length > room ? `${label.slice(0, room - 1)}…` : label;
    parts.push(
      horizontal
        ? `<text class="axis" x="${left - 6}" y="${c + 4}" text-anchor="end"><title>${t(label)}</title>${t(shown)}</text>`
        : `<text class="axis" x="${c}" y="${top + plotH + 16}" text-anchor="middle"><title>${t(label)}</title>${t(shown)}</text>`,
    );
  });
  const zero = val(0);
  if (kind === "bar" || kind === "hbar") {
    const inner = band * 0.72;
    const each = stacked ? inner : inner / Math.max(1, series.length);
    const base = Array<number>(n).fill(0);
    series.forEach((s, si) => {
      for (let i = 0; i < n; i++) {
        const v = s.values[i];
        if (v == null) continue;
        const from = stacked ? base[i] : 0;
        const to = from + v;
        if (stacked) base[i] = to;
        const offset = (horizontal ? top : left) + band * i + (band - inner) / 2 + (stacked ? 0 : each * si);
        const a = val(from);
        const b = val(to);
        const tip = `<title>${t(labels[i] ?? i)} · ${t(s.category)}: ${fmt(v)}</title>`;
        parts.push(
          horizontal
            ? `<rect x="${Math.min(a, b)}" y="${offset}" width="${Math.abs(b - a)}" height="${Math.max(1, each - 2)}" rx="3" style="fill:${color(si)}">${tip}</rect>`
            : `<rect x="${offset}" y="${Math.min(a, b)}" width="${Math.max(1, each - 2)}" height="${Math.abs(b - a)}" rx="3" style="fill:${color(si)}">${tip}</rect>`,
        );
      }
    });
  } else {
    series.forEach((s, si) => {
      const pts: [number, number, number][] = [];
      s.values.forEach((v, i) => {
        if (v != null) pts.push([left + band * (i + 0.5), val(v), i]);
      });
      if (!pts.length) return;
      const d = path(pts.map(([x, y]) => [x, y]), str(options.variant) || "linear");
      if (kind === "area") parts.push(`<path d="${d}L${pts[pts.length - 1][0]},${zero}L${pts[0][0]},${zero}Z" style="fill:${color(si)};opacity:.22"/>`);
      parts.push(`<path d="${d}" fill="none" style="stroke:${color(si)}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`);
      for (const [x, y, i] of pts) {
        parts.push(`<circle cx="${x}" cy="${y}" r="3.5" style="fill:${color(si)}"><title>${t(labels[i] ?? i)} · ${t(s.category)}: ${fmt(s.values[i] ?? 0)}</title></circle>`);
      }
    });
  }
  parts.push(horizontal ? `<line class="base" x1="${zero}" x2="${zero}" y1="${top}" y2="${top + plotH}"/>` : `<line class="base" x1="${left}" x2="${W - right}" y1="${zero}" y2="${zero}"/>`);
  if (options.xLabel) parts.push(`<text class="title" x="${left + plotW / 2}" y="${height - 6}" text-anchor="middle">${t(options.xLabel)}</text>`);
  if (options.yLabel) parts.push(`<text class="title" transform="translate(12 ${top + plotH / 2}) rotate(-90)" text-anchor="middle">${t(options.yLabel)}</text>`);
  return svg(height, parts.join(""), summaryOf(labels, series)) + legend(series.map((s) => s.category));
}

export function radar(labelsIn: unknown, series: Series[]): string {
  const labels = list(labelsIn).map(str);
  const n = Math.max(3, labels.length);
  const height = 320;
  const cx = W / 2;
  const cy = height / 2;
  const r = 120;
  const max = Math.max(1, ...series.flatMap((s) => s.values.map((v) => v ?? 0)));
  const point = (i: number, f: number): [number, number] => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [cx + Math.cos(a) * r * f, cy + Math.sin(a) * r * f];
  };
  const parts: string[] = [];
  for (const f of [0.25, 0.5, 0.75, 1]) parts.push(`<polygon class="grid" fill="none" points="${Array.from({ length: n }, (_, i) => point(i, f).join(",")).join(" ")}"/>`);
  labels.forEach((label, i) => {
    const [x, y] = point(i, 1);
    const [lx, ly] = point(i, 1.16);
    parts.push(`<line class="grid" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/><text class="axis" x="${lx}" y="${ly + 4}" text-anchor="${Math.abs(lx - cx) < 4 ? "middle" : lx > cx ? "start" : "end"}">${t(label)}</text>`);
  });
  series.forEach((s, si) => {
    const pts = Array.from({ length: n }, (_, i) => point(i, (s.values[i] ?? 0) / max));
    parts.push(`<polygon points="${pts.map((p) => p.join(",")).join(" ")}" style="fill:${color(si)};stroke:${color(si)}" fill-opacity=".2" stroke-width="2"><title>${t(s.category)}: ${s.values.map((v, i) => `${labels[i] ?? i} ${v ?? "-"}`).join(", ")}</title></polygon>`);
  });
  return svg(height, parts.join(""), summaryOf(labels, series)) + legend(series.map((s) => s.category));
}

function slices(labelsIn: unknown, valuesIn: unknown) {
  const labels = list(labelsIn).map(str);
  const values = list(valuesIn).map((v) => {
    // A Slice node (category, value) is read too.
    const props = (v as { props?: Record<string, unknown> })?.props;
    return props ? num(props.value, 0) : num(v, 0);
  });
  list(valuesIn).forEach((v, i) => {
    const props = (v as { props?: Record<string, unknown> })?.props;
    if (props && labels[i] === undefined) labels[i] = str(props.category);
  });
  const total = values.reduce((a, b) => a + Math.max(0, b), 0);
  return { labels, values, total };
}

function shareLegend(labels: string[], values: number[], total: number): string {
  return `<div class="oui-legend">${labels
    .map((label, i) => `<span><i style="background:${color(i)}"></i>${t(label)} <b>${fmt(values[i] ?? 0)}</b> (${total ? Math.round(((values[i] ?? 0) / total) * 100) : 0}%)</span>`)
    .join("")}</div>`;
}

export function pie(labelsIn: unknown, valuesIn: unknown, variant: unknown, appearance: unknown): string {
  const { labels, values, total } = slices(labelsIn, valuesIn);
  const semi = appearance === "semiCircular";
  const height = semi ? 170 : 260;
  const cx = W / 2;
  const cy = semi ? 150 : 130;
  const r = 115;
  const inner = variant === "donut" ? r * 0.6 : 0;
  const span = semi ? Math.PI : 2 * Math.PI;
  let a = semi ? Math.PI : -Math.PI / 2;
  const parts: string[] = [];
  values.forEach((v, i) => {
    if (!(v > 0) || !total) return;
    const da = (v / total) * span;
    const b = a + da;
    const large = da > Math.PI ? 1 : 0;
    const p = (ang: number, rad: number) => `${cx + Math.cos(ang) * rad},${cy + Math.sin(ang) * rad}`;
    const full = da >= 2 * Math.PI - 1e-6;
    const d = full
      ? `M${cx - r},${cy}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0` + (inner ? `M${cx - inner},${cy}a${inner},${inner} 0 1,1 ${2 * inner},0a${inner},${inner} 0 1,1 ${-2 * inner},0` : "")
      : inner
        ? `M${p(a, r)}A${r},${r} 0 ${large} 1 ${p(b, r)}L${p(b, inner)}A${inner},${inner} 0 ${large} 0 ${p(a, inner)}Z`
        : `M${cx},${cy}L${p(a, r)}A${r},${r} 0 ${large} 1 ${p(b, r)}Z`;
    parts.push(`<path d="${d}" fill-rule="evenodd" style="fill:${color(i)}" class="slice"><title>${t(labels[i] ?? i)}: ${fmt(v)} (${Math.round((v / total) * 100)}%)</title></path>`);
    a = b;
  });
  if (inner) parts.push(`<text class="total" x="${cx}" y="${cy + (semi ? -8 : 8)}" text-anchor="middle">${fmt(total)}</text>`);
  return svg(height, parts.join(""), labels.map((l, i) => `${l} ${values[i]}`).join(", ")) + shareLegend(labels, values, total);
}

export function radial(labelsIn: unknown, valuesIn: unknown): string {
  const { labels, values, total } = slices(labelsIn, valuesIn);
  const height = 260;
  const cx = W / 2;
  const cy = 130;
  const max = Math.max(1, ...values);
  const ring = Math.min(18, 100 / Math.max(1, values.length));
  const parts: string[] = [];
  values.forEach((v, i) => {
    const r = 118 - i * (ring + 4);
    if (r < 20) return;
    const f = Math.max(0, Math.min(0.9999, v / max));
    const a = -Math.PI / 2;
    const b = a + f * 2 * Math.PI;
    const large = f > 0.5 ? 1 : 0;
    parts.push(`<circle class="track" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke-width="${ring}"/>`);
    if (f > 0) parts.push(`<path d="M${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}A${r},${r} 0 ${large} 1 ${cx + Math.cos(b) * r},${cy + Math.sin(b) * r}" fill="none" style="stroke:${color(i)}" stroke-width="${ring}" stroke-linecap="round"><title>${t(labels[i] ?? i)}: ${fmt(v)}</title></path>`);
  });
  parts.push(`<text class="total" x="${cx}" y="${cy + 8}" text-anchor="middle">${fmt(total)}</text>`);
  return svg(height, parts.join(""), labels.map((l, i) => `${l} ${values[i]}`).join(", ")) + shareLegend(labels, values, total);
}

export function stackedBar(labelsIn: unknown, valuesIn: unknown): string {
  const { labels, values, total } = slices(labelsIn, valuesIn);
  let x = 0;
  const segs = values
    .map((v, i) => {
      const w = total ? (Math.max(0, v) / total) * W : 0;
      const seg = `<rect x="${x}" y="0" width="${w}" height="28" style="fill:${color(i)}"><title>${t(labels[i] ?? i)}: ${fmt(v)}</title></rect>`;
      x += w;
      return seg;
    })
    .join("");
  return `<svg class="oui-chart bar1d" viewBox="0 0 ${W} 28" width="100%" preserveAspectRatio="none" role="img" aria-label="${t(labels.map((l, i) => `${l} ${values[i]}`).join(", "))}"><clipPath id="r"><rect width="${W}" height="28" rx="8"/></clipPath><g clip-path="url(#r)">${segs}</g></svg>${shareLegend(labels, values, total)}`;
}

export interface Dataset {
  name: string;
  points: { x: number; y: number; z?: number }[];
}

export function datasetsOf(value: unknown): Dataset[] {
  return list(value).flatMap((item) => {
    const props = (item as { props?: Record<string, unknown> })?.props;
    if (!props) return [];
    const points = list(props.points).flatMap((p) => {
      const pp = (p as { props?: Record<string, unknown> })?.props ?? (p as Record<string, unknown>);
      return pp && typeof pp.x === "number" && typeof pp.y === "number" ? [{ x: pp.x as number, y: pp.y as number, z: typeof pp.z === "number" ? (pp.z as number) : undefined }] : [];
    });
    return [{ name: str(props.name), points }];
  });
}

export function scatter(datasets: Dataset[], xLabel: unknown, yLabel: unknown): string {
  const height = 280;
  const pts = datasets.flatMap((d) => d.points);
  const xs = ticks(Math.min(0, ...pts.map((p) => p.x)), Math.max(1, ...pts.map((p) => p.x)));
  const ys = ticks(Math.min(0, ...pts.map((p) => p.y)), Math.max(1, ...pts.map((p) => p.y)));
  const left = 48;
  const top = 10;
  const bottom = xLabel ? 44 : 28;
  const plotW = W - left - 12;
  const plotH = height - top - bottom;
  const X = (v: number) => left + ((v - xs[0]) / (xs[xs.length - 1] - xs[0])) * plotW;
  const Y = (v: number) => top + plotH - ((v - ys[0]) / (ys[ys.length - 1] - ys[0])) * plotH;
  const zs = pts.map((p) => p.z ?? 0);
  const zMax = Math.max(1, ...zs);
  const parts: string[] = [];
  for (const v of ys) parts.push(`<line class="grid" x1="${left}" x2="${W - 12}" y1="${Y(v)}" y2="${Y(v)}"/><text class="axis" x="${left - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v)}</text>`);
  for (const v of xs) parts.push(`<text class="axis" x="${X(v)}" y="${top + plotH + 16}" text-anchor="middle">${fmt(v)}</text>`);
  datasets.forEach((d, si) =>
    d.points.forEach((p) => {
      const r = p.z === undefined ? 5 : 4 + (p.z / zMax) * 12;
      parts.push(`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${r}" style="fill:${color(si)}" fill-opacity=".75"><title>${t(d.name)}: (${fmt(p.x)}, ${fmt(p.y)}${p.z === undefined ? "" : `, ${fmt(p.z)}`})</title></circle>`);
    }),
  );
  if (xLabel) parts.push(`<text class="title" x="${left + plotW / 2}" y="${height - 6}" text-anchor="middle">${t(xLabel)}</text>`);
  if (yLabel) parts.push(`<text class="title" transform="translate(12 ${top + plotH / 2}) rotate(-90)" text-anchor="middle">${t(yLabel)}</text>`);
  return svg(height, parts.join(""), datasets.map((d) => `${d.name}: ${d.points.length} points`).join("; ")) + legend(datasets.map((d) => d.name));
}

/** The height a chart will take, for its placeholder while it streams. */
export const CHART_HEIGHT = 260;
