(function(){
const { Database, SQLError } = window.Sijill;
const D = window.CRMData;
const LOG_KEY = 'sijill-log-v1', HIST_KEY = 'sijill-history-v1';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- seed the database from the brokerage demo data ---------- */
let db;
function seed() {
  db = new Database();
  db.exec(`
    CREATE TABLE creators (id INTEGER PRIMARY KEY, handle TEXT UNIQUE, name TEXT, platform TEXT, niche TEXT, country TEXT,
      followers INTEGER, engagement REAL, fake_pct REAL, has_email BOOLEAN, rate_aed INTEGER);
    CREATE TABLE brands (id INTEGER PRIMARY KEY, name TEXT UNIQUE, industry TEXT, country TEXT, budget TEXT, contact TEXT);
    CREATE TABLE sponsorships (id INTEGER PRIMARY KEY, brand_id INTEGER, creator_id INTEGER, posted_on TEXT, fee_aed INTEGER);
    CREATE TABLE outreach (id INTEGER PRIMARY KEY, kind TEXT, creator_id INTEGER, brand_id INTEGER, stage TEXT, channel TEXT, last_touch TEXT, value_aed INTEGER);
    CREATE INDEX sponsorships_creator ON sponsorships(creator_id);`);
  const cid = s => +s.slice(1), bid = s => +s.slice(1);
  db.bulkLoad('creators', D.creators.map(c => ({ id: cid(c.id), handle: c.handle, name: c.name, platform: c.platform, niche: c.niche, country: c.country, followers: c.followers, engagement: c.er, fake_pct: c.fake, has_email: c.email, rate_aed: c.rate })));
  db.bulkLoad('brands', D.brands.map(b => ({ id: bid(b.id), name: b.name, industry: b.industry, country: b.country, budget: b.budget, contact: b.contact })));
  db.bulkLoad('sponsorships', D.sponsorships.map(s => ({ id: s.id, brand_id: bid(s.brand), creator_id: cid(s.creator), posted_on: s.date, fee_aed: s.fee })));
  db.bulkLoad('outreach', D.deals.map((d, i) => ({ id: i + 1, kind: d.kind, creator_id: d.kind === 'creator' ? cid(d.ref) : null, brand_id: d.kind === 'brand' ? bid(d.ref) : null, stage: d.stage, channel: d.channel, last_touch: d.touched, value_aed: d.value })));
  db.log = [];
  db.onchange = () => { try { localStorage.setItem(LOG_KEY, JSON.stringify(db.log)); } catch (e) {} };
}
seed();
// replay the visitor's saved changes (the statement log works like a write-ahead log)
try { for (const s of JSON.parse(localStorage.getItem(LOG_KEY) || '[]')) { try { db.exec(s); } catch (e) {} } } catch (e) {}

/* ---------- examples ---------- */
const EXAMPLES = [
  ['Which brands pay the most creators?', `-- Which brands pay the most creators? These are the warmest leads.
SELECT b.name, b.industry, COUNT(*) AS creators_sponsored, SUM(s.fee_aed) AS spent_aed
FROM sponsorships s
JOIN brands b ON b.id = s.brand_id
GROUP BY b.name, b.industry
ORDER BY creators_sponsored DESC
LIMIT 15;`],
  ['Which brands should my Tech creators pitch to?', `-- Brands already paying 2+ creators who pass our screening rules
SELECT b.name, COUNT(DISTINCT c.id) AS qualified_creators
FROM sponsorships s
JOIN creators c ON c.id = s.creator_id
JOIN brands b ON b.id = s.brand_id
WHERE c.niche = 'Tech'
  AND c.followers BETWEEN 50000 AND 2000000
  AND c.engagement >= 1.5
  AND c.fake_pct <= 20
GROUP BY b.name
HAVING COUNT(DISTINCT c.id) >= 2
ORDER BY qualified_creators DESC;`],
  ['Which big creators has no brand sponsored yet?', `-- Big, engaged creators with no sponsorship on record: a pitch nobody else is making
SELECT c.handle, c.niche, c.followers, c.engagement
FROM creators c
WHERE c.followers >= 100000
  AND c.engagement >= 2
  AND NOT EXISTS (SELECT 1 FROM sponsorships s WHERE s.creator_id = c.id)
ORDER BY c.engagement DESC
LIMIT 20;`],
  ['Which big creators beat others in their niche?', `-- Large accounts usually have lower engagement, so compare each one
-- with other large accounts in the same niche
SELECT c.handle, c.niche, c.followers, c.engagement,
  ROUND((SELECT AVG(x.engagement) FROM creators x
         WHERE x.niche = c.niche AND x.followers > 500000), 2) AS niche_avg
FROM creators c
WHERE c.followers > 500000
  AND c.engagement > 1.3 * (SELECT AVG(x.engagement) FROM creators x
                            WHERE x.niche = c.niche AND x.followers > 500000)
ORDER BY c.engagement DESC
LIMIT 15;`],
  ['Which platform gets the most engagement?', `SELECT platform, niche, COUNT(*) AS creators,
  ROUND(AVG(engagement), 2) AS avg_engagement,
  ROUND(AVG(followers)) AS avg_followers
FROM creators
GROUP BY platform, niche
HAVING COUNT(*) >= 100
ORDER BY avg_engagement DESC;`],
  ['How far along is my outreach?', `SELECT stage, COUNT(*) AS contacts,
  SUM(CASE WHEN kind = 'brand' THEN 1 ELSE 0 END) AS brands,
  SUM(value_aed) AS pipeline_value_aed
FROM outreach
GROUP BY stage
ORDER BY contacts DESC;`],
  ['How does an index make a search faster?', `-- 1) Run this with "Show the plan": the engine reads every sponsorship row.
EXPLAIN SELECT COUNT(*) FROM sponsorships WHERE brand_id = 17;

-- 2) Then run the next line, and run step 1 again. It becomes an index lookup.
-- CREATE INDEX sponsorships_brand ON sponsorships(brand_id);`],
  ['Can I undo a change?', `BEGIN;
DELETE FROM creators WHERE platform = 'TikTok';
SELECT COUNT(*) AS left_after_delete FROM creators;
-- Nothing is saved yet. Run the next line to bring every row back:
-- ROLLBACK;`],
  ['Can I make my own table?', `CREATE TABLE notes (id INTEGER PRIMARY KEY, creator_id INTEGER NOT NULL, note TEXT, added TEXT DEFAULT '2026-12-13');
INSERT INTO notes (creator_id, note) VALUES (12, 'Asked for media kit'), (40, 'Rate is negotiable');
SELECT n.id, c.handle, n.note, n.added FROM notes n JOIN creators c ON c.id = n.creator_id;`],
];
$('asks').innerHTML = EXAMPLES.map(([t], i) => `<button data-ex="${i}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');

/* ---------- editor with highlighting ---------- */
const KWS = new Set('SELECT FROM WHERE GROUP BY HAVING ORDER ASC DESC LIMIT OFFSET AS AND OR NOT NULL IS IN LIKE BETWEEN JOIN INNER LEFT OUTER CROSS ON DISTINCT INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX DROP PRIMARY KEY CASE WHEN THEN ELSE END TRUE FALSE EXPLAIN BEGIN COMMIT ROLLBACK EXISTS CAST UNIQUE IF DEFAULT INTEGER REAL TEXT BOOLEAN'.split(' '));
const FNS = new Set('COUNT SUM AVG MIN MAX UPPER LOWER LENGTH TRIM ROUND ABS COALESCE IFNULL NULLIF SUBSTR SUBSTRING REPLACE INSTR STRFTIME DATE YEAR MONTH DAYNAME DAYS_BETWEEN'.split(' '));
const ta = $('sql'), hl = $('hl');
function highlight() {
  const s = ta.value; let out = '', i = 0;
  const re = /(--[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|('(?:[^']|'')*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
  let m;
  while ((m = re.exec(s))) {
    out += esc(s.slice(i, m.index));
    if (m[1]) out += `<span class="c">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="s">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="n">${m[3]}</span>`;
    else { const u = m[4].toUpperCase(); out += KWS.has(u) ? `<span class="k">${esc(m[4])}</span>` : FNS.has(u) ? `<span class="f">${esc(m[4])}</span>` : esc(m[4]); }
    i = re.lastIndex;
  }
  hl.innerHTML = out + esc(s.slice(i)) + '\n';
  hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft;
}
ta.addEventListener('input', highlight);
ta.addEventListener('scroll', () => { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; });
ta.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(false); }
  else if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); highlight(); }
});
function setSQL(s) { ta.value = s; highlight(); }

/* ---------- schema sidebar ---------- */
function renderSchema() {
  let h = '';
  for (const t of db.tables.values()) {
    h += `<div class="tbl"><button data-t="${esc(t.name)}"><b>${esc(t.name)}</b><span>${t.rows.length.toLocaleString('en-US')} rows</span></button><ul class="cols">`;
    for (const c of t.cols) h += `<li class="${c.pk ? 'key' : ''}"><span>${esc(c.name)}</span><em>${c.pk ? 'primary key' : c.unique ? 'unique ' + c.type.toLowerCase() : c.type.toLowerCase()}</em></li>`;
    h += '</ul>';
    const user = [...t.indexes.values()].filter(ix => !ix.auto);
    if (user.length) h += `<p class="ixs">Index: ${user.map(ix => esc(ix.name)).join(', ')}</p>`;
    h += '</div>';
  }
  $('schema').innerHTML = h || '<p class="hint">No tables. Create one with CREATE TABLE.</p>';
  $('schema').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { setSQL(`SELECT * FROM ${b.dataset.t} LIMIT 100;`); run(false); });
  $('txn').hidden = !db.inTransaction;
}

/* ---------- output ---------- */
function tab(name) {
  for (const n of ['res', 'plan', 'hist']) { $('tab-' + n).setAttribute('aria-selected', n === name); $('pane-' + n).hidden = n !== name; }
}
['res', 'plan', 'hist'].forEach(n => $('tab-' + n).onclick = () => { tab(n); if (n === 'hist') renderHistory(); });
const cell = v => {
  if (v === null || v === undefined) return '<td class="null">NULL</td>';
  if (typeof v === 'number') return `<td class="num">${Number.isInteger(v) ? v.toLocaleString('en-US') : (+v.toFixed(4)).toLocaleString('en-US', { maximumFractionDigits: 4 })}</td>`;
  if (typeof v === 'boolean') return `<td>${v ? 'TRUE' : 'FALSE'}</td>`;
  return `<td>${esc(v)}</td>`;
};
function grid(r) {
  const max = 1000, rows = r.rows.slice(0, max);
  let h = `<table class="grid"><thead><tr>${r.columns.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>`;
  for (const row of rows) h += `<tr>${row.map(cell).join('')}</tr>`;
  h += '</tbody></table>';
  if (!r.rows.length) h += '<p class="more">The query ran and matched no rows.</p>';
  if (r.rows.length > max) h += `<p class="more">Showing the first ${max.toLocaleString('en-US')} of ${r.rows.length.toLocaleString('en-US')} rows. Add LIMIT to see fewer.</p>`;
  return h;
}
function planHTML(n, root) {
  const scan = n.op === 'Index lookup' ? '<span class="badge green">uses an index</span>' : n.op === 'Full table scan' ? '<span class="badge amber">reads every row</span>' : /join/i.test(n.op) && n.op.startsWith('Hash') ? '<span class="badge">hash join</span>' : '';
  const io = n.read != null ? `read ${n.read.toLocaleString('en-US')}, kept ${n.rows.toLocaleString('en-US')}` : `${n.rows.toLocaleString('en-US')} row${n.rows === 1 ? '' : 's'}`;
  return `<div class="pnode${root ? ' root' : ''}"><div class="pbox"><span class="op">${esc(n.op)}</span>${scan}${n.detail ? `<span class="det">${esc(n.detail)}</span>` : ''}<span class="rows">${io}, ${n.ms < 0.1 ? '<0.1' : n.ms.toFixed(1)} ms</span></div>${n.children.map(c => planHTML(c, false)).join('')}</div>`;
}
function showError(e, src) {
  let where = '';
  if (e.pos != null) {
    const before = src.slice(0, e.pos), line = before.split('\n').length, col = e.pos - before.lastIndexOf('\n');
    const text = src.split('\n')[line - 1];
    where = `<pre>Line ${line}, column ${col}\n${esc(text)}\n${' '.repeat(Math.max(col - 1, 0))}^</pre>`;
  }
  $('pane-res').innerHTML = `<div class="err" role="alert"><b>${e instanceof SQLError ? 'The query could not run' : 'Something went wrong'}</b>${esc(e.message)}${where}</div>`;
  $('status').textContent = '';
  tab('res');
}

/* ---------- history ---------- */
let history = []; try { history = JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); } catch (e) {}
function remember(text, summary) {
  history = [{ text, summary, at: Date.now() }, ...history.filter(h => h.text !== text)].slice(0, 25);
  try { localStorage.setItem(HIST_KEY, JSON.stringify(history)); } catch (e) {}
}
function renderHistory() {
  $('pane-hist').innerHTML = history.length ? `<ul class="hist">${history.map((h, i) => `<li><button data-h="${i}"><code>${esc(h.text)}</code><small>${esc(h.summary)}</small></button></li>`).join('')}</ul>` : '<p class="empty">Queries you run will be listed here. Click one to load it back.</p>';
  $('pane-hist').querySelectorAll('[data-h]').forEach(b => b.onclick = () => { setSQL(history[+b.dataset.h].text); ta.focus(); });
}

/* ---------- run ---------- */
function run(forcePlan) {
  const sel = ta.value.slice(ta.selectionStart, ta.selectionEnd);
  let src = sel.trim() ? sel : ta.value;
  if (!src.trim()) { $('pane-res').innerHTML = '<p class="empty">Write a query above, or pick an example.</p>'; return; }
  if (forcePlan && !/^\s*(--[^\n]*\n\s*)*EXPLAIN/i.test(src)) {
    // show the plan for the last SELECT in the text
    const parts = src.split(';').map(s => s.trim()).filter(s => s && !/^(--[^\n]*\n?)*$/.test(s));
    const last = parts.reverse().find(p => /\bSELECT\b/i.test(p.replace(/--[^\n]*/g, '')));
    if (!last) { showError(new SQLError('There is no SELECT here to plan'), src); return; }
    src = 'EXPLAIN ' + last.replace(/^(\s*--[^\n]*\n)+/, '');
  }
  let results;
  const t0 = performance.now();
  try { results = db.exec(src); }
  catch (e) { renderSchema(); showError(e, src); return; }
  const total = performance.now() - t0;
  const msgs = results.filter(r => r.type === 'ok').map(r => r.message);
  const lastRows = [...results].reverse().find(r => r.type === 'rows' || r.type === 'plan');
  let h = msgs.length ? `<ul class="msgs">${msgs.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : '';
  if (lastRows) h += grid(lastRows);
  else if (!msgs.length) h += '<p class="empty">Done.</p>';
  $('pane-res').innerHTML = h;
  $('pane-plan').innerHTML = lastRows ? `<div class="plan"><p class="plan-intro">How the engine ran the last SELECT, from the final step at the top down to the tables it read.</p>${planHTML(lastRows.plan, true)}</div>` : '<p class="empty">Plans appear here after you run a SELECT.</p>';
  $('status').textContent = lastRows ? `${lastRows.rows.length.toLocaleString('en-US')} row${lastRows.rows.length === 1 ? '' : 's'} in ${total.toFixed(1)} ms` : `${total.toFixed(1)} ms`;
  remember(src, lastRows ? `${lastRows.rows.length} rows, ${total.toFixed(1)} ms` : msgs.join('. '));
  tab(results.some(r => r.type === 'plan') ? 'plan' : 'res');
  renderSchema();
}
$('run').onclick = () => run(false);
$('explain').onclick = () => run(true);
$('asks').querySelectorAll('[data-ex]').forEach(btn => btn.onclick = () => { $('asks').querySelectorAll('[data-ex]').forEach(x => x.setAttribute('aria-pressed', x === btn)); setSQL(EXAMPLES[+btn.dataset.ex][1]); run(false); });
$('reset').onclick = () => {
  if (!confirm('Reset the database? Tables you created and changes you made will be removed.')) return;
  localStorage.removeItem(LOG_KEY); seed(); renderSchema();
  $('pane-res').innerHTML = '<p class="empty">The database is back to its original data.</p>'; $('status').textContent = '';
};

setSQL(EXAMPLES[0][1]);
renderSchema();
run(false);
})();
