// Sijill: a small relational database engine, written from scratch.
// Lexer -> recursive-descent parser -> planner (predicate pushdown, index lookups,
// hash joins) -> executor. Supports transactions and a replayable statement log.
(function (global) {
'use strict';

class SQLError extends Error { constructor(msg, pos) { super(msg); this.name = 'SQLError'; this.pos = pos; } }

/* ---------------- lexer ---------------- */
const KW = new Set(`SELECT FROM WHERE GROUP BY HAVING ORDER ASC DESC LIMIT OFFSET AS AND OR NOT NULL IS IN LIKE
BETWEEN JOIN INNER LEFT OUTER CROSS ON DISTINCT INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX DROP PRIMARY
KEY CASE WHEN THEN ELSE END TRUE FALSE EXPLAIN BEGIN COMMIT ROLLBACK EXISTS CAST UNIQUE IF DEFAULT`.split(/\s+/));

function lex(src) {
  const toks = []; let i = 0; const n = src.length;
  while (i < n) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '-' && src[i + 1] === '-') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
    const start = i;
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      while (i < n && /[0-9.]/.test(src[i])) i++;
      const s = src.slice(start, i);
      if ((s.match(/\./g) || []).length > 1) throw new SQLError(`"${s}" is not a valid number`, start);
      toks.push({ t: 'num', v: parseFloat(s), pos: start }); continue;
    }
    if (c === "'") {
      let s = ''; i++;
      for (;;) {
        if (i >= n) throw new SQLError('This text value is missing its closing quote', start);
        if (src[i] === "'") { if (src[i + 1] === "'") { s += "'"; i += 2; continue; } i++; break; }
        s += src[i++];
      }
      toks.push({ t: 'str', v: s, pos: start }); continue;
    }
    if (c === '"' || c === '`') {
      const e = src.indexOf(c, i + 1);
      if (e < 0) throw new SQLError('This quoted name is missing its closing quote', start);
      toks.push({ t: 'id', v: src.slice(i + 1, e), pos: start }); i = e + 1; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      while (i < n && /[A-Za-z0-9_]/.test(src[i])) i++;
      const w = src.slice(start, i), u = w.toUpperCase();
      toks.push(KW.has(u) ? { t: 'kw', v: u, pos: start } : { t: 'id', v: w, pos: start }); continue;
    }
    const two = src.substr(i, 2);
    if (['<=', '>=', '<>', '!=', '||', '=='].includes(two)) {
      toks.push({ t: 'op', v: two === '!=' ? '<>' : two === '==' ? '=' : two, pos: start }); i += 2; continue;
    }
    if ('=<>+-*/%(),.;'.includes(c)) { toks.push({ t: 'op', v: c, pos: start }); i++; continue; }
    throw new SQLError(`Unexpected character "${c}"`, start);
  }
  toks.push({ t: 'eof', pos: n });
  return toks;
}

/* ---------------- parser ---------------- */
const describe = t => t.t === 'eof' ? 'the end of the query' : t.t === 'str' ? `'${t.v}'` : `"${t.v}"`;
function normType(w) {
  const u = String(w).toUpperCase();
  if (['INT', 'INTEGER', 'BIGINT', 'SMALLINT'].includes(u)) return 'INTEGER';
  if (['REAL', 'FLOAT', 'DOUBLE', 'NUMERIC', 'DECIMAL'].includes(u)) return 'REAL';
  if (['BOOL', 'BOOLEAN'].includes(u)) return 'BOOLEAN';
  if (['TEXT', 'VARCHAR', 'CHAR', 'STRING', 'DATE'].includes(u)) return 'TEXT';
  throw new SQLError(`Unknown type "${w}". Use INTEGER, REAL, TEXT or BOOLEAN`);
}

class Parser {
  constructor(src) { this.src = src; this.toks = lex(src); this.p = 0; }
  get tok() { return this.toks[this.p]; }
  peek(k = 1) { return this.toks[Math.min(this.p + k, this.toks.length - 1)]; }
  next() { return this.toks[this.p++]; }
  isKw(...k) { const t = this.tok; return t.t === 'kw' && k.includes(t.v); }
  kw(k) { if (this.isKw(k)) { this.p++; return true; } return false; }
  needKw(k) { if (!this.kw(k)) this.fail(`Expected ${k}`); }
  isOp(o) { const t = this.tok; return t.t === 'op' && t.v === o; }
  op(o) { if (this.isOp(o)) { this.p++; return true; } return false; }
  needOp(o) { if (!this.op(o)) this.fail(`Expected "${o}"`); }
  fail(msg, t = this.tok) { throw new SQLError(`${msg} but found ${describe(t)}`, t.pos); }
  ident(what = 'a name') { const t = this.tok; if (t.t === 'id') { this.p++; return t.v; } this.fail(`Expected ${what}`); }

  statements() {
    const out = [];
    while (this.tok.t !== 'eof') {
      if (this.op(';')) continue;
      const start = this.tok.pos;
      const s = this.statement();
      s.text = this.src.slice(start, this.tok.pos).trim();
      out.push(s);
      if (this.tok.t !== 'eof') this.needOp(';');
    }
    return out;
  }
  statement() {
    if (this.kw('EXPLAIN')) return { type: 'explain', stmt: this.select() };
    if (this.isKw('SELECT')) return this.select();
    if (this.kw('INSERT')) {
      this.needKw('INTO'); const table = this.ident('a table name'); let cols = null;
      if (this.op('(')) { cols = []; do cols.push(this.ident('a column name')); while (this.op(',')); this.needOp(')'); }
      if (this.isKw('SELECT')) return { type: 'insert', table, cols, select: this.select() };
      this.needKw('VALUES'); const rows = [];
      do { this.needOp('('); const r = []; do r.push(this.expr()); while (this.op(',')); this.needOp(')'); rows.push(r); } while (this.op(','));
      return { type: 'insert', table, cols, rows };
    }
    if (this.kw('UPDATE')) {
      const table = this.ident('a table name'); this.needKw('SET'); const sets = [];
      do { const c = this.ident('a column name'); this.needOp('='); sets.push([c, this.expr()]); } while (this.op(','));
      return { type: 'update', table, sets, where: this.kw('WHERE') ? this.expr() : null };
    }
    if (this.kw('DELETE')) {
      this.needKw('FROM'); const table = this.ident('a table name');
      return { type: 'delete', table, where: this.kw('WHERE') ? this.expr() : null };
    }
    if (this.kw('CREATE')) {
      const unique = this.kw('UNIQUE');
      if (this.kw('INDEX')) {
        const name = this.ident('an index name'); this.needKw('ON'); const table = this.ident('a table name');
        this.needOp('('); const col = this.ident('a column name'); this.needOp(')');
        return { type: 'createIndex', name, table, col, unique };
      }
      if (unique) this.fail('Expected INDEX');
      this.needKw('TABLE'); let ifNot = false;
      if (this.kw('IF')) { this.needKw('NOT'); this.needKw('EXISTS'); ifNot = true; }
      const name = this.ident('a table name'); this.needOp('('); const cols = [];
      do {
        const cname = this.ident('a column name'); let type = 'TEXT';
        if (this.tok.t === 'id') {
          type = normType(this.next().v);
          if (this.op('(')) { this.next(); if (this.op(',')) this.next(); this.needOp(')'); }
        }
        const c = { name: cname, type, pk: false, notnull: false, unique: false, def: null };
        for (;;) {
          if (this.kw('PRIMARY')) { this.needKw('KEY'); c.pk = c.notnull = c.unique = true; }
          else if (this.kw('NOT')) { this.needKw('NULL'); c.notnull = true; }
          else if (this.kw('UNIQUE')) c.unique = true;
          else if (this.kw('DEFAULT')) c.def = this.unary();
          else break;
        }
        cols.push(c);
      } while (this.op(','));
      this.needOp(')');
      return { type: 'createTable', name, cols, ifNot };
    }
    if (this.kw('DROP')) {
      if (this.kw('INDEX')) return { type: 'dropIndex', name: this.ident('an index name') };
      this.needKw('TABLE'); let ifEx = false;
      if (this.kw('IF')) { this.needKw('EXISTS'); ifEx = true; }
      return { type: 'dropTable', name: this.ident('a table name'), ifEx };
    }
    if (this.kw('BEGIN')) return { type: 'begin' };
    if (this.kw('COMMIT')) return { type: 'commit' };
    if (this.kw('ROLLBACK')) return { type: 'rollback' };
    this.fail('Expected a statement such as SELECT, INSERT, UPDATE, DELETE or CREATE');
  }
  select() {
    this.needKw('SELECT');
    const s = { type: 'select', distinct: this.kw('DISTINCT'), cols: [], from: [], where: null, groupBy: [], having: null, orderBy: [], limit: null, offset: null };
    do {
      if (this.op('*')) s.cols.push({ star: true });
      else if (this.tok.t === 'id' && this.peek(1).t === 'op' && this.peek(1).v === '.' && this.peek(2).t === 'op' && this.peek(2).v === '*') {
        const t = this.next().v; this.p += 2; s.cols.push({ star: true, table: t });
      } else {
        const e = this.expr(); let alias = null;
        if (this.kw('AS')) alias = this.ident('an alias'); else if (this.tok.t === 'id') alias = this.next().v;
        s.cols.push({ expr: e, alias });
      }
    } while (this.op(','));
    if (this.kw('FROM')) {
      s.from.push(Object.assign(this.tableRef(), { join: null, on: null }));
      for (;;) {
        if (this.op(',')) { s.from.push(Object.assign(this.tableRef(), { join: 'cross', on: null })); continue; }
        let kind = null;
        if (this.kw('CROSS')) { this.needKw('JOIN'); kind = 'cross'; }
        else if (this.kw('LEFT')) { this.kw('OUTER'); this.needKw('JOIN'); kind = 'left'; }
        else if (this.kw('INNER')) { this.needKw('JOIN'); kind = 'inner'; }
        else if (this.kw('JOIN')) kind = 'inner';
        if (!kind) break;
        const ref = this.tableRef(); let on = null;
        if (kind !== 'cross') { this.needKw('ON'); on = this.expr(); }
        s.from.push(Object.assign(ref, { join: kind, on }));
      }
    }
    if (this.kw('WHERE')) s.where = this.expr();
    if (this.kw('GROUP')) { this.needKw('BY'); do s.groupBy.push(this.expr()); while (this.op(',')); }
    if (this.kw('HAVING')) s.having = this.expr();
    if (this.kw('ORDER')) {
      this.needKw('BY');
      do { const e = this.expr(); let desc = false; if (this.kw('DESC')) desc = true; else this.kw('ASC'); s.orderBy.push({ expr: e, desc }); } while (this.op(','));
    }
    if (this.kw('LIMIT')) { s.limit = this.expr(); if (this.kw('OFFSET')) s.offset = this.expr(); }
    return s;
  }
  tableRef() {
    if (this.op('(')) {
      const sub = this.select(); this.needOp(')'); this.kw('AS');
      return { sub, alias: this.ident('an alias for the subquery') };
    }
    const name = this.ident('a table name'); let alias = null;
    if (this.kw('AS')) alias = this.ident('an alias'); else if (this.tok.t === 'id') alias = this.next().v;
    return { name, alias: alias || name };
  }
  expr() { return this.or(); }
  or() { let l = this.and(); while (this.kw('OR')) l = { k: 'bin', op: 'OR', l, r: this.and() }; return l; }
  and() { let l = this.not(); while (this.kw('AND')) l = { k: 'bin', op: 'AND', l, r: this.not() }; return l; }
  not() { if (this.kw('NOT')) return { k: 'not', e: this.not() }; return this.cmp(); }
  cmp() {
    let l = this.concat();
    for (;;) {
      const t = this.tok;
      if (t.t === 'op' && ['=', '<>', '<', '<=', '>', '>='].includes(t.v)) { this.p++; l = { k: 'bin', op: t.v, l, r: this.concat() }; continue; }
      if (this.kw('IS')) { const not = this.kw('NOT'); this.needKw('NULL'); l = { k: 'isnull', e: l, not }; continue; }
      const save = this.p; const not = this.kw('NOT');
      if (this.kw('LIKE')) { l = { k: 'like', e: l, pat: this.concat(), not }; continue; }
      if (this.kw('BETWEEN')) { const lo = this.concat(); this.needKw('AND'); const hi = this.concat(); l = { k: 'between', e: l, lo, hi, not }; continue; }
      if (this.kw('IN')) {
        this.needOp('(');
        if (this.isKw('SELECT')) { const sub = this.select(); this.needOp(')'); l = { k: 'in', e: l, sub, not }; continue; }
        const list = []; do list.push(this.expr()); while (this.op(',')); this.needOp(')');
        l = { k: 'in', e: l, list, not }; continue;
      }
      this.p = save; return l;
    }
  }
  concat() { let l = this.add(); while (this.op('||')) l = { k: 'bin', op: '||', l, r: this.add() }; return l; }
  add() {
    let l = this.mul();
    for (;;) {
      if (this.op('+')) l = { k: 'bin', op: '+', l, r: this.mul() };
      else if (this.op('-')) l = { k: 'bin', op: '-', l, r: this.mul() };
      else return l;
    }
  }
  mul() {
    let l = this.unary();
    for (;;) {
      const t = this.tok;
      if (t.t === 'op' && (t.v === '*' || t.v === '/' || t.v === '%')) { this.p++; l = { k: 'bin', op: t.v, l, r: this.unary() }; }
      else return l;
    }
  }
  unary() { if (this.op('-')) return { k: 'neg', e: this.unary() }; if (this.op('+')) return this.unary(); return this.primary(); }
  primary() {
    const t = this.tok;
    if (t.t === 'num' || t.t === 'str') { this.p++; return { k: 'lit', v: t.v }; }
    if (this.kw('NULL')) return { k: 'lit', v: null };
    if (this.kw('TRUE')) return { k: 'lit', v: true };
    if (this.kw('FALSE')) return { k: 'lit', v: false };
    if (this.kw('CASE')) {
      let base = null; if (!this.isKw('WHEN')) base = this.expr();
      const whens = [];
      while (this.kw('WHEN')) { const c = this.expr(); this.needKw('THEN'); whens.push([c, this.expr()]); }
      if (!whens.length) this.fail('Expected WHEN');
      const els = this.kw('ELSE') ? this.expr() : null; this.needKw('END');
      return { k: 'case', base, whens, els };
    }
    if (this.kw('CAST')) {
      this.needOp('('); const e = this.expr(); this.needKw('AS'); const type = normType(this.ident('a type')); this.needOp(')');
      return { k: 'cast', e, type };
    }
    if (this.kw('EXISTS')) { this.needOp('('); const sub = this.select(); this.needOp(')'); return { k: 'exists', sub }; }
    if (this.op('(')) {
      if (this.isKw('SELECT')) { const sub = this.select(); this.needOp(')'); return { k: 'subq', sub }; }
      const e = this.expr(); this.needOp(')'); return e;
    }
    if (t.t === 'id') {
      this.p++;
      if (this.op('(')) {
        const f = { k: 'fn', name: t.v.toUpperCase(), args: [], distinct: false, star: false, pos: t.pos };
        if (this.op('*')) f.star = true;
        else if (!this.isOp(')')) { f.distinct = this.kw('DISTINCT'); do f.args.push(this.expr()); while (this.op(',')); }
        this.needOp(')'); return f;
      }
      if (this.isOp('.') && this.peek(1).t === 'id') { this.p++; const c = this.next(); return { k: 'col', table: t.v, name: c.v, pos: c.pos }; }
      return { k: 'col', table: null, name: t.v, pos: t.pos };
    }
    this.fail('Expected a value, a column or an expression');
  }
}

/* ---------------- values ---------------- */
const fmt = v => v === null || v === undefined ? 'NULL' : typeof v === 'string' ? `'${v}'` : String(v).toUpperCase() === 'TRUE' || String(v).toUpperCase() === 'FALSE' ? String(v).toUpperCase() : String(v);
function toNum(v) {
  if (v === null) return null;
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return +v;
  const s = String(v).trim(); const n = Number(s);
  if (s === '' || isNaN(n)) throw new SQLError(`Cannot do arithmetic with the text ${fmt(v)}`);
  return n;
}
function cmp(a, b) {
  if (typeof a === 'boolean') a = +a; if (typeof b === 'boolean') b = +b;
  if (typeof a === typeof b) return a < b ? -1 : a > b ? 1 : 0;
  const na = Number(a), nb = Number(b);
  if (a !== '' && b !== '' && !isNaN(na) && !isNaN(nb)) return na < nb ? -1 : na > nb ? 1 : 0;
  a = String(a); b = String(b); return a < b ? -1 : a > b ? 1 : 0;
}
const cmpNull = (a, b) => a === null ? (b === null ? 0 : -1) : b === null ? 1 : cmp(a, b);
function truth(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  const n = Number(v); return !isNaN(n) && n !== 0;
}
function hkey(k) {
  if (typeof k === 'boolean') return 'n' + (+k);
  if (typeof k === 'number') return 'n' + k;
  return k !== '' && !isNaN(Number(k)) ? 'n' + Number(k) : 's' + k;
}
function coerce(v, col, table) {
  if (v === null || v === undefined) return null;
  switch (col.type) {
    case 'INTEGER': case 'REAL': {
      const n = typeof v === 'boolean' ? +v : typeof v === 'number' ? v : (String(v).trim() !== '' ? Number(v) : NaN);
      if (isNaN(n)) throw new SQLError(`${table}.${col.name} holds numbers, so ${fmt(v)} cannot go in it`);
      return n;
    }
    case 'BOOLEAN':
      if (typeof v === 'boolean') return v;
      if (v === 1 || v === '1' || /^true$/i.test(v)) return true;
      if (v === 0 || v === '0' || /^false$/i.test(v)) return false;
      throw new SQLError(`${table}.${col.name} holds TRUE or FALSE, so ${fmt(v)} cannot go in it`);
    default: return typeof v === 'boolean' ? (v ? 'true' : 'false') : String(v);
  }
}
function likeRe(p) {
  let s = '^';
  for (const ch of String(p)) s += ch === '%' ? '.*' : ch === '_' ? '.' : ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(s + '$', 'is');
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const closest = (w, list) => { let best = null, bd = 3; for (const x of list) { const v = lev(w.toLowerCase(), x.toLowerCase()); if (v < bd) { bd = v; best = x; } } return best; };

/* ---------------- deparser (for plans and column names) ---------------- */
function sql(n) {
  if (!n) return '';
  const w = x => x && x.k === 'bin' ? `(${sql(x)})` : sql(x);
  switch (n.k) {
    case 'lit': return n.v === null ? 'NULL' : typeof n.v === 'string' ? `'${n.v.replace(/'/g, "''")}'` : typeof n.v === 'boolean' ? String(n.v).toUpperCase() : String(n.v);
    case 'col': return n.table ? `${n.table}.${n.name}` : n.name;
    case 'bin': return `${w(n.l)} ${n.op} ${w(n.r)}`;
    case 'neg': return '-' + w(n.e);
    case 'not': return 'NOT ' + w(n.e);
    case 'isnull': return `${w(n.e)} IS ${n.not ? 'NOT ' : ''}NULL`;
    case 'like': return `${w(n.e)} ${n.not ? 'NOT ' : ''}LIKE ${w(n.pat)}`;
    case 'between': return `${w(n.e)} ${n.not ? 'NOT ' : ''}BETWEEN ${w(n.lo)} AND ${w(n.hi)}`;
    case 'in': return `${w(n.e)} ${n.not ? 'NOT ' : ''}IN (${n.list ? n.list.map(sql).join(', ') : 'SELECT …'})`;
    case 'case': return `CASE${n.base ? ' ' + sql(n.base) : ''} ${n.whens.map(([c, r]) => `WHEN ${sql(c)} THEN ${sql(r)}`).join(' ')}${n.els ? ' ELSE ' + sql(n.els) : ''} END`;
    case 'cast': return `CAST(${sql(n.e)} AS ${n.type})`;
    case 'exists': return 'EXISTS (SELECT …)';
    case 'subq': return '(SELECT …)';
    case 'fn': return `${n.name}(${n.star ? '*' : (n.distinct ? 'DISTINCT ' : '') + n.args.map(sql).join(', ')})`;
  }
  return '?';
}
function kids(n) {
  switch (n.k) {
    case 'bin': return [n.l, n.r];
    case 'neg': case 'not': case 'isnull': case 'cast': return [n.e];
    case 'like': return [n.e, n.pat];
    case 'between': return [n.e, n.lo, n.hi];
    case 'in': return n.list ? [n.e, ...n.list] : [n.e];
    case 'case': return [n.base, ...n.whens.flat(), n.els].filter(Boolean);
    case 'fn': return n.args;
    default: return [];
  }
}
const AGG = new Set(['COUNT', 'SUM', 'AVG', 'MIN', 'MAX']);
function collectAggs(n, list, inside) {
  if (!n) return;
  if (n.k === 'fn' && AGG.has(n.name)) {
    if (inside) throw new SQLError(`${n.name}() cannot be used inside another aggregate`, n.pos);
    list.push(n); n.args.forEach(a => collectAggs(a, list, true)); return;
  }
  kids(n).forEach(k => collectAggs(k, list, inside));
}

/* ---------------- scalar functions ---------------- */
const FN = {
  UPPER: [1, 1, a => a === null ? null : String(a).toUpperCase()],
  LOWER: [1, 1, a => a === null ? null : String(a).toLowerCase()],
  LENGTH: [1, 1, a => a === null ? null : String(a).length],
  TRIM: [1, 1, a => a === null ? null : String(a).trim()],
  ROUND: [1, 2, (a, d) => { if (a === null) return null; const p = 10 ** (d == null ? 0 : toNum(d)); return Math.round(toNum(a) * p) / p; }],
  ABS: [1, 1, a => a === null ? null : Math.abs(toNum(a))],
  COALESCE: [1, 99, (...a) => { for (const v of a) if (v !== null) return v; return null; }],
  IFNULL: [2, 2, (a, b) => a === null ? b : a],
  NULLIF: [2, 2, (a, b) => a !== null && b !== null && cmp(a, b) === 0 ? null : a],
  SUBSTR: [2, 3, (s, st, len) => { if (s === null) return null; s = String(s); const b = Math.max(toNum(st) - 1, 0); return len == null ? s.slice(b) : s.substr(b, toNum(len)); }],
  REPLACE: [3, 3, (s, a, b) => s === null ? null : String(s).split(String(a)).join(String(b ?? ''))],
  INSTR: [2, 2, (s, t) => s === null || t === null ? null : String(s).indexOf(String(t)) + 1],
};
FN.SUBSTRING = FN.SUBSTR;
// dates are stored as ISO text ('2026-03-15' or '2026-03-15 14:30'); these read them
function parseDate(v) {
  if (v === null || v === undefined) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(String(v).trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)));
  return d.getUTCMonth() === +m[2] - 1 ? d : null;
}
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const p2 = n => String(n).padStart(2, '0');
FN.STRFTIME = [2, 2, (f, v) => {
  const d = parseDate(v); if (!d || f === null) return null;
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  return String(f).replace(/%([YmdHMSwujaAbB%])/g, (_, c) => ({
    Y: d.getUTCFullYear(), m: p2(d.getUTCMonth() + 1), d: p2(d.getUTCDate()), H: p2(d.getUTCHours()), M: p2(d.getUTCMinutes()), S: p2(d.getUTCSeconds()),
    w: d.getUTCDay(), u: d.getUTCDay() || 7, j: String(Math.floor((d - start) / 864e5) + 1).padStart(3, '0'),
    a: DAYS[d.getUTCDay()].slice(0, 3), A: DAYS[d.getUTCDay()], b: MONTHS[d.getUTCMonth()].slice(0, 3), B: MONTHS[d.getUTCMonth()], '%': '%' })[c]);
}];
FN.DATE = [1, 1, v => { const d = parseDate(v); return d ? d.toISOString().slice(0, 10) : null; }];
FN.YEAR = [1, 1, v => { const d = parseDate(v); return d ? d.getUTCFullYear() : null; }];
FN.MONTH = [1, 1, v => { const d = parseDate(v); return d ? d.getUTCMonth() + 1 : null; }];
FN.DAYNAME = [1, 1, v => { const d = parseDate(v); return d ? DAYS[d.getUTCDay()] : null; }];
FN.DAYS_BETWEEN = [2, 2, (a, b) => { const x = parseDate(a), y = parseDate(b); return x && y ? Math.round((y - x) / 864e5) : null; }];

/* ---------------- name resolution ---------------- */
function resolve(scope, table, name, pos) {
  const tl = table && table.toLowerCase(), nl = name.toLowerCase();
  let depth = 0;
  for (let s = scope; s; s = s.parent, depth++) {
    const hasAlias = tl && s.srcs.some(x => x.alias === tl);
    if (tl && !hasAlias) continue;
    const hits = [];
    s.srcs.forEach((src, i) => { if ((!tl || src.alias === tl) && src.cols.includes(nl)) hits.push(i); });
    if (hits.length > 1) throw new SQLError(`Column "${name}" exists in more than one table here (${hits.map(i => s.srcs[i].display).join(', ')}). Write it as table.${name}`, pos);
    if (hits.length === 1) {
      let x = scope; for (let k = 0; k < depth; k++) { x.correlated = true; if (k > 0) x.deep = true; x = x.parent; }
      if (depth > 0 && scope.refs) scope.refs.push({ depth, idx: hits[0], key: nl });
      return { depth, idx: hits[0], key: nl };
    }
    if (hasAlias) {
      const src = s.srcs.find(x => x.alias === tl); const g = closest(name, src.colNames);
      throw new SQLError(`${src.display} has no column "${name}".${g ? ` Did you mean ${g}?` : ` Its columns are ${src.colNames.join(', ')}`}`, pos);
    }
  }
  if (tl) throw new SQLError(`No table or alias named "${table}" in this query`, pos);
  const all = []; for (let s = scope; s; s = s.parent) s.srcs.forEach(x => all.push(...x.colNames));
  const g = closest(name, all);
  throw new SQLError(`No column named "${name}"${g ? `. Did you mean ${g}?` : ''}`, pos);
}

/* ---------------- expression compiler ---------------- */
function compile(n, scope, db, mode) {
  const c = x => compile(x, scope, db, mode);
  switch (n.k) {
    case 'lit': { const v = n.v; return () => v; }
    case 'col': {
      const { depth, idx, key } = resolve(scope, n.table, n.name, n.pos);
      if (depth === 0) {
        if (mode && mode.group) return g => { const f = g.first; const rec = f && f[idx]; return rec ? (rec[key] ?? null) : null; };
        return row => { const rec = row[idx]; return rec ? (rec[key] ?? null) : null; };
      }
      return (row, env) => { let e = env; for (let i = 1; i < depth; i++) e = e.up; const r = e.row && e.row[idx]; return r ? (r[key] ?? null) : null; };
    }
    case 'bin': {
      const l = c(n.l), r = c(n.r), op = n.op;
      switch (op) {
        case 'AND': return (x, e) => { const a = truth(l(x, e)); if (a === false) return false; const b = truth(r(x, e)); if (b === false) return false; return a === null || b === null ? null : true; };
        case 'OR': return (x, e) => { const a = truth(l(x, e)); if (a === true) return true; const b = truth(r(x, e)); if (b === true) return true; return a === null || b === null ? null : false; };
        case '=': case '<>': case '<': case '<=': case '>': case '>=': {
          const test = { '=': v => v === 0, '<>': v => v !== 0, '<': v => v < 0, '<=': v => v <= 0, '>': v => v > 0, '>=': v => v >= 0 }[op];
          return (x, e) => { const a = l(x, e), b = r(x, e); return a === null || b === null ? null : test(cmp(a, b)); };
        }
        case '||': return (x, e) => { const a = l(x, e), b = r(x, e); return a === null || b === null ? null : String(a) + String(b); };
        default: {
          const f = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => b === 0 ? null : a / b, '%': (a, b) => b === 0 ? null : a % b }[op];
          return (x, e) => { const a = toNum(l(x, e)), b = toNum(r(x, e)); return a === null || b === null ? null : f(a, b); };
        }
      }
    }
    case 'neg': { const f = c(n.e); return (x, e) => { const v = toNum(f(x, e)); return v === null ? null : -v; }; }
    case 'not': { const f = c(n.e); return (x, e) => { const v = truth(f(x, e)); return v === null ? null : !v; }; }
    case 'isnull': { const f = c(n.e), not = n.not; return (x, e) => (f(x, e) === null) !== not; }
    case 'like': {
      const f = c(n.e), p = c(n.pat), not = n.not; let cache = null, cacheKey;
      return (x, e) => {
        const v = f(x, e), pat = p(x, e); if (v === null || pat === null) return null;
        if (pat !== cacheKey) { cacheKey = pat; cache = likeRe(pat); }
        return cache.test(String(v)) !== not;
      };
    }
    case 'between': {
      const f = c(n.e), lo = c(n.lo), hi = c(n.hi), not = n.not;
      return (x, e) => { const v = f(x, e), a = lo(x, e), b = hi(x, e); if (v === null || a === null || b === null) return null; return (cmp(v, a) >= 0 && cmp(v, b) <= 0) !== not; };
    }
    case 'in': {
      const f = c(n.e), not = n.not;
      const vals = n.list ? (() => { const fs = n.list.map(c); return (x, e) => fs.map(g => g(x, e)); })() : subRunner(n.sub, scope, db, mode, true);
      return (x, e) => {
        const v = f(x, e); if (v === null) return null;
        let sawNull = false;
        for (const w of vals(x, e)) { if (w === null) { sawNull = true; continue; } if (cmp(v, w) === 0) return !not; }
        return sawNull ? null : not;
      };
    }
    case 'exists': { const run = subRunner(n.sub, scope, db, mode, false); return (x, e) => run(x, e).length > 0; }
    case 'subq': {
      const run = subRunner(n.sub, scope, db, mode, true);
      return (x, e) => { const v = run(x, e); if (v.length > 1) throw new SQLError('A subquery used as a single value returned more than one row. Add LIMIT 1 or an aggregate'); return v.length ? v[0] : null; };
    }
    case 'case': {
      const base = n.base ? c(n.base) : null, ws = n.whens.map(([a, b]) => [c(a), c(b)]), els = n.els ? c(n.els) : () => null;
      return (x, e) => {
        const bv = base ? base(x, e) : null;
        for (const [a, b] of ws) {
          if (base) { const av = a(x, e); if (bv !== null && av !== null && cmp(bv, av) === 0) return b(x, e); }
          else if (truth(a(x, e)) === true) return b(x, e);
        }
        return els(x, e);
      };
    }
    case 'cast': {
      const f = c(n.e), type = n.type;
      return (x, e) => {
        const v = f(x, e); if (v === null) return null;
        if (type === 'TEXT') return typeof v === 'boolean' ? (v ? 'true' : 'false') : String(v);
        if (type === 'BOOLEAN') return truth(v);
        const num = typeof v === 'boolean' ? +v : Number(v); if (isNaN(num)) return null;
        return type === 'INTEGER' ? Math.trunc(num) : num;
      };
    }
    case 'fn': {
      if (AGG.has(n.name)) {
        if (mode && mode.aggs && mode.aggs.has(n)) { const i = mode.aggs.get(n); return g => g.aggs[i]; }
        throw new SQLError(`${n.name}() is an aggregate, so it cannot be used in WHERE or JOIN conditions. Filter groups with HAVING instead`, n.pos);
      }
      const def = FN[n.name];
      if (!def) { const g = closest(n.name, [...Object.keys(FN), ...AGG]); throw new SQLError(`Unknown function ${n.name}()${g ? `. Did you mean ${g}()?` : ''}`, n.pos); }
      if (n.star || n.args.length < def[0] || n.args.length > def[1]) throw new SQLError(`${n.name}() takes ${def[0] === def[1] ? def[0] : `${def[0]} to ${def[1] === 99 ? 'many' : def[1]}`} argument${def[1] === 1 ? '' : 's'}`, n.pos);
      const fs = n.args.map(c), fn = def[2];
      return (x, e) => fn(...fs.map(g => g(x, e)));
    }
  }
  throw new SQLError('Unsupported expression');
}
function subRunner(subAst, scope, db, mode, oneCol) {
  const p = prepareSelect(subAst, db, scope);
  if (oneCol && p.columns.length !== 1) throw new SQLError(`This subquery must return one column, but it returns ${p.columns.length}`);
  let cache = null; const memo = new Map();
  return (x, e) => {
    if (cache && !p.correlated) return cache;
    const row = mode && mode.group ? (x && x.first) : x;
    // a correlated subquery only depends on the outer columns it names, so cache by their values
    let key = null;
    if (p.correlated && p.memoable) {
      key = JSON.stringify(p.refs.map(r => { const rec = row && row[r.idx]; const v = rec ? rec[r.key] : null; return v === null || v === undefined ? null : hkey(v); }));
      const hit = memo.get(key); if (hit) return hit;
    }
    const rows = p.run({ row, up: e }).rows;
    const out = oneCol ? rows.map(r => r[0]) : rows;
    if (!p.correlated) cache = out; else if (key !== null) memo.set(key, out);
    return out;
  };
}

function aggregate(spec, rows, env) {
  if (spec.star) return rows.length;
  let vals = [];
  for (const r of rows) { const v = spec.arg(r, env); if (v !== null) vals.push(v); }
  if (spec.distinct) { const seen = new Set(); vals = vals.filter(v => { const k = hkey(v); if (seen.has(k)) return false; seen.add(k); return true; }); }
  if (spec.name === 'COUNT') return vals.length;
  if (!vals.length) return null;
  switch (spec.name) {
    case 'SUM': return vals.reduce((s, v) => s + toNum(v), 0);
    case 'AVG': return vals.reduce((s, v) => s + toNum(v), 0) / vals.length;
    case 'MIN': return vals.reduce((m, v) => cmp(v, m) < 0 ? v : m);
    case 'MAX': return vals.reduce((m, v) => cmp(v, m) > 0 ? v : m);
  }
}

/* ---------------- SELECT planner + executor ---------------- */
function splitAnd(e, out) { if (!e) return out; if (e.k === 'bin' && e.op === 'AND') { splitAnd(e.l, out); splitAnd(e.r, out); } else out.push(e); return out; }
const now = () => (global.performance ? performance.now() : Date.now());

function prepareSelect(ast, db, outer) {
  const scope = { srcs: [], parent: outer, correlated: false, deep: false, refs: [] };
  const seen = new Set();
  for (const f of ast.from) {
    let src;
    if (f.sub) { const p = prepareSelect(f.sub, db, null); src = { kind: 'sub', prep: p, cols: p.columns.map(x => x.toLowerCase()), colNames: p.columns }; }
    else { const t = db.table(f.name); src = { kind: 'table', table: t, cols: t.cols.map(x => x.key), colNames: t.cols.map(x => x.name) }; }
    src.alias = f.alias.toLowerCase(); src.display = f.alias; src.join = f.join; src.on = f.on;
    if (seen.has(src.alias)) throw new SQLError(`"${f.alias}" appears twice in FROM. Give one of them an alias, for example ${f.alias} AS b`);
    seen.add(src.alias); scope.srcs.push(src);
  }
  const N = scope.srcs.length;

  // output columns, with * expanded
  const outs = [];
  for (const col of ast.cols) {
    if (col.star) {
      if (!N) throw new SQLError('SELECT * needs a FROM clause');
      const list = col.table ? scope.srcs.filter(s => s.alias === col.table.toLowerCase()) : scope.srcs;
      if (!list.length) throw new SQLError(`No table or alias named "${col.table}" in this query`);
      for (const s of list) s.colNames.forEach(nm => outs.push({ expr: { k: 'col', table: s.display, name: nm }, name: nm }));
    } else outs.push({ expr: col.expr, name: col.alias || (col.expr.k === 'col' ? col.expr.name : sql(col.expr)) });
  }
  const aliasIndex = name => outs.findIndex(o => o.name.toLowerCase() === name.toLowerCase());

  // ORDER BY may name an output column or its position
  const order = ast.orderBy.map(o => {
    const e = o.expr;
    if (e.k === 'lit' && typeof e.v === 'number') {
      if (!Number.isInteger(e.v) || e.v < 1 || e.v > outs.length) throw new SQLError(`ORDER BY ${e.v} is out of range: the result has ${outs.length} column${outs.length === 1 ? '' : 's'}`);
      return { pos: e.v - 1, desc: o.desc };
    }
    if (e.k === 'col' && !e.table) { const i = aliasIndex(e.name); if (i >= 0) return { pos: i, desc: o.desc }; }
    return { expr: e, desc: o.desc };
  });
  // GROUP BY may name an output alias or position
  const groupBy = ast.groupBy.map(e => {
    if (e.k === 'lit' && typeof e.v === 'number') {
      if (!Number.isInteger(e.v) || e.v < 1 || e.v > outs.length) throw new SQLError(`GROUP BY ${e.v} is out of range`);
      return outs[e.v - 1].expr;
    }
    if (e.k === 'col' && !e.table) {
      try { resolve(scope, null, e.name, e.pos); return e; } catch (err) { const i = aliasIndex(e.name); if (i >= 0) return outs[i].expr; throw err; }
    }
    return e;
  });

  const whereAggs = []; collectAggs(ast.where, whereAggs, false);
  if (whereAggs.length) throw new SQLError(`${whereAggs[0].name}() cannot be used in WHERE. Use HAVING to filter on aggregates`, whereAggs[0].pos);
  const aggNodes = [];
  outs.forEach(o => collectAggs(o.expr, aggNodes, false));
  collectAggs(ast.having, aggNodes, false);
  order.forEach(o => o.expr && collectAggs(o.expr, aggNodes, false));
  const grouped = groupBy.length > 0 || aggNodes.length > 0;
  if (ast.having && !grouped) throw new SQLError('HAVING needs GROUP BY or an aggregate such as COUNT()');
  const mode = { group: grouped, aggs: new Map(aggNodes.map((nd, i) => [nd, i])) };
  const aggSpecs = aggNodes.map(nd => {
    if (nd.star && nd.name !== 'COUNT') throw new SQLError(`${nd.name}(*) is not allowed. Only COUNT(*) is`, nd.pos);
    if (!nd.star && nd.args.length !== 1) throw new SQLError(`${nd.name}() takes exactly one argument`, nd.pos);
    return { name: nd.name, star: nd.star, distinct: nd.distinct, arg: nd.star ? null : compile(nd.args[0], scope, db, null) };
  });

  // classify WHERE conjuncts for predicate pushdown
  function info(e) {
    const set = new Set(); let complex = false, outerRef = false;
    const go = x => {
      if (!x) return;
      if (x.k === 'col') { const r = resolve(scope, x.table, x.name, x.pos); if (r.depth > 0) outerRef = true; else set.add(r.idx); return; }
      if (x.k === 'subq' || x.k === 'exists' || (x.k === 'in' && x.sub)) { complex = true; if (x.e) go(x.e); return; }
      kids(x).forEach(go);
    };
    go(e); return { set, complex, outer: outerRef };
  }
  const pushed = scope.srcs.map(() => []), residual = [];
  for (const cj of splitAnd(ast.where, [])) {
    const { set, complex } = info(cj);
    if (!complex && set.size === 1) { const i = [...set][0]; if (scope.srcs[i].join !== 'left') { pushed[i].push(cj); continue; } }
    residual.push(cj);
  }
  // pick an index for each base-table scan
  const idxUse = scope.srcs.map((src, i) => {
    if (src.kind !== 'table') return null;
    for (const cj of pushed[i]) {
      if (cj.k !== 'bin' || cj.op !== '=') continue;
      // one side is a column of this table, the other a constant or a column of an outer query
      const mine = x => x.k === 'col' && (() => { const r = resolve(scope, x.table, x.name, x.pos); return r.depth === 0 && r.idx === i; })();
      const fixed = x => x.k === 'lit' ? x.v !== null : x.k === 'col' && resolve(scope, x.table, x.name, x.pos).depth > 0;
      let colN = null, valN = null;
      if (mine(cj.l) && fixed(cj.r)) { colN = cj.l; valN = cj.r; } else if (mine(cj.r) && fixed(cj.l)) { colN = cj.r; valN = cj.l; }
      if (!colN) continue;
      const key = colN.name.toLowerCase(), ix = src.table.indexes.get(key);
      if (!ix) continue;
      const col = src.table.col(key);
      if (valN.k === 'lit') { try { coerce(valN.v, col, src.table.name); } catch (e) { continue; } }
      return { ix, col, valFn: compile(valN, scope, db, null), valText: valN.k === 'lit' ? null : sql(valN), conj: cj, colName: col.name };
    }
    return null;
  });
  const scanFilters = pushed.map((list, i) => list.filter(cj => !idxUse[i] || cj !== idxUse[i].conj));
  const scanFns = scanFilters.map(list => list.map(cj => compile(cj, scope, db, null)));
  const scanText = scanFilters.map(list => list.map(sql).join(' AND '));

  // joins: find one equality usable as a hash key, keep the rest as residual ON
  const joinSpecs = [];
  for (let i = 1; i < N; i++) {
    const src = scope.srcs[i]; const spec = { kind: src.join, hash: null, on: [] };
    for (const cj of splitAnd(src.on, [])) {
      if (!spec.hash && cj.k === 'bin' && cj.op === '=') {
        const a = info(cj.l), b = info(cj.r);
        const leftOk = s => s.size > 0 && [...s].every(x => x < i), rightOk = s => s.size === 1 && s.has(i);
        if (!a.complex && !b.complex && !a.outer && !b.outer) {
          if (leftOk(a.set) && rightOk(b.set)) { spec.hash = { l: compile(cj.l, scope, db, null), r: compile(cj.r, scope, db, null), text: sql(cj) }; continue; }
          if (leftOk(b.set) && rightOk(a.set)) { spec.hash = { l: compile(cj.r, scope, db, null), r: compile(cj.l, scope, db, null), text: sql(cj) }; continue; }
        }
      }
      spec.on.push(cj);
    }
    spec.onFns = spec.on.map(cj => compile(cj, scope, db, null));
    spec.onText = spec.on.map(sql).join(' AND ');
    joinSpecs.push(spec);
  }
  const whereFns = residual.map(cj => compile(cj, scope, db, null));
  const whereText = residual.map(sql).join(' AND ');
  const groupFns = groupBy.map(e => compile(e, scope, db, null));
  const outFns = outs.map(o => compile(o.expr, scope, db, mode));
  const havingFn = ast.having ? compile(ast.having, scope, db, mode) : null;
  order.forEach(o => { if (o.expr) o.fn = compile(o.expr, scope, db, mode); });
  const empty = { srcs: [], parent: null };
  const limitFn = ast.limit ? compile(ast.limit, empty, db, null) : null;
  const offsetFn = ast.offset ? compile(ast.offset, empty, db, null) : null;
  const columns = outs.map(o => o.name);

  function run(env) {
    let rows, node;
    if (N === 0) { rows = [[]]; node = { op: 'Single row', detail: 'no FROM clause', rows: 1, ms: 0, children: [] }; }
    else {
      const scan = i => {
        const t0 = now(), src = scope.srcs[i]; let recs, op, detail, children = [];
        if (src.kind === 'sub') {
          const r = src.prep.run(null);
          recs = r.rows.map(a => { const o = {}; src.cols.forEach((cc, j) => { o[cc] = a[j]; }); return o; });
          op = 'Subquery scan'; detail = `AS ${src.display}`; children = [r.plan];
        } else if (idxUse[i]) {
          const u = idxUse[i]; const raw = u.valFn([], env); let v = null, ok = raw !== null;
          if (ok) { try { v = coerce(raw, u.col, src.table.name); } catch (e) { ok = false; } }
          recs = ok ? (u.ix.map.get(v) || []) : [];
          op = 'Index lookup'; detail = `${src.table.name}.${u.colName} = ${u.valText ? `${u.valText} (from the outer query)` : fmt(v)} using ${u.ix.name}`;
        } else {
          recs = src.table.rows; op = 'Full table scan';
          detail = src.table.name + (src.alias !== src.table.name.toLowerCase() ? ` AS ${src.display}` : '');
        }
        const preds = scanFns[i], out = [];
        for (const rec of recs) {
          const r = new Array(N); r[i] = rec; let ok = true;
          for (const p of preds) if (truth(p(r, env)) !== true) { ok = false; break; }
          if (ok) out.push(r);
        }
        if (scanText[i]) detail += `, keeping ${scanText[i]}`;
        return [out, { op, detail, rows: out.length, read: recs.length, ms: now() - t0, children }];
      };
      [rows, node] = scan(0);
      for (let i = 1; i < N; i++) {
        const [right, rnode] = scan(i); const spec = joinSpecs[i - 1]; const t0 = now(); const out = []; const left = spec.kind === 'left';
        const pass = r => { for (const f of spec.onFns) if (truth(f(r, env)) !== true) return false; return true; };
        if (spec.hash) {
          const map = new Map();
          for (const r of right) { const k = spec.hash.r(r, env); if (k === null) continue; const key = hkey(k); let a = map.get(key); if (!a) map.set(key, a = []); a.push(r[i]); }
          for (const l of rows) {
            const k = spec.hash.l(l, env); let matched = false;
            if (k !== null) { const a = map.get(hkey(k)); if (a) for (const rec of a) { const cmb = l.slice(); cmb[i] = rec; if (pass(cmb)) { out.push(cmb); matched = true; } } }
            if (left && !matched) out.push(l.slice());
          }
        } else {
          for (const l of rows) {
            let matched = false;
            for (const rr of right) { const cmb = l.slice(); cmb[i] = rr[i]; if (pass(cmb)) { out.push(cmb); matched = true; } }
            if (left && !matched) out.push(l.slice());
          }
        }
        const op = spec.hash ? (left ? 'Hash left join' : 'Hash join') : (!spec.onFns.length ? 'Cross join' : left ? 'Nested loop left join' : 'Nested loop join');
        node = { op, detail: [spec.hash && spec.hash.text, spec.onText].filter(Boolean).join(' AND '), rows: out.length, ms: now() - t0, children: [node, rnode] };
        rows = out;
      }
    }
    if (whereFns.length) {
      const t0 = now();
      rows = rows.filter(r => { for (const f of whereFns) if (truth(f(r, env)) !== true) return false; return true; });
      node = { op: 'Filter', detail: whereText, rows: rows.length, ms: now() - t0, children: [node] };
    }
    let srcRows = rows;
    if (grouped) {
      const t0 = now(); const groups = new Map();
      if (groupFns.length) {
        for (const r of rows) { const key = JSON.stringify(groupFns.map(f => { const v = f(r, env); return v === null ? null : hkey(v); })); let g = groups.get(key); if (!g) groups.set(key, g = { first: r, rows: [] }); g.rows.push(r); }
      } else groups.set('', { first: rows[0] || null, rows });
      let gs = [...groups.values()];
      for (const g of gs) g.aggs = aggSpecs.map(s => aggregate(s, g.rows, env));
      node = { op: groupFns.length ? 'Hash aggregate' : 'Aggregate', detail: groupFns.length ? `group by ${groupBy.map(sql).join(', ')}` : 'all rows into one group', rows: gs.length, ms: now() - t0, children: [node] };
      if (havingFn) { const t1 = now(); gs = gs.filter(g => truth(havingFn(g, env)) === true); node = { op: 'Filter groups', detail: sql(ast.having), rows: gs.length, ms: now() - t1, children: [node] }; }
      srcRows = gs;
    }
    let t0 = now();
    let items = srcRows.map(s => ({ s, out: outFns.map(f => f(s, env)) }));
    node = { op: 'Project', detail: columns.join(', '), rows: items.length, ms: now() - t0, children: [node] };
    if (ast.distinct) {
      t0 = now(); const seen = new Set();
      items = items.filter(it => { const k = JSON.stringify(it.out.map(v => v === null ? null : hkey(v))); if (seen.has(k)) return false; seen.add(k); return true; });
      node = { op: 'Distinct', detail: '', rows: items.length, ms: now() - t0, children: [node] };
    }
    if (order.length) {
      t0 = now();
      const keyed = items.map(it => ({ it, k: order.map(o => o.pos != null ? it.out[o.pos] : o.fn(it.s, env)) }));
      keyed.sort((a, b) => { for (let j = 0; j < order.length; j++) { const d = cmpNull(a.k[j], b.k[j]); if (d) return order[j].desc ? -d : d; } return 0; });
      items = keyed.map(x => x.it);
      node = { op: 'Sort', detail: ast.orderBy.map(o => sql(o.expr) + (o.desc ? ' DESC' : '')).join(', '), rows: items.length, ms: now() - t0, children: [node] };
    }
    if (limitFn) {
      const lim = toNum(limitFn([], null)), off = offsetFn ? toNum(offsetFn([], null)) : 0;
      if (lim === null || lim < 0 || off < 0) throw new SQLError('LIMIT and OFFSET must be zero or more');
      items = items.slice(off, off + lim);
      node = { op: 'Limit', detail: `${lim}${off ? ` offset ${off}` : ''}`, rows: items.length, ms: 0, children: [node] };
    }
    return { rows: items.map(i => i.out), plan: node };
  }
  return { columns, run, get correlated() { return scope.correlated; }, get memoable() { return !scope.deep && scope.refs.every(r => r.depth === 1); }, refs: scope.refs };
}

/* ---------------- storage ---------------- */
class Table {
  constructor(name, cols) {
    this.name = name;
    this.cols = cols.map(c => Object.assign({}, c, { key: c.name.toLowerCase() }));
    const dup = this.cols.find((c, i) => this.cols.findIndex(d => d.key === c.key) !== i);
    if (dup) throw new SQLError(`Column "${dup.name}" is declared twice`);
    if (this.cols.filter(c => c.pk).length > 1) throw new SQLError('A table can have only one PRIMARY KEY column');
    this.rows = []; this.indexes = new Map(); this.seq = 0;
    for (const c of this.cols) if (c.pk || c.unique) this.addIndex(`${name}_${c.key}_${c.pk ? 'pkey' : 'key'}`, c.key, true, true);
  }
  col(k) { return this.cols.find(c => c.key === k); }
  addIndex(name, key, unique, auto) {
    const ix = { name, key, unique, auto, map: new Map() };
    for (const r of this.rows) this.ixAdd(ix, r);
    this.indexes.set(key, ix); return ix;
  }
  ixAdd(ix, r) {
    const v = r[ix.key]; if (v === null || v === undefined) return;
    let a = ix.map.get(v);
    if (!a) { a = []; ix.map.set(v, a); }
    else if (ix.unique) throw new SQLError(`${this.name}.${this.col(ix.key).name} must be unique, and ${fmt(v)} is already there`);
    a.push(r);
  }
  rebuild() { this.seq = 0; for (const ix of this.indexes.values()) { ix.map = new Map(); for (const r of this.rows) this.ixAdd(ix, r); } this.trackSeq(this.rows); }
  trackSeq(rows) { const pk = this.cols.find(c => c.pk && c.type === 'INTEGER'); if (pk) for (const r of rows) if (typeof r[pk.key] === 'number' && r[pk.key] > this.seq) this.seq = r[pk.key]; }
  makeRecord(cols, vals) {
    const rec = {};
    for (const c of this.cols) rec[c.key] = c.def !== null && c.def !== undefined ? c.def : null;
    cols.forEach((c, j) => { rec[c.key] = vals[j]; });
    for (const c of this.cols) {
      rec[c.key] = coerce(rec[c.key], c, this.name);
      if (rec[c.key] === null && c.pk && c.type === 'INTEGER') rec[c.key] = ++this.seq;
      if (rec[c.key] === null && c.notnull) throw new SQLError(`${this.name}.${c.name} cannot be NULL`);
    }
    return rec;
  }
  insertMany(recs) {
    const before = this.rows.length, seq = this.seq;
    try {
      for (const r of recs) {
        for (const ix of this.indexes.values()) if (ix.unique) { const v = r[ix.key]; if (v !== null && ix.map.has(v)) throw new SQLError(`${this.name}.${this.col(ix.key).name} must be unique, and ${fmt(v)} is already there`); }
        this.rows.push(r);
        for (const ix of this.indexes.values()) this.ixAdd(ix, r);
      }
      this.trackSeq(recs);
    } catch (e) { this.rows.length = before; this.rebuild(); this.seq = Math.max(seq, this.seq); throw e; }
  }
}

class Database {
  constructor() { this.tables = new Map(); this.snapshot = null; this.pending = null; this.log = []; this.onchange = null; }
  table(name) {
    const t = this.tables.get(String(name).toLowerCase());
    if (!t) { const g = closest(name, [...this.tables.values()].map(x => x.name)); throw new SQLError(`No table named "${name}"${g ? `. Did you mean ${g}?` : ''}`); }
    return t;
  }
  get inTransaction() { return !!this.snapshot; }
  exec(src) {
    const stmts = new Parser(src).statements(); const results = [];
    for (const s of stmts) { const t0 = now(); const r = this.run(s); r.ms = now() - t0; r.sql = s.text; results.push(r); }
    return results;
  }
  query(src) { const r = this.exec(src); const last = r[r.length - 1]; return last && last.rows ? last.rows : []; }
  record(text) {
    if (this.snapshot) this.pending.push(text); else this.log.push(text);
    if (this.onchange) this.onchange();
  }
  bulkLoad(name, objects) {
    const t = this.table(name);
    t.insertMany(objects.map(o => t.makeRecord(t.cols, t.cols.map(c => o[c.name] ?? o[c.key] ?? null))));
  }
  run(s) {
    const ok = (message, changes = 0) => ({ type: 'ok', message, changes });
    switch (s.type) {
      case 'select': { const p = prepareSelect(s, this, null); const r = p.run(null); return { type: 'rows', columns: p.columns, rows: r.rows, plan: r.plan }; }
      case 'explain': { const p = prepareSelect(s.stmt, this, null); const r = p.run(null); return { type: 'plan', columns: p.columns, rows: r.rows, plan: r.plan }; }
      case 'insert': {
        const t = this.table(s.table);
        const cols = s.cols ? s.cols.map(c => { const col = t.col(c.toLowerCase()); if (!col) throw new SQLError(`${t.name} has no column "${c}"`); return col; }) : t.cols;
        let rows;
        if (s.select) {
          const p = prepareSelect(s.select, this, null);
          if (p.columns.length !== cols.length) throw new SQLError(`The SELECT returns ${p.columns.length} columns but ${cols.length} are being filled`);
          rows = p.run(null).rows;
        } else {
          const empty = { srcs: [], parent: null };
          rows = s.rows.map(r => { if (r.length !== cols.length) throw new SQLError(`${cols.length} column${cols.length === 1 ? '' : 's'} named but ${r.length} value${r.length === 1 ? '' : 's'} given`); return r.map(e => compile(e, empty, this, null)([], null)); });
        }
        const seq = t.seq;
        let recs; try { recs = rows.map(v => t.makeRecord(cols, v)); } catch (e) { t.seq = seq; throw e; }
        t.insertMany(recs); this.record(s.text);
        return ok(`Inserted ${recs.length} row${recs.length === 1 ? '' : 's'} into ${t.name}`, recs.length);
      }
      case 'update': {
        const t = this.table(s.table), sc = this.singleScope(t);
        const w = s.where ? compile(s.where, sc, this, null) : null;
        const sets = s.sets.map(([c, e]) => { const col = t.col(c.toLowerCase()); if (!col) throw new SQLError(`${t.name} has no column "${c}"`); return [col, compile(e, sc, this, null)]; });
        const old = t.rows; let n = 0;
        const next = old.map(rec => {
          const r = [rec]; if (w && truth(w(r, null)) !== true) return rec; n++;
          const nr = Object.assign({}, rec);
          for (const [col, f] of sets) { const v = coerce(f(r, null), col, t.name); if (v === null && col.notnull) throw new SQLError(`${t.name}.${col.name} cannot be NULL`); nr[col.key] = v; }
          return nr;
        });
        t.rows = next; try { t.rebuild(); } catch (e) { t.rows = old; t.rebuild(); throw e; }
        this.record(s.text); return ok(`Updated ${n} row${n === 1 ? '' : 's'} in ${t.name}`, n);
      }
      case 'delete': {
        const t = this.table(s.table), sc = this.singleScope(t);
        const w = s.where ? compile(s.where, sc, this, null) : null;
        const before = t.rows.length;
        t.rows = w ? t.rows.filter(rec => truth(w([rec], null)) !== true) : [];
        t.rebuild(); const n = before - t.rows.length;
        this.record(s.text); return ok(`Deleted ${n} row${n === 1 ? '' : 's'} from ${t.name}`, n);
      }
      case 'createTable': {
        const key = s.name.toLowerCase();
        if (this.tables.has(key)) { if (s.ifNot) return ok(`${s.name} already exists, nothing changed`); throw new SQLError(`A table named ${s.name} already exists`); }
        const cols = s.cols.map(c => Object.assign({}, c, { def: c.def ? compile(c.def, { srcs: [], parent: null }, this, null)([], null) : null }));
        this.tables.set(key, new Table(s.name, cols)); this.record(s.text);
        return ok(`Created table ${s.name}`);
      }
      case 'dropTable': {
        const key = s.name.toLowerCase();
        if (!this.tables.has(key)) { if (s.ifEx) return ok(`${s.name} does not exist, nothing changed`); this.table(s.name); }
        this.tables.delete(key); this.record(s.text); return ok(`Dropped table ${s.name}`);
      }
      case 'createIndex': {
        const t = this.table(s.table), key = s.col.toLowerCase();
        if (!t.col(key)) throw new SQLError(`${t.name} has no column "${s.col}"`);
        for (const tb of this.tables.values()) for (const ix of tb.indexes.values()) if (ix.name.toLowerCase() === s.name.toLowerCase()) throw new SQLError(`An index named ${s.name} already exists`);
        if (t.indexes.has(key)) throw new SQLError(`${t.name}.${t.col(key).name} already has an index (${t.indexes.get(key).name})`);
        try { t.addIndex(s.name, key, s.unique, false); } catch (e) { t.indexes.delete(key); throw e; }
        this.record(s.text); return ok(`Created index ${s.name} on ${t.name}(${t.col(key).name})`);
      }
      case 'dropIndex': {
        for (const t of this.tables.values()) for (const [k, ix] of t.indexes) if (ix.name.toLowerCase() === s.name.toLowerCase()) {
          if (ix.auto) throw new SQLError(`${ix.name} enforces a PRIMARY KEY or UNIQUE rule and cannot be dropped`);
          t.indexes.delete(k); this.record(s.text); return ok(`Dropped index ${ix.name}`);
        }
        throw new SQLError(`No index named ${s.name}`);
      }
      case 'begin': {
        if (this.snapshot) throw new SQLError('A transaction is already open. COMMIT or ROLLBACK it first');
        this.snapshot = [...this.tables].map(([k, t]) => [k, t, t.rows.slice(), [...t.indexes.values()].map(ix => ({ name: ix.name, key: ix.key, unique: ix.unique, auto: ix.auto })), t.seq]);
        this.pending = []; return ok('Transaction started. Changes stay private until COMMIT');
      }
      case 'commit': {
        if (!this.snapshot) throw new SQLError('There is no open transaction to COMMIT');
        const p = this.pending; this.snapshot = null; this.pending = null; this.log.push(...p);
        if (this.onchange) this.onchange();
        return ok(`Committed ${p.length} change${p.length === 1 ? '' : 's'}`);
      }
      case 'rollback': {
        if (!this.snapshot) throw new SQLError('There is no open transaction to ROLLBACK');
        this.tables = new Map(this.snapshot.map(([k, t, rows, ixs, seq]) => {
          t.rows = rows; t.indexes = new Map(ixs.map(d => [d.key, Object.assign({}, d, { map: new Map() })])); t.rebuild(); t.seq = Math.max(seq, t.seq); return [k, t];
        }));
        const n = this.pending.length; this.snapshot = null; this.pending = null;
        return ok(`Rolled back ${n} change${n === 1 ? '' : 's'}`);
      }
    }
    throw new SQLError('Unsupported statement');
  }
  singleScope(t) { return { srcs: [{ alias: t.name.toLowerCase(), display: t.name, cols: t.cols.map(c => c.key), colNames: t.cols.map(c => c.name) }], parent: null }; }
}

const api = { Database, SQLError, Parser, lex, sql };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else global.Sijill = api;
})(typeof window !== 'undefined' ? window : globalThis);
