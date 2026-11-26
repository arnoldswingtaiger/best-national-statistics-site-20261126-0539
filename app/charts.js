// Small SVG chart builders. No library: each chart is a plain SVG string the
// page drops into the document, so the whole site stays a handful of files
// and the first load stays light.
//
// Both builders take the years, the values, a unit label and the year the
// visitor has picked in the year selector. The picked year is drawn in the
// accent colour and its value is printed under the chart; every other year
// stays in the quiet sea colour.

import { YEARS } from "./data.js";

const SEA = "#0e5a6d";
const ACCENT = "#d95f3b";
const GRID = "#dfe7e4";
const INK = "#16323b";
const MUTED = "#5c7076";

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const rounded = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = rounded * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += size) ticks.push(v);
  return ticks;
}

function formatTick(v, unit) {
  if (unit === "%") return `${trim(v)}%`;
  if (Math.abs(v) >= 1000) return trim(v);
  return trim(v);
}

function trim(v) {
  const rounded = Math.round(v * 100) / 100;
  return String(rounded);
}

// A line chart with a dot per year. Negative values are handled: the scale
// always includes zero when the data cross it.
export function lineChart({ values, unit, label, highlightYear, height = 260 }) {
  const width = 640;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.08;
  const hi = max + (max - min) * 0.08;
  const x = (i) => padL + (i / (values.length - 1)) * plotW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;
  const ticks = niceTicks(lo, hi, 4);

  let out = svgOpen(width, height, label);
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${formatTick(t, unit)}</text>`;
  }
  if (min < 0) {
    out += `<line x1="${padL}" y1="${y(0)}" x2="${width - padR}" y2="${y(0)}" stroke="${MUTED}" stroke-width="1"/>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  out += `<polyline points="${points}" fill="none" stroke="${SEA}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    const hot = YEARS[i] === highlightYear;
    out += `<circle cx="${x(i)}" cy="${y(v)}" r="${hot ? 6 : 4}" fill="${hot ? ACCENT : "#ffffff"}" stroke="${hot ? ACCENT : SEA}" stroke-width="2.5"/>`;
    out += `<text x="${x(i)}" y="${height - 12}" text-anchor="middle" font-size="12" fill="${hot ? ACCENT : MUTED}" font-weight="${hot ? 700 : 400}">${YEARS[i]}</text>`;
    if (hot) {
      // Keep the value label inside the SVG: the first and last years sit
      // at the plot's edges, so a centred label would run off the side.
      const labelX = Math.min(Math.max(x(i), 36), width - 36);
      out += `<text x="${labelX}" y="${Math.max(14, y(v) - 12)}" text-anchor="middle" font-size="13" font-weight="700" fill="${ACCENT}">${trim(v)}${unit === "%" ? "%" : ""}</text>`;
    }
  });
  out += "</svg>";
  return out;
}

// A vertical bar chart. Bars for the picked year use the accent colour;
// a zero line is drawn when the data cross it.
export function barChart({ values, unit, label, highlightYear, height = 260 }) {
  const width = 640;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.08;
  const hi = max + (max - min) * 0.08;
  const slot = plotW / values.length;
  const barW = Math.min(46, slot * 0.62);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;
  const ticks = niceTicks(lo, hi, 4);

  let out = svgOpen(width, height, label);
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${formatTick(t, unit)}</text>`;
  }
  if (min < 0) {
    out += `<line x1="${padL}" y1="${y(0)}" x2="${width - padR}" y2="${y(0)}" stroke="${MUTED}" stroke-width="1"/>`;
  }
  values.forEach((v, i) => {
    const hot = YEARS[i] === highlightYear;
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(v, 0));
    const bottom = y(Math.min(v, 0));
    out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${hot ? ACCENT : SEA}" opacity="${hot ? 1 : 0.82}"/>`;
    out += `<text x="${cx}" y="${height - 12}" text-anchor="middle" font-size="12" fill="${hot ? ACCENT : MUTED}" font-weight="${hot ? 700 : 400}">${YEARS[i]}</text>`;
    if (hot) {
      const labelX = Math.min(Math.max(cx, 36), width - 36);
      out += `<text x="${labelX}" y="${Math.max(14, top - 8)}" text-anchor="middle" font-size="13" font-weight="700" fill="${ACCENT}">${trim(v)}${unit === "%" ? "%" : ""}</text>`;
    }
  });
  out += "</svg>";
  return out;
}

// A horizontal bar chart for ranked lists such as provinces or sectors:
// the label sits to the left, the bar grows right, the value prints at the
// bar's end. The picked year does not apply here; the top row is accented.
export function rankChart({ rows, unit, label, height }) {
  const width = 640;
  const rowH = 34;
  const padL = 168;
  const padR = 64;
  const padT = 8;
  const h = height ?? padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const plotW = width - padL - padR;
  let out = svgOpen(width, h, label);
  rows.forEach((r, i) => {
    const cy = padT + i * rowH + rowH / 2;
    const w = Math.max(2, (r.value / max) * plotW);
    out += `<text x="${padL - 10}" y="${cy + 4}" text-anchor="end" font-size="13" fill="${INK}">${r.name}</text>`;
    out += `<rect x="${padL}" y="${cy - 10}" width="${w.toFixed(1)}" height="20" rx="3" fill="${i === 0 ? ACCENT : SEA}" opacity="${i === 0 ? 1 : 0.85}"/>`;
    out += `<text x="${padL + w + 8}" y="${cy + 4}" font-size="13" font-weight="600" fill="${INK}">${trim(r.value)}${unit ? ` ${unit}` : ""}</text>`;
  });
  out += "</svg>";
  return out;
}
