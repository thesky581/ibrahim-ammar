// CSV reading and type detection for Marsad. Works on any delimiter (comma, semicolon, tab).
(function (global) {
const KW = new Set(`SELECT FROM WHERE GROUP BY HAVING ORDER ASC DESC LIMIT OFFSET AS AND OR NOT NULL IS IN LIKE
BETWEEN JOIN INNER LEFT OUTER CROSS ON DISTINCT INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX DROP PRIMARY
KEY CASE WHEN THEN ELSE END TRUE FALSE EXPLAIN BEGIN COMMIT ROLLBACK EXISTS CAST UNIQUE IF DEFAULT`.split(/\s+/));

function detectDelimiter(text) {
  const head = text.slice(0, 5000).split(/\r?\n/).slice(0, 5);
  let best = ',', score = -1;
  for (const d of [',', ';', '\t', '|']) {
    const counts = head.map(l => l.split(d).length - 1);
    const s = counts[0] > 0 && counts.every(c => c === counts[0]) ? counts[0] * 10 : counts[0];
    if (s > score) { score = s; best = d; }
  }
  return best;
}

function parse(text, delim) {
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  delim = delim || detectDelimiter(text);
  const rows = []; let row = [], field = '', i = 0, q = false; const n = text.length;
  while (i < n) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i += 2; continue; } q = false; i++; continue; }
      field += c; i++; continue;
    }
    if (c === '"' && field === '') { q = true; i++; continue; }
    if (c === delim) { row.push(field); field = ''; i++; continue; }
    if (c === '\r' || c === '\n') { row.push(field); rows.push(row); row = []; field = ''; i += c === '\r' && text[i + 1] === '\n' ? 2 : 1; continue; }
    field += c; i++;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => !(r.length === 1 && r[0].trim() === ''));
}

function cleanName(s, i, used) {
  let k = String(s || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  if (!k) k = 'column_' + (i + 1);
  if (/^[0-9]/.test(k)) k = 'c_' + k;
  if (KW.has(k.toUpperCase())) k += '_';
  let out = k, j = 2; while (used.has(out)) out = k + '_' + j++;
  used.add(out); return out;
}

const NUM = /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i, INT = /^-?\d+$/, THOUSANDS = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/;
const ISO = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/, SLASH = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/;
const p2 = n => String(n).padStart(2, '0');

function detectType(values) {
  const v = values.filter(x => x !== '');
  if (!v.length) return { type: 'TEXT' };
  const sample = v.length > 5000 ? v.filter((_, i) => i % Math.ceil(v.length / 5000) === 0) : v;
  const num = s => NUM.test(s) || THOUSANDS.test(s);
  if (sample.every(num)) return { type: sample.every(s => INT.test(s.replace(/,/g, ''))) ? 'INTEGER' : 'REAL' };
  if (sample.every(s => ISO.test(s))) return { type: 'DATE', form: 'iso' };
  if (sample.every(s => SLASH.test(s))) {
    // day/month (the UAE way) unless a middle part is over 12, which means month/day
    const mdy = sample.some(s => +SLASH.exec(s)[2] > 12);
    return { type: 'DATE', form: mdy ? 'mdy' : 'dmy' };
  }
  return { type: 'TEXT' };
}

function convert(s, t) {
  if (s === '' || s === undefined) return null;
  switch (t.type) {
    case 'INTEGER': case 'REAL': return +s.replace(/,/g, '');
    case 'DATE': {
      if (t.form === 'iso') { const m = ISO.exec(s); return `${m[1]}-${p2(m[2])}-${p2(m[3])}` + (m[4] ? ` ${p2(m[4])}:${m[5]}` : ''); }
      const m = SLASH.exec(s); const [d, mo] = t.form === 'mdy' ? [m[2], m[1]] : [m[1], m[2]];
      return `${m[3]}-${p2(mo)}-${p2(d)}`;
    }
    default: return s.trim();
  }
}

// text -> { columns:[[name,type]], rows:[{}], truncated, original:[header names] }
function toDataset(text, maxRows = 200000) {
  const all = parse(text);
  if (all.length < 2) throw new Error('The file needs a header row and at least one row of data.');
  const header = all[0], used = new Set();
  const names = header.map((h, i) => cleanName(h, i, used));
  let body = all.slice(1);
  const truncated = body.length > maxRows; if (truncated) body = body.slice(0, maxRows);
  const types = names.map((_, j) => detectType(body.map(r => (r[j] ?? '').trim())));
  const rows = body.map(r => { const o = {}; names.forEach((k, j) => { o[k] = convert((r[j] ?? '').trim(), types[j]); }); return o; });
  return { columns: names.map((k, j) => [k, types[j].type]), rows, truncated, original: header };
}

function toCSV(columns, rows) {
  const cell = v => v === null || v === undefined ? '' : /[",\n\r]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
  return [columns.map(cell).join(','), ...rows.map(r => r.map(cell).join(','))].join('\r\n');
}

global.MarsadCSV = { parse, toDataset, toCSV, cleanName, detectType };
})(window);
