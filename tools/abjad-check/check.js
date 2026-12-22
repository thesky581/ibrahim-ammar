/* Abjad automatic check: opens every stage of the course in a simulated browser, answers every question
   correctly, and reports anything broken before students see it.
   Run:  cd tools/abjad-check && npm install && node check.js        (exit code 1 = problems found)
         node check.js ar     the same for the Arabic interface: also no English left, no doubled choices
         PART=1/4 node check.js     plays only a quarter of the stages, so four can run side by side */
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const ROOT = path.resolve(__dirname, '../../abjad');
const AR = process.argv.includes('ar');
const [PART, PARTS] = (process.env.PART || '1/1').split('/').map(Number);
const problems = [], warnings = [];
const bad = (where, msg) => problems.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

/* ---- load the app ---- */
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const vc = new VirtualConsole();
let pageErrors = [];
vc.on('jsdomError', e => pageErrors.push(e.message));
vc.on('error', m => pageErrors.push(String(m)));
const dom = new JSDOM(indexHtml.replace(/<script[\s\S]*?<\/script>/g, ''), { url: 'http://localhost/abjad/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window;
w.fetch = () => Promise.resolve({ ok: false, json: () => Promise.resolve({}) });
w.Audio = function () { return { play() { return Promise.resolve(); }, pause() {}, addEventListener() {} }; };
w.HTMLMediaElement.prototype.play = () => Promise.resolve();
w.HTMLMediaElement.prototype.pause = () => {};
w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {};
w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} });
w.confirm = () => true; w.alert = () => {};
w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => () => ({ addColorStop() {} }) });
const scripts = [...indexHtml.matchAll(/<script src="([^"?]+)(\?v=([^"]*))?"/g)].filter(m => !/^https?:|^\//.test(m[1]));
const versions = new Set(scripts.filter(m => m[3]).map(m => m[3]));
if (versions.size > 1) bad('index.html', `scripts use different ?v= numbers: ${[...versions].join(', ')}`);
if (AR) scripts.splice(scripts.length - 1, 0, ['', 'data/ar.js']);
for (const m of scripts) {
  try { w.eval(fs.readFileSync(path.join(ROOT, m[1]), 'utf8')); } catch (e) { bad(m[1], 'does not load: ' + e.message); }
}
const A = w.__abjad;
if (process.env.SELFTEST && A) {   // plant three mistakes to prove the check catches them
  const l = A.ALL.find(x => (x.q || []).some(q => q[0] === 'c')); const q = l.q.find(q => q[0] === 'c'); q[2] = [q[2][0], q[2][0], ...q[2].slice(2)];
  A.ALL.find(x => x.text).text.lines[0][1] = '';
  const t = A.ALL.find(x => x.kind === 'read'); t.q = (t.q || []).concat([['c', 'broken', ['ok', 'no']]]);
  A.ALL.filter(x => x.text)[3].text.lines = null;
}
if (!A) { console.log('The app did not start. ' + problems.join('\n')); process.exit(1); }
A.S().teacher = true;

/* ---- offline list must name every data file ---- */
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const core = new Set([...sw.matchAll(/'([^']+)'/g)].map(m => m[1]));
const studyIds = [...sw.matchAll(/'(\d\d[a-z]?)'/g)].map(m => m[1]);
for (const m of scripts) {
  const f = m[1], s = f.match(/^data\/(?:study-)?u(\d\d[a-z]?)\.js$/);
  if (!core.has(f) && !(s && studyIds.includes(s[1]))) bad('sw.js', `${f} is not saved for offline use (add it to CORE)`);
}

/* ---- audio files ---- */
const mp3 = new Set(fs.readdirSync(path.join(ROOT, 'audio')).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
const missingAudio = new Map();
const needSound = (where, s) => {
  if (typeof s !== 'string') return;
  const t = A.sayClean(s);
  if (t && A.speakable(t) && !mp3.has(A.clipId(t))) missingAudio.set(A.clipId(t), `${where}: «${t}»`);
};

/* ---- the course data ---- */
const ids = new Map();
const norm = A.norm;
for (const u of A.UNITS) {
  if (!u.lessons.some(l => l.kind === 'test')) bad(u.id, 'unit has no exam');
  for (const l of u.lessons) {
    if (ids.has(l.id)) bad(l.id, `stage id used twice (also in ${ids.get(l.id)})`);
    ids.set(l.id, u.id);
    if (!l.title) bad(l.id, 'no title');
    (l.q || []).forEach((q, i) => {
      const where = `${l.id} question ${i + 1}`;
      const [t, a, b] = q;
      if (t === 'c' || t === 'l') {
        if (!Array.isArray(b) || b.length < 2) return bad(where, 'fewer than 2 choices');
        if (b.some(o => typeof o !== 'string' || !o.trim())) bad(where, 'an empty choice');
        const n = b.map(x => String(x).trim());
        if (new Set(n).size !== n.length) bad(where, `two choices are the same: ${b.join(' / ')}`);
        if (!a) bad(where, 'no question text');
      } else if (t === 'b') {
        if (!b || !String(b).trim()) bad(where, 'build question without an answer');
      } else if (t === 'k') {
        if (!b || !String(b).split('|').every(x => x.trim())) bad(where, 'typing question with an empty answer');
      } else if (t === 'm') {
        if (!Array.isArray(a) || a.length < 2) bad(where, 'match with fewer than 2 pairs');
        else {
          if (new Set(a.map(p => String(p[0]).trim())).size !== a.length) bad(where, 'two left sides are the same');
          if (new Set(a.map(p => String(p[1]).trim())).size !== a.length) bad(where, 'two right sides are the same');
        }
      } else if (t !== 's') bad(where, `unknown question type "${t}"`);
    });
    (l.v || []).forEach((v, i) => { if (String(v).split('|').length < 3) bad(`${l.id} word ${i + 1}`, `word line needs "arabic|sound|meaning": ${v}`); });
    if (l.text && !Array.isArray(l.text.lines)) bad(l.id, 'text has no lines');
    else if (l.text) l.text.lines.forEach((x, i) => { if (!x[0] || !x[1]) bad(`${l.id} line ${i + 1}`, 'text line missing Arabic or English'); needSound(`${l.id} line ${i + 1}`, x[0]); });
  }
}

/* ---- Arabic interface: English left on the screen ---- */
const latin = new Map();
const OK_LATIN = /^(name@example\.com|K7QM2X)$/;
function seeScreen(where) {
  if (!AR) return;
  const tw = w.document.createTreeWalker(w.document.body, 4);
  while (tw.nextNode()) {
    const n = tw.currentNode; if (n.parentElement.closest('script,style,noscript,[data-raw],textarea')) continue;
    const t = n.data.replace(/\s+/g, ' ').trim();
    if (/[A-Za-z]/.test(t) && !latin.has(t)) latin.set(t, where);
  }
  $$('[aria-label],[title],[placeholder]').forEach(el => ['aria-label', 'title', 'placeholder'].forEach(a => { const t = el.getAttribute(a); if (t && /[A-Za-z]/.test(t.replace('K7QM2X', '')) && !latin.has(t)) latin.set(t, where + ' ' + a); }));
}
const settle = () => new Promise(r => setTimeout(r, 0));
function seeQuestion(e, where) {
  if (!AR || !e) return;
  const dup = (list, what) => { const n = list.map(x => String(x).trim()); if (new Set(n).size !== n.length) bad(where, `Arabic: two ${what} are the same: ${n.join(' / ')} [${e.ask || 'match'}]`); };
  if (e.opts) dup(e.opts, 'choices');
  if (e.pairs) dup(e.pairs.map(p => p[1]), 'right sides');
}

/* ---- play every stage, answering everything correctly ---- */
const $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
const click = el => el && el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
let stages = 0, answered = 0;
async function answer(e, where) {
  const R = A.R();
  switch (e.t) {
    case 'teach': case 'text': case 'listen': return click($('#cont'));
    case 'c': case 'l': {
      const right = e.shuf.findIndex(x => x.ok);
      click($$('.opt')[right]); click($('#chk')); break;
    }
    case 'b': {
      const want = e.ans.split(' '), used = new Set();
      for (const wd of want) {
        const i = e.tiles.findIndex((t, k) => !used.has(k) && t === wd);
        if (i < 0) return bad(where, `build: tile «${wd}» is missing`);
        used.add(i); click($(`#bank .tile[data-i="${i}"]`));
      }
      click($('#chk')); break;
    }
    case 'k': {
      const ti = $('#ti');
      if (ti) { ti.value = e.ans[0]; ti.dispatchEvent(new w.Event('input')); }
      else for (const ch of [...e.ans[0].replace(/[\u064B-\u0652\u0670]/g, '')]) click($(`#kb button[data-k="${ch === ' ' ? ' ' : ch}"]`));
      click($('#chk')); break;
    }
    case 'm': {
      for (let i = 0; i < e.pairs.length; i++) { click($(`.match .opt[data-side="L"][data-i="${i}"]`)); click($(`.match .opt[data-side="R"][data-i="${i}"]`)); }
      await new Promise(r => setTimeout(r, 380));
      break;
    }
    default: R.i++; return A.showEx();   // tracing, speaking, writing, maze: shown, then skipped
  }
  answered++;
  if (AR) { await settle(); seeScreen(where); }
  if (R.lastOk === false) bad(where, `the right answer was marked wrong (${e.t}: ${String(e.ask || '').replace(/<[^>]+>/g, '').slice(0, 60)})`);
  click($('#cont'));
}
(async () => {
for (const l of A.ALL.filter((x, i) => i % PARTS === PART - 1)) {
  for (let round = 0; round < 3; round++) {
    pageErrors = [];
    let R;
    try { A.startLesson(l.id); R = A.R(); } catch (e) { bad(l.id, 'does not open: ' + e.message); break; }
    if (!R || R.l !== l) { bad(l.id, 'does not open'); break; }
    stages += round === 0;
    for (const e of R.queue) { needSound(l.id, e.say); needSound(l.id, e.ar); if (e.t === 'l') (e.opts || []).forEach(o => needSound(l.id, o)); }
    let steps = 0;
    while (A.R() === R && R.i < R.queue.length && steps++ < 400) {
      const q = R.queue[R.i], e = A.cur() || q, at = R.i, where = `${l.id} step ${at + 1}`;
      if (AR) { await settle(); seeScreen(where); seeQuestion(e, where); needSound(where, e.say); }
      try { await answer(e, where); } catch (err) { bad(where, `${e.t} screen crashed: ${err.message}`); R.i++; try { A.showEx(); } catch (x) { break; } }
      if (A.R() === R && R.i === at && R.queue[R.i] === q) { bad(where, `stuck on a ${e.t} screen`); R.i++; try { A.showEx(); } catch (x) { break; } }
    }
    if (steps >= 400) bad(l.id, 'never finishes');
    for (const m of pageErrors) bad(l.id, 'page error: ' + m);
    w.location.hash = '#/';
  }
}
/* exam pools never appear one by one above, so look at every question in them */
if (AR) {
  const I = w.ABJAD_AR;
  for (const u of A.UNITS) for (const q of A.unitPool(u)) {
    const e = I.item(q, true), where = `${u.id} exam`;
    seeQuestion(e, where); needSound(where, e.say);
    if (/[A-Za-z]/.test(String(e.ask || '').replace(/<[^>]+>/g, '') + (e.opts || []).join(''))) latin.set(`${e.ask} => ${(e.opts || []).join(' / ')}`, where);
  }
}

/* ---- the other pages ---- */

for (const h of ['#/', '#/words', '#/read', '#/notes', '#/me', '#/letters', '#/sessions', ...w.ABJAD.sessions.map(s => '#/sessions/' + s.id), ...w.ABJAD.wordSets.flatMap(s => ['#/words/' + s.id, `#/words/${s.id}/cards`]), ...A.UNITS.map((u, i) => '#/notes/' + i), ...A.ALL.filter(l => l.text).map(l => '#/read/' + l.id)]) {
  pageErrors = [];
  try { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); } catch (e) { bad('page ' + h, e.message); }
  if (AR) { await settle(); seeScreen('page ' + h); }
  if (!$('#view') || !$('#view').innerHTML.trim()) bad('page ' + h, 'is empty');
  for (const m of pageErrors) bad('page ' + h, m);
}

/* ---- report ---- */
for (const [t, where] of latin) if (!OK_LATIN.test(t)) bad(where, 'English left in the Arabic interface: ' + t.slice(0, 140));
for (const v of missingAudio.values()) warn('sound', 'no recorded clip (the phone voice is used instead): ' + v);
console.log(`Checked ${stages} stages and ${answered} answers, ${mp3.size} sound files.`);
if (warnings.length) console.log(`\n${warnings.length} warnings:\n  ` + warnings.slice(0, 40).join('\n  ') + (warnings.length > 40 ? `\n  ... and ${warnings.length - 40} more` : ''));
if (problems.length) { console.log(`\n${problems.length} PROBLEMS:\n  ` + problems.join('\n  ')); process.exit(1); }
console.log('\nNo problems found.'); process.exit(0);
})();
