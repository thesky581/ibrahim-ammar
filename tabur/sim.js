// Tabur: discrete-event simulation of a service centre (a network of multi-server queues).
// No DOM code here, so the same engine runs in the page, in the optimiser and in the tests.
(function (global) {
'use strict';

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const expo = (r, mean) => -Math.log(1 - r()) * mean;
function normal(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
// service time with a given mean and coefficient of variation (cv = 1 is exponential, 0 is fixed)
function serviceTime(r, mean, cv) {
  if (cv <= 0) return mean;
  if (Math.abs(cv - 1) < 1e-9) return expo(r, mean);
  const s2 = Math.log(1 + cv * cv), mu = Math.log(mean) - s2 / 2;
  return Math.exp(mu + Math.sqrt(s2) * normal(r));
}

// binary min-heap of events ordered by time, then by insertion order (keeps runs deterministic)
class Heap {
  constructor() { this.a = []; this.n = 0; }
  get size() { return this.a.length; }
  push(e) { e.seq = this.n++; const a = this.a; a.push(e); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (less(a[p], a[i])) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && less(a[l], a[m])) m = l; if (r < a.length && less(a[r], a[m])) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } }
    return top;
  }
}
const less = (x, y) => x.t < y.t || (x.t === y.t && x.seq < y.seq);

/*
 config = {
   openMinutes: 480,                  // doors open for this long; people inside are still served after
   arrivals: [rate per hour, ...],    // one number per opening hour
   stations: [{ name, servers, mean, cv, next: [{ to, p }],      // to = station index or -1 for exit
                robots, robotSpeed, robotShare }],   // optional: robots that work robotSpeed times as fast, on robotShare of the visits
   patience: 45 | null,               // average minutes a customer waits in one queue before giving up
   seed: 1
 }
*/
function simulate(cfg, opts = {}) {
  const r = rng(cfg.seed || 1);
  const S = cfg.stations.map(s => ({ ...s, robots: s.robots || 0, robotSpeed: s.robotSpeed || 1, robotShare: s.robotShare ?? 1, busy: 0, rbusy: 0, queue: [], served: 0, byRobot: 0, reneged: 0, arrivals: 0, waits: [], busyTime: 0, robotTime: 0, lastChange: 0, maxQ: 0, qArea: 0 }));
  const H = new Heap();
  const customers = [];
  const record = !!opts.record;
  const samples = record ? [] : null;      // queue lengths per minute, for charts
  let now = 0;

  // arrivals: Poisson process whose rate changes every hour
  const hours = cfg.arrivals.length, open = cfg.openMinutes || hours * 60;
  for (let h = 0; h < hours; h++) {
    const rate = cfg.arrivals[h] / 60; if (rate <= 0) continue;
    let t = h * 60 + expo(r, 1 / rate);
    while (t < Math.min((h + 1) * 60, open)) { H.push({ t, k: 'arrive' }); t += expo(r, 1 / rate); }
  }

  const touch = s => { s.busyTime += s.busy * (now - s.lastChange); s.robotTime += s.rbusy * (now - s.lastChange); s.qArea += s.queue.length * (now - s.lastChange); s.lastChange = now; };
  function route(st) {
    const x = r(); let acc = 0;
    for (const n of st.next || []) { acc += n.p; if (x < acc) return n.to; }
    return -1;
  }
  function enter(c, si) {
    if (si < 0) { c.done = now; return; }
    const s = S[si]; touch(s); s.arrivals++;
    // only draw a random number when the counter has robots, so days without robots stay exactly as before
    const visit = { st: si, q: now, start: null, end: null, gaveUp: false, canRobot: s.robots > 0 && r() < s.robotShare, robot: false };
    c.visits.push(visit);
    if (visit.canRobot && s.rbusy < s.robots) start(c, si, visit, true);
    else if (s.busy < s.servers) start(c, si, visit, false);
    else {
      s.queue.push(c); if (s.queue.length > s.maxQ) s.maxQ = s.queue.length;
      if (cfg.patience) H.push({ t: now + cfg.patience * (0.5 + r()), k: 'renege', c, si, visit });
    }
  }
  function start(c, si, visit, robot) {
    const s = S[si]; touch(s);
    if (robot) s.rbusy++; else s.busy++;
    visit.start = now; visit.robot = robot; s.waits.push(now - visit.q);
    const d = serviceTime(r, robot ? s.mean / s.robotSpeed : s.mean, s.cv);
    H.push({ t: now + d, k: 'finish', c, si, visit });
  }

  let nextSample = 0;
  while (H.size) {
    const e = H.pop();
    if (record) while (nextSample <= e.t) { samples.push({ t: nextSample, q: S.map(s => s.queue.length), b: S.map(s => s.busy) }); nextSample += 1; }
    now = e.t;
    if (e.k === 'arrive') {
      const c = { id: customers.length, arrive: now, visits: [], done: null, gaveUp: false };
      customers.push(c); enter(c, 0);
    } else if (e.k === 'finish') {
      const s = S[e.si]; touch(s); s.served++; e.visit.end = now;
      if (e.visit.robot) { s.rbusy--; s.byRobot++; } else s.busy--;
      // a free person takes whoever is first in line; a free robot takes the first visit it can handle
      while (s.queue.length && s.busy < s.servers) { const nx = s.queue.shift(); start(nx, e.si, nx.visits[nx.visits.length - 1], false); }
      while (s.rbusy < s.robots) {
        const k = s.queue.findIndex(c => c.visits[c.visits.length - 1].canRobot); if (k < 0) break;
        const nx = s.queue.splice(k, 1)[0]; start(nx, e.si, nx.visits[nx.visits.length - 1], true);
      }
      enter(e.c, route(s));
    } else if (e.k === 'renege') {
      const s = S[e.si]; const i = s.queue.indexOf(e.c);
      if (i >= 0 && e.visit.start === null) {
        touch(s); s.queue.splice(i, 1); s.reneged++;
        e.visit.gaveUp = true; e.visit.end = now; e.c.gaveUp = true; e.c.done = now;
        s.waits.push(now - e.visit.q);
      }
    }
  }
  const end = Math.max(now, open);
  S.forEach(s => { const save = now; now = end; touch(s); now = save; });
  if (record) while (nextSample <= end) { samples.push({ t: nextSample, q: S.map(() => 0), b: S.map(() => 0) }); nextSample += 1; }

  // summary
  const finished = customers.filter(c => !c.gaveUp);
  const totalWait = c => c.visits.reduce((w, v) => w + ((v.start ?? v.end) - v.q), 0);
  const waits = customers.map(totalWait).sort((a, b) => a - b);
  const pct = (arr, p) => arr.length ? arr[Math.min(arr.length - 1, Math.floor(p * arr.length))] : 0;
  const stations = S.map(s => {
    const w = s.waits.slice().sort((a, b) => a - b);
    return { name: s.name, servers: s.servers, robots: s.robots, byRobot: s.byRobot, robotBusy: s.robots ? s.robotTime / (s.robots * end) : 0, arrivals: s.arrivals, served: s.served, gaveUp: s.reneged,
      avgWait: w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0, p90Wait: pct(w, .9), maxQueue: s.maxQ,
      utilization: s.servers ? s.busyTime / (s.servers * end) : 0, avgQueue: s.qArea / end, stuck: s.queue.length };
  });
  return {
    customers: record ? customers : null, samples, end, open,
    stations,
    total: { arrived: customers.length, served: finished.length, gaveUp: customers.length - finished.length,
      avgWait: waits.length ? waits.reduce((a, b) => a + b, 0) / waits.length : 0, p90Wait: pct(waits, .9),
      within: limit => waits.length ? waits.filter(w => w <= limit).length / waits.length : 1,
      avgTime: finished.length ? finished.reduce((a, c) => a + (c.done - c.arrive), 0) / finished.length : 0,
      lastOut: now }
  };
}

// average results over several independent days, so one lucky day does not decide anything
function replicate(cfg, reps = 5, limit = 15) {
  const runs = [];
  for (let i = 0; i < reps; i++) runs.push(simulate({ ...cfg, seed: (cfg.seed || 1) * 1000 + i + 1 }));
  const avg = f => runs.reduce((a, x) => a + f(x), 0) / reps;
  return {
    p90Wait: avg(x => x.total.p90Wait), avgWait: avg(x => x.total.avgWait), within: avg(x => x.total.within(limit)),
    gaveUp: avg(x => x.total.gaveUp), arrived: avg(x => x.total.arrived),
    stations: cfg.stations.map((_, i) => ({ avgWait: avg(x => x.stations[i].avgWait), utilization: avg(x => x.stations[i].utilization) }))
  };
}

// how many times each station is visited per customer, from the routing (handles loops back)
function visitRatios(stations) {
  const n = stations.length; let v = new Array(n).fill(0);
  for (let it = 0; it < 500; it++) {
    const nv = new Array(n).fill(0); nv[0] = 1;
    stations.forEach((s, i) => (s.next || []).forEach(x => { if (x.to >= 0) nv[x.to] += v[i] * x.p; }));
    const diff = nv.reduce((d, x, i) => d + Math.abs(x - v[i]), 0); v = nv; if (diff < 1e-10) break;
  }
  return v;
}

// Erlang C: chance an arrival has to wait, and the mean wait, in an M/M/c queue
function erlangC(lambda, mu, c) {
  const a = lambda / mu, rho = a / c;
  if (rho >= 1) return { rho, pWait: 1, wq: Infinity };
  let sum = 0, term = 1;
  for (let k = 0; k < c; k++) { if (k > 0) term *= a / k; sum += term; }
  const last = term * a / c;                       // a^c / c!
  const pc = (last / (1 - rho)) / (sum + last / (1 - rho));
  return { rho, pWait: pc, wq: pc / (c * mu - lambda) };
}

// load at the busiest hour, and the queueing-theory estimate of the wait there (Allen-Cunneen)
function peakCheck(cfg) {
  const v = visitRatios(cfg.stations), peak = Math.max(...cfg.arrivals) / 60;
  return cfg.stations.map((s, i) => {
    const lam = peak * v[i]; if (lam <= 0) return { load: 0, wq: 0, minStaff: 0 };
    // robots take what they can of the work (at most their share of the visits); people do the rest
    const work = lam * s.mean, R = s.robots || 0, k = s.robotSpeed || 1, share = s.robotShare ?? 1;
    const byRobots = Math.min(R * k, share * work, work), left = work - byRobots;
    if (left <= 1e-9) return { load: R ? (work / (R * k)) : 0, wq: 0, minStaff: 0 };
    if (!s.servers) return { load: Infinity, wq: Infinity, minStaff: Math.floor(left) + 1 };
    const e = erlangC(lam * left / work, 1 / s.mean, s.servers);
    return { load: e.rho, wq: e.wq * (1 + s.cv * s.cv) / 2, minStaff: Math.floor(left) + 1 };
  });
}

// find the cheapest staffing that meets the target: keep adding one person where it helps most,
// then try to take people away again without breaking the target
function optimise(cfg, target, opts = {}) {
  const reps = opts.reps || 5, maxSteps = opts.maxSteps || 40, cost = opts.costPerHour || 60;
  const hoursOpen = (cfg.openMinutes || cfg.arrivals.length * 60) / 60;
  const meets = res => res.within >= target.share && res.gaveUp <= target.maxGaveUp;
  let runs = 0;
  const rep = c => { runs += reps; return replicate(c, reps, target.limit); };
  const withStaff = staff => ({ ...cfg, stations: cfg.stations.map((s, i) => ({ ...s, servers: staff[i] })) });
  let staff = cfg.stations.map(s => Math.max(1, s.servers));
  let res = rep(withStaff(staff));
  const steps = [{ action: 'Start', staff: staff.slice(), res }];
  let guard = 0;
  while (!meets(res) && guard++ < maxSteps) {
    let best = null;
    staff.forEach((_, i) => {
      const trial = staff.slice(); trial[i]++;
      const r2 = rep(withStaff(trial));
      const gain = (r2.within - res.within) * 100 + (res.gaveUp - r2.gaveUp) * .5 + (res.avgWait - r2.avgWait) * .05;
      if (!best || gain > best.gain) best = { i, trial, r2, gain };
    });
    staff = best.trial; res = best.r2;
    steps.push({ action: `Add one person at ${cfg.stations[best.i].name}`, staff: staff.slice(), res });
  }
  if (meets(res)) {
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = 0; i < staff.length; i++) {
        if (staff[i] <= 1) continue;
        const trial = staff.slice(); trial[i]--;
        const r2 = rep(withStaff(trial));
        if (meets(r2)) { staff = trial; res = r2; steps.push({ action: `Remove one person at ${cfg.stations[i].name}`, staff: staff.slice(), res }); changed = true; }
      }
    }
  }
  const people = staff.reduce((a, b) => a + b, 0);
  return { met: meets(res), staff, res, steps, people, runs, dailyCost: people * hoursOpen * cost };
}

// how many people one counter still needs for 0, 1, 2 ... robots, with the rest of the place unchanged
function robotPlan(cfg, si, robot, target, opts = {}) {
  const reps = opts.reps || 5, maxRobots = opts.maxRobots || 12;
  const meets = res => res.within >= target.share && res.gaveUp <= target.maxGaveUp;
  const minPeople = robot.share >= 1 ? 0 : 1;              // someone must handle the visits robots can't
  const cap = Math.max(cfg.stations[si].servers + 12, 15);
  const at = (R, h) => replicate({ ...cfg, stations: cfg.stations.map((s, i) => i !== si ? s : { ...s, servers: h, robots: R, robotSpeed: robot.speed, robotShare: robot.share }) }, reps, target.limit);
  const rows = []; let hi = cap, runs = 0;
  for (let R = 0; R <= maxRobots; R++) {
    let found = null;
    for (let h = minPeople; h <= hi; h++) { const res = at(R, h); runs += reps; if (meets(res)) { found = { robots: R, people: h, res }; break; } }
    if (!found) { rows.push({ robots: R, people: null }); if (R === 0) continue; break; }
    const before = rows.length ? rows[rows.length - 1].people : null;
    rows.push(found); hi = found.people;
    if (found.people === minPeople || found.people === before) break;   // no one left to replace, or more robots stopped helping
  }
  return { rows, minPeople, runs };
}

const api = { simulate, replicate, optimise, robotPlan, erlangC, visitRatios, peakCheck, rng, serviceTime };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else global.Tabur = api;
})(typeof window !== 'undefined' ? window : globalThis);
