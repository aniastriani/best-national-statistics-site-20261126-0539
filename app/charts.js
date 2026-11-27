// Canvas charts for Nusantara Statistics.
//
// Every chart is drawn by hand on a <canvas> — no chart library, no
// network, no fonts to fetch. Each function takes a canvas element,
// a title, labels and values, and paints axes, gridlines, bars or
// points plus readable value labels. Colours are the site palette
// (deep teal, warm amber, slate) so charts match the page around them.

const INK = "#16303a";
const MUTED = "#5b6b73";
const GRID = "#dfe6e8";
const TEAL = "#0e7c7b";
const TEAL_DARK = "#0a5e5d";
const AMBER = "#d98e1f";
const SLATE = "#7d94a0";
const RED = "#b4463c";

// Make a canvas crisp on high-density screens without changing its
// layout size. Returns the 2d context scaled to device pixels.
function setupCanvas(canvas, cssWidth, cssHeight) {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cssWidth * scale);
  canvas.height = Math.round(cssHeight * scale);
  canvas.style.width = cssWidth + "px";
  canvas.style.height = cssHeight + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.font = "12px system-ui, -apple-system, 'Segoe UI', sans-serif";
  return ctx;
}

function niceMax(values) {
  const top = Math.max(...values.map((v) => Math.abs(v)));
  if (top <= 0) return 1;
  const power = Math.pow(10, Math.floor(Math.log10(top)));
  const stepped = Math.ceil(top / power) * power;
  return stepped * 1.1;
}

function drawFrame(ctx, w, h, pad) {
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, h - pad.bottom);
  ctx.lineTo(w - pad.right, h - pad.bottom);
  ctx.stroke();
}

function drawYLabels(ctx, max, pad, h, format) {
  ctx.fillStyle = MUTED;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const value = (max * i) / steps;
    const y = h - pad.bottom - ((h - pad.top - pad.bottom) * i) / steps;
    ctx.fillText(format(value), pad.left - 8, y);
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + (pad.right === 0 ? 0 : 0), y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + 0, y);
    ctx.stroke();
  }
}

// Vertical bars with a value label above each bar.
export function barChart(canvas, labels, values, options = {}) {
  const w = options.width || 640;
  const h = options.height || 260;
  const ctx = setupCanvas(canvas, w, h);
  const pad = { top: 26, right: 12, bottom: 30, left: 56 };
  const max = niceMax(values);
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const slot = plotW / values.length;
  const barW = Math.min(46, slot * 0.62);
  drawFrame(ctx, w, h, pad);
  drawYLabels(ctx, max, pad, h, options.format || ((v) => String(Math.round(v))));
  ctx.textAlign = "center";
  values.forEach((value, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const barH = (value / max) * plotH;
    const y = h - pad.bottom - barH;
    ctx.fillStyle = options.color || TEAL;
    ctx.fillRect(x, y, barW, barH);
    ctx.fillStyle = INK;
    ctx.textBaseline = "bottom";
    ctx.fillText(options.format ? options.format(value) : String(value), x + barW / 2, y - 4);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = "top";
    ctx.fillText(String(labels[i]), x + barW / 2, h - pad.bottom + 6);
  });
}

// Line chart with dots and value labels; negative values dip below zero.
export function lineChart(canvas, labels, values, options = {}) {
  const w = options.width || 640;
  const h = options.height || 260;
  const ctx = setupCanvas(canvas, w, h);
  const pad = { top: 26, right: 16, bottom: 30, left: 56 };
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const point = (i) => ({
    x: pad.left + (plotW * i) / (values.length - 1),
    y: pad.top + plotH * (1 - (values[i] - min) / span),
  });
  drawFrame(ctx, w, h, pad);
  ctx.fillStyle = MUTED;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const value = min + (span * i) / steps;
    const y = pad.top + plotH * (1 - i / steps);
    ctx.fillText(options.format ? options.format(value) : value.toFixed(1), pad.left - 8, y);
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
  }
  // Zero line, when the series crosses it.
  if (min < 0) {
    const zeroY = pad.top + plotH * (1 - (0 - min) / span);
    ctx.strokeStyle = SLATE;
    ctx.beginPath();
    ctx.moveTo(pad.left, zeroY);
    ctx.lineTo(w - pad.right, zeroY);
    ctx.stroke();
  }
  ctx.strokeStyle = options.color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((_, i) => {
    const p = point(i);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();
  ctx.textAlign = "center";
  values.forEach((value, i) => {
    const p = point(i);
    ctx.fillStyle = options.color || TEAL;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    // A label above a point near the left edge would sit on top of
    // the axis tick labels, so the first point's label goes to the
    // right of its dot instead. A point near the bottom would have
    // its label collide with the year underneath it, so labels there
    // go above the point instead of below it.
    const nearBottom = p.y > h - pad.bottom - 24;
    const nearLeft = p.x < pad.left + 44;
    const label = options.format ? options.format(value) : value.toFixed(2);
    if (nearLeft) {
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, p.x + 10, p.y);
    } else {
      ctx.textAlign = "center";
      const above = value >= 0 || nearBottom;
      ctx.textBaseline = above ? "bottom" : "top";
      ctx.fillText(label, p.x, p.y + (above ? -8 : 8));
    }
    ctx.fillStyle = MUTED;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(String(labels[i]), p.x, h - pad.bottom + 6);
  });
}

// Donut chart with a legend beside it; the legend is painted, not HTML,
// so the figure reads the same in a screenshot.
export function donutChart(canvas, items, options = {}) {
  const w = options.width || 640;
  const h = options.height || 240;
  const ctx = setupCanvas(canvas, w, h);
  const palette = [TEAL, TEAL_DARK, AMBER, "#3d8fa8", "#8fb8a8", "#c96f4a", "#6b7f8c", "#a3b86b", SLATE];
  const total = items.reduce((sum, item) => sum + item.share, 0) || 1;
  const cx = 120;
  const cy = h / 2;
  const radius = Math.min(96, h / 2 - 12);
  let angle = -Math.PI / 2;
  items.forEach((item, i) => {
    const sweep = (item.share / total) * Math.PI * 2;
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  });
  // Punch the hole.
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = INK;
  ctx.font = "bold 15px system-ui, -apple-system, 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("100%", cx, cy - 8);
  ctx.font = "12px system-ui, -apple-system, 'Segoe UI', sans-serif";
  ctx.fillStyle = MUTED;
  ctx.fillText("of GDP", cx, cy + 10);
  // Legend.
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const legendX = 250;
  const rowH = Math.min(26, (h - 16) / items.length);
  items.forEach((item, i) => {
    const y = 14 + rowH * i + rowH / 2;
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(legendX, y - 6, 12, 12);
    ctx.fillStyle = INK;
    ctx.fillText(item.name, legendX + 20, y);
    ctx.fillStyle = MUTED;
    ctx.textAlign = "right";
    ctx.fillText(item.share.toFixed(1) + "%", w - 12, y);
    ctx.textAlign = "left";
  });
}

// Grouped bars: two series side by side (exports vs imports).
export function groupedBarChart(canvas, labels, seriesA, seriesB, options = {}) {
  const w = options.width || 640;
  const h = options.height || 260;
  const ctx = setupCanvas(canvas, w, h);
  const pad = { top: 30, right: 12, bottom: 30, left: 56 };
  const max = niceMax([...seriesA, ...seriesB]);
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const slot = plotW / labels.length;
  const barW = Math.min(30, slot * 0.3);
  drawFrame(ctx, w, h, pad);
  drawYLabels(ctx, max, pad, h, (v) => String(Math.round(v)));
  ctx.textAlign = "center";
  labels.forEach((label, i) => {
    const x0 = pad.left + slot * i + (slot - barW * 2 - 6) / 2;
    const hA = (seriesA[i] / max) * plotH;
    const hB = (seriesB[i] / max) * plotH;
    ctx.fillStyle = TEAL;
    ctx.fillRect(x0, h - pad.bottom - hA, barW, hA);
    ctx.fillStyle = AMBER;
    ctx.fillRect(x0 + barW + 6, h - pad.bottom - hB, barW, hB);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = "top";
    ctx.fillText(String(label), pad.left + slot * i + slot / 2, h - pad.bottom + 6);
  });
  // Legend.
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = TEAL;
  ctx.fillRect(pad.left, 8, 12, 12);
  ctx.fillStyle = INK;
  ctx.fillText(options.labelA || "Series A", pad.left + 18, 14);
  ctx.fillStyle = AMBER;
  ctx.fillRect(pad.left + 130, 8, 12, 12);
  ctx.fillStyle = INK;
  ctx.fillText(options.labelB || "Series B", pad.left + 148, 14);
}

export { RED };
