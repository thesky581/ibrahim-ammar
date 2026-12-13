/* Masar page: the route map, the "what if I fail it" views, insights, progress, GPA and the degree editor.
   All planning happens in planner.js; this file only reads its results and draws them. */
(function () {
'use strict';
const M = window.Masar, $ = id => document.getElementById(id);
const KEY = 'masar.v1';
// line colours for requirement groups, checked for colour-blind separation on white
const COLORS = ['#3346F0', '#D97F00', '#0E9C73', '#8A4FD0', '#D2433A', '#1F8FB5'];
const END_MONTH = { Fall: 12, Spring: 5, Summer: 8 };
const GRADES = [['', 'Not taken'], ['IP', 'In progress'], ['A', 'A'], ['A-', 'A-'], ['B+', 'B+'], ['B', 'B'], ['B-', 'B-'], ['C+', 'C+'], ['C', 'C'], ['C-', 'C-'], ['D+', 'D+'], ['D', 'D'], ['F', 'F (failed)'], ['P', 'Passed, no grade']];
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);

let S = load() || { degree: null, student: clone(window.MASAR_STUDENTS.sara), studentId: 'sara', settings: { cap: 18, summer: 9, spread: true } };
let prog, ctx, res, selected = null, scenario = null, preview = null;

function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.student && s.settings) return s; } catch (e) { /* first visit */ } return null; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }

/* ---------- helpers ---------- */
const label = i => (i === Infinity || i == null ? 'never' : i < 0 ? 'now' : ctx.terms[i].label);
const groupOf = code => { const c = ctx.get(code); return prog.groups.find(g => g.id === c.group); };
const colorOf = code => { const g = groupOf(code); return g ? COLORS[g.index % COLORS.length] : '#5E6672'; };
const months = (a, b) => { const A = ctx.terms[a], B = ctx.terms[b]; return (B.year - A.year) * 12 + END_MONTH[B.season] - END_MONTH[A.season]; };
function later(a, b) {
  if (b === Infinity) return 'it could not be finished';
  const m = months(a, b);
  if (m <= 0) return 'no later';
  if (m === 12) return 'a year later';
  if (m > 12 && m % 12 === 0) return `${m / 12} years later`;
  return `${m} months later`;
}
const nameOf = code => { const c = ctx.get(code); return c.free ? 'Free elective' : c.name; };
const codeOf = code => (ctx.get(code).free ? 'Any course' : code);
const seasonsText = c => { const s = M.SEASONS.filter(x => c.offered.has(x)); return s.length === 3 ? 'every semester, including summer' : s.length === 1 ? `${s[0]} only` : s.join(' and '); };
const shownPlan = () => (scenario ? res.fail.get(scenario).plan : res.plan);
const shownGrad = () => (scenario ? res.fail.get(scenario).grad : res.G);
const plannedAt = (code, p = shownPlan()) => { const t = p.terms.find(x => x.courses.includes(code) && x.failed !== code); return t ? t.i : null; };
const summersUsed = p => p.terms.filter(t => ctx.terms[t.i].season === 'Summer' && t.credits).length;
const risky = () => res.bottlenecks.filter(b => { const i = plannedAt(b.code, res.plan); return i != null && i < res.G && !ctx.get(b.code).free; });

/* ---------- compute ---------- */
function compute() {
  prog = M.loadProgramme(S.degree || window.MASAR_EXAMPLE);
  ctx = M.prepare(prog, S.student, S.settings);
  res = M.analyse(ctx, { spread: S.settings.spread });
  if (scenario && !res.fail.has(scenario)) scenario = null;
  if (selected && (!ctx.get(selected) || plannedAt(selected, res.plan) == null)) selected = null;
}
function update() { save(); compute(); renderAll(); }

/* ---------- controls ---------- */
function renderControls() {
  $('season').value = S.student.start.season;
  $('year').value = S.student.start.year;
  $('cap').textContent = S.settings.cap;
  $('summer').textContent = +S.settings.summer ? S.settings.summer : 'None';
  $('spread').checked = S.settings.spread !== false;
  document.querySelectorAll('[data-student]').forEach(b => b.setAttribute('aria-pressed', String(S.studentId === b.dataset.student)));
}
$('season').onchange = () => { S.student.start.season = $('season').value; update(); };
$('year').onchange = () => { const y = Math.round(+$('year').value); if (y >= 2000 && y <= 2060) { S.student.start.year = y; update(); } else renderControls(); };
$('spread').onchange = () => { S.settings.spread = $('spread').checked; update(); };
document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => {
  const [k, d] = b.dataset.step.split(':');
  const lim = k === 'cap' ? [9, 24] : [0, 12];
  S.settings[k] = Math.max(lim[0], Math.min(lim[1], (+S.settings[k] || 0) + +d));
  update();
});
document.querySelectorAll('[data-student]').forEach(b => b.onclick = () => {
  S.student = clone(window.MASAR_STUDENTS[b.dataset.student]);
  S.studentId = b.dataset.student;
  scenario = null; selected = null;
  update(); renderGroups();
});

/* ---------- the answer ---------- */
function renderAnswer() {
  const el = $('answer');
  if (prog.courses.size === 0) { el.innerHTML = '<p class="a-k">Add the courses of your degree to start.</p>'; return; }
  if (!ctx.required.length) {
    el.innerHTML = ctx.inprog.size
      ? `<p class="a-k">You graduate at the end of</p><p class="a-v">this semester</p><p class="a-s">Once your ${ctx.inprog.size} courses in progress are passed, every requirement is met.</p>`
      : '<p class="a-k">You have passed every course you need.</p><p class="a-v">Congratulations</p>';
    return;
  }
  const G = shownGrad(), p = shownPlan();
  if (G === Infinity || p.unplaced.length) {
    const un = p.unplaced.map(k => `<b>${esc(k)}</b>`).join(', ');
    el.innerHTML = `<p class="a-k">Some courses can't be planned</p><p class="a-s">${un} can never be taken: a prerequisite is missing from the degree, or the credit limits are too low. Check the degree below.</p>`;
    el.className = 'answer bad';
    return;
  }
  el.className = 'answer' + (scenario ? ' what-if' : '');
  let regular = 0, summers = 0;
  for (let i = 0; i <= G; i++) {
    const t = ctx.terms[i], e = p.terms.find(x => x.i === i);
    if (t.season === 'Summer') { if (e && e.credits) summers++; } else regular++;
  }
  const span = `${regular} semester${regular === 1 ? '' : 's'}${summers ? ` and ${summers} summer${summers === 1 ? '' : 's'}` : ''}, counting ${label(0)}`;
  let proof;
  if (scenario) {
    const extra = summersUsed(p) - summersUsed(res.plan);
    proof = G > res.G
      ? `<p class="a-proof warn">Instead of ${label(res.G)}: ${later(res.G, G)}.</p>`
      : `<p class="a-proof ok"><b>Same date as your plan.</b> ${extra > 0 ? `You'd catch up by using ${extra === 1 ? 'one more summer' : extra + ' more summers'}.` : 'The retake fits without any extra semester.'}</p>`;
  } else if (res.proven) {
    proof = `<p class="a-proof ok"><b>No plan can finish sooner.</b> ${reason()}</p>`;
  } else {
    proof = `<p class="a-proof">This is the best plan Masar found. It can't prove a faster one is impossible: the hard limit is ${label(res.lb.term)}.</p>`;
  }
  el.innerHTML = `<p class="a-k">${scenario ? `If you fail ${esc(scenario)}, you graduate in` : 'You graduate in'}</p>
    <p class="a-v">${label(G)}</p>
    <p class="a-s">${span}.</p>${proof}`;
}
// what fixes the earliest possible date, in one sentence
function reason() {
  const lb = res.lb;
  if (lb.capT >= lb.chainT) return `Your ${lb.needCredits} remaining credits can't fit into fewer semesters at up to ${S.settings.cap} credits each${+S.settings.summer ? ` and ${S.settings.summer} in summer` : ''}.`;
  const ch = lb.chain, last = ch.length ? ctx.get(ch[ch.length - 1]) : null;
  if (!last) return '';
  const once = last.offered.size === 1 ? `, and it's only taught in ${[...last.offered][0]}` : '';
  if (ch.length > 1) return `The prerequisite chain ${ch.map(esc).join(' → ')} takes ${ch.length} semesters in a row${once}.`;
  if (ch.standing) return `${esc(last.code)} needs ${ch.standing} credits before you can take it${once}.`;
  return `${esc(last.code)} is ${seasonsText(last)}.`;
}

/* ---------- the route map ---------- */
function renderLegend() {
  const items = prog.groups.map(g => `<span class="lg"><i style="--c:${COLORS[g.index % COLORS.length]}"></i>${esc(g.name)}</span>`);
  items.push('<span class="lg"><i class="risk-sign" aria-hidden="true">!</i>failing it delays graduation</span>');
  $('legend').innerHTML = items.join('');
}

function renderRoute() {
  const p = shownPlan(), G = shownGrad();
  const riskSet = new Set(scenario ? [] : risky().map(b => b.code));
  const userNoSummer = !(+S.settings.summer > 0);
  let total = ctx.doneCredits;
  const ipCr = sum([...ctx.inprog], k => ctx.get(k).cr);
  const stops = [`<li class="stop now"><div class="station"><span class="dot" aria-hidden="true"></span><b>Now</b><small>${ctx.doneCredits - ipCr} credits passed${ipCr ? `, ${ipCr} in progress` : ''}</small></div></li>`];
  if (G !== Infinity) {
    for (let i = 0; i <= G; i++) {
      const t = ctx.terms[i], e = p.terms.find(x => x.i === i);
      const list = e ? e.courses : [];
      if (!list.length) {
        if (t.season === 'Summer' && userNoSummer) continue;
        stops.push(`<li class="stop skip"><div class="station"><span class="dot" aria-hidden="true"></span><b>${t.label}</b><small>${t.season === 'Summer' ? 'free: not needed' : 'nothing to take'}</small></div></li>`);
        continue;
      }
      const passedHere = list.filter(k => k !== e.failed);
      total += sum(passedHere, k => ctx.get(k).cr);
      const cr = sum(list, k => ctx.get(k).cr);
      const items = list.map(k => {
        const c = ctx.get(k), failed = e.failed === k, retake = !failed && (ctx.failed.has(k) || (scenario === k && i > p.failedAt)), risk = riskSet.has(k);
        const aria = `${codeOf(k)}, ${nameOf(k)}, ${c.cr} credits, ${t.label}${failed ? ', failed in this scenario' : ''}${retake ? ', retake' : ''}${risk ? '. Failing it would delay graduation' : ''}`;
        return `<li><button class="course${risk ? ' risk' : ''}${retake ? ' retake' : ''}${failed ? ' failed' : ''}${c.free ? ' free' : ''}" data-code="${esc(k)}" ${failed ? 'data-failed="1"' : ''} style="--c:${colorOf(k)}" aria-label="${esc(aria)}">
          <span class="c-code">${esc(codeOf(k))}</span><span class="c-name">${esc(nameOf(k))}</span>
          <span class="c-meta">${c.cr} cr${failed ? '<em>failed</em>' : retake ? '<em>retake</em>' : ''}</span>${risk ? '<span class="risk-sign" aria-hidden="true">!</span>' : ''}</button></li>`;
      }).join('');
      stops.push(`<li class="stop${t.season === 'Summer' ? ' summer' : ''}${i === p.failedAt ? ' fail-term' : ''}"><div class="station"><span class="dot" aria-hidden="true"></span><b>${t.label}</b><small>${cr} credits, ${total} in total</small></div><ul class="courses">${items}</ul></li>`);
    }
  }
  stops.push(`<li class="stop end"><div class="station"><span class="dot" aria-hidden="true"></span><b>Graduate</b><small>${G === Infinity ? 'not reachable' : 'end of ' + label(G)}</small></div></li>`);
  $('route').innerHTML = `<div class="route-inner"><svg class="links" aria-hidden="true"></svg><ol class="stops">${stops.join('')}</ol></div>`;
  highlight();
}

function btnFor(code) {
  return document.querySelector(`#route .course[data-code="${CSS.escape(code)}"]:not([data-failed])`);
}
function highlight() {
  const focus = selected || preview;
  const route = $('route'), svg = route.querySelector('svg.links');
  route.querySelectorAll('.course').forEach(b => b.classList.remove('sel', 'rel'));
  route.classList.toggle('focusing', !!focus);
  if (!svg) return;
  svg.innerHTML = '';
  if (!focus || !btnFor(focus)) { route.classList.remove('focusing'); return; }
  const inner = route.querySelector('.route-inner');
  svg.setAttribute('width', inner.scrollWidth); svg.setAttribute('height', inner.scrollHeight);
  const box = inner.getBoundingClientRect();
  const target = btnFor(focus);
  target.classList.add('sel');
  const pre = M.codesIn(ctx.get(focus).pre).filter(k => btnFor(k));
  const next = [...ctx.prog.courses.values()].filter(c => M.codesIn(c.pre).includes(focus) && btnFor(c.code)).map(c => c.code);
  const r = el => { const b = el.getBoundingClientRect(); return { l: b.left - box.left, r: b.right - box.left, t: b.top - box.top, b: b.bottom - box.top, cx: (b.left + b.right) / 2 - box.left, cy: (b.top + b.bottom) / 2 - box.top }; };
  const line = (from, to, color) => {
    const a = r(from), b = r(to);
    let d;
    if (b.l > a.r - 4) d = `M${a.r},${a.cy} C${(a.r + b.l) / 2},${a.cy} ${(a.r + b.l) / 2},${b.cy} ${b.l - 3},${b.cy}`;
    else d = `M${a.cx},${a.b} C${a.cx},${(a.b + b.t) / 2} ${b.cx},${(a.b + b.t) / 2} ${b.cx},${b.t - 3}`;
    svg.insertAdjacentHTML('beforeend', `<path d="${d}" stroke="${color}"/><circle cx="${d.split(' ').pop().split(',')[0]}" cy="${d.split(' ').pop().split(',')[1]}" r="3.5" fill="${color}"/>`);
  };
  for (const k of pre) { const el = btnFor(k); el.classList.add('rel'); line(el, target, colorOf(k)); }
  for (const k of next) { const el = btnFor(k); el.classList.add('rel'); line(target, el, colorOf(focus)); }
}

const route = $('route');
route.addEventListener('pointerover', e => { const b = e.target.closest('.course:not([data-failed])'); if (b && b.dataset.code !== preview) { preview = b.dataset.code; highlight(); } });
route.addEventListener('pointerleave', () => { preview = null; highlight(); });
route.addEventListener('focusin', e => { const b = e.target.closest('.course:not([data-failed])'); preview = b ? b.dataset.code : null; highlight(); });
route.addEventListener('focusout', () => { preview = null; highlight(); });
route.addEventListener('click', e => {
  const b = e.target.closest('.course');
  if (!b) return;
  const code = b.dataset.code;
  selected = selected === code && !b.dataset.failed ? null : code;
  renderDetail(); highlight();
  if (selected) $('detail').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && selected && !document.querySelector('dialog[open]')) { selected = null; renderDetail(); highlight(); } });
addEventListener('resize', () => highlight());

/* ---------- one course in detail ---------- */
function preHtml(node, top = true) {
  if (!node) return 'nothing';
  if (node.credits) {
    const st = res.standing.find(s => s.credits === node.credits);
    const when = ctx.doneCredits >= node.credits ? 'you have them' : st && st.reachedAt != null ? `you reach them by the end of ${label(st.reachedAt)}` : 'not reached in this plan';
    return `<span class="pre">${node.credits} credits <small>${when}</small></span>`;
  }
  if (node.code) {
    const k = node.code, g = (S.student.grades || {})[k];
    let st, cls = '';
    if (g && g !== 'F' && g !== 'IP') { st = 'passed'; cls = 'ok'; }
    else if (g === 'IP') { st = 'in progress'; cls = 'ok'; }
    else { const i = plannedAt(k); st = i != null ? label(i) : 'not planned'; }
    return `<span class="pre ${cls}">${esc(k)} <small>${st}</small></span>`;
  }
  const s = node.items.map(n => preHtml(n, false)).join(node.op === 'and' ? ' and ' : ' or ');
  return top || node.op === 'and' ? s : `(${s})`;
}
function renderDetail() {
  const el = $('detail');
  if (!selected || !ctx.get(selected)) { el.hidden = true; el.innerHTML = ''; return; }
  const c = ctx.get(selected), g = groupOf(selected), at = plannedAt(selected);
  const next = [...prog.courses.values()].filter(x => M.codesIn(x.pre).includes(selected)).map(x => x.code);
  const f = res.fail.get(selected);
  let failLine = '';
  if (f && !scenario) {
    const last = at === res.G;
    failLine = f.grad > res.G
      ? `<p class="d-fail bad"><span class="risk-sign" aria-hidden="true">!</span><span>If you fail it, you graduate in <b>${label(f.grad)}</b> instead of ${label(res.G)}: ${later(res.G, f.grad)}${last ? ', since it is in your last semester' : ''}.</span><button class="btn ghost sm" data-show-fail="${esc(selected)}">Show that route</button></p>`
      : `<p class="d-fail ok"><span>If you fail it, you still graduate in ${label(res.G)}${summersUsed(f.plan) > summersUsed(res.plan) ? ', but only by using an extra summer' : ": there's room to retake it"}.</span><button class="btn ghost sm" data-show-fail="${esc(selected)}">Show that route</button></p>`;
  }
  el.style.setProperty('--c', colorOf(selected));
  el.innerHTML = `<div class="d-head"><span class="d-code">${esc(codeOf(selected))}</span><h3>${esc(nameOf(selected))}</h3><button class="x" data-close aria-label="Close course details">×</button></div>
    <dl>
      <div><dt>When</dt><dd>${at != null ? label(at) : 'not in this plan'}, ${c.cr} credits, ${esc(g ? g.name : '')}</dd></div>
      ${c.free ? '' : `<div><dt>Needs</dt><dd>${preHtml(c.pre)}</dd></div>
      <div><dt>Opens the way to</dt><dd>${next.length ? next.map(esc).join(', ') : 'no other course'}</dd></div>
      <div><dt>Taught</dt><dd>${seasonsText(c)}</dd></div>`}
    </dl>${failLine}`;
  el.hidden = false;
}
$('detail').addEventListener('click', e => {
  if (e.target.closest('[data-close]')) { selected = null; renderDetail(); highlight(); return; }
  const b = e.target.closest('[data-show-fail]');
  if (b) { scenario = b.dataset.showFail; selected = null; renderAll(); $('scenario').scrollIntoView({ block: 'nearest' }); }
});

function renderScenario() {
  const el = $('scenario');
  if (!scenario) { el.hidden = true; return; }
  const f = res.fail.get(scenario);
  el.innerHTML = `<p><span class="risk-sign" aria-hidden="true">!</span><span>Showing what happens if you fail <b>${esc(scenario)}</b> in ${label(f.plan.failedAt)}. The rest of the route is planned again around the retake.</span></p><button class="btn sm" id="backPlan">Back to my plan</button>`;
  el.hidden = false;
  $('backPlan').onclick = () => { scenario = null; renderAll(); };
}

/* ---------- insights ---------- */
function renderInsights() {
  const out = [];
  if (!ctx.required.length) { $('insights').innerHTML = '<li>Nothing left to plan.</li>'; return; }
  const G = res.G;
  const rk = risky();
  const total = sum(res.plan.terms.filter(t => t.i < G), t => t.courses.filter(k => !ctx.get(k).free).length);
  const sel = k => `<button class="link" data-pick="${esc(k)}">${esc(k)}</button>`;
  if (!rk.length) {
    out.push(['ok', `<b>You have room for a setback.</b> Failing any one course before your last semester wouldn't change your graduation date.`]);
  } else {
    const worst = rk.slice(0, 6).map(b => {
      const c = ctx.get(b.code);
      return `<li>${sel(b.code)} ${esc(c.name)}: ${label(b.grad)}, ${later(G, b.grad)}${c.offered.size === 1 ? ` (taught in ${[...c.offered][0]} only)` : ''}</li>`;
    }).join('');
    const head = rk.length / Math.max(1, total) > 0.6
      ? `<b>Your plan has almost no room for a setback.</b> Failing any of ${rk.length} of your ${total} courses would push graduation back. The worst:`
      : `<b>Don't fail these.</b> Each one would push graduation back:`;
    out.push(['warn', `${head}<ul class="sub">${worst}</ul>${rk.length > 6 ? `<p class="more">and ${rk.length - 6} more, marked with <span class="risk-sign" aria-hidden="true">!</span> on the route.</p>` : ''}`]);
  }
  out.push(['why', `<b>What sets your date.</b> ${reason()}`]);
  for (const s of res.neededSummers) out.push(['sum', `<b>${label(s.i)} is worth it.</b> Without it you'd graduate in ${label(s.without)}, ${later(G, s.without)}.`]);
  if (res.freedSummers.length) {
    const list = res.freedSummers.map(label);
    out.push(['sum', `<b>${list.length === 1 ? list[0] + " isn't" : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1] + " aren't"} needed.</b> You'd graduate in ${label(G)} either way, so the plan leaves ${list.length === 1 ? 'it' : 'them'} free.`]);
  }
  if (res.summerHelp) out.push(['sum', `<b>Summer courses would help.</b> With up to 9 credits each summer you could graduate in ${label(res.summerHelp.grad)} instead.`]);
  if (res.cap < +S.settings.cap) out.push(['load', `<b>You don't need ${S.settings.cap} credits a semester.</b> ${res.cap} is enough to graduate just as early, so the plan spreads your courses out.`]);
  const seen = new Set();
  for (const s of res.standing) {
    if (seen.has(s.credits) || s.reachedAt === -1) continue;
    seen.add(s.credits);
    const who = res.standing.filter(x => x.credits === s.credits).map(x => x.code);
    out.push(['why', `<b>${who.map(esc).join(' and ')} need${who.length === 1 ? 's' : ''} ${s.credits} credits.</b> ${s.reachedAt != null ? `You reach ${s.credits} by the end of ${label(s.reachedAt)}.` : `You don't reach ${s.credits} credits in this plan.`}`]);
  }
  if (ctx.failed.size) out.push(['load', `<b>Retake${ctx.failed.size > 1 ? 's' : ''}:</b> ${[...ctx.failed].map(k => `${esc(k)} in ${label(plannedAt(k, res.plan))}`).join(', ')}.`]);
  if (+S.settings.cap > 18) out.push(['load', `<b>${S.settings.cap} credits is a heavy semester.</b> Many universities need an advisor's approval above 18. Check your university's limit.`]);
  $('insights').innerHTML = out.map(([k, h]) => `<li class="in-${k}">${h}</li>`).join('');
}
$('insights').addEventListener('click', e => {
  const b = e.target.closest('[data-pick]');
  if (!b) return;
  scenario = null; selected = b.dataset.pick;
  renderAll();
  const el = btnFor(selected);
  if (el) { el.scrollIntoView({ block: 'nearest', inline: 'center' }); el.focus({ preventScroll: true }); }
});

/* ---------- progress and GPA ---------- */
function renderAudit() {
  const rows = ctx.groupInfo.map(info => {
    const g = info.group, need = g.credits || 0;
    const done = info.doneCr + (info.overflowCr || 0), ip = info.ipCr;
    const planned = sum(info.planned, k => ctx.get(k).cr);
    const pct = v => (need ? Math.min(100, (v / need) * 100) : 0).toFixed(1);
    const picked = g.type === 'pick' && info.planned.length ? `<small>Planned: ${info.planned.map(esc).join(', ')}</small>` : '';
    return `<li style="--c:${COLORS[g.index % COLORS.length]}"><div class="au-top"><b>${esc(g.name)}</b><span>${done}${ip ? ` + ${ip} in progress` : ''} of ${need}</span></div>
      <div class="bar" role="img" aria-label="${esc(g.name)}: ${done} of ${need} credits passed, ${ip} in progress, ${planned} planned"><i class="d" style="width:${pct(done)}%"></i><i class="p" style="width:${pct(ip)}%"></i></div>${picked}</li>`;
  });
  const done = sum(ctx.groupInfo, i => i.doneCr + (i.overflowCr || 0)), ip = sum(ctx.groupInfo, i => i.ipCr);
  $('audit').innerHTML = `<p class="au-total"><b>${done}</b> of ${prog.totalCredits} credits passed${ip ? `, ${ip} in progress` : ''}</p><ul class="audit">${rows.join('')}</ul>`;
}

let target = 3.5;
function letter(x) {
  const pts = Object.entries(M.GRADE_POINTS).filter(([k]) => k !== 'F');
  return pts.reduce((a, b) => (Math.abs(b[1] - x) < Math.abs(a[1] - x) ? b : a))[0];
}
function renderGpa() {
  const g = M.gpa(ctx);
  if (g.gpa == null) { $('gpa').innerHTML = '<p class="hint">Pick grades in "Courses you\'ve taken" to see your GPA and what you need for a target.</p>'; return; }
  const need = M.neededFor(g, target);
  let line;
  if (need == null) line = 'You have no graded courses left to change it.';
  else if (need > 4) {
    const best = (g.ptsNoF + 4 * g.remaining) / (g.crsNoF + g.remaining);
    line = `<b>Not reachable.</b> Even straight A's in your remaining ${g.remaining} credits would give ${best.toFixed(2)}.`;
  } else if (need <= 1) line = `<b>You're safe.</b> Passing your remaining ${g.remaining} credits with D's or better keeps you above ${target.toFixed(2)}.`;
  else line = `You need an average of <b>${need.toFixed(2)}</b> (about ${letter(need)}) in your remaining ${g.remaining} credits.`;
  $('gpa').innerHTML = `<div class="gpa-row"><p class="gpa-v">${g.gpa.toFixed(2)}</p><p class="hint">from ${g.credits} graded credits${ctx.failed.size ? ', including the F' + (ctx.failed.size > 1 ? "'s" : '') : ''}</p></div>
    <label class="gpa-t">To finish with <input id="target" type="number" min="1" max="4" step="0.05" value="${target.toFixed(2)}"></label>
    <p>${line}</p><p class="hint">This assumes a retaken F is replaced by the new grade. Universities differ, so check yours.</p>`;
  $('target').onchange = () => { const v = +$('target').value; if (v >= 1 && v <= 4) { target = v; renderGpa(); } };
}

/* ---------- courses taken ---------- */
function renderGroups() {
  const grades = S.student.grades || (S.student.grades = {});
  $('groups').innerHTML = prog.groups.map(g => {
    const rows = g.courses.map(k => {
      const c = prog.courses.get(k), v = grades[k] || '';
      const star = g.type === 'pick' ? `<button class="star" data-star="${esc(k)}" aria-pressed="${!!(S.student.picks || {})[k]}" aria-label="Plan ${esc(k)} as one of my electives">★</button>` : '<span class="star-gap"></span>';
      return `<li data-find="${esc((k + ' ' + c.name).toLowerCase())}" class="${v ? 'has' : ''}${v === 'F' ? ' f' : ''}">${star}<span class="g-code">${esc(k)}</span><span class="g-name">${esc(c.name)}</span>
        <select data-grade="${esc(k)}" aria-label="Grade for ${esc(k)} ${esc(c.name)}">${GRADES.map(([val, t]) => `<option value="${val}"${val === v ? ' selected' : ''}>${t}</option>`).join('')}</select></li>`;
    }).join('');
    const rule = g.type === 'all' ? `all ${g.credits} credits` : g.type === 'pick' ? `choose ${g.credits} credits` : `${g.credits} credits of any courses`;
    const freeNote = g.type === 'free' ? '<p class="hint">Free electives can be any course, so they show as open slots on the route.</p>' : '';
    return `<section class="grp" style="--c:${COLORS[g.index % COLORS.length]}"><h3>${esc(g.name)} <small>${rule}</small></h3>${freeNote}<ul>${rows}</ul></section>`;
  }).join('');
  applyFilter();
}
function applyFilter() {
  const q = $('filter').value.trim().toLowerCase();
  document.querySelectorAll('#groups li').forEach(li => { li.hidden = !!q && !li.dataset.find.includes(q); });
}
$('filter').oninput = applyFilter;
$('groups').addEventListener('change', e => {
  const s = e.target.closest('[data-grade]');
  if (!s) return;
  const k = s.dataset.grade;
  if (s.value) S.student.grades[k] = s.value; else delete S.student.grades[k];
  const li = s.closest('li'); li.className = (s.value ? 'has' : '') + (s.value === 'F' ? ' f' : '');
  S.studentId = null; scenario = null;
  update();
});
$('groups').addEventListener('click', e => {
  const b = e.target.closest('[data-star]');
  if (!b) return;
  const picks = S.student.picks || (S.student.picks = {});
  const k = b.dataset.star;
  if (picks[k]) delete picks[k]; else picks[k] = true;
  b.setAttribute('aria-pressed', String(!!picks[k]));
  S.studentId = null;
  update();
});

/* ---------- the degree: info, files and editor ---------- */
function renderDegree() {
  const ex = !S.degree;
  $('degName').innerHTML = `Loaded: <b>${esc(prog.name)}</b>${ex ? ' (made up for the demo)' : ''}, ${prog.courses.size} courses, ${prog.totalCredits} credits.`;
  $('resetDeg').hidden = ex;
  $('degMsg').innerHTML = prog.errors.length ? `<b>Problems in this degree:</b> ${prog.errors.slice(0, 6).map(esc).join('; ')}${prog.errors.length > 6 ? ` and ${prog.errors.length - 6} more` : ''}. Open the editor to fix them.` : '';
  $('degMsg').className = 'msg' + (prog.errors.length ? ' bad' : '');
}
const download = (name, text, type) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
const rawDegree = () => clone(S.degree || window.MASAR_EXAMPLE);
$('exportDeg').onclick = () => download('degree.json', JSON.stringify(rawDegree(), null, 2), 'application/json');
$('template').onclick = () => {
  const d = rawDegree();
  const q = v => (/[",\n]/.test(v) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
  const gname = id => (d.groups.find(g => g.id === id) || {}).name || '';
  const lines = [['code', 'name', 'credits', 'group', 'prerequisites', 'offered'].join(',')]
    .concat(d.courses.map(c => [c.code, c.name, c.cr, gname(c.group), c.pre || '', (c.offered || M.SEASONS).join(' ')].map(q).join(',')));
  download('degree-template.csv', lines.join('\r\n'), 'text/csv');
};
$('resetDeg').onclick = () => { S.degree = null; S.student = clone(window.MASAR_STUDENTS.sara); S.studentId = 'sara'; scenario = null; selected = null; update(); renderGroups(); };
$('print').onclick = () => print();

$('fileIn').onchange = async () => {
  const f = $('fileIn').files[0];
  $('fileIn').value = '';
  if (!f) return;
  const text = await f.text();
  try {
    const raw = /\.json$/i.test(f.name) || /^\s*\{/.test(text) ? fromJSON(text) : fromCSV(text);
    openEditor(raw, `Loaded ${raw.courses.length} courses from ${f.name}. Check the groups and their credits, then save.`);
  } catch (e) {
    $('degMsg').textContent = `Couldn't read ${f.name}: ${e.message}`;
    $('degMsg').className = 'msg bad';
  }
};
function fromJSON(text) {
  const d = JSON.parse(text);
  if (!d || !Array.isArray(d.courses) || !Array.isArray(d.groups)) throw new Error('it needs a list of "courses" and "groups"');
  return d;
}
function fromCSV(text) {
  const rows = window.MarsadCSV.parse(text);
  if (rows.length < 2) throw new Error('it has no course rows');
  const head = rows[0].map(h => h.trim().toLowerCase());
  const col = (...names) => head.findIndex(h => names.some(n => h === n || h.startsWith(n)));
  const ix = { code: col('code', 'course code', 'course'), name: col('name', 'title', 'course name'), cr: col('credits', 'credit', 'cr', 'ch', 'hours'), group: col('group', 'category', 'requirement', 'type'), pre: col('prerequisites', 'prerequisite', 'prereq', 'pre'), offered: col('offered', 'semesters', 'terms', 'semester') };
  if (ix.code < 0) throw new Error('there is no "code" column');
  const groups = new Map();
  const courses = rows.slice(1).filter(r => (r[ix.code] || '').trim()).map(r => {
    const gname = ((ix.group >= 0 && r[ix.group]) || 'Courses').trim();
    if (!groups.has(gname)) {
      const lower = gname.toLowerCase();
      groups.set(gname, { id: 'g' + groups.size, name: gname, type: /free/.test(lower) ? 'free' : /elective|option/.test(lower) ? 'pick' : 'all', credits: 0 });
    }
    const off = ix.offered >= 0 ? String(r[ix.offered] || '') : '';
    const offered = [/fall|autumn/i.test(off) && 'Fall', /spring/i.test(off) && 'Spring', /summer/i.test(off) && 'Summer'].filter(Boolean);
    return { code: r[ix.code].trim(), name: ix.name >= 0 ? (r[ix.name] || '').trim() : '', cr: ix.cr >= 0 ? +r[ix.cr] || 3 : 3, group: groups.get(gname).id, pre: ix.pre >= 0 ? (r[ix.pre] || '').trim() : '', offered: offered.length ? offered : M.SEASONS.slice() };
  });
  // a first guess for elective groups: half their courses, in whole 3-credit courses; the student sets the real number in the editor
  for (const g of groups.values()) if (g.type !== 'all') g.credits = Math.max(3, Math.round(sum(courses.filter(c => c.group === g.id), c => c.cr) / 6) * 3);
  const all = [...groups.values()];
  return { name: 'My degree', totalCredits: sum(all, g => (g.type === 'all' ? sum(courses.filter(c => c.group === g.id), c => c.cr) : g.credits)), groups: all, courses };
}

let draft = null;
const dlg = $('editor');
function openEditor(raw, msg) {
  draft = clone(raw || rawDegree());
  $('edName').value = draft.name || '';
  $('edTotal').value = draft.totalCredits || '';
  $('edFilter').value = '';
  edGroups(); edCourses(); edCheck();
  if (msg) $('edProblems').insertAdjacentHTML('afterbegin', `<li class="info">${esc(msg)}</li>`);
  dlg.showModal();
}
$('editDeg').onclick = () => openEditor();
function edGroups() {
  $('edGroups').tBodies[0].innerHTML = draft.groups.map((g, i) => {
    const used = draft.courses.some(c => c.group === g.id);
    return `<tr data-g="${i}"><td><input data-gk="name" value="${esc(g.name)}" aria-label="Group name"></td>
      <td><select data-gk="type" aria-label="Rule for ${esc(g.name)}"><option value="all"${g.type === 'all' ? ' selected' : ''}>Take all</option><option value="pick"${g.type === 'pick' ? ' selected' : ''}>Choose</option><option value="free"${g.type === 'free' ? ' selected' : ''}>Free electives</option></select></td>
      <td><input data-gk="credits" type="number" min="0" max="200" value="${g.type === 'all' ? '' : +g.credits || 0}" ${g.type === 'all' ? 'disabled placeholder="all"' : ''} aria-label="Credits for ${esc(g.name)}"></td>
      <td><button type="button" class="x" data-gdel="${i}" ${used ? 'disabled title="Move its courses to another group first"' : ''} aria-label="Remove group ${esc(g.name)}">×</button></td></tr>`;
  }).join('');
}
function edCourses() {
  const opts = draft.groups.map(g => `<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('');
  $('edCourses').tBodies[0].innerHTML = draft.courses.map((c, i) => `<tr data-c="${i}" data-find="${esc((c.code + ' ' + c.name).toLowerCase())}">
    <td><input data-ck="code" value="${esc(c.code)}" class="w-code" aria-label="Course code"></td>
    <td><input data-ck="name" value="${esc(c.name)}" aria-label="Name of ${esc(c.code)}"></td>
    <td><input data-ck="cr" type="number" min="0" max="12" value="${+c.cr || 3}" class="w-cr" aria-label="Credits of ${esc(c.code)}"></td>
    <td><select data-ck="group" aria-label="Group of ${esc(c.code)}">${opts.replace(`value="${esc(c.group)}"`, `value="${esc(c.group)}" selected`)}</select></td>
    <td><input data-ck="pre" value="${esc(c.pre || '')}" class="w-pre" aria-label="Prerequisites of ${esc(c.code)}"></td>
    ${M.SEASONS.map(s => `<td><input type="checkbox" data-off="${s}" ${(c.offered || M.SEASONS).includes(s) ? 'checked' : ''} aria-label="${esc(c.code)} offered in ${s}"></td>`).join('')}
    <td><button type="button" class="x" data-cdel="${i}" aria-label="Remove ${esc(c.code)}">×</button></td></tr>`).join('');
  edFilter();
}
function edFilter() {
  const q = $('edFilter').value.trim().toLowerCase();
  [...$('edCourses').tBodies[0].rows].forEach(r => { r.hidden = !!q && !r.dataset.find.includes(q); });
}
let edTimer = 0;
function edCheck() {
  const p = M.loadProgramme(draft);
  $('edProblems').innerHTML = p.errors.length
    ? p.errors.slice(0, 12).map(e => `<li>${esc(e)}</li>`).join('') + (p.errors.length > 12 ? `<li>and ${p.errors.length - 12} more</li>` : '')
    : `<li class="ok">No problems found: ${p.courses.size} courses, ${p.totalCredits} credits.</li>`;
}
dlg.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'edName') draft.name = t.value;
  else if (t.id === 'edTotal') draft.totalCredits = +t.value || 0;
  else if (t.id === 'edFilter') return edFilter();
  else if (t.dataset.gk) { const g = draft.groups[+t.closest('tr').dataset.g]; g[t.dataset.gk] = t.dataset.gk === 'credits' ? +t.value || 0 : t.value; if (t.dataset.gk === 'type') edGroups(); }
  else if (t.dataset.ck) { const c = draft.courses[+t.closest('tr').dataset.c]; c[t.dataset.ck] = t.dataset.ck === 'cr' ? +t.value || 0 : t.value; }
  else if (t.dataset.off) { const c = draft.courses[+t.closest('tr').dataset.c]; const s = new Set(c.offered || M.SEASONS); t.checked ? s.add(t.dataset.off) : s.delete(t.dataset.off); c.offered = M.SEASONS.filter(x => s.has(x)); }
  clearTimeout(edTimer); edTimer = setTimeout(edCheck, 250);
});
dlg.addEventListener('change', e => { if (e.target.dataset.gk === 'name') { edCourses(); } });
dlg.addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.gdel != null) { draft.groups.splice(+t.dataset.gdel, 1); edGroups(); edCheck(); }
  if (t.dataset.cdel != null) { draft.courses.splice(+t.dataset.cdel, 1); edCourses(); edGroups(); edCheck(); }
});
dlg.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.preventDefault(); });
$('addGroup').onclick = () => { draft.groups.push({ id: 'g' + Date.now().toString(36), name: 'New group', type: 'pick', credits: 3 }); edGroups(); edCourses(); edCheck(); };
$('addCourse').onclick = () => {
  if (!draft.groups.length) draft.groups.push({ id: 'g0', name: 'Courses', type: 'all' });
  draft.courses.push({ code: '', name: '', cr: 3, group: draft.groups[0].id, pre: '', offered: M.SEASONS.slice() });
  $('edFilter').value = '';
  edCourses(); edGroups(); edCheck();
  const rows = $('edCourses').tBodies[0].rows;
  rows[rows.length - 1].querySelector('input').focus();
};
dlg.addEventListener('close', () => {
  if (dlg.returnValue !== 'save' || !draft) return;
  draft.courses = draft.courses.filter(c => String(c.code).trim());
  draft.courses.forEach(c => { c.code = M.normCode(c.code); });
  S.degree = draft; S.studentId = null; scenario = null; selected = null;
  draft = null;
  update(); renderGroups();
});

/* ---------- 1 and 2: the student's own study plan and transcript ---------- */
const I = window.MasarImport, T = window.MasarTimetable;
S.texts = S.texts || {};
S.prefs = S.prefs || { earliest: 0, latest: 0, daysOff: [], fewerDays: false };
if (S.texts.times == null && !S.degree) S.texts.times = window.MASAR_EXAMPLE_TIMES();
$('planText').value = S.texts.plan || '';
$('takenText').value = S.texts.taken || '';
$('timesText').value = S.texts.times || '';
const say = (id, html, bad) => { $(id).innerHTML = html; $(id).className = 'msg' + (bad ? ' bad' : html ? ' good' : ''); };
const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
// the semester most students register for next: Fall during the first half of the year, Spring during the second
function upcoming() { const d = new Date(), m = d.getMonth() + 1; return m <= 8 ? { season: 'Fall', year: d.getFullYear() } : { season: 'Spring', year: d.getFullYear() + 1 }; }

async function fileText(input, msgId) {
  const f = input.files[0];
  input.value = '';
  if (!f) return null;
  try {
    if (/\.pdf$/i.test(f.name) || f.type === 'application/pdf') { say(msgId, `Reading ${esc(f.name)}…`); return { name: f.name, text: await I.pdfText(f) }; }
    return { name: f.name, text: await f.text() };
  } catch (e) {
    say(msgId, `Couldn't read ${esc(f.name)}. ${/import|fetch|network/i.test(e.message) ? 'Reading PDFs needs an internet connection the first time.' : 'If it is a scanned image, copy the text by hand or ask your university for the text version.'}`, true);
    return null;
  }
}

function readPlan(text, from) {
  S.texts.plan = text; save();
  if (!text.trim()) { say('planMsg', 'Paste your study plan first, or choose the file.', true); return; }
  let raw;
  try {
    if (/^\s*\{/.test(text)) raw = fromJSON(text);
    else if (/^[^\n]*\b(code|course)\b[^\n]*,/i.test(text)) raw = fromCSV(text);
    else raw = I.parsePlan(text);
  } catch (e) { say('planMsg', `Couldn't read it: ${esc(e.message)}`, true); return; }
  if (!raw.courses.length) { say('planMsg', "No course codes found. Masar looks for codes like MIS 220 or 0401220 at the start of each line. If you copied from a PDF, try choosing the PDF file instead.", true); return; }
  const notes = raw.notes || [];
  delete raw.notes;
  say('planMsg', `Found ${plural(raw.courses.length, 'course')} in ${plural(raw.groups.length, 'group')}. Check them in the window that opened, then press "Save and plan".`);
  openEditor(raw, `Read ${plural(raw.courses.length, 'course')} from ${from}. Check each group's rule and credits, then save.`);
  notes.forEach(n => $('edProblems').insertAdjacentHTML('beforeend', `<li class="info">${esc(n)}</li>`));
  pendingPlan = { example: !!S.studentId };
}
let pendingPlan = null;
$('readPlan').onclick = () => readPlan($('planText').value, 'your text');
$('planFile').onchange = async () => {
  const r = await fileText($('planFile'), 'planMsg');
  if (!r) return;
  if (/\.csv$|\.tsv$/i.test(r.name)) { try { const raw = fromCSV(r.name.endsWith('.tsv') ? r.text.replace(/\t/g, ',') : r.text); say('planMsg', ''); openEditor(raw, `Read ${plural(raw.courses.length, 'course')} from ${r.name}. Check the groups and their credits, then save.`); pendingPlan = { example: !!S.studentId }; } catch (e) { say('planMsg', `Couldn't read ${esc(r.name)}: ${esc(e.message)}`, true); } return; }
  $('planText').value = r.text;
  readPlan(r.text, r.name);
};
// a newly read study plan starts a blank record, unless the student has already entered their own grades
dlg.addEventListener('close', () => {
  if (!pendingPlan) return;
  const wasExample = pendingPlan.example;
  pendingPlan = null;
  if (dlg.returnValue !== 'save') { say('planMsg', 'Not saved. Press "Read my study plan" to look at it again.'); return; }
  if (wasExample) { S.student = { start: upcoming(), grades: {}, picks: {}, outside: [] }; S.studentId = null; }
  S.texts.times = S.texts.times === window.MASAR_EXAMPLE_TIMES() ? '' : S.texts.times;
  $('timesText').value = S.texts.times || '';
  update(); renderGroups();
  say('planMsg', `Your study plan is loaded: ${plural(prog.courses.size, 'course')}, ${prog.totalCredits} credits. ${S.texts.taken || S.texts.left ? 'Your courses were matched to it again.' : 'Next, add the courses you\'ve taken.'}`);
  if (S.texts.step2 === 'left' && S.texts.left) readLeft(S.texts.left);
  else if (S.texts.taken) readTaken(S.texts.taken, 'your text');
}, { capture: false });

function readTaken(text, from) {
  S.texts.taken = text; save();
  if (!text.trim()) { say('takenMsg', 'Paste your transcript or a list of your courses first.', true); return; }
  const r = I.parseTranscript(text, prog);
  const inPlan = Object.entries(r.grades);
  if (!inPlan.length && !r.outside.length) { say('takenMsg', 'No course codes found. Each course needs its code, like MIS 220, and its grade on the same line.', true); return; }
  const count = g => inPlan.filter(([, v]) => v === g).length;
  const passed = inPlan.filter(([, v]) => v !== 'F' && v !== 'IP').length;
  S.student = { start: r.start || S.student.start || upcoming(), grades: r.grades, picks: S.student.picks || {}, outside: r.outside };
  S.studentId = null; scenario = null; selected = null;
  update(); renderGroups();
  const bits = [`${passed} passed`];
  if (count('F')) bits.push(`${count('F')} failed, to retake`);
  if (count('IP')) bits.push(`${count('IP')} in progress`);
  let msg = `Read ${from}: ${plural(inPlan.length, 'course')} from your plan, ${bits.join(', ')}.`;
  if (r.outside.length) msg += ` ${plural(r.outside.length, 'course')} (${r.outside.slice(0, 4).map(o => esc(o.code)).join(', ')}${r.outside.length > 4 ? '…' : ''}) ${r.outside.length === 1 ? "isn't" : "aren't"} in your study plan, so ${r.outside.length === 1 ? 'it counts as a free elective' : 'they count as free electives'}. If one is the same course under another code, set its grade in "Courses you've taken" below.`;
  if (r.skipped.length) msg += ` Skipped ${plural(r.skipped.length, 'withdrawn or incomplete course')}.`;
  if (r.latest) msg += ` Your record ends in ${r.latest.season} ${r.latest.year}, so the plan starts in ${S.student.start.season} ${S.student.start.year}.`;
  if (!S.degree) msg += ' These were matched against the example degree. Add your study plan in step 1 to match your real one.';
  say('takenMsg', msg);
}
$('readTaken').onclick = () => readTaken($('takenText').value, 'your text');
$('takenFile').onchange = async () => {
  const r = await fileText($('takenFile'), 'takenMsg');
  if (!r) return;
  $('takenText').value = r.text;
  readTaken(r.text, r.name);
};


/* step 2, the other way: what's left, in plain words */
function step2Tab(which) {
  const left = which === 'left';
  $('tabLeft').setAttribute('aria-selected', String(left)); $('tabTranscript').setAttribute('aria-selected', String(!left));
  $('paneLeft').hidden = !left; $('paneTranscript').hidden = left;
  S.texts.step2 = which; save();
}
$('tabLeft').onclick = () => step2Tab('left');
$('tabTranscript').onclick = () => step2Tab('transcript');
document.querySelector('.seg').addEventListener('keydown', e => {
  if (!/Arrow(Left|Right)/.test(e.key)) return;
  const next = $('tabLeft').getAttribute('aria-selected') === 'true' ? 'transcript' : 'left';
  step2Tab(next); $(next === 'left' ? 'tabLeft' : 'tabTranscript').focus();
});
$('leftText').value = S.texts.left || '';
if (S.texts.step2 === 'left') step2Tab('left');

function readLeft(text) {
  S.texts.left = text; save();
  if (!text.trim()) { say('leftMsg', 'Write what you have left first, for example: "everything except the internship and one elective".', true); return; }
  const r = I.parseLeft(text, prog);
  if (!r.left.length && !r.taken.length && !r.electives.length) { say('leftMsg', `Masar couldn't find any course from your study plan in that. Use course names or codes as your plan writes them${S.degree ? '' : ', and load your own study plan in step 1 first'}.`, true); return; }
  const start = S.studentId ? upcoming() : S.student.start;
  const st = I.studentFromLeft(r, prog, start);
  S.student = { start: st.start, grades: st.grades, picks: st.picks, groupDone: st.groupDone, outside: [] };
  S.studentId = null; scenario = null; selected = null;
  update(); renderGroups();
  const name = k => `<b>${esc(k)}</b> ${esc(prog.courses.get(k).name)}`;
  let msg;
  if (r.mode === 'left') {
    const items = r.left.map(name);
    for (const gi of ctx.groupInfo) {
      if (gi.group.type === 'all') continue;
      const extra = gi.planned.filter(k => !r.left.includes(k));
      if (extra.length) items.push(`${plural(extra.length, gi.group.type === 'free' ? 'free elective' : 'elective')} from ${esc(gi.group.name)}`);
    }
    const doneE = r.electives.flatMap(e => e.not).map(n => I.findCourse(n, prog)).filter(Boolean).map(f => f.code);
    msg = `Understood. Left to take: ${items.join(', ') || 'nothing'}.${doneE.length ? ` Counted ${doneE.map(esc).join(' and ')} as done.` : ''} Everything else counts as passed.`;
    const n = r.left.length;
    if (r.said && r.said !== n) msg += ` You said ${r.said} courses are left; Masar found ${n} by name. Check the list below.`;
  } else msg = `Understood. Counted ${plural(r.taken.length, 'course')} as passed: ${r.taken.map(esc).join(', ')}.`;
  const unknown = [...new Set(r.unmatched)];
  if (unknown.length) msg += ` <span class="bad-t">Couldn't find ${unknown.map(u => `"${esc(u)}"`).join(', ')} in ${S.degree ? 'your study plan' : 'the example degree'}.</span>`;
  for (const t of r.ties) msg += ` "${esc(t.phrase)}" matches ${t.codes.map(esc).join(', ')}; Masar used ${esc(t.codes[0])}. Write the code to choose another.`;
  st.notes.forEach(n => { msg += ' ' + esc(n); });
  if (!S.degree) msg += ' This used the made-up example degree. Load your own study plan in step 1 and press "Plan from this" again.';
  msg += ' No grades were given, so the grade point average stays empty.';
  say('leftMsg', msg);
}
$('readLeft').onclick = () => readLeft($('leftText').value);

/* ---------- your next semester: what to take, and a timetable ---------- */
let unlocks = null, ttOption = 0, ttCache = null;
function nextIdx() { const t = res.plan.terms.filter(x => x.courses.length).map(x => x.i); return t.length ? Math.min(...t) : null; }
function eligibleAt(i) {
  const season = ctx.terms[i].season;
  return ctx.required.filter(k => { const c = ctx.get(k); return !c.free && c.offered.has(season) && M.satisfied(c.pre, ctx.done, ctx.doneCredits); });
}
const delayOf = k => { const f = res.fail.get(k); return f && f.grad > res.G && f.grad !== Infinity && res.G !== Infinity ? f.grad : null; };

function renderNext() {
  unlocks = new Map();
  for (const c of prog.courses.values()) for (const k of M.codesIn(c.pre)) { if (!unlocks.has(k)) unlocks.set(k, []); unlocks.get(k).push(c.code); }
  const i = nextIdx();
  ttCache = null;
  if (i == null) { $('nextSub').textContent = ''; $('recs').innerHTML = '<p>Nothing left to plan. Congratulations!</p>'; $('tt').innerHTML = ''; return; }
  const term = shownPlan().terms.find(t => t.i === i) || res.plan.terms.find(t => t.i === i);
  const planTerm = res.plan.terms.find(t => t.i === i);
  $('nextTitle').textContent = `Your next semester: ${label(i)}`;
  $('nextSub').textContent = i > 0 ? `Nothing is planned before it${ctx.terms[0].season === 'Summer' ? ': your summers are off' : ''}.` : '';
  const rows = planTerm.courses.map(k => {
    const c = ctx.get(k), d = delayOf(k), opens = (unlocks.get(k) || []).filter(x => ctx.required.includes(x));
    const tags = [];
    if (c.free) tags.push('<span class="tag">Any course you like</span>');
    else if (d != null) tags.push(`<span class="tag warn"><span class="risk-sign" aria-hidden="true">!</span>Don't leave it: later means graduating in ${label(d)}</span>`);
    else tags.push('<span class="tag ok">Could move to a later semester</span>');
    if (ctx.failed.has(k)) tags.push('<span class="tag">Retake</span>');
    if (!c.free && c.offered.size === 1) tags.push(`<span class="tag">${[...c.offered][0]} only</span>`);
    if (opens.length) tags.push(`<span class="tag">Opens ${opens.length === 1 ? esc(opens[0]) : plural(opens.length, 'course')}</span>`);
    return `<li style="--c:${colorOf(k)}"><span class="r-code">${esc(codeOf(k))}</span><span class="r-name">${esc(nameOf(k))}</span><span class="r-cr">${c.cr} cr</span><span class="r-tags">${tags.join('')}</span></li>`;
  }).join('');
  const backups = eligibleAt(i).filter(k => !planTerm.courses.includes(k));
  const credits = sum(planTerm.courses, k => ctx.get(k).cr);
  $('recs').innerHTML = `<h3>Register for these ${plural(planTerm.courses.length, 'course')}, ${credits} credits</h3>
    <ul class="rec-list">${rows}</ul>
    ${backups.length ? `<p class="hint">If a class is full, these are also open to you now: ${backups.slice(0, 10).map(k => `<button class="link" data-pick="${esc(k)}">${esc(k)}</button>`).join(' ')}${backups.length > 10 ? ` and ${backups.length - 10} more` : ''}.</p>` : ''}`;
  renderPrefs();
  renderTimetable();
}
$('recs').addEventListener('click', e => {
  const b = e.target.closest('[data-pick]');
  if (!b) return;
  scenario = null; selected = b.dataset.pick;
  renderAll();
  const el = btnFor(selected);
  if (el) { $('route').scrollIntoView({ block: 'nearest' }); el.scrollIntoView({ block: 'nearest', inline: 'center' }); el.focus({ preventScroll: true }); }
  else $('detail').scrollIntoView({ block: 'nearest' });
});

const HOURS = [0, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
function renderPrefs() {
  const p = S.prefs;
  const opt = (v, t, cur) => `<option value="${v}"${v === cur ? ' selected' : ''}>${t}</option>`;
  $('prefEarly').innerHTML = opt(0, 'Any time', +p.earliest) + HOURS.slice(1, 7).map(h => opt(h * 60, I.hhmm(h * 60), +p.earliest)).join('');
  $('prefLate').innerHTML = opt(0, 'Any time', +p.latest) + HOURS.slice(8).map(h => opt(h * 60, I.hhmm(h * 60), +p.latest)).join('');
  $('prefOff').innerHTML = I.DAY_NAMES.slice(0, 6).map((d, k) => `<button class="day" data-off="${k}" aria-pressed="${(p.daysOff || []).includes(k)}">${d}</button>`).join('');
  $('prefFew').checked = !!p.fewerDays;
}
$('prefEarly').onchange = () => { S.prefs.earliest = +$('prefEarly').value; save(); retime(); };
$('prefLate').onchange = () => { S.prefs.latest = +$('prefLate').value; save(); retime(); };
$('prefFew').onchange = () => { S.prefs.fewerDays = $('prefFew').checked; save(); retime(); };
$('prefOff').onclick = e => {
  const b = e.target.closest('[data-off]');
  if (!b) return;
  const d = +b.dataset.off, set = new Set(S.prefs.daysOff || []);
  set.has(d) ? set.delete(d) : set.add(d);
  S.prefs.daysOff = [...set]; save();
  b.setAttribute('aria-pressed', String(set.has(d)));
  retime();
};
$('readTimes').onclick = () => { S.texts.times = $('timesText').value; save(); retime(true); };
$('exampleTimes').onclick = () => { $('timesText').value = S.texts.times = window.MASAR_EXAMPLE_TIMES(); save(); retime(true); };
function retime(fromButton) { ttCache = null; ttOption = 0; renderTimetable(fromButton); }

function buildTimetable() {
  const i = nextIdx();
  const planTerm = res.plan.terms.find(t => t.i === i);
  const parsed = I.parseClassTimes(S.texts.times || '');
  const byCode = new Map();
  for (const s of parsed.sections) { if (!byCode.has(s.code)) byCode.set(s.code, []); byCode.get(s.code).push(s); }
  const season = ctx.terms[i].season;
  const freeSlots = planTerm.courses.filter(k => ctx.get(k).free).length;
  const eligible = new Set(eligibleAt(i));
  const cands = [], skipped = [], names = new Map();
  for (const [code, sections] of byCode) {
    const c = prog.courses.get(code);
    names.set(code, c ? c.name : sections.find(s => s.name) ? sections.find(s => s.name).name : code);
    let weight = 0, slot = null, why = null;
    if (c) {
      if (planTerm.courses.includes(code)) { const d = delayOf(code); weight = 100 + (d != null ? 20 + Math.min(60, months(res.G, d)) * 2 : 0); }
      else if (ctx.passed.has(code)) why = 'you passed it already';
      else if (ctx.inprog.has(code)) why = "you're taking it now";
      else if (eligible.has(code)) weight = 10;
      else if (!c.offered.has(season)) why = `your plan has it in ${season === 'Summer' ? 'Fall or Spring' : 'another semester'}`;
      else if (!M.satisfied(c.pre, ctx.done, ctx.doneCredits)) why = `it needs ${esc(M.prereqText(c.pre))} first`;
      else if (c.group && prog.groups.find(g => g.id === c.group).type === 'pick') weight = 5;   // another elective from a group that still needs credits
      else why = "your plan doesn't need it";
    } else if (freeSlots) { weight = 100; slot = 'free'; }
    else why = "it isn't in your study plan and your free electives are planned later";
    if (why) skipped.push({ code, why });
    else cands.push({ code, cr: c ? c.cr : 3, weight, slot, sections });
  }
  const cap = ctx.terms[i].cap || +S.settings.cap;
  const sol = T.solve(cands, { cap, earliest: +S.prefs.earliest || 0, latest: +S.prefs.latest || 0, daysOff: S.prefs.daysOff || [], fewerDays: !!S.prefs.fewerDays, slots: { free: freeSlots }, top: 6 });
  // backups only stand in for planned courses that didn't fit; with nothing missing they are dropped
  const plannedN = planTerm.courses.length;
  const seenKeys = new Set();
  sol.options = sol.options.map(o => {
    const main = o.picks.filter(p => (cands.find(c => c.code === p.code) || {}).weight >= 100);
    const extra = o.picks.filter(p => !main.includes(p)).sort((x, y) => cands.find(c => c.code === y.code).weight - cands.find(c => c.code === x.code).weight);
    const picks = main.concat(extra.slice(0, Math.max(0, plannedN - main.length)));
    return { ...o, picks, credits: picks.reduce((t, p) => t + p.cr, 0), weight: picks.reduce((t, p) => t + cands.find(c => c.code === p.code).weight, 0) };
  }).filter(o => { const k = o.picks.map(p => p.code + '#' + p.section.id).sort().join(); if (seenKeys.has(k)) return false; seenKeys.add(k); return true; });
  const crOf = k => (cands.find(c => c.code === k) || {}).cr || 3;
  const closed = res.userClosed;
  const usedSummers = p => p.terms.filter(t => ctx.terms[t.i].season === 'Summer' && t.credits && t.i < p.grad + 1).map(t => t.i);
  const mine = new Set(usedSummers(res.plan));
  // plan without the summers the main plan leaves free; open them only if that would delay graduation
  const tight = new Set([...closed, ...ctx.terms.filter(t => t.season === 'Summer' && !mine.has(t.i) && t.i !== i).map(t => t.i)]);
  for (const o of sol.options) {
    const codes = o.picks.map(q => q.code);
    let p = M.planFirstTerm(ctx, codes, { at: i, closed: tight, crOf, restarts: 10 });
    if (p.grad > res.G || p.unplaced.length) { const q = M.planFirstTerm(ctx, codes, { at: i, closed, crOf, restarts: 10 }); if (q.grad < p.grad || (q.grad === p.grad && q.unplaced.length < p.unplaced.length)) p = q; }
    o.grad = p.grad;
    o.extraSummers = usedSummers(p).filter(k => !mine.has(k) && k !== i);
  }
  sol.options.sort((a, b) => a.grad - b.grad || a.extraSummers.length - b.extraSummers.length || b.weight - a.weight || a.cost - b.cost);
  sol.options = sol.options.slice(0, 3);
  return { i, planTerm, parsed, byCode, cands, skipped, sol, cap, names, freeSlots };
}

function renderTimetable(fromButton) {
  const i = nextIdx();
  if (i == null) return;
  if (!(S.texts.times || '').trim()) {
    $('tt').innerHTML = '';
    say('timesMsg', fromButton ? 'Paste the class times first.' : '', !!fromButton);
    return;
  }
  const tt = ttCache || (ttCache = buildTimetable());
  const { parsed, sol, planTerm, byCode, skipped, names } = tt;
  const n = parsed.sections.length;
  let msg = `Read ${plural(n, 'section')} of ${plural(byCode.size, 'course')}.`;
  if (parsed.problems.length) msg += ` ${parsed.problems.slice(0, 3).map(esc).join('. ')}${parsed.problems.length > 3 ? ` and ${parsed.problems.length - 3} more` : ''}.`;
  say('timesMsg', n ? msg : 'No sections found. Each line needs a course code, days like Mon Wed or MW, and a time like 9:30-10:45.', !n);
  if (!sol.options.length) { $('tt').innerHTML = n ? '<p class="msg bad">None of these sections fit your plan and preferences. Try allowing earlier or later classes, or fewer free days.</p>' : ''; return; }
  ttOption = Math.min(ttOption, sol.options.length - 1);
  const o = sol.options[ttOption];
  const tabs = sol.options.length > 1 ? `<div class="tt-tabs" role="tablist" aria-label="Timetable options">${sol.options.map((x, k) => `<button role="tab" aria-selected="${k === ttOption}" data-opt="${k}">Option ${k + 1}<small>${k ? diffText(sol.options[0], x) : `${plural(x.picks.length, 'course')}, ${dayRange(daysOn(x))}`}</small></button>`).join('')}</div>` : '';
  const days = daysOn(o);
  const extra = o.extraSummers.map(label);
  const gradLine = o.grad > res.G ? `<b class="bad-t">You'd graduate in ${label(o.grad)}</b>, ${later(res.G, o.grad)} than your plan.`
    : extra.length ? `<b class="warn-t">You still graduate in ${label(res.G)}, but only by taking classes in ${extra.join(' and ')}.</b>`
    : `<b class="ok-t">You still graduate in ${label(res.G)}.</b>`;
  const wanted = planTerm.courses.filter(k => !ctx.get(k).free);
  const missing = wanted.filter(k => !o.picks.some(p => p.code === k));
  const missingFree = tt.freeSlots - o.picks.filter(p => !prog.courses.has(p.code)).length;
  const reasons = missing.map(k => `<li><b>${esc(k)}</b> ${esc(ctx.get(k).name)}: ${leftOutWhy(k, o, tt)}${delayOf(k) != null ? ` Leaving it means graduating in ${label(delayOf(k))}.` : ' It fits in a later semester without changing your date.'}</li>`);
  if (missingFree > 0) reasons.push(`<li><b>${plural(missingFree, 'free elective')}</b>: add the class times of any course you'd like to take, and Masar will fit it in.</li>`);
  const extras = o.picks.filter(p => prog.courses.has(p.code) && !planTerm.courses.includes(p.code));
  $('tt').innerHTML = `${tabs}
    <div class="tt-sum"><p>${plural(o.picks.length, 'course')}, ${o.credits} credits, on campus ${days.map(d => I.DAY_NAMES[d]).join(', ')}. No clashes. ${gradLine}</p>
    ${extras.length ? `<p class="hint">${extras.map(p => esc(p.code)).join(', ')} ${extras.length === 1 ? 'is' : 'are'} not in your plan for this semester, but ${extras.length === 1 ? 'it fills' : 'they fill'} the space a missing course left.</p>` : ''}</div>
    ${week(o)}
    <div class="tt-two">
      <div><h4>Register for</h4><ul class="reg">${o.picks.slice().sort((a, b) => a.code.localeCompare(b.code)).map(p => `<li style="--c:${prog.courses.has(p.code) ? colorOf(p.code) : '#5E6672'}"><b>${esc(p.code)}</b> section ${esc(p.section.id)}<span>${esc(names.get(p.code) || '')}</span><small>${meetText(p.section)}</small></li>`).join('')}</ul></div>
      ${reasons.length ? `<div><h4>Left out</h4><ul class="left">${reasons.join('')}</ul></div>` : ''}
    </div>
    ${skipped.length ? `<details class="skipped"><summary>${plural(skipped.length, 'course')} in the list ${skipped.length === 1 ? "wasn't" : "weren't"} considered</summary><ul>${skipped.map(s => `<li><b>${esc(s.code)}</b>: ${s.why}.</li>`).join('')}</ul></details>` : ''}`;
}
$('tt').addEventListener('click', e => { const b = e.target.closest('[data-opt]'); if (b) { ttOption = +b.dataset.opt; renderTimetable(); $('tt').querySelector(`[data-opt="${ttOption}"]`).focus(); } });
$('tt').addEventListener('keydown', e => {
  const b = e.target.closest('[data-opt]');
  if (!b || !/Arrow(Left|Right)/.test(e.key)) return;
  const n = $('tt').querySelectorAll('[data-opt]').length;
  ttOption = (ttOption + (e.key === 'ArrowRight' ? 1 : n - 1)) % n;
  renderTimetable(); $('tt').querySelector(`[data-opt="${ttOption}"]`).focus();
});
const dayRange = ds => (ds.length > 2 && ds.every((d, k) => !k || d === ds[k - 1] + 1) ? `${I.DAY_NAMES[ds[0]]} to ${I.DAY_NAMES[ds[ds.length - 1]]}` : ds.map(d => I.DAY_NAMES[d]).join(' '));
function diffText(a, b) {
  const A = new Set(a.picks.map(p => p.code)), B = new Set(b.picks.map(p => p.code));
  const add = [...B].filter(k => !A.has(k)), drop = [...A].filter(k => !B.has(k));
  if (add.length && drop.length) return `${add.join(', ')} instead of ${drop.join(', ')}`;
  if (add.length) return `adds ${add.join(', ')}`;
  if (drop.length) return `without ${drop.join(', ')}`;
  const moved = b.picks.filter(p => a.picks.find(q => q.code === p.code).section.id !== p.section.id).map(p => p.code);
  return `other sections of ${moved.slice(0, 2).join(', ')}${moved.length > 2 ? '…' : ''}`;
}
const daysOn = o => [...new Set(o.picks.flatMap(p => p.section.meetings.map(m => m.d)))].sort((a, b) => a - b);
function meetText(s) {
  if (!s.meetings.length) return 'Online or time to be arranged';
  const groups = new Map();
  for (const m of s.meetings) { const k = m.s + '-' + m.e; if (!groups.has(k)) groups.set(k, { ...m, ds: [] }); groups.get(k).ds.push(I.DAY_NAMES[m.d]); }
  return [...groups.values()].map(g => `${g.ds.join(' ')} ${I.hhmm(g.s)} to ${I.hhmm(g.e)}`).join('; ');
}
function leftOutWhy(k, o, tt) {
  const secs = tt.byCode.get(k);
  if (!secs) return 'No class times entered for it. Add its sections above.';
  const blocked = tt.sol.blocked.get(k) || [];
  if (blocked.length === secs.length) {
    const w = new Set(blocked.map(b => b.why));
    return `every section ${[w.has('early') && `starts before ${I.hhmm(+S.prefs.earliest)}`, w.has('late') && `ends after ${I.hhmm(+S.prefs.latest)}`, w.has('day') && 'falls on a day you keep free'].filter(Boolean).join(' or ')}.`;
  }
  const used = sum(o.picks, p => p.cr);
  const c = ctx.get(k);
  const clashes = secs.filter(s => !blocked.some(b => b.id === s.id)).map(s => {
    const hit = o.picks.find(p => T.sectionsClash(p.section, s));
    if (!hit) return null;
    const m = s.meetings.find(a => hit.section.meetings.some(b => T.clash(a, b)));
    return `section ${esc(s.id)} clashes with ${esc(hit.code)} (${I.DAY_NAMES[m.d]} ${I.hhmm(m.s)})`;
  });
  if (clashes.every(Boolean)) return clashes.join('; ') + '.';
  if (used + c.cr > tt.cap) return `there's no room for it under your ${tt.cap}-credit limit.`;
  return 'a section fits, but taking it would leave out a more urgent course.';
}
function week(o) {
  const all = o.picks.flatMap(p => p.section.meetings.map(m => ({ ...m, p })));
  if (!all.length) return '';
  const days = [...new Set([0, 1, 2, 3, 4, ...all.map(m => m.d)])].sort((a, b) => a - b);
  const from = Math.floor(Math.min(...all.map(m => m.s)) / 60) * 60, to = Math.ceil(Math.max(...all.map(m => m.e)) / 60) * 60;
  const H = 52, px = t => ((t - from) / 60) * H;
  const hours = []; for (let t = from; t <= to; t += 60) hours.push(t);
  return `<div class="week" style="--h:${((to - from) / 60) * H}px" role="img" aria-label="Weekly timetable: ${esc(o.picks.map(p => p.code + ' ' + meetText(p.section)).join('. '))}">
    <div class="wk-times" aria-hidden="true">${hours.map(t => `<span style="top:${px(t)}px">${I.hhmm(t).replace(':00', '')}</span>`).join('')}</div>
    ${days.map(d => `<div class="wk-day" aria-hidden="true"><b>${I.DAY_NAMES[d]}</b><div class="wk-col">${hours.map(t => `<i style="top:${px(t)}px"></i>`).join('')}
      ${all.filter(m => m.d === d).map(m => `<div class="wk-c" style="top:${px(m.s)}px;height:${px(m.e) - px(m.s) - 2}px;--c:${prog.courses.has(m.p.code) ? colorOf(m.p.code) : '#5E6672'}"><b>${esc(m.p.code)}</b><span>${I.hhmm(m.s)}</span></div>`).join('')}</div></div>`).join('')}
  </div>`;
}

/* ---------- start ---------- */
function renderAll() {
  renderControls(); renderAnswer(); renderScenario(); renderLegend(); renderRoute(); renderDetail(); renderInsights(); renderAudit(); renderGpa(); renderDegree(); renderNext();
  $('introNote').hidden = !!S.degree;
}
compute();
renderAll();
renderGroups();
if (document.fonts) document.fonts.ready.then(() => highlight());
})();
