// Hand-made SVG charts for Marsad. Styles are written as attributes so a downloaded SVG looks the same.
(function (global) {
const PALETTE = ['#3346F0', '#D97F00', '#0E9C73', '#8A4FD0', '#D2433A', '#1F8FB5']; // checked for colour-blind separation
const OTHER = '#B3B9C4', INK = '#121826', MUTED = '#646C7B', GRID = '#EBEEF2', FONT = "'IBM Plex Sans', 'Segoe UI', Arial, sans-serif";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function compact(v) {
  if (v === null || v === undefined || isNaN(v)) return '–';
  const a = Math.abs(v);
  if (a >= 1e9) return +(v / 1e9).toFixed(a >= 1e10 ? 0 : 1) + 'B';
  if (a >= 1e6) return +(v / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M';
  if (a >= 1e4) return +(v / 1e3).toFixed(a >= 1e5 ? 0 : 1) + 'k';
  if (a >= 100) return Math.round(v).toLocaleString('en-US');
  return +v.toFixed(a >= 10 ? 1 : 2) + '';
}
function full(v) {
  if (v === null || v === undefined || isNaN(v)) return '–';
  return Math.abs(v) >= 100 ? Math.round(v).toLocaleString('en-US') : (+v.toFixed(2)).toLocaleString('en-US');
}
function ticks(max, n = 4) {
  if (!(max > 0)) return [0, 1];
  const raw = max / n, mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw);
  const out = []; for (let v = 0; v <= max + step * .001; v += step) out.push(+v.toFixed(10));
  if (out[out.length - 1] < max) out.push(+(out[out.length - 1] + step).toFixed(10));
  return out;
}
const svgOpen = (w, h, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}" font-family="${FONT}" style="display:block;max-width:100%;height:auto">`;

/* ---------- line chart: one or more series over ordered labels ---------- */
function line(el, { labels, series, title = 'Line chart', showLast = true }) {
  const W = Math.max(320, el.clientWidth || 640), H = 300, l = 52, r = showLast && series.length <= 4 ? 110 : 16, t = 14, b = 34;
  const max = Math.max(0, ...series.flatMap(s => s.values.filter(v => v !== null)));
  const tk = ticks(max), top = tk[tk.length - 1] || 1;
  const n = labels.length, x = i => l + (n === 1 ? (W - l - r) / 2 : (W - l - r) * i / (n - 1)), y = v => t + (H - t - b) * (1 - v / top);
  let h = svgOpen(W, H, title);
  for (const v of tk) h += `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 0 ? '#000' : GRID}" stroke-width="1"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${compact(v)}</text>`;
  const every = Math.max(1, Math.ceil(n / Math.floor((W - l - r) / 64)));
  labels.forEach((lb, i) => { if (i % every === 0 || i === n - 1 && n - 1 - Math.floor((n - 1) / every) * every > every / 2) h += `<text x="${x(i)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(lb)}</text>`; });
  h += `<line class="guide" x1="0" x2="0" y1="${t}" y2="${H - b}" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>`;
  const ends = [];
  series.forEach(s => {
    let d = '', pen = false;
    s.values.forEach((v, i) => { if (v === null) { pen = false; return; } d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1); pen = true; });
    h += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (n <= 40) s.values.forEach((v, i) => { if (v !== null) h += `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${s.color}" stroke="#fff" stroke-width="2"/>`; });
    const li = s.values.map((v, i) => v === null ? -1 : i).filter(i => i >= 0).pop();
    if (li !== undefined) ends.push({ s, yy: y(s.values[li]), xx: x(li) });
  });
  if (showLast && series.length <= 4) {          // end labels, pushed apart so they never overlap
    ends.sort((a, b) => a.yy - b.yy);
    for (let i = 1; i < ends.length; i++) if (ends[i].yy - ends[i - 1].yy < 15) ends[i].yy = ends[i - 1].yy + 15;
    ends.forEach(e => { h += `<text x="${e.xx + 8}" y="${e.yy + 4}" font-size="12" fill="${INK}" font-weight="600">${esc(series.length > 1 ? e.s.name.slice(0, 14) : compact(e.s.values.filter(v => v !== null).pop()))}</text>`; });
  }
  const cw = n > 1 ? (W - l - r) / (n - 1) : W - l - r;
  labels.forEach((lb, i) => {
    const tip = `<b>${esc(lb)}</b>` + series.map(s => `<span><i style="background:${s.color}"></i>${series.length > 1 ? esc(s.name) + ': ' : ''}${full(s.values[i])}</span>`).join('');
    h += `<rect class="hit" x="${x(i) - cw / 2}" y="${t}" width="${cw}" height="${H - t - b}" fill="transparent" data-x="${x(i)}" data-tip="${esc(tip)}"/>`;
  });
  el.innerHTML = h + '</svg>';
}

/* ---------- horizontal bars, optionally stacked ---------- */
function hbar(el, { rows, title = 'Bar chart' }) {
  const W = Math.max(320, el.clientWidth || 640), rowH = 30, t = 6, b = 26;
  const labelW = Math.min(170, Math.max(70, ...rows.map(r => String(r.label).length * 7.2 + 10)));
  const l = labelW + 8, r = 64, H = t + b + rows.length * rowH;
  const max = Math.max(0, ...rows.map(r => r.parts.reduce((a, p) => a + Math.max(0, p.value || 0), 0)));
  const tk = ticks(max), top = tk[tk.length - 1] || 1, x = v => l + (W - l - r) * v / top;
  let h = svgOpen(W, H, title);
  for (const v of tk) h += `<line x1="${x(v)}" x2="${x(v)}" y1="${t}" y2="${H - b}" stroke="${v === 0 ? '#000' : GRID}"/><text x="${x(v)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${compact(v)}</text>`;
  rows.forEach((row, i) => {
    const yy = t + i * rowH + 6, bh = rowH - 12;
    let lab = String(row.label); if (lab.length * 7.2 > labelW) lab = lab.slice(0, Math.floor(labelW / 7.2) - 1) + '…';
    h += `<text x="${labelW}" y="${yy + bh / 2 + 4}" text-anchor="end" font-size="12.5" fill="${INK}">${esc(lab)}</text>`;
    let acc = 0; const tot = row.parts.reduce((a, p) => a + Math.max(0, p.value || 0), 0);
    row.parts.forEach((p, j) => {
      const v = Math.max(0, p.value || 0); if (!v) return;
      const x0 = x(acc), x1 = x(acc + v), last = j === row.parts.length - 1 || row.parts.slice(j + 1).every(q => !(q.value > 0));
      const w = Math.max(1, x1 - x0 - (last ? 0 : 2));
      h += last ? `<path d="M${x0},${yy}h${Math.max(0, w - 4)}a4,4 0 0 1 4,4v${bh - 8}a4,4 0 0 1 -4,4h${-Math.max(0, w - 4)}z" fill="${p.color}"/>` : `<rect x="${x0}" y="${yy}" width="${w}" height="${bh}" fill="${p.color}"/>`;
      acc += v;
    });
    h += `<text x="${x(acc) + 6}" y="${yy + bh / 2 + 4}" font-size="12" fill="${INK}" font-weight="600">${compact(tot)}</text>`;
    const tip = `<b>${esc(row.label)}</b>` + (row.parts.length > 1 ? row.parts.filter(p => p.value).map(p => `<span><i style="background:${p.color}"></i>${esc(p.name)}: ${full(p.value)}</span>`).join('') + `<span>Total: ${full(tot)}</span>` : `<span>${full(tot)}</span>`);
    h += `<rect class="hit" x="0" y="${t + i * rowH}" width="${W}" height="${rowH}" fill="transparent" data-tip="${esc(tip)}"/>`;
  });
  el.innerHTML = h + '</svg>';
}

/* ---------- single big number ---------- */
function number(el, { value, label }) {
  el.innerHTML = `<div class="big-number"><b>${full(value)}</b><span>${esc(label)}</span></div>`;
}

/* ---------- tiny charts for the column cards and insight cards (no axes) ---------- */
function mini(values, { w = 220, h = 46, color = PALETTE[0], kind = 'bars', labels } = {}) {
  const max = Math.max(1e-9, ...values), n = values.length;
  let s = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="none" aria-hidden="true">`;
  if (kind === 'line') {
    const mn = Math.min(...values), lo = Math.max(0, mn - (max - mn) * .25), x = i => n === 1 ? w / 2 : 3 + (w - 6) * i / (n - 1), y = v => h - 4 - (h - 8) * (v - lo) / ((max - lo) || 1);
    s += `<path d="${values.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1)).join('')}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
  } else {
    const bw = w / n;
    values.forEach((v, i) => { const bh = Math.max(v > 0 ? 1.5 : 0, (h - 2) * v / max); s += `<rect x="${i * bw + .5}" y="${h - bh}" width="${Math.max(1, bw - 1.5)}" height="${bh}" rx="1" fill="${Array.isArray(color) ? color[i] : color}"><title>${labels ? esc(labels[i]) + ': ' : ''}${full(v)}</title></rect>`; });
  }
  return s + '</svg>';
}

/* ---------- shared hover tooltip ---------- */
function attachTips(root, tipEl) {
  root.addEventListener('pointermove', e => {
    const hit = e.target.closest && e.target.closest('[data-tip]');
    const svg = e.target.closest && e.target.closest('svg');
    const guide = svg && svg.querySelector('.guide');
    if (!hit) { tipEl.hidden = true; if (guide) guide.setAttribute('visibility', 'hidden'); return; }
    tipEl.innerHTML = hit.getAttribute('data-tip'); tipEl.hidden = false;
    const r = tipEl.getBoundingClientRect();
    let x = e.clientX + 14, y = e.clientY + 14;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14;
    if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14;
    tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px';
    if (guide && hit.dataset.x) { guide.setAttribute('x1', hit.dataset.x); guide.setAttribute('x2', hit.dataset.x); guide.setAttribute('visibility', 'visible'); }
  });
  root.addEventListener('pointerleave', () => { tipEl.hidden = true; root.querySelectorAll('.guide').forEach(g => g.setAttribute('visibility', 'hidden')); });
}

global.MarsadCharts = { PALETTE, OTHER, line, hbar, number, mini, attachTips, compact, full };
})(window);
