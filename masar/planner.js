/* Masar planning engine. Pure functions, no page code, so tests.html can check it on its own.

   A degree is a set of courses in requirement groups. Each course has credits, the seasons it is offered in,
   and a prerequisite rule such as "MIS 220 and (STA 201 or MTH 210) and 60 credits".
   The planner places every course the student still needs into future semesters:
   - a course only goes in a semester after all of its prerequisites are passed,
   - only in a season it is offered,
   - never above the credit limit for that semester,
   and it tries to finish as early as possible. A lower bound proves when no plan can finish earlier. */
(function (root) {
'use strict';

const SEASONS = ['Fall', 'Spring', 'Summer'];
const MAX_TERMS = 30;           // ten years of semesters; anything beyond is treated as "cannot be planned"
const GRADE_POINTS = { 'A': 4, 'A-': 3.7, 'B+': 3.3, 'B': 3, 'B-': 2.7, 'C+': 2.3, 'C': 2, 'C-': 1.7, 'D+': 1.3, 'D': 1, 'F': 0 };

const normCode = s => String(s || '').trim().toUpperCase().replace(/\s+/g, ' ').replace(/^([A-Z]+)\s*-?\s*(\d)/, '$1 $2');

// a course code is letters and a number (MIS 220, CS 110L) or a number alone, as many UAE universities use (0401220)
const isCode = code => /^([A-Z]{1,6} \d{2,4}[A-Z]?|\d{5,8})$/.test(code);

/* ---------- prerequisite rules ---------- */

function tokenize(src) {
  const s = String(src || ''), toks = [];
  const re = /\s*(?:(\()|(\))|(\band\b|&|,|\+)|(\bor\b|\/|\|)|(\d+)\s*(?:credit hours|credits?|cr|ch)\b|([A-Za-z]{1,6})\s*-?\s*(\d{2,4}[A-Za-z]?)\b|(\d{5,8})\b)/iy;
  let i = 0;
  while (i < s.length) {
    if (/^\s*$/.test(s.slice(i))) break;
    re.lastIndex = i;
    const m = re.exec(s);
    if (!m) throw new Error(`has something that isn't a course code: "${s.slice(i).trim().slice(0, 24)}"`);
    i = re.lastIndex;
    if (m[1]) toks.push({ t: '(' });
    else if (m[2]) toks.push({ t: ')' });
    else if (m[3]) toks.push({ t: 'and' });
    else if (m[4]) toks.push({ t: 'or' });
    else if (m[5]) toks.push({ t: 'credits', n: +m[5] });
    else if (m[8]) toks.push({ t: 'code', v: m[8] });
    else toks.push({ t: 'code', v: m[6].toUpperCase() + ' ' + m[7].toUpperCase() });
  }
  return toks;
}

// "and" binds tighter than "or", as in everyday writing: "A and B or C" means "(A and B) or C".
function parsePrereq(src) {
  const toks = tokenize(src);
  if (!toks.length) return null;
  let p = 0;
  const peek = () => toks[p];
  const expr = () => {
    const items = [term()];
    while (peek() && peek().t === 'or') { p++; items.push(term()); }
    return items.length > 1 ? { op: 'or', items } : items[0];
  };
  const term = () => {
    const items = [factor()];
    while (peek() && (peek().t === 'and' || peek().t === 'code' || peek().t === '(' || peek().t === 'credits')) {
      if (peek().t === 'and') p++;          // two codes side by side also mean "and"
      items.push(factor());
    }
    return items.length > 1 ? { op: 'and', items } : items[0];
  };
  const factor = () => {
    const k = toks[p++];
    if (!k) throw new Error('ends too early');
    if (k.t === '(') {
      const e = expr();
      if (!peek() || peek().t !== ')') throw new Error('opens a bracket that is never closed');
      p++;
      return e;
    }
    if (k.t === 'code') return { code: k.v };
    if (k.t === 'credits') return { credits: k.n };
    throw new Error(k.t === ')' ? 'closes a bracket that was never opened' : `has "${k.t}" without a course on both sides`);
  };
  const e = expr();
  if (p < toks.length) throw new Error(toks[p].t === ')' ? 'closes a bracket that was never opened' : 'has something extra at the end');
  return e;
}

function codesIn(node, out = []) {
  if (!node) return out;
  if (node.code) out.push(node.code);
  else if (node.items) node.items.forEach(n => codesIn(n, out));
  return out;
}
function creditsIn(node, out = []) {
  if (!node) return out;
  if (node.credits) out.push(node.credits);
  else if (node.items) node.items.forEach(n => creditsIn(n, out));
  return out;
}
function satisfied(node, done, credits) {
  if (!node) return true;
  if (node.code) return done.has(node.code);
  if (node.credits) return credits >= node.credits;
  return node.op === 'and' ? node.items.every(n => satisfied(n, done, credits)) : node.items.some(n => satisfied(n, done, credits));
}
function prereqText(node, top = true) {
  if (!node) return '';
  if (node.code) return node.code;
  if (node.credits) return node.credits + ' credits';
  const s = node.items.map(n => prereqText(n, false)).join(node.op === 'and' ? ' and ' : ' or ');
  return top || node.op === 'and' ? s : '(' + s + ')';
}

/* ---------- semesters ---------- */

function termAt(start, i) {
  let s = SEASONS.indexOf(start.season), y = +start.year;
  if (s < 0) s = 0;
  for (let k = 0; k < i; k++) { s = (s + 1) % 3; if (SEASONS[s] === 'Spring') y++; }
  return { i, season: SEASONS[s], year: y, label: SEASONS[s] + ' ' + y };
}

/* ---------- degree ---------- */

function loadProgramme(raw) {
  const errors = [], courses = new Map(), groups = [];
  const groupIds = new Set();
  (raw.groups || []).forEach((g, gi) => {
    const id = String(g.id || 'g' + gi);
    groupIds.add(id);
    groups.push({ id, name: g.name || id, type: ['all', 'pick', 'free'].includes(g.type) ? g.type : 'all', credits: +g.credits || 0, index: gi, courses: [] });
  });
  for (const c of raw.courses || []) {
    const code = normCode(c.code);
    if (!isCode(code)) { errors.push(`"${c.code}" is not a course code like MIS 220 or 0401220`); continue; }
    if (courses.has(code)) { errors.push(`${code} is listed twice`); continue; }
    let pre = null;
    try { pre = parsePrereq(c.pre); } catch (e) { errors.push(`${code}: the prerequisite ${e.message}`); }
    const offered = (Array.isArray(c.offered) && c.offered.length ? c.offered : SEASONS).filter(s => SEASONS.includes(s));
    const group = groupIds.has(String(c.group)) ? String(c.group) : null;
    if (!group && groups.length) errors.push(`${code} is not in any requirement group`);
    courses.set(code, { code, name: c.name || code, cr: Math.max(0, +c.cr || 0) || 3, group, preText: c.pre || '', pre, offered: new Set(offered.length ? offered : SEASONS) });
  }
  for (const c of courses.values()) {
    for (const k of codesIn(c.pre)) if (!courses.has(k)) errors.push(`${c.code} needs ${k}, which is not in the degree`);
    if (c.group) groups.find(g => g.id === c.group).courses.push(c.code);
  }
  // prerequisite loops make a course impossible to take
  const state = new Map();
  const visit = (code, path) => {
    if (state.get(code) === 2) return;
    if (state.get(code) === 1) {
      const loop = path.slice(path.indexOf(code)).concat(code);
      errors.push(`prerequisites go in a circle: ${loop.join(' → ')}`);
      return;
    }
    state.set(code, 1);
    for (const k of codesIn(courses.get(code).pre)) if (courses.has(k)) visit(k, path.concat(code));
    state.set(code, 2);
  };
  for (const code of courses.keys()) visit(code, []);
  for (const g of groups) {
    if (g.type === 'all') g.credits = g.courses.reduce((s, k) => s + courses.get(k).cr, 0);
    if (g.type === 'pick') {
      const pool = g.courses.reduce((s, k) => s + courses.get(k).cr, 0);
      if (pool < g.credits) errors.push(`${g.name} needs ${g.credits} credits but its courses only add up to ${pool}`);
    }
  }
  const sumGroups = groups.reduce((s, g) => s + g.credits, 0);
  const totalCredits = +raw.totalCredits || sumGroups;
  if (totalCredits > sumGroups) errors.push(`the groups add up to ${sumGroups} credits, less than the ${totalCredits} needed to graduate`);
  return { name: raw.name || 'My degree', totalCredits, groups, courses, errors };
}

/* ---------- a student's position in the degree ---------- */

/* student = { start:{season,year}, grades:{code: 'A'..'F' | 'P' | 'IP'}, picks:{code:true} }
   settings = { cap: credits in Fall/Spring, summer: credits in Summer (0 = no summers) } */
function prepare(prog, student, settings) {
  const passed = new Set(), failed = new Set(), inprog = new Set();
  for (const [k, g] of Object.entries(student.grades || {})) {
    if (!prog.courses.has(k) || !g) continue;
    if (g === 'F') failed.add(k); else if (g === 'IP') inprog.add(k); else passed.add(k);
  }
  const done = new Set([...passed, ...inprog]);
  const cr = k => (prog.courses.get(k) || extra.get(k)).cr;
  const extra = new Map();
  // courses taken that are not in the study plan count as free electives
  const outside = (student.outside || []).filter(o => o && o.code && !prog.courses.has(o.code) && o.grade && o.grade !== 'F');
  const outsideCr = { done: 0, ip: 0 };
  for (const o of outside) outsideCr[o.grade === 'IP' ? 'ip' : 'done'] += Math.max(0, +o.cr || 0);
  // credits a student says they've earned in a group without naming the courses ("I've done all my free electives")
  const groupDone = {};
  for (const g of prog.groups) if (g.type !== 'all') groupDone[g.id] = Math.max(0, Math.min(g.credits, +((student.groupDone || {})[g.id]) || 0));
  const doneCredits = [...done].reduce((s, k) => s + cr(k), 0) + outsideCr.done + outsideCr.ip + Object.values(groupDone).reduce((a, b) => a + b, 0);
  const terms = Array.from({ length: MAX_TERMS }, (_, i) => termAt(student.start, i));
  const capOf = t => t.season === 'Summer' ? Math.max(0, +settings.summer || 0) : Math.max(0, +settings.cap || 0);
  terms.forEach(t => { t.cap = capOf(t); });
  const ctx = { prog, student, settings, passed, failed, inprog, done, doneCredits, terms, extra, get: k => prog.courses.get(k) || extra.get(k), required: [], groupInfo: [] };

  const early = earliestAll(ctx, new Set(), null);   // for choosing electives that can be taken soonest
  let overflow = 0;
  const assigned = new Set();
  for (const g of prog.groups) {
    const info = { group: g, doneCr: 0, ipCr: 0, planned: [], need: 0 };
    const gc = g.courses;
    if (g.type === 'all') {
      for (const k of gc) {
        assigned.add(k);
        if (passed.has(k)) info.doneCr += cr(k); else if (inprog.has(k)) info.ipCr += cr(k); else info.planned.push(k);
      }
    } else if (g.type === 'pick') {
      let have = groupDone[g.id];
      info.doneCr += groupDone[g.id];
      for (const k of gc) if (done.has(k)) { assigned.add(k); have += cr(k); if (passed.has(k)) info.doneCr += cr(k); else info.ipCr += cr(k); }
      if (have > g.credits) overflow += have - g.credits;
      let need = g.credits - have;
      const pool = gc.filter(k => !done.has(k)).sort((a, b) =>
        (student.picks && student.picks[b] ? 1 : 0) - (student.picks && student.picks[a] ? 1 : 0) ||
        early.get(a) - early.get(b) || cr(b) - cr(a) || a.localeCompare(b));
      for (const k of pool) { if (need <= 0) break; if (early.get(k) === Infinity) continue; info.planned.push(k); assigned.add(k); need -= cr(k); }
      info.need = Math.max(0, need);
    }
    ctx.groupInfo.push(info);
  }
  // free electives take courses outside every other group, extra elective credits, then empty slots
  const freeG = prog.groups.filter(g => g.type === 'free');
  for (const g of freeG) {
    const info = ctx.groupInfo.find(x => x.group === g);
    info.overflowCr = overflow;          // extra credits from other elective groups count here
    let have = overflow + outsideCr.done + outsideCr.ip + groupDone[g.id]; overflow = 0;
    info.doneCr += groupDone[g.id];
    info.doneCr += outsideCr.done; info.ipCr += outsideCr.ip; outsideCr.done = outsideCr.ip = 0;
    for (const k of done) if (!assigned.has(k)) { assigned.add(k); have += cr(k); if (passed.has(k)) info.doneCr += cr(k); else info.ipCr += cr(k); }
    let need = g.credits - have, n = 1;
    while (need > 0) {
      const c = Math.min(3, need), code = 'FREE ' + (n++);
      extra.set(code, { code, name: 'Free elective', cr: c, group: g.id, pre: null, preText: '', offered: new Set(SEASONS), free: true });
      info.planned.push(code);
      need -= c;
    }
  }
  ctx.required = ctx.groupInfo.flatMap(i => i.planned);
  return ctx;
}

/* Earliest semester each course could be taken if there were no credit limit:
   after its prerequisites, in a season it is offered, and once enough credits could have been earned. */
function earliestAll(ctx, closed, startState) {
  const { terms } = ctx;
  const from = startState ? startState.from : 0;
  const done = startState ? startState.done : ctx.done;
  const credits0 = startState ? startState.credits : ctx.doneCredits;
  const capAt = i => (closed.has(i) ? 0 : terms[i].cap);
  const creditTerm = n => {           // first semester that can start with n credits already earned
    let c = credits0;
    for (let i = from; i < MAX_TERMS; i++) { if (c >= n) return i; c += capAt(i); }
    return Infinity;
  };
  const memo = new Map(), busy = new Set();
  const why = new Map();                // which prerequisite decides the date, to explain the longest chain
  const evalNode = node => {
    if (!node) return { t: from, by: null };
    if (node.code) {
      if (done.has(node.code)) return { t: from, by: null };
      if (!ctx.get(node.code)) return { t: Infinity, by: node.code };
      return { t: e(node.code) + 1, by: node.code };
    }
    if (node.credits) return { t: creditTerm(node.credits), by: { credits: node.credits } };
    const parts = node.items.map(evalNode);
    return parts.reduce((a, b) => (node.op === 'and' ? (b.t > a.t ? b : a) : (b.t < a.t ? b : a)));
  };
  const e = code => {
    if (memo.has(code)) return memo.get(code);
    if (busy.has(code)) return Infinity;
    busy.add(code);
    const c = ctx.get(code);
    const r = evalNode(c.pre);
    let t = r.t;
    while (t < MAX_TERMS && !(c.offered.has(terms[t].season) && capAt(t) >= c.cr)) t++;
    if (t >= MAX_TERMS) t = Infinity;
    busy.delete(code); memo.set(code, t); why.set(code, r.by);
    return t;
  };
  const all = new Map();
  for (const k of ctx.prog.courses.keys()) all.set(k, e(k));
  for (const k of ctx.extra.keys()) all.set(k, e(k));
  all.why = why;
  return all;
}

/* ---------- the planner ---------- */

function mulberry(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

/* Priority: courses at the head of a long chain go first, then courses that unlock many others,
   then courses offered only once a year. Restarts shuffle close calls a little and keep the best plan. */
function priorities(ctx, left) {
  const kids = new Map([...left].map(k => [k, []]));
  for (const d of left) for (const p of codesIn(ctx.get(d).pre)) if (kids.has(p)) kids.get(p).push(d);
  const tail = new Map(), desc = new Map();
  const T = k => { if (tail.has(k)) return tail.get(k); tail.set(k, 1); const v = 1 + Math.max(0, ...kids.get(k).map(T)); tail.set(k, v); return v; };
  const D = k => { if (desc.has(k)) return desc.get(k); const s = new Set(); const walk = x => kids.get(x).forEach(y => { if (!s.has(y)) { s.add(y); walk(y); } }); walk(k); desc.set(k, s.size); return s.size; };
  const base = new Map();
  for (const k of left) {
    const c = ctx.get(k);
    const standing = Math.max(0, ...creditsIn(c.pre));
    base.set(k, T(k) * 1000 + D(k) * 12 + (3 - c.offered.size) * 60 - standing * 0.5 + (c.free ? -400 : 0));
  }
  return base;
}

function runOnce(ctx, s, key) {
  const done = new Set(s.done), left = new Set(s.left), out = [];
  let credits = s.credits, last = s.from - 1;
  for (let i = s.from; i < MAX_TERMS && left.size; i++) {
    const t = ctx.terms[i];
    let cap = s.closed.has(i) ? 0 : t.cap;
    if (s.capOverride && t.season !== 'Summer') cap = Math.min(cap, s.capOverride);
    const avail = [...left].filter(k => { const c = ctx.get(k); return c.offered.has(t.season) && c.cr <= cap && satisfied(c.pre, done, credits); });
    avail.sort((a, b) => key.get(b) - key.get(a) || (a < b ? -1 : 1));
    let load = 0;
    let pick = [];
    if (s.pack) {
      // fill the semester as close to the limit as possible, then by priority (small knapsack over credits)
      const best = new Map([[0, { sum: 0, set: [] }]]);
      for (const k of avail) {
        const c = ctx.get(k).cr, v = key.get(k);
        for (const [w, b] of [...best].sort((a, z) => z[0] - a[0])) {
          if (w + c > cap) continue;
          const cur = best.get(w + c);
          if (!cur || b.sum + v > cur.sum) best.set(w + c, { sum: b.sum + v, set: b.set.concat(k) });
        }
      }
      load = Math.max(...best.keys());
      pick = best.get(load).set;
    } else {
      for (const k of avail) { const c = ctx.get(k).cr; if (load + c <= cap) { pick.push(k); load += c; } }
    }
    for (const k of pick) { done.add(k); left.delete(k); }
    credits += load;
    out.push({ i, courses: pick, credits: load, closed: cap === 0 });
    if (pick.length) last = i;
  }
  return { terms: out.filter(t => t.i <= last), grad: last, unplaced: [...left], from: s.from };
}

function score(p, ctx) {
  let summers = 0, imb = 0;
  const reg = p.terms.filter(t => ctx.terms[t.i].season !== 'Summer' && t.credits > 0);
  const mean = reg.reduce((s, t) => s + t.credits, 0) / (reg.length || 1);
  for (const t of p.terms) if (ctx.terms[t.i].season === 'Summer' && t.credits) summers++;
  for (const t of reg) imb += (t.credits - mean) ** 2;
  return [p.unplaced.length, p.grad, summers, imb];
}
const better = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };

function plan(ctx, opts = {}) {
  const s = {
    from: opts.from || 0,
    done: opts.done || ctx.done,
    credits: opts.credits != null ? opts.credits : ctx.doneCredits,
    left: opts.left || ctx.required,
    closed: opts.closed || new Set(),
    capOverride: opts.capOverride || 0,
  };
  const early = earliestAll(ctx, s.closed, s);
  const never = s.left.filter(k => early.get(k) === Infinity);
  s.left = s.left.filter(k => early.get(k) !== Infinity);
  const base = priorities(ctx, s.left);
  const rnd = mulberry(opts.seed || 7);
  const restarts = opts.restarts == null ? 40 : opts.restarts;
  let best = null, bestScore = null;
  for (let r = 0; r <= restarts; r++) {
    const key = new Map();
    const spread = r === 0 ? 0 : r < restarts / 2 ? 500 : 1600;
    for (const [k, v] of base) key.set(k, v + rnd() * spread);
    const p = runOnce(ctx, r % 2 ? { ...s, pack: true } : s, key);
    const sc = score(p, ctx);
    if (!best || better(sc, bestScore)) { best = p; bestScore = sc; }
  }
  // Deadline pass: aim at a graduation semester D, work out the latest semester each course can wait until
  // and still make D, and take the courses with the least room to slip first. Try D from the lower bound up.
  const lb = lowerBound(ctx, s.closed, s).term;
  for (let D = lb; D < best.grad; D++) {
    const late = latestStarts(ctx, s, D);
    for (let r = 0; r <= 9; r++) {
      const key = new Map();
      for (const [k, v] of base) key.set(k, -late.get(k) * 1e5 + v + (r > 1 ? rnd() * 900 : 0));
      const p = runOnce(ctx, r % 2 ? { ...s, pack: true } : s, key);
      const sc = score(p, ctx);
      if (better(sc, bestScore)) { best = p; bestScore = sc; }
    }
    if (best.grad <= D) break;
  }
  // Still above the proven minimum: a short exact search, with a work limit so the page never hangs.
  if (opts.search !== false) {
    for (let D = lb; D < best.grad; D++) {
      const p = searchPlan(ctx, s, D, opts.budget || 6000);
      if (p) { best = p; break; }
    }
  }
  best.unplaced = never.concat(best.unplaced);
  return best;
}

// prerequisites that are needed whatever happens (not one option of an "or")
function mustCodes(node, out = []) {
  if (!node) return out;
  if (node.code) out.push(node.code);
  else if (node.op === 'and') node.items.forEach(n => mustCodes(n, out));
  return out;
}

function searchPlan(ctx, s, D, budget) {
  const late = latestStarts(ctx, s, D, true);
  const capAt = i => {
    const t = ctx.terms[i];
    let c = s.closed.has(i) ? 0 : t.cap;
    if (s.capOverride && t.season !== 'Summer') c = Math.min(c, s.capOverride);
    return c;
  };
  let work = 0;
  const dead = new Set(), path = new Map();
  const go = (i, done, credits, left) => {
    if (!left.length) return true;
    if (i > D || work > budget) return false;
    for (const k of left) if (late.get(k) < i) return false;
    let room = 0, need = 0;
    for (let j = i; j <= D; j++) room += capAt(j);
    for (const k of left) need += ctx.get(k).cr;
    if (need > room) return false;
    const memo = i + '|' + left.slice().sort().join(',');
    if (dead.has(memo)) return false;
    const t = ctx.terms[i], cap = capAt(i);
    const avail = left.filter(k => { const c = ctx.get(k); return c.offered.has(t.season) && c.cr <= cap && satisfied(c.pre, done, credits); })
      .sort((a, b) => late.get(a) - late.get(b));
    if (left.some(k => late.get(k) === i && !avail.includes(k)) || avail.length > 16) { dead.add(memo); return false; }
    const must = avail.filter(k => late.get(k) === i), opt = avail.filter(k => late.get(k) !== i);
    let load0 = 0;
    for (const k of must) load0 += ctx.get(k).cr;
    if (load0 > cap) { dead.add(memo); return false; }
    const sets = [];
    const choose = (j, load, set) => {
      if (j === opt.length) {
        if (!opt.some(k => !set.includes(k) && load + ctx.get(k).cr <= cap)) sets.push([set, load]);
        return;
      }
      const c = ctx.get(opt[j]).cr;
      if (load + c <= cap) choose(j + 1, load + c, set.concat(opt[j]));
      choose(j + 1, load, set);
    };
    choose(0, load0, must.slice());
    for (const [set, load] of sets) {
      if (++work > budget) return false;
      const d = new Set(done);
      set.forEach(k => d.add(k));
      path.set(i, { set, load });
      if (go(i + 1, d, credits + load, left.filter(k => !set.includes(k)))) return true;
    }
    path.delete(i);
    if (work <= budget) dead.add(memo);
    return false;
  };
  if (!go(s.from, new Set(s.done), s.credits, s.left.slice())) return null;
  const terms = [];
  let last = s.from - 1;
  for (let i = s.from; i <= D; i++) {
    const p = path.get(i) || { set: [], load: 0 };
    const cap = capAt(i);
    terms.push({ i, courses: p.set, credits: p.load, closed: cap === 0 });
    if (p.set.length) last = i;
  }
  return { terms: terms.filter(t => t.i <= last), grad: last, unplaced: [], from: s.from };
}

function latestStarts(ctx, s, D, strict) {
  const kids = new Map(s.left.map(k => [k, []]));
  for (const d of s.left) for (const p of (strict ? mustCodes : codesIn)(ctx.get(d).pre)) if (kids.has(p)) kids.get(p).push(d);
  const capAt = i => {
    const t = ctx.terms[i];
    let c = s.closed.has(i) ? 0 : t.cap;
    if (s.capOverride && t.season !== 'Summer') c = Math.min(c, s.capOverride);
    return c;
  };
  const L = new Map(), busy = new Set();
  const late = k => {
    if (L.has(k)) return L.get(k);
    if (busy.has(k)) return s.from;
    busy.add(k);
    let t = D;
    for (const d of kids.get(k)) t = Math.min(t, late(d) - 1);
    const c = ctx.get(k);
    while (t > s.from && !(c.offered.has(ctx.terms[t].season) && capAt(t) >= c.cr)) t--;
    busy.delete(k); L.set(k, t);
    return t;
  };
  s.left.forEach(late);
  return L;
}

/* No plan can finish before this semester: every course must wait for its chain of prerequisites,
   and the remaining credits must fit under the credit limits. */
function lowerBound(ctx, closed, s) {
  s = s || { from: 0, done: ctx.done, credits: ctx.doneCredits, left: ctx.required };
  const early = earliestAll(ctx, closed, s);
  let chainT = s.from - 1, last = null;
  for (const k of s.left) { const t = early.get(k); if (t !== Infinity && t > chainT) { chainT = t; last = k; } }
  const need = s.left.reduce((a, k) => a + (early.get(k) === Infinity ? 0 : ctx.get(k).cr), 0);
  let capT = s.from - 1, sum = 0;
  for (let i = s.from; i < MAX_TERMS && sum < need; i++) { sum += closed.has(i) ? 0 : ctx.terms[i].cap; capT = i; }
  // the chain that decides chainT, followed back to where it starts
  const chain = [];
  let k = last, guard = 0;
  while (k && guard++ < 50) { chain.unshift(k); const by = early.why.get(k); k = typeof by === 'string' && ctx.get(by) && !s.done.has(by) ? by : null; if (by && typeof by === 'object') chain.standing = by.credits; }
  return { term: Math.max(chainT, capT), chainT, capT, chain, needCredits: need };
}

/* What happens if the student fails one course in the semester it is planned:
   everything else in that semester and before still counts, and the rest is planned again. */
function replanAfterFail(ctx, base, code, opts) {
  const at = base.terms.find(t => t.courses.includes(code));
  if (!at) return null;
  const done = new Set(ctx.done);
  let credits = ctx.doneCredits;
  for (const t of base.terms) if (t.i <= at.i) for (const k of t.courses) if (k !== code) { done.add(k); credits += ctx.get(k).cr; }
  const left = ctx.required.filter(k => !done.has(k));
  const p = plan(ctx, { from: at.i + 1, done, credits, left, closed: opts.closed, restarts: opts.restarts == null ? 16 : opts.restarts, seed: 11 });
  const before = base.terms.filter(t => t.i <= at.i).map(t => ({ ...t, failed: t.i === at.i ? code : null }));
  return { terms: before.concat(p.terms), grad: Math.max(p.grad, at.i), unplaced: p.unplaced, failedAt: at.i, failed: code };
}

/* The rest of the degree if the first semester holds exactly these courses (from a class timetable).
   Courses outside the study plan fill the free-elective slots. */
function planFirstTerm(ctx, codes, opts = {}) {
  const done = new Set(ctx.done);
  let credits = ctx.doneCredits;
  const freeSlots = ctx.required.filter(k => ctx.get(k).free);
  let usedFree = 0;
  for (const k of codes) {
    const c = ctx.prog.courses.get(k);
    if (c) { done.add(k); credits += c.cr; }
    else if (usedFree < freeSlots.length) { done.add(freeSlots[usedFree++]); credits += (opts.crOf && opts.crOf(k)) || 3; }
  }
  const left = ctx.required.filter(k => !done.has(k));
  const at = opts.at || 0;
  const p = plan(ctx, { from: at + 1, done, credits, left, closed: opts.closed, restarts: opts.restarts == null ? 12 : opts.restarts, seed: 13 });
  const first = { i: at, courses: codes.slice(), credits: codes.reduce((s, k) => s + ((ctx.prog.courses.get(k) || {}).cr || (opts.crOf && opts.crOf(k)) || 3), 0) };
  return { terms: [first].concat(p.terms), grad: left.length ? Math.max(p.grad, at) : at, unplaced: p.unplaced };
}

/* ---------- the full analysis shown on the page ---------- */

function analyse(ctx, settings = {}) {
  const summerIdx = ctx.terms.filter(t => t.season === 'Summer').map(t => t.i);
  const userClosed = new Set(+ctx.settings.summer > 0 ? [] : summerIdx);
  const first = plan(ctx, { closed: userClosed });
  const G = first.grad;
  const lb = lowerBound(ctx, userClosed);
  const res = { G, lb, proven: first.unplaced.length === 0 && G <= lb.term, unplaced: first.unplaced, userClosed };

  // which summers actually bring graduation forward
  const closed = new Set(userClosed);
  res.freedSummers = []; res.neededSummers = [];
  if (+ctx.settings.summer > 0) {
    // keep testing the summers the current plan uses until each one is either needed or left free
    let cur = first;
    const tested = new Set();
    for (let guard = 0; guard < 12; guard++) {
      const t = cur.terms.find(x => ctx.terms[x.i].season === 'Summer' && x.credits && !tested.has(x.i));
      if (!t) break;
      tested.add(t.i);
      const trial = new Set(closed); trial.add(t.i);
      const p = plan(ctx, { closed: trial, restarts: 24 });
      if (p.grad <= G && !p.unplaced.length) { closed.add(t.i); res.freedSummers.push(t.i); cur = p; }
      else res.neededSummers.push({ i: t.i, without: p.grad });
    }
    res.freedSummers.sort((a, b) => a - b);
    res.neededSummers.sort((a, b) => a.i - b.i);
  } else {
    const tryCtx = { ...ctx, terms: ctx.terms.map(t => (t.season === 'Summer' ? { ...t, cap: 9 } : t)) };
    const p = plan(tryCtx, { closed: new Set(), restarts: 24 });
    if (p.grad < G) res.summerHelp = { grad: p.grad };
  }
  // the lightest even load that still finishes as early
  res.cap = +ctx.settings.cap;
  let final = plan(ctx, { closed });
  if (settings.spread !== false) {
    for (let c = res.cap - 1; c >= 9; c--) {
      const p = plan(ctx, { closed, capOverride: c, restarts: 24 });
      if (p.grad <= G && !p.unplaced.length) { final = p; res.cap = c; } else break;
    }
  }
  res.plan = final;
  res.closed = closed;

  // courses whose failure would push graduation back (replanned with every summer the student allows)
  res.fail = new Map();
  for (const t of final.terms) for (const k of t.courses) {
    const f = replanAfterFail(ctx, final, k, { closed: userClosed });
    if (f) res.fail.set(k, { grad: f.unplaced.length ? Infinity : f.grad, plan: f });
  }
  res.bottlenecks = [...res.fail].filter(([, f]) => f.grad > G).map(([k, f]) => ({ code: k, grad: f.grad })).sort((a, b) => b.grad - a.grad || a.code.localeCompare(b.code));

  // when standing rules like "90 credits" are met
  res.standing = [];
  let run = ctx.doneCredits;
  const reached = new Map();
  for (const t of final.terms) { run += t.credits; reached.set(t.i, run); }
  for (const t of final.terms) for (const k of t.courses) {
    const n = Math.max(0, ...creditsIn(ctx.get(k).pre));
    if (n) {
      const when = final.terms.find(x => reached.get(x.i) >= n);
      res.standing.push({ code: k, credits: n, reachedAt: ctx.doneCredits >= n ? -1 : when ? when.i : null });
    }
  }
  return res;
}

/* ---------- grade point average ---------- */

function gpa(ctx) {
  let pts = 0, crs = 0, ptsNoF = 0, crsNoF = 0;
  for (const [k, g] of Object.entries(ctx.student.grades || {})) {
    if (!(g in GRADE_POINTS) || !ctx.prog.courses.has(k)) continue;
    const c = ctx.prog.courses.get(k).cr;
    pts += GRADE_POINTS[g] * c; crs += c;
    if (g !== 'F') { ptsNoF += GRADE_POINTS[g] * c; crsNoF += c; }
  }
  for (const o of ctx.student.outside || []) {
    if (!(o.grade in GRADE_POINTS) || ctx.prog.courses.has(o.code)) continue;
    const c = Math.max(0, +o.cr || 0);
    pts += GRADE_POINTS[o.grade] * c; crs += c;
    if (o.grade !== 'F') { ptsNoF += GRADE_POINTS[o.grade] * c; crsNoF += c; }
  }
  const remaining = ctx.required.reduce((s, k) => s + ctx.get(k).cr, 0) + [...ctx.inprog].reduce((s, k) => s + ctx.get(k).cr, 0);
  return { gpa: crs ? pts / crs : null, credits: crs, pts, ptsNoF, crsNoF, remaining };
}
// average needed in the remaining credits to finish on a target (a retaken F is replaced by the new grade)
function neededFor(g, target) {
  if (!g.remaining) return null;
  return (target * (g.crsNoF + g.remaining) - g.ptsNoF) / g.remaining;
}

/* ---------- exact search, only for tests on small degrees (it is exponential) ---------- */

function exactGrad(ctx, closed = new Set()) {
  const memo = new Map();
  const left0 = ctx.required.slice();
  const fits = (i, done, credits, left, G) => {
    if (!left.length) return true;
    if (i > G) return false;
    const key = i + '|' + left.slice().sort().join(',');
    if (memo.has(key + '|' + G)) return memo.get(key + '|' + G);
    const t = ctx.terms[i], cap = closed.has(i) ? 0 : t.cap;
    const avail = left.filter(k => { const c = ctx.get(k); return c.offered.has(t.season) && c.cr <= cap && satisfied(c.pre, done, credits); });
    const sets = [];
    const n = avail.length;
    for (let m = 0; m < 1 << n; m++) {
      let load = 0; const s = [];
      for (let b = 0; b < n; b++) if (m >> b & 1) { load += ctx.get(avail[b]).cr; s.push(avail[b]); }
      if (load > cap) continue;
      // keep only sets that cannot take one more course: taking more never hurts
      if (avail.some(k => !s.includes(k) && load + ctx.get(k).cr <= cap)) continue;
      sets.push([s, load]);
    }
    if (!sets.length) sets.push([[], 0]);
    let ok = false;
    for (const [s, load] of sets) {
      const d = new Set(done); s.forEach(k => d.add(k));
      if (fits(i + 1, d, credits + load, left.filter(k => !s.includes(k)), G)) { ok = true; break; }
    }
    memo.set(key + '|' + G, ok);
    return ok;
  };
  for (let G = 0; G < 16; G++) if (fits(0, new Set(ctx.done), ctx.doneCredits, left0, G)) return G;
  return Infinity;
}

root.Masar = { SEASONS, GRADE_POINTS, MAX_TERMS, normCode, isCode, planFirstTerm, parsePrereq, prereqText, codesIn, creditsIn, satisfied, termAt, loadProgramme, prepare, earliestAll, plan, lowerBound, replanAfterFail, analyse, gpa, neededFor, exactGrad };
})(typeof window !== 'undefined' ? window : globalThis);
