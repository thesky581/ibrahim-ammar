(function () {
const { Database } = window.Sijill;
const C = window.MarsadCharts, CSV = window.MarsadCSV;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nice = s => String(s).replace(/_/g, ' ');
const pct = (a, d = 0) => (a * 100).toFixed(d).replace(/\.0+$/, '');
const sqlStr = v => "'" + String(v).replace(/'/g, "''") + "'";
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };

let DS = null, db = null, Q = null, last = null, sameYear = true;

/* ---------- datasets ---------- */
const SAMPLES = {
  cafe: () => {
    const s = window.MarsadSamples.cafe;
    return { table: 'sales', title: s.title, columns: s.columns, rows: s.build(), noun: 'order lines', main: 'revenue', unit: 'AED',
      start: { measure: { fn: 'SUM', col: 'revenue' }, dim: { col: 'order_date', part: 'month' }, split: { col: 'branch' }, filters: [] } };
  },
  creators: () => {
    const rows = window.CRMData.creators.map(c => ({ handle: c.handle, platform: c.platform, niche: c.niche, country: c.country, followers: c.followers, engagement_pct: c.er, fake_followers_pct: c.fake, has_email: c.email ? 'Yes' : 'No', rate_aed: c.rate }));
    return { table: 'creators', title: 'Creators from my CRM', rows, noun: 'creators', main: 'followers',
      columns: [['handle', 'TEXT'], ['platform', 'TEXT'], ['niche', 'TEXT'], ['country', 'TEXT'], ['followers', 'INTEGER'], ['engagement_pct', 'REAL'], ['fake_followers_pct', 'REAL'], ['has_email', 'TEXT'], ['rate_aed', 'INTEGER']],
      start: { measure: { fn: 'COUNT' }, dim: { col: 'niche' }, split: { col: 'platform' }, filters: [] } };
  }
};

function load(ds) {
  const t0 = performance.now();
  db = new Database();
  db.exec(`CREATE TABLE ${ds.table} (${ds.columns.map(([n, t]) => `${n} ${t === 'DATE' ? 'TEXT' : t}`).join(', ')})`);
  db.bulkLoad(ds.table, ds.rows);
  DS = ds; DS.ms = performance.now() - t0;
  profile();
  $('tableName').textContent = ds.table;
  renderSummary(); renderColumns(); setupBuilder();
  $('insights').innerHTML = '<p class="hint">Looking for patterns…</p>';
  setTimeout(() => { try { renderInsights(); } catch (e) { console.error(e); $('insights').innerHTML = `<p class="hint">The automatic checks could not run on this file: ${esc(e.message)}</p>`; } }, 30);
}

/* ---------- profiling ---------- */
function profile() {
  const n = DS.rows.length;
  DS.cols = DS.columns.map(([name, type]) => {
    const vals = DS.rows.map(r => r[name]), present = vals.filter(v => v !== null && v !== undefined && v !== '');
    const c = { name, type, missing: n - present.length, distinct: new Set(present).size };
    if (type === 'INTEGER' || type === 'REAL') {
      let mn = Infinity, mx = -Infinity, sum = 0; for (const v of present) { if (v < mn) mn = v; if (v > mx) mx = v; sum += v; }
      Object.assign(c, { min: mn, max: mx, sum, mean: present.length ? sum / present.length : null });
      const bins = 18, hist = Array(bins).fill(0), w = (mx - mn) / bins || 1;
      for (const v of present) hist[Math.min(bins - 1, Math.floor((v - mn) / w))]++;
      c.hist = hist;
    } else if (type === 'DATE') {
      const s = present.slice().sort(); c.min = s[0]; c.max = s[s.length - 1];
      const m = new Map(); for (const v of present) { const k = v.slice(0, 7); m.set(k, (m.get(k) || 0) + 1); }
      c.months = [...m.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1);
    } else {
      const m = new Map(); for (const v of present) m.set(v, (m.get(v) || 0) + 1);
      c.top = [...m.entries()].sort((a, b) => b[1] - a[1]);
    }
    const idName = /(^|_)(id|code|ref|no|number|uuid|key)$/.test(name);
    if (type === 'DATE') c.role = 'date';
    else if (idName && c.distinct > n * .05 || (type === 'TEXT' && c.distinct > 30 && c.distinct >= present.length * .9)) c.role = 'id';
    else if (type === 'TEXT') c.role = c.distinct >= 2 && c.distinct <= 60 && c.distinct < present.length ? 'category' : 'text';
    else c.role = 'measure';
    return c;
  });
  const by = r => DS.cols.filter(c => c.role === r);
  DS.date = by('date')[0] || null;
  DS.cats = by('category');
  DS.measures = by('measure');
  DS.idc = by('id').find(c => c.distinct < n * .95 && c.distinct > 1) || null; // an ID that repeats groups rows (lines of one order)
  const pref = /revenue|sales|amount|total|income|profit|value|price|fee|cost|followers|count|qty|quantity/;
  DS.mainCol = DS.cols.find(c => c.name === DS.main && c.role === 'measure') || DS.measures.slice().sort((a, b) => (pref.test(b.name) - pref.test(a.name)) || (Math.abs(b.sum) - Math.abs(a.sum)))[0] || null;
  if (DS.date) { const y = new Set(DS.date.months.map(m => m[0].slice(0, 4))); sameYear = y.size === 1; }
}
const monthLabel = k => { const [y, m] = k.split('-'); return sameYear ? MONTHS[+m - 1] : MONTHS[+m - 1] + ' ' + y.slice(2); };
const monthLong = k => { const [y, m] = k.split('-'); return MONTHS[+m - 1] + ' ' + y; };
const dateLong = s => { if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-'); return `${+d} ${MONTHS[+m - 1]} ${y}`; };
const unitNoun = c => { const b = c.name.replace(/_?(id|code|ref|no|number|uuid|key)$/, '') || c.name; return nice(b) + (b.endsWith('s') ? '' : 's'); };

function renderSummary() {
  const bits = [`<b>${DS.rows.length.toLocaleString('en-US')}</b> ${esc(DS.noun || 'rows')}`, `<b>${DS.cols.length}</b> columns`];
  if (DS.date) { const [a, b] = [DS.date.min.slice(0, 7), DS.date.max.slice(0, 7)]; bits.push(`<b>${a.slice(0, 4) === b.slice(0, 4) ? MONTHS[+a.slice(5) - 1] + ' to ' + monthLong(b) : monthLong(a) + ' to ' + monthLong(b)}</b> dates covered`); }
  if (DS.idc) bits.push(`<b>${DS.idc.distinct.toLocaleString('en-US')}</b> different ${esc(unitNoun(DS.idc))}`);
  bits.push(`<b>${Math.max(1, Math.round(DS.ms))} ms</b> to read it all`);
  $('summary').innerHTML = bits.map(b => `<span>${b}</span>`).join('');
}

function renderColumns() {
  const n = DS.rows.length;
  const kind = c => ({ date: 'Date', measure: 'Number', id: 'ID', category: 'Category', text: 'Text' })[c.role];
  $('columns').innerHTML = DS.cols.map(c => {
    let body = '', desc = '';
    if (c.role === 'measure') {
      desc = `${C.full(c.min)} to ${C.full(c.max)}, average ${C.full(c.mean)}`;
      body = C.mini(c.hist, { h: 40 });
    } else if (c.role === 'date') {
      desc = `${dateLong(c.min)} to ${dateLong(c.max)}`;
      body = C.mini(c.months.map(m => m[1]), { h: 40, labels: c.months.map(m => monthLong(m[0])) });
    } else if (c.role === 'id' || c.role === 'text') {
      desc = c.distinct === n - c.missing ? 'Every value is different' : `${c.distinct.toLocaleString('en-US')} different values`;
      body = `<p class="eg">For example: ${c.top.slice(0, 3).map(t => `<code>${esc(t[0])}</code>`).join(', ')}</p>`;
    } else {
      desc = `${c.distinct} different values`;
      const tot = n - c.missing;
      body = `<ul class="tops">${c.top.slice(0, 4).map(([v, k]) => `<li><span class="nm">${esc(v)}</span><span class="bar"><i style="width:${(k / c.top[0][1] * 100).toFixed(1)}%"></i></span><span class="pc">${pct(k / tot)}%</span></li>`).join('')}${c.top.length > 4 ? `<li class="more">and ${c.top.length - 4} more</li>` : ''}</ul>`;
    }
    const miss = c.missing ? `<span class="badge ${c.missing / n > .05 ? 'red' : 'amber'}">${c.missing.toLocaleString('en-US')} missing (${pct(c.missing / n, 1)}%)</span>` : `<span class="badge green">none missing</span>`;
    return `<article class="col-card"><div class="col-head"><code>${esc(c.name)}</code><span>${kind(c)}</span></div>
      <div class="col-body"><p class="desc">${esc(desc)}</p>${body}<div class="col-foot">${miss}</div></div></article>`;
  }).join('');
}

/* ---------- query building ---------- */
function measureExpr(m) {
  switch (m.fn) {
    case 'COUNT': return ['COUNT(*)', DS.noun ? DS.noun.split(' ').pop() : 'row_count'];
    case 'COUNTD': return [`COUNT(DISTINCT ${m.col})`, unitNoun(DS.cols.find(c => c.name === m.col)).replace(/ /g, '_')];
    case 'SUM': return [`SUM(${m.col})`, 'total_' + m.col];
    case 'AVG': return [`ROUND(AVG(${m.col}), 2)`, 'avg_' + m.col];
    case 'MIN': return [`MIN(${m.col})`, 'min_' + m.col];
    case 'MAX': return [`MAX(${m.col})`, 'max_' + m.col];
  }
}
function measureLabel(m) {
  switch (m.fn) {
    case 'COUNT': return 'Number of ' + (DS.noun || 'rows');
    case 'COUNTD': return 'Number of ' + unitNoun(DS.cols.find(c => c.name === m.col));
    case 'SUM': return 'Total ' + nice(m.col);
    case 'AVG': return 'Average ' + nice(m.col);
    case 'MIN': return 'Lowest ' + nice(m.col);
    case 'MAX': return 'Highest ' + nice(m.col);
  }
}
const additive = m => m.fn === 'COUNT' || m.fn === 'SUM';
const PARTS = { month: ["STRFTIME('%Y-%m', $)", 'month', 'Month of'], dow: ["STRFTIME('%u %a', $)", 'weekday', 'Day of the week of'], date: ['DATE($)', 'day', 'Each day of'], year: ['YEAR($)', 'year', 'Year of'] };
function dimExpr(d) {
  if (!d) return null;
  if (d.part) { const [e, a] = PARTS[d.part]; return [e.replace('$', d.col), a]; }
  return [d.col, d.col];
}
function buildSQL(q) {
  const [me, ma] = measureExpr(q.measure);
  const d = dimExpr(q.dim), s = q.split ? dimExpr(q.split) : null;
  const sel = [], where = [], group = [];
  if (d) { sel.push(d[0] === d[1] ? d[0] : `${d[0]} AS ${d[1]}`); group.push(d[1]); if (q.dim.part) where.push(`${q.dim.col} IS NOT NULL`); }
  if (s && (!d || s[1] !== d[1])) { sel.push(s[0] === s[1] ? s[0] : `${s[0]} AS ${s[1]}`); group.push(s[1]); }
  sel.push(`${me} AS ${ma}`);
  for (const f of q.filters) {
    if (!f.col) continue;
    const col = DS.cols.find(c => c.name === f.col); const num = col.type === 'INTEGER' || col.type === 'REAL';
    if (f.op === 'missing') where.push(`${f.col} IS NULL`);
    else if (f.op === 'present') where.push(`${f.col} IS NOT NULL`);
    else if (f.val !== '' && f.val !== undefined && !(num && isNaN(+f.val))) where.push(`${f.col} ${f.op} ${num ? +f.val : sqlStr(f.val)}`);
  }
  const timeLike = q.dim && q.dim.part;
  let txt = `SELECT ${sel.join(', ')}\nFROM ${DS.table}`;
  if (where.length) txt += `\nWHERE ${where.join('\n  AND ')}`;
  if (group.length) txt += `\nGROUP BY ${group.join(', ')}`;
  if (d) txt += `\nORDER BY ${timeLike ? d[1] : ma + ' DESC'}`;
  if (d && !timeLike && !s) txt += `\nLIMIT 30`;
  return txt + ';';
}
function run(sql) {
  const t0 = performance.now(); const r = db.exec(sql); const res = r[r.length - 1];
  return { columns: res.columns || [], rows: res.rows || [], ms: performance.now() - t0, message: res.message };
}
const query = sql => run(sql).rows;

/* ---------- the builder controls ---------- */
function setupBuilder() {
  const mOpts = [['COUNT|', 'Number of ' + (DS.noun || 'rows')]];
  if (DS.idc) mOpts.push(['COUNTD|' + DS.idc.name, 'Number of ' + unitNoun(DS.idc)]);
  for (const c of DS.measures) for (const fn of ['SUM', 'AVG', 'MIN', 'MAX']) mOpts.push([fn + '|' + c.name, measureLabel({ fn, col: c.name })]);
  $('qMeasure').innerHTML = mOpts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
  const dOpts = [['', 'the whole data (one total)']];
  for (const c of DS.cols.filter(c => c.role === 'date')) for (const p of ['month', 'dow', 'date', 'year']) dOpts.push([c.name + '|' + p, `${PARTS[p][2].toLowerCase()} ${nice(c.name)}`.replace(/^each day of/, 'each day of')]);
  for (const c of DS.cats) dOpts.push([c.name + '|', nice(c.name)]);
  $('qDim').innerHTML = dOpts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
  const st = DS.start || { measure: DS.mainCol ? { fn: 'SUM', col: DS.mainCol.name } : { fn: 'COUNT' }, dim: DS.date ? { col: DS.date.name, part: 'month' } : DS.cats[0] ? { col: DS.cats[0].name } : null, split: null, filters: [] };
  setQuestion(st, false);
}
function splitOptions() {
  const d = Q.dim ? Q.dim.col : null;
  const opts = [['', 'nothing (no breakdown)']].concat(DS.cats.filter(c => c.name !== d).map(c => [c.name, nice(c.name)]));
  $('qSplit').innerHTML = opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
  $('qSplit').value = Q.split ? Q.split.col : '';
}
function setQuestion(q, scroll) {
  Q = JSON.parse(JSON.stringify(q));
  $('qMeasure').value = Q.measure.fn + '|' + (Q.measure.col || '');
  $('qDim').value = Q.dim ? Q.dim.col + '|' + (Q.dim.part || '') : '';
  splitOptions(); renderFilters(); runQuestion();
  if (scroll) $('askTitle').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
$('qMeasure').onchange = () => { const [fn, col] = $('qMeasure').value.split('|'); Q.measure = { fn, col: col || undefined }; runQuestion(); };
$('qDim').onchange = () => { const [col, part] = $('qDim').value.split('|'); Q.dim = col ? { col, part: part || undefined } : null; if (Q.split && Q.dim && Q.split.col === Q.dim.col) Q.split = null; splitOptions(); runQuestion(); };
$('qSplit').onchange = () => { Q.split = $('qSplit').value ? { col: $('qSplit').value } : null; runQuestion(); };
$('addFilter').onclick = () => { Q.filters.push({ col: (DS.cats[0] || DS.cols[0]).name, op: '=', val: '' }); renderFilters(); const sel = $('filters').querySelectorAll('select'); if (sel.length) sel[sel.length - 3].focus(); };

function renderFilters() {
  $('filters').innerHTML = Q.filters.map((f, i) => {
    const col = DS.cols.find(c => c.name === f.col);
    const num = col.type === 'INTEGER' || col.type === 'REAL', date = col.type === 'DATE';
    const ops = num || date ? [['=', 'is'], ['>', date ? 'is after' : 'is more than'], ['<', date ? 'is before' : 'is less than'], ['missing', 'is missing']] : [['=', 'is'], ['<>', 'is not'], ['missing', 'is missing'], ['present', 'is filled in']];
    let input = '';
    if (f.op !== 'missing' && f.op !== 'present') {
      if (col.top && col.top.length <= 200) input = `<select data-f="${i}" data-k="val" aria-label="Value"><option value="">choose…</option>${col.top.map(([v]) => `<option ${String(v) === String(f.val) ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`;
      else input = `<input data-f="${i}" data-k="val" aria-label="Value" type="${date ? 'date' : num ? 'number' : 'text'}" value="${esc(f.val)}">`;
    }
    return `<div class="filter"><span>where</span><select data-f="${i}" data-k="col" aria-label="Filter column">${DS.cols.filter(c => c.role !== 'id' || c.distinct <= 200).map(c => `<option value="${c.name}" ${c.name === f.col ? 'selected' : ''}>${esc(nice(c.name))}</option>`).join('')}</select>
      <select data-f="${i}" data-k="op" aria-label="Condition">${ops.map(([v, l]) => `<option value="${v}" ${v === f.op ? 'selected' : ''}>${l}</option>`).join('')}</select>${input}
      <button class="x" data-rm="${i}" aria-label="Remove this filter">Remove</button></div>`;
  }).join('');
  $('filters').querySelectorAll('[data-k]').forEach(el => el.onchange = () => {
    const f = Q.filters[+el.dataset.f]; f[el.dataset.k] = el.value;
    if (el.dataset.k === 'col') { f.val = ''; f.op = '='; renderFilters(); }
    if (el.dataset.k === 'op') renderFilters();
    runQuestion();
  });
  $('filters').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { Q.filters.splice(+b.dataset.rm, 1); renderFilters(); runQuestion(); });
}

/* ---------- running and drawing ---------- */
function runQuestion() {
  const sql = buildSQL(Q);
  $('sql').value = sql; $('sqlErr').textContent = '';
  try { const r = run(sql); last = r; draw(r, Q); }
  catch (e) { $('sqlErr').textContent = e.message; }
}
function colorFor(names, additiveOK) {
  // fixed order: the biggest series gets the first colour; past six, the rest fold into "Other"
  const map = new Map(); names.slice(0, 6).forEach((n, i) => map.set(n, C.PALETTE[i]));
  return { map, rest: names.slice(6), other: additiveOK && names.length > 6 };
}
const isNum = v => typeof v === 'number';
const showLabel = (v, part) => v === null ? '(missing)' : part === 'month' ? monthLabel(v) : part === 'dow' ? String(v).slice(2) : part === 'date' ? dateLong(v) : String(v);

function draw(r, q) {
  const box = $('chart'), legend = $('legend');
  $('runInfo').textContent = `${r.rows.length.toLocaleString('en-US')} row${r.rows.length === 1 ? '' : 's'} in ${Math.max(1, Math.round(r.ms))} ms`;
  renderTable(r);
  legend.innerHTML = '';
  const label = q ? measureLabel(q.measure) : r.columns[r.columns.length - 1];
  if (!q) return drawFree(r);
  if (!q.dim) { C.number(box, { value: r.rows[0] ? r.rows[0][r.rows[0].length - 1] : 0, label }); return; }
  const part = q.dim.part, hasSplit = q.split && r.columns.length === 3;
  const lineChart = part === 'month' || part === 'date';
  if (!hasSplit) {
    const labels = r.rows.map(x => showLabel(x[0], part)), vals = r.rows.map(x => x[1]);
    if (lineChart) C.line(box, { labels, series: [{ name: label, color: C.PALETTE[0], values: vals }], title: `${label} by ${nice(q.dim.col)}` });
    else C.hbar(box, { rows: r.rows.map((x, i) => ({ label: labels[i], parts: [{ name: label, value: vals[i], color: C.PALETTE[0] }] })), title: `${label} by ${nice(q.dim.col)}` });
    return;
  }
  // split: rank split values by their total so colours follow size, not order of appearance
  const tot = new Map(); for (const x of r.rows) tot.set(x[1], (tot.get(x[1]) || 0) + (x[2] || 0));
  const names = [...tot.keys()].sort((a, b) => tot.get(b) - tot.get(a));
  const add = additive(q.measure), cm = colorFor(names, add);
  const keyOf = v => cm.map.has(v) ? v : cm.other ? '__other' : null;
  const series = [...cm.map.keys()].concat(cm.other ? ['__other'] : []);
  const colour = k => k === '__other' ? C.OTHER : cm.map.get(k), nameOf = k => k === '__other' ? `Other (${cm.rest.length})` : showLabel(k);
  const dimKeys = []; const seen = new Set(); for (const x of r.rows) if (!seen.has(x[0])) { seen.add(x[0]); dimKeys.push(x[0]); }
  const cell = new Map(); for (const x of r.rows) { const k = keyOf(x[1]); if (k === null) continue; const id = x[0] + '\u0001' + k; cell.set(id, (cell.get(id) || 0) + (x[2] || 0)); }
  if (!cm.other && cm.rest.length) legend.insertAdjacentHTML('beforeend', `<span class="note">Showing the 6 largest of ${names.length}.</span>`);
  legend.insertAdjacentHTML('afterbegin', series.map(k => `<span><i style="background:${colour(k)}"></i>${esc(nameOf(k))}</span>`).join(''));
  if (lineChart) {
    C.line(box, { labels: dimKeys.map(k => showLabel(k, part)), series: series.map(k => ({ name: nameOf(k), color: colour(k), values: dimKeys.map(d => cell.has(d + '\u0001' + k) ? cell.get(d + '\u0001' + k) : add ? 0 : null) })), title: `${label} by ${nice(q.dim.col)} and ${nice(q.split.col)}` });
  } else if (add) {
    let rows = dimKeys.map(d => ({ label: showLabel(d, part), parts: series.map(k => ({ name: nameOf(k), value: cell.get(d + '\u0001' + k) || 0, color: colour(k) })) }));
    if (!part) rows.sort((a, b) => b.parts.reduce((s, p) => s + p.value, 0) - a.parts.reduce((s, p) => s + p.value, 0));
    C.hbar(box, { rows: rows.slice(0, 30), title: `${label} by ${nice(q.dim.col)}, split by ${nice(q.split.col)}` });
  } else {
    // averages can't be stacked, so each pair gets its own bar
    const rows = [];
    for (const d of dimKeys) for (const k of series) if (cell.has(d + '\u0001' + k)) rows.push({ label: `${showLabel(d, part)}, ${nameOf(k)}`, parts: [{ name: nameOf(k), value: cell.get(d + '\u0001' + k), color: colour(k) }] });
    C.hbar(box, { rows: rows.slice(0, 40), title: `${label} by ${nice(q.dim.col)} and ${nice(q.split.col)}` });
  }
}
function drawFree(r) {
  const box = $('chart');
  const numericLast = r.rows.length && r.rows.every(x => x.length === 2 && (isNum(x[1]) || x[1] === null));
  if (!r.columns.length) { box.innerHTML = `<p class="hint">${esc(r.message || 'Done.')}</p>`; return; }
  if (r.rows.length === 1 && r.columns.length === 1 && isNum(r.rows[0][0])) { C.number(box, { value: r.rows[0][0], label: nice(r.columns[0]) }); return; }
  if (numericLast && r.rows.length <= 400) {
    const first = r.rows.map(x => x[0]);
    if (first.every(v => typeof v === 'string' && /^\d{4}-\d{2}(-\d{2})?$/.test(v)) && r.rows.length > 2) { C.line(box, { labels: first.map(v => v.length === 7 ? monthLabel(v) : dateLong(v)), series: [{ name: r.columns[1], color: C.PALETTE[0], values: r.rows.map(x => x[1]) }], title: r.columns[1] }); return; }
    C.hbar(box, { rows: r.rows.slice(0, 30).map(x => ({ label: x[0] === null ? '(missing)' : String(x[0]), parts: [{ name: r.columns[1], value: x[1], color: C.PALETTE[0] }] })), title: r.columns[1] }); return;
  }
  box.innerHTML = '<p class="hint">This result has no simple chart. It is shown in the table.</p>';
  selectTab('table');
}
function renderTable(r) {
  if (!r.columns.length) { $('table').innerHTML = ''; return; }
  const rows = r.rows.slice(0, 500);
  const num = r.columns.map((_, j) => rows.some(x => isNum(x[j])) && rows.every(x => x[j] === null || isNum(x[j])));
  $('table').innerHTML = `<table><thead><tr>${r.columns.map((c, j) => `<th scope="col" class="${num[j] ? 'n' : ''}">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(x => `<tr>${x.map((v, j) => `<td class="${num[j] ? 'n' : ''}">${v === null ? '<span class="null">missing</span>' : esc(num[j] ? C.full(v) : v)}</td>`).join('')}</tr>`).join('')}</tbody></table>${r.rows.length > 500 ? `<p class="hint">Showing the first 500 of ${r.rows.length.toLocaleString('en-US')} rows. Download the CSV for all of them.</p>` : ''}`;
}
function selectTab(which) {
  const chart = which === 'chart';
  $('tabChart').setAttribute('aria-selected', chart); $('tabTable').setAttribute('aria-selected', !chart);
  $('chartPane').hidden = !chart; $('tablePane').hidden = chart;
}
$('tabChart').onclick = () => selectTab('chart');
$('tabTable').onclick = () => selectTab('table');
document.querySelector('.view-tabs').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const t = $('tabChart').getAttribute('aria-selected') === 'true' ? 'table' : 'chart'; selectTab(t); $(t === 'chart' ? 'tabChart' : 'tabTable').focus(); } });

$('runSql').onclick = () => {
  $('sqlErr').textContent = '';
  try {
    const r = run($('sql').value); last = r; selectTab('chart');
    const generated = $('sql').value.trim() === buildSQL(Q).trim();
    draw(r, generated ? Q : null);
    if (r.message && !r.columns.length) $('runInfo').textContent = r.message;
  } catch (e) { $('sqlErr').textContent = e.message + (e.pos !== undefined ? ` (at character ${e.pos + 1})` : ''); }
};
$('sql').addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); $('runSql').click(); } });
$('copySql').onclick = async () => { try { await navigator.clipboard.writeText($('sql').value); $('copySql').textContent = 'Copied'; } catch (e) { $('sql').select(); $('copySql').textContent = 'Press Ctrl+C'; } setTimeout(() => $('copySql').textContent = 'Copy', 1600); };
function download(name, type, text) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
$('dlCsv').onclick = () => { if (last) download(`${DS.table}-result.csv`, 'text/csv', CSV.toCSV(last.columns, last.rows)); };
$('dlSvg').onclick = () => {
  const svg = $('chart').querySelector('svg'); if (!svg) { $('sqlErr').textContent = 'There is no chart to download for this result.'; return; }
  const copy = svg.cloneNode(true); copy.querySelectorAll('.hit,.guide').forEach(n => n.remove());
  copy.insertAdjacentHTML('afterbegin', `<rect width="100%" height="100%" fill="#fff"/>`);
  download(`${DS.table}-chart.svg`, 'image/svg+xml', '<?xml version="1.0" encoding="UTF-8"?>\n' + copy.outerHTML);
};

/* ---------- automatic insights ---------- */
function renderInsights() {
  const T = DS.table, out = [];
  const m = DS.mainCol, M = m ? `SUM(${m.name})` : 'COUNT(*)', mLabel = m ? nice(m.name) : (DS.noun || 'rows');
  const mainMeasure = m ? { fn: 'SUM', col: m.name } : { fn: 'COUNT' };
  const small = DS.cats.filter(c => c.distinct <= 12), D = DS.date;
  const enough = DS.rows.length >= 30, timeOK = DS.rows.length >= 200;
  const fmt = v => C.full(v) + (DS.unit && m && m.name === DS.main ? ' ' + DS.unit : '');

  // 1. who brings the most
  let best = null;
  for (const c of enough ? small : []) {
    const sql = `SELECT ${c.name}, ${M} AS ${m ? m.name : 'n'}\nFROM ${T}\nWHERE ${c.name} IS NOT NULL\nGROUP BY ${c.name}\nORDER BY 2 DESC;`;
    const rows = query(sql); if (rows.length < 2) continue;
    const tot = rows.reduce((a, x) => a + x[1], 0); if (!tot) continue;
    const score = rows[0][1] / tot * rows.length;
    if (!best || score > best.score) best = { c, rows, tot, sql, score };
  }
  if (best) {
    const { c, rows, tot } = best;
    out.push({ title: `${rows[0][0]} takes ${pct(rows[0][1] / tot)}% of all ${mLabel}`, text: `That is the biggest share of any ${esc(nice(c.name))}. Next is ${esc(rows[1][0])} with ${pct(rows[1][1] / tot)}%.`,
      mini: C.mini(rows.map(x => x[1]), { color: rows.map((_, i) => i ? C.OTHER : C.PALETTE[0]), labels: rows.map(x => x[0]) }), sql: best.sql, q: { measure: mainMeasure, dim: { col: c.name }, split: null, filters: [] } });
  }

  // 2. change over time
  let monthly = null;
  if (timeOK && D && D.months.length >= 3) {
    const sql = `SELECT STRFTIME('%Y-%m', ${D.name}) AS month, ${M} AS ${m ? m.name : 'n'}\nFROM ${T}\nWHERE ${D.name} IS NOT NULL\nGROUP BY month\nORDER BY month;`;
    let rows = query(sql); monthly = rows;
    const lastDay = +D.max.slice(8, 10), partial = rows.length > 3 && lastDay < 25;
    const use = partial ? rows.slice(0, -1) : rows;
    const a = use[0], b = use[use.length - 1], ch = (b[1] - a[1]) / a[1];
    let drop = null; for (let i = 1; i < use.length; i++) { const d = (use[i][1] - use[i - 1][1]) / use[i - 1][1]; if (!drop || d < drop.d) drop = { d, i }; }
    let text = `${monthLong(b[0])} brought ${fmt(b[1])}, against ${fmt(a[1])} in ${monthLong(a[0])}.`;
    if (drop && drop.d < -.08) text += ` The biggest fall came in <b>${monthLong(use[drop.i][0])}</b>, down ${pct(-drop.d)}% on the month before. Worth asking what happened then.`;
    if (partial) text += ` ${monthLong(rows[rows.length - 1][0])} is left out because it is not complete.`;
    out.push({ title: `${nice(mLabel)[0].toUpperCase() + nice(mLabel).slice(1)} ${ch >= 0 ? 'grew' : 'fell'} ${pct(Math.abs(ch))}% from ${MONTHS[+a[0].slice(5) - 1]} to ${MONTHS[+b[0].slice(5) - 1]}`, text,
      mini: C.mini(rows.map(x => x[1]), { kind: 'line' }), sql, q: { measure: mainMeasure, dim: { col: D.name, part: 'month' }, split: null, filters: [] } });
  }

  // 3. seasonal mix and newcomers
  if (timeOK && D && D.months.length >= 4) {
    let swing = null, fresh = null;
    for (const c of DS.cats.filter(c => c.distinct <= 8)) {
      const sql = `SELECT STRFTIME('%Y-%m', ${D.name}) AS month, ${c.name}, ${M} AS ${m ? m.name : 'n'}\nFROM ${T}\nWHERE ${D.name} IS NOT NULL\nGROUP BY month, ${c.name}\nORDER BY month;`;
      const rows = query(sql), months = [...new Set(rows.map(x => x[0]))], tot = new Map();
      for (const x of rows) tot.set(x[0], (tot.get(x[0]) || 0) + x[2]);
      for (const v of new Set(rows.map(x => x[1]))) {
        if (v === null) continue;
        const share = months.map(mo => { const x = rows.find(y => y[0] === mo && y[1] === v); return x ? x[2] / tot.get(mo) : 0; });
        const first = share.findIndex(s => s > 0);
        if (first > 0 && share[share.length - 1] >= .03) { if (!fresh || first > fresh.first) fresh = { c, v, first, share, months, sql }; continue; }
        if (first !== 0) continue;
        const mx = Math.max(...share), mn = Math.min(...share);
        if (!swing || mx - mn > swing.spread) swing = { c, v, share, months, spread: mx - mn, mx, mn, sql };
      }
    }
    if (swing && swing.spread > .08) {
      const { v, share, months, c } = swing, iMx = share.indexOf(swing.mx), iMn = share.indexOf(swing.mn);
      out.push({ title: `${v} swings with the season`, text: `<b>${esc(v)}</b> made up ${pct(swing.mn)}% of ${esc(mLabel)} in ${monthLong(months[iMn])} but ${pct(swing.mx)}% in ${monthLong(months[iMx])}. The mix of ${esc(nice(c.name))} changes a lot through the year.`,
        mini: C.mini(share, { kind: 'line', color: C.PALETTE[1] }), sql: swing.sql, q: { measure: mainMeasure, dim: { col: D.name, part: 'month' }, split: { col: c.name }, filters: [] } });
    }
    if (fresh) {
      const { v, share, months, c, first } = fresh;
      out.push({ title: `${v} is new`, text: `<b>${esc(v)}</b> first shows up in ${monthLong(months[first])}, and by ${monthLong(months[months.length - 1])} it brought ${pct(share[share.length - 1])}% of ${esc(mLabel)}. Compare it with the others before judging it on yearly totals.`,
        mini: C.mini(share, { color: C.PALETTE[2] }), sql: fresh.sql, q: { measure: mainMeasure, dim: { col: D.name, part: 'month' }, split: { col: c.name }, filters: [] } });
    }
  }

  // 4. busiest weekday
  if (timeOK && D) {
    const sql = `SELECT STRFTIME('%u %a', ${D.name}) AS weekday,\n  ROUND(${M} / COUNT(DISTINCT DATE(${D.name})), 1) AS per_day\nFROM ${T}\nWHERE ${D.name} IS NOT NULL\nGROUP BY weekday\nORDER BY weekday;`;
    const rows = query(sql);
    if (rows.length === 7) {
      const hi = rows.reduce((a, x) => x[1] > a[1] ? x : a), lo = rows.reduce((a, x) => x[1] < a[1] ? x : a);
      out.push({ title: `${DAYS[hi[0].slice(2)]}s are the busiest`, text: `An average ${DAYS[hi[0].slice(2)]} brings ${fmt(hi[1])}, ${pct((hi[1] - lo[1]) / lo[1])}% more than a ${DAYS[lo[0].slice(2)]}, the quietest day. Plan staff and stock around it.`,
        mini: C.mini(rows.map(x => x[1]), { color: rows.map(x => x === hi ? C.PALETTE[0] : C.OTHER), labels: rows.map(x => DAYS[x[0].slice(2)]) }), sql, q: { measure: mainMeasure, dim: { col: D.name, part: 'dow' }, split: null, filters: [] } });
    }
  }

  // 5. biggest per-unit difference
  if (m && enough) {
    const unit = DS.idc ? unitNoun(DS.idc) : (DS.noun || 'rows'), one = unit.replace(/s$/, '');
    const per = DS.idc ? `ROUND(${M} / COUNT(DISTINCT ${DS.idc.name}), 2)` : `ROUND(AVG(${m.name}), 2)`;
    let gap = null;
    const levelOK = c => { if (!DS.idc) return true; const seen = new Map(); for (const r of DS.rows) { const k = r[DS.idc.name], v = r[c.name]; if (seen.has(k) && seen.get(k) !== v) return false; seen.set(k, v); } return true; };
    for (const c of DS.cats.filter(c => c.distinct <= 8 && levelOK(c))) {
      const sql = `SELECT ${c.name}, ${per} AS per_${one.replace(/ /g, '_')}\nFROM ${T}\nWHERE ${c.name} IS NOT NULL\nGROUP BY ${c.name}\nORDER BY 2 DESC;`;
      const rows = query(sql); if (rows.length < 2) continue;
      const r = rows[0][1] / rows[rows.length - 1][1];
      if (!gap || r > gap.r) gap = { c, rows, r, sql };
    }
    if (gap && gap.r > 1.08) {
      const { c, rows } = gap, hi = rows[0], lo = rows[rows.length - 1];
      out.push({ title: DS.idc ? `${hi[0]} ${unit} are the biggest` : `${hi[0]} has the highest average ${mLabel}`, text: DS.idc ? `By ${esc(nice(c.name))}, a <b>${esc(hi[0])}</b> ${esc(one)} averages ${fmt(hi[1])}, ${pct(gap.r - 1)}% more than a ${esc(lo[0])} ${esc(one)} (${fmt(lo[1])}).` : `By ${esc(nice(c.name))}, <b>${esc(hi[0])}</b> averages ${fmt(hi[1])} of ${esc(mLabel)}, ${pct(gap.r - 1)}% more than ${esc(lo[0])} (${fmt(lo[1])}).`,
        mini: C.mini(rows.map(x => x[1]), { color: rows.map((_, i) => i ? C.OTHER : C.PALETTE[3]), labels: rows.map(x => x[0]) }), sql: gap.sql, sqlOnly: true });
    }
  }

  // 6. a few items bring most of the total
  const longCat = DS.cats.filter(c => c.distinct >= 8).sort((a, b) => b.distinct - a.distinct)[0];
  if (longCat && enough) {
    const sql = `SELECT ${longCat.name}, ${M} AS ${m ? m.name : 'n'}\nFROM ${T}\nWHERE ${longCat.name} IS NOT NULL\nGROUP BY ${longCat.name}\nORDER BY 2 DESC;`;
    const rows = query(sql), tot = rows.reduce((a, x) => a + x[1], 0), k = Math.max(1, Math.round(rows.length * .2));
    const share = rows.slice(0, k).reduce((a, x) => a + x[1], 0) / tot;
    if (share >= .4) out.push({ title: `${k} of ${rows.length} ${nice(longCat.name)}s bring ${pct(share)}% of ${mLabel}`, text: `The top ${k}: ${rows.slice(0, k).map(x => `<b>${esc(x[0])}</b>`).join(', ')}. The bottom ${k} together bring ${pct(rows.slice(-k).reduce((a, x) => a + x[1], 0) / tot)}%.`,
      mini: C.mini(rows.map(x => x[1]), { color: rows.map((_, i) => i < k ? C.PALETTE[0] : C.OTHER), labels: rows.map(x => x[0]) }), sql, q: { measure: mainMeasure, dim: { col: longCat.name }, split: null, filters: [] } });
  }

  // 7. relationships between numbers (only where the numbers aren't simply computed from each other)
  if (enough && DS.measures.length >= 2 && out.length < 6) {
    let bestR = null; const rows = DS.rows;
    for (let i = 0; i < DS.measures.length; i++) for (let j = i + 1; j < DS.measures.length; j++) {
      const a = DS.measures[i].name, b = DS.measures[j].name; let n = 0, sa = 0, sb = 0, saa = 0, sbb = 0, sab = 0;
      for (const r of rows) { const x = r[a], y = r[b]; if (x === null || y === null) continue; n++; sa += x; sb += y; saa += x * x; sbb += y * y; sab += x * y; }
      const rr = (n * sab - sa * sb) / Math.sqrt((n * saa - sa * sa) * (n * sbb - sb * sb));
      if (isFinite(rr) && (!bestR || Math.abs(rr) > Math.abs(bestR.r))) bestR = { a, b, r: rr };
    }
    if (bestR && Math.abs(bestR.r) >= .4) {
      out.push({ title: `${nice(bestR.a)} and ${nice(bestR.b)} move ${bestR.r > 0 ? 'together' : 'in opposite directions'}`, text: `When ${esc(nice(bestR.a))} is higher, ${esc(nice(bestR.b))} tends to be ${bestR.r > 0 ? 'higher' : 'lower'} too (correlation ${bestR.r.toFixed(2)}, where 1 is a perfect match). That doesn't prove one causes the other.`,
        mini: '', sql: `-- correlation is worked out in JavaScript over all ${rows.length} rows\nSELECT ${bestR.a}, ${bestR.b} FROM ${T};`, sqlOnly: true });
    }
  }

  if (!enough) out.push({ title: 'Too few rows for patterns', text: `With ${DS.rows.length} rows, any pattern could be chance. The column checks and your own questions below still work.`, mini: '', sql: `SELECT * FROM ${T};`, sqlOnly: true });

  // 8. data quality
  const gaps = DS.cols.filter(c => c.missing).sort((a, b) => b.missing - a.missing);
  if (gaps.length) {
    const g = gaps[0];
    out.push({ title: `${nice(g.name)} is empty in ${g.missing.toLocaleString('en-US')} rows`, text: `That's ${pct(g.missing / DS.rows.length, 1)}% of the data${gaps.length > 1 ? `, and ${gaps.length - 1} other column${gaps.length > 2 ? 's have' : ' has'} gaps too` : ''}. Totals still count these rows, but any split by ${esc(nice(g.name))} shows them as a separate "missing" group.`,
      mini: '', sql: `SELECT *\nFROM ${T}\nWHERE ${g.name} IS NULL\nLIMIT 20;`, sqlOnly: true, warn: true });
  } else out.push({ title: 'Every cell is filled in', text: 'No column has missing values, so the totals above cover all the data.', mini: '', sql: `SELECT COUNT(*) FROM ${T};`, sqlOnly: true });

  $('insights').innerHTML = out.map((x, i) => `<article class="ins${x.warn ? ' warn' : ''}">
    <h3>${esc(x.title)}</h3><p>${x.text}</p>${x.mini ? `<div class="mini">${x.mini}</div>` : ''}
    <div class="ins-foot"><button class="btn ghost sm" data-ins="${i}">${x.sqlOnly ? 'See these rows' : 'See the chart'}</button>
    <details><summary>How Marsad worked this out</summary><pre>${esc(x.sql)}</pre></details></div></article>`).join('');
  $('insights').querySelectorAll('[data-ins]').forEach(b => b.onclick = () => {
    const x = out[+b.dataset.ins];
    if (x.q) { selectTab('chart'); setQuestion(x.q, true); }
    else { $('sqlBox').open = true; $('sql').value = x.sql.replace(/^--.*\n/, ''); $('runSql').click(); $('askTitle').scrollIntoView({ block: 'start' }); }
  });
}

/* ---------- picking data ---------- */
function pickSample(k) {
  document.querySelectorAll('[data-sample]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sample === k));
  $('loadMsg').textContent = '';
  load(SAMPLES[k]());
}
document.querySelectorAll('[data-sample]').forEach(b => b.onclick = () => pickSample(b.dataset.sample));
function readFile(f) {
  if (!f) return;
  if (f.size > 25 * 1024 * 1024) { $('loadMsg').textContent = 'That file is over 25 MB. Try a smaller export.'; return; }
  $('loadMsg').textContent = `Reading ${f.name}…`;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const d = CSV.toDataset(String(rd.result));
      let table = CSV.cleanName(f.name.replace(/\.[^.]+$/, ''), 0, new Set());
      if (table.length > 30) table = table.slice(0, 30);
      load({ table, title: f.name, columns: d.columns, rows: d.rows, noun: 'rows' });
      document.querySelectorAll('[data-sample]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      $('loadMsg').textContent = `Loaded ${f.name}: ${d.rows.length.toLocaleString('en-US')} rows${d.truncated ? ' (only the first 200,000 are used)' : ''}.`;
    } catch (e) { $('loadMsg').textContent = `This file could not be read: ${e.message}`; }
  };
  rd.onerror = () => { $('loadMsg').textContent = 'This file could not be read. Check that it is a CSV saved as text.'; };
  rd.readAsText(f);
}
$('file').onchange = () => readFile($('file').files[0]);
const drop = $('drop');
['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, () => drop.classList.remove('over')));
drop.addEventListener('drop', e => { e.preventDefault(); readFile(e.dataTransfer.files[0]); });

C.attachTips(document.body, $('tip'));
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (last) { const gen = $('sql').value.trim() === buildSQL(Q).trim(); draw(last, gen ? Q : null); } }, 150); });
pickSample('cafe');
})();
