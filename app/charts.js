// Africa Data Atlas — plain-SVG chart helpers. No libraries: every bar is
// drawn by hand from the data, so the charts work with no network at all.

export function fmtMillions(v) {
  return v.toLocaleString("en-US", { maximumFractionDigits: 1 }) + " M";
}

export function fmtBillions(v) {
  return "$" + v.toLocaleString("en-US", { maximumFractionDigits: 1 }) + " bn";
}

export function fmtDollars(v) {
  return "$" + Math.round(v).toLocaleString("en-US");
}

export function fmtNumber(v, digits) {
  return v.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

// Horizontal bar chart. rows: [{label, value, note}]. Returns an SVG string.
export function hbarChart(rows, valueLabel, opts) {
  const o = Object.assign({ width: 880, rowH: 30, barColor: "#2f7d4f", max: null }, opts || {});
  const top = Math.max.apply(null, rows.map((r) => r.value)) || 1;
  const max = o.max || top * 1.08;
  const labelW = 150;
  const valueW = 110;
  const plotW = o.width - labelW - valueW - 20;
  const height = rows.length * o.rowH + 34;
  let out = '<svg viewBox="0 0 ' + o.width + " " + height + '" role="img" aria-label="' + valueLabel + ' bar chart">';
  out += '<text x="0" y="18" font-size="13" font-weight="700" fill="#0e3d21" font-family="Arial, sans-serif">' + valueLabel + "</text>";
  rows.forEach((r, i) => {
    const y = 30 + i * o.rowH;
    const w = Math.max(2, (r.value / max) * plotW);
    const label = r.label.length > 22 ? r.label.slice(0, 21) + "…" : r.label;
    out += '<text x="0" y="' + (y + 14) + '" font-size="13" fill="#1c2420" font-family="Arial, sans-serif">' + label + "</text>";
    out += '<rect x="' + labelW + '" y="' + y + '" width="' + w.toFixed(1) + '" height="18" rx="3" fill="' + (r.color || o.barColor) + '"/>';
    out += '<text x="' + (labelW + w + 8) + '" y="' + (y + 14) + '" font-size="13" font-weight="700" fill="#1c2420" font-family="Arial, sans-serif">' + r.note + "</text>";
  });
  return out + "</svg>";
}

// Grouped vertical bars for comparing up to 3 countries on one indicator.
// series: [{name, value, color}]. Returns an SVG string.
export function groupedBars(series, valueLabel, maxValue) {
  const width = 640;
  const height = 280;
  const baseY = 232;
  const plotH = 182;
  const max = maxValue * 1.15 || 1;
  const slot = width / series.length;
  const barW = Math.min(90, slot * 0.5);
  let out = '<svg viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="' + valueLabel + ' comparison chart">';
  out += '<line x1="0" y1="' + baseY + '" x2="' + width + '" y2="' + baseY + '" stroke="#ddd3bd" stroke-width="1"/>';
  series.forEach((s, i) => {
    const h = Math.max(3, (s.value / max) * plotH);
    const x = slot * i + (slot - barW) / 2;
    out += '<rect x="' + x.toFixed(1) + '" y="' + (baseY - h).toFixed(1) + '" width="' + barW + '" height="' + h.toFixed(1) + '" rx="4" fill="' + s.color + '"/>';
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (baseY - h - 8).toFixed(1) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#1c2420" font-family="Arial, sans-serif">' + s.note + "</text>";
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (baseY + 20) + '" font-size="13" text-anchor="middle" fill="#1c2420" font-family="Arial, sans-serif">' + s.name + "</text>";
  });
  return out + "</svg>";
}

// One indicator shown against the 20-country average: two horizontal bars.
export function vsAverageChart(country, key, label, formatFn) {
  const avg = window.__atlasAvg ? window.__atlasAvg(key) : 0;
  const rows = [
    { label: country.name, value: country[key], note: formatFn(country[key]), color: "#2f7d4f" },
    { label: "Atlas average (20)", value: avg, note: formatFn(avg), color: "#c2410c" },
  ];
  return hbarChart(rows, label + " — country vs atlas average", { max: Math.max(country[key], avg) * 1.12 });
}
