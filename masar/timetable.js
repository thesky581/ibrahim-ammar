/* Masar timetable: picks one section for each course so that no two classes overlap.
   Courses carry a weight (how much the graduation plan needs them now). The search keeps the
   highest total weight under the credit limit, then prefers fewer days on campus and fewer gaps.
   It is an exact branch-and-bound search with a node budget, fast for a semester's worth of courses. */
(function (root) {
'use strict';

const clash = (a, b) => a.d === b.d && a.s < b.e && b.s < a.e;
const sectionsClash = (x, y) => x.meetings.some(a => y.meetings.some(b => clash(a, b)));

// penalty for a week: days on campus, idle gaps between classes, very early or late classes
function weekCost(picked, prefs) {
  const byDay = new Map();
  for (const p of picked) for (const m of p.section.meetings) { if (!byDay.has(m.d)) byDay.set(m.d, []); byDay.get(m.d).push(m); }
  let gaps = 0;
  for (const ms of byDay.values()) { ms.sort((a, b) => a.s - b.s); for (let i = 1; i < ms.length; i++) gaps += Math.max(0, ms[i].s - ms[i - 1].e); }
  const dayCost = prefs.fewerDays ? 80 : 20;
  return byDay.size * dayCost + gaps / 15;
}

/* cands: [{ code, cr, weight, slot?, sections:[{id, meetings:[{d,s,e}]}] }]
   prefs: { cap, earliest (minutes), latest (minutes), daysOff:[d], fewerDays, slots:{name:limit}, top }
   returns { options:[{ picks:[{code, section}], credits, weight, cost }], blocked: Map code -> [{id, why}] } */
function solve(cands, prefs = {}) {
  const cap = prefs.cap || 18, top = prefs.top || 6, off = new Set(prefs.daysOff || []);
  const blocked = new Map();
  const list = [];
  for (const c of cands) {
    const ok = [];
    for (const s of c.sections) {
      const why = s.meetings.some(m => off.has(m.d)) ? 'day' : prefs.earliest && s.meetings.some(m => m.s < prefs.earliest) ? 'early' : prefs.latest && s.meetings.some(m => m.e > prefs.latest) ? 'late' : null;
      if (why) { if (!blocked.has(c.code)) blocked.set(c.code, []); blocked.get(c.code).push({ id: s.id, why }); }
      else ok.push(s);
    }
    if (ok.length && c.weight > 0) list.push({ ...c, ok });
  }
  // heaviest first; among equals, the course with fewer sections first (fewer choices, decide early)
  list.sort((a, b) => b.weight - a.weight || a.ok.length - b.ok.length || a.code.localeCompare(b.code));
  const rest = new Array(list.length + 1).fill(0);
  for (let i = list.length - 1; i >= 0; i--) rest[i] = rest[i + 1] + list[i].weight;

  const best = [];                           // top options, best first
  const value = o => o.weight * 1000 - o.cost;
  const keyOf = picks => picks.map(p => p.code + '#' + p.section.id).sort().join(',');
  const seen = new Set();
  const offer = (picks, weight, credits) => {
    const key = keyOf(picks);
    if (seen.has(key)) return;
    const o = { picks: picks.slice(), weight, credits, cost: weekCost(picks, prefs) };
    // skip an option that is a strict subset of one already kept with no lower value: it only drops a course
    seen.add(key);
    best.push(o);
    best.sort((a, b) => value(b) - value(a));
    if (best.length > top * 4) best.length = top * 4;
  };
  const floor = () => (best.length >= top * 4 ? value(best[best.length - 1]) : -Infinity);
  let nodes = 0;
  const budget = prefs.budget || 400000;
  const slotUse = {};
  const picks = [];
  (function dfs(i, weight, credits) {
    if (++nodes > budget) return;
    if ((weight + rest[i]) * 1000 < floor()) return;     // even taking every remaining course could not beat the kept options
    if (i === list.length) { offer(picks, weight, credits); return; }
    const c = list[i];
    const slotFull = c.slot && prefs.slots && (slotUse[c.slot] || 0) >= prefs.slots[c.slot];
    if (credits + c.cr <= cap && !slotFull) {
      for (const s of c.ok) {
        if (picks.some(p => sectionsClash(p.section, s))) continue;
        picks.push({ code: c.code, section: s, cr: c.cr });
        if (c.slot) slotUse[c.slot] = (slotUse[c.slot] || 0) + 1;
        dfs(i + 1, weight + c.weight, credits + c.cr);
        if (c.slot) slotUse[c.slot]--;
        picks.pop();
      }
    }
    dfs(i + 1, weight, credits);
  })(0, 0, 0);

  // keep distinct-looking options: drop ones that are just another kept option minus a course
  const options = [];
  for (const o of best) {
    const codes = new Set(o.picks.map(p => p.code));
    if (options.some(k => k.picks.length > o.picks.length && o.picks.every(p => k.picks.some(q => q.code === p.code && q.section.id === p.section.id)))) continue;
    if (options.some(k => k.picks.length === codes.size && k.picks.every(p => codes.has(p.code)) && k.picks.every(p => o.picks.find(q => q.code === p.code).section.id === p.section.id))) continue;
    options.push(o);
    if (options.length >= top) break;
  }
  return { options, blocked, nodes, complete: nodes <= budget };
}

root.MasarTimetable = { solve, clash, sectionsClash, weekCost };
})(typeof window !== 'undefined' ? window : globalThis);
