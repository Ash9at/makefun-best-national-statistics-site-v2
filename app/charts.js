// charts.js — 自作SVGチャート描画（外部ライブラリ不使用）
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(label)}">`;
}

// 折れ線グラフ（時系列）
export function lineChart({ data, x, y, w = 720, h = 300, color = '#2f4a7a', yLabel = '', yFmt = (v) => v, area = true }) {
  const pad = { l: 64, r: 16, t: 18, b: 34 };
  const xs = data.map((d) => d[x]);
  const ys = data.map((d) => d[y]);
  const min = Math.min(...ys), max = Math.max(...ys);
  const span = (max - min) || 1;
  const yMin = min - span * 0.25, yMax = max + span * 0.15;
  const X = (i) => pad.l + (i * (w - pad.l - pad.r)) / (data.length - 1);
  const Y = (v) => pad.t + (1 - (v - yMin) / (yMax - yMin)) * (h - pad.t - pad.b);
  const ticks = 4;
  const tickFmt = (v) => {
    const r = (yMax - yMin) < 5 ? Math.round(v * 10) / 10 : Math.round(v);
    return yFmt(r);
  };
  let g = '';
  for (let t = 0; t <= ticks; t++) {
    const v = yMin + ((yMax - yMin) * t) / ticks;
    const yy = Y(v);
    g += `<line x1="${pad.l}" y1="${yy}" x2="${w - pad.r}" y2="${yy}" stroke="#e3ded2" stroke-width="1"/>`
      + `<text x="${pad.l - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#6b7280">${esc(tickFmt(v))}</text>`;
  }
  const pts = data.map((d, i) => `${X(i).toFixed(1)},${Y(d[y]).toFixed(1)}`).join(' ');
  if (area) {
    g += `<polygon points="${pad.l},${Y(yMin)} ${pts} ${X(data.length - 1)},${Y(yMin)}" fill="${color}" opacity="0.08"/>`;
  }
  g += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  data.forEach((d, i) => {
    g += `<circle cx="${X(i)}" cy="${Y(d[y])}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`
      + `<text x="${X(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#4b5563">${esc(d[x])}</text>`;
  });
  const last = data[data.length - 1];
  g += `<text x="${X(data.length - 1)}" y="${Y(last[y]) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${esc(yFmt(last[y]))}</text>`;
  if (yLabel) g += `<text x="${pad.l}" y="12" font-size="11" fill="#6b7280">${esc(yLabel)}</text>`;
  return svgOpen(w, h, yLabel) + g + '</svg>';
}

// 縦棒グラフ
export function barChart({ data, x, y, w = 720, h = 300, color = '#c8442c', yFmt = (v) => v, yLabel = '' }) {
  const pad = { l: 64, r: 16, t: 26, b: 34 };
  const ys = data.map((d) => d[y]);
  const max = Math.max(...ys);
  const yMax = max * 1.15;
  const bw = (w - pad.l - pad.r) / data.length;
  const Y = (v) => pad.t + (1 - v / yMax) * (h - pad.t - pad.b);
  let g = '';
  for (let t = 0; t <= 4; t++) {
    const v = (yMax * t) / 4;
    const yy = Y(v);
    g += `<line x1="${pad.l}" y1="${yy}" x2="${w - pad.r}" y2="${yy}" stroke="#e3ded2" stroke-width="1"/>`
      + `<text x="${pad.l - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#6b7280">${esc(yFmt(Math.round(v)))}</text>`;
  }
  data.forEach((d, i) => {
    const bx = pad.l + i * bw + bw * 0.18;
    const bwid = bw * 0.64;
    g += `<rect x="${bx.toFixed(1)}" y="${Y(d[y]).toFixed(1)}" width="${bwid.toFixed(1)}" height="${(h - pad.b - Y(d[y])).toFixed(1)}" rx="3" fill="${color}"/>`
      + `<text x="${(bx + bwid / 2).toFixed(1)}" y="${(Y(d[y]) - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1f2937">${esc(yFmt(d[y]))}</text>`
      + `<text x="${(bx + bwid / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#4b5563">${esc(d[x])}</text>`;
  });
  if (yLabel) g += `<text x="${pad.l}" y="12" font-size="11" fill="#6b7280">${esc(yLabel)}</text>`;
  return svgOpen(w, h, yLabel) + g + '</svg>';
}

// 横棒グラフ（都道府県ランキング用）
export function hbarChart({ data, label, value, w = 720, barH = 26, gap = 8, color = '#2f4a7a', valueFmt = (v) => v }) {
  const padL = 92, padR = 110;
  const h = data.length * (barH + gap) + 12;
  const max = Math.max(...data.map((d) => d[value]));
  let g = '';
  data.forEach((d, i) => {
    const y = 6 + i * (barH + gap);
    const bw = ((w - padL - padR) * d[value]) / max;
    g += `<text x="${padL - 8}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="12" fill="#1f2937">${esc(d[label])}</text>`
      + `<rect x="${padL}" y="${y}" width="${Math.max(bw, 2).toFixed(1)}" height="${barH}" rx="3" fill="${color}"/>`
      + `<text x="${padL + bw + 8}" y="${y + barH / 2 + 4}" font-size="12" font-weight="700" fill="#1f2937">${esc(valueFmt(d[value]))}</text>`;
  });
  return svgOpen(w, h, 'ランキング') + g + '</svg>';
}

// 年齢ピラミッド（男=左・女=右）
export function pyramid({ rows, w = 760, rowH = 22, gap = 2, maxV }) {
  const mid = w / 2;
  const labelW = 0;
  const h = rows.length * (rowH + gap) + 34;
  const max = maxV || Math.max(...rows.map((r) => Math.max(r.m, r.f)));
  let g = `<text x="${mid - 8}" y="16" text-anchor="end" font-size="12" font-weight="700" fill="#2f6fb2">男</text>`
    + `<text x="${mid + 8}" y="16" font-size="12" font-weight="700" fill="#c65b7c">女</text>`;
  rows.forEach((r, i) => {
    const y = 24 + i * (rowH + gap);
    const mw = ((mid - 52) * r.m) / max;
    const fw = ((mid - 52) * r.f) / max;
    g += `<text x="${mid}" y="${y + rowH / 2 + 4}" text-anchor="middle" font-size="10.5" fill="#4b5563">${esc(r.age)}</text>`
      + `<rect x="${(mid - 44 - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${rowH}" rx="2" fill="#2f6fb2"><title>男 ${r.age} ${(r.m / 10000).toFixed(1)}万人</title></rect>`
      + `<rect x="${(mid + 44).toFixed(1)}" y="${y}" width="${fw.toFixed(1)}" height="${rowH}" rx="2" fill="#c65b7c"><title>女 ${r.age} ${(r.f / 10000).toFixed(1)}万人</title></rect>`;
  });
  g += `<line x1="${mid - 44}" y1="20" x2="${mid - 44}" y2="${h - 6}" stroke="#d1d5db"/>`
    + `<line x1="${mid + 44}" y1="20" x2="${mid + 44}" y2="${h - 6}" stroke="#d1d5db"/>`;
  return svgOpen(w, h, '年齢ピラミッド') + g + '</svg>';
}

// 3区分ドーナツ
export function donut({ parts, size = 220, colors }) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.58;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let a0 = -Math.PI / 2, g = '';
  parts.forEach((p, i) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    g += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${esc(p.label)} ${p.value}</title></path>`;
    a0 = a1;
  });
  g += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="#6b7280">65歳以上</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">${esc(parts[2].pct)}</text>`;
  return svgOpen(size, size, '年齢3区分の割合') + g + '</svg>';
}
