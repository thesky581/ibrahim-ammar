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

/* ---------- start ---------- */
function renderAll() {
  renderControls(); renderAnswer(); renderScenario(); renderLegend(); renderRoute(); renderDetail(); renderInsights(); renderAudit(); renderGpa(); renderDegree();
}
compute();
renderAll();
renderGroups();
if (document.fonts) document.fonts.ready.then(() => highlight());
})();
