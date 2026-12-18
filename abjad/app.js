/* Abjad engine: path, lessons, exercises, progress. All content lives in data/*.js (window.ABJAD). */
(function () {
'use strict';
const A = window.ABJAD;
const UNITS = A.units;
const LET = A.letters;                       // [{ch,name,en,sound,ex,exTr,exEn}]
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const view = $('#view');
const COLORS = [['#0E7C5A','#0A5C43'],['#2F6FDE','#1F4FA8'],['#C2410C','#8F2F08'],['#7C3AED','#5B21B6'],['#0F766E','#0B5751'],['#B45309','#83390A'],['#BE185D','#8D1246'],['#1D4ED8','#163B9F'],['#15803D','#0F5D2C'],['#9333EA','#6B21A8'],['#B91C1C','#861414']];

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hasAr = s => /[؀-ۿ]/.test(s);
// wrap runs of Arabic inside mixed text so they get the Arabic font and direction
const fmt = s => String(s).replace(/([؀-ۿﹰ-﻿][؀-ۿﹰ-﻿ً-ْ\s،؟()«»…\-ـ]*[؀-ۿﹰ-﻿ً-ْ؟)»…]|[؀-ۿ])/g, '<span class="ar">$1</span>');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const norm = s => String(s).replace(/[ً-ٰٟـ]/g, '').replace(/[؟?!.,،:؛"«»()]/g, '').replace(/\s+/g, ' ').trim();
const parseV = s => { const [ar, tr, en] = s.split('|'); return { ar, tr, en }; };
const today = () => new Date().toISOString().slice(0, 10);
const ICON = {
  spk: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  turtle: '<svg viewBox="0 0 24 24"><path d="M4 14c0-4 3.6-7 8-7s8 3 8 7H4zm-1 1h18l-1.5 2H18v2h-2v-2H8v2H6v-2H4.5zM20 10l2-1v3h-1.5"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 4c3-1 6-1 8 1 2-2 5-2 8-1v15c-3-1-6-1-8 1-2-2-5-2-8-1z"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M3 21l1-5L16 4l4 4L8 20zM14 6l4 4"/></svg>',
  cup: '<svg viewBox="0 0 24 24"><path d="M7 3h10v3h3v3a4 4 0 0 1-4 4 5 5 0 0 1-3 2.6V19h3v2H8v-2h3v-3.4A5 5 0 0 1 8 13a4 4 0 0 1-4-4V6h3zm-1 5v1a2 2 0 0 0 1 1.7V8zm12 0v2.7A2 2 0 0 0 19 9V8z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3zm6-3a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.9V22h2v-2.1a8 8 0 0 0 7-7.9z"/></svg>',
  ok: '<svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
  no: '<svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>'
};
const spkBtn = (text, cls = '', slow) => `<button type="button" class="spk ${cls}${slow ? ' slow' : ''}" data-say="${esc(text)}"${slow ? ' data-slow="1"' : ''} aria-label="${slow ? 'Play slowly' : 'Play sound'}">${slow ? ICON.turtle : ICON.spk}</button>`;

/* ---------- saved progress ---------- */
const KEY = 'abjad.v1';
const DEF = { done: {}, xp: 0, streak: 0, last: '', mistakes: [], teacher: false, rate: 0.8, translit: true, writings: {}, answered: 0, right: 0 };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign({}, DEF); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: progress lasts for this visit only */ } };

/* ---------- lessons index ---------- */
const ALL = [];
UNITS.forEach((u, ui) => {
  u.n = ui; u.col = COLORS[ui % COLORS.length];
  u.lessons.forEach(l => { l.unit = u; l.n = ALL.length; ALL.push(l); });
});
const byId = id => ALL.find(l => l.id === id);
const unlocked = l => S.teacher || l.n === 0 || !!S.done[ALL[l.n - 1].id] || !!S.done[l.id];
const VOCAB = [];
ALL.forEach(l => (l.v || []).forEach(s => VOCAB.push(parseV(s))));
const KIND = { letters: 'Letters', vocab: 'New words', grammar: 'Grammar', read: 'Reading', write: 'Writing', test: 'Unit test', sounds: 'Sounds' };

/* ---------- audio ---------- */
// Arabic sound: recorded clips (audio/<hash>.mp3) play as normal media, so they work on iPhone even
// with the silent switch on. The phone's own speech engine is only a fallback for text with no clip.
const sayClean = t => String(t || '').replace(/<[^>]+>/g, '').replace(/\s*(\.\.\.|…|←|→|\/|\|)\s*/g, '، ').replace(/[()«»"]/g, '').replace(/\s+/g, ' ').replace(/^[،\s]+|[،\s]+$/g, '').trim();
const speakable = t => /[\u0621-\u063F\u0641-\u064A\u0671-\u06D3]/.test(t) && !/[A-Za-z]/.test(t);
const clipId = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
let CLIPS = null;
fetch('audio/index.json').then(r => r.ok ? r.json() : []).then(a => { CLIPS = new Set(a); }).catch(() => { CLIPS = new Set(); });
const player = new Audio(); player.preload = 'auto';
let voice = null, playing = null;
// first tap: play a silent clip through the same player so later automatic plays are allowed on iPhone
const unlock = () => {
  removeEventListener('touchend', unlock, true); removeEventListener('click', unlock, true);
  if (playing) return;
  player.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
  const p = player.play(); if (p && p.catch) p.catch(() => {});
};
addEventListener('touchend', unlock, true); addEventListener('click', unlock, true);
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  voice = vs.find(v => /^ar[-_](AE|SA)/i.test(v.lang)) || vs.find(v => /^ar/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
let warned = false;
function stopSound() {
  playing = null;
  try { player.onended = player.onerror = null; player.pause(); } catch (e) {}
  try { if ('speechSynthesis' in window && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); } catch (e) {}
}
function speak(text, slow, onend) {
  const t = sayClean(text);
  if (!t || !speakable(t)) { if (onend) setTimeout(onend, 0); return; }
  stopSound();
  const token = playing = {};
  const done = () => { if (playing === token) { playing = null; if (onend) onend(); } };
  const id = clipId(t);
  if (!CLIPS || CLIPS.has(id)) {
    player.src = 'audio/' + id + '.mp3';
    player.playbackRate = Math.max(0.5, (slow ? S.rate - 0.3 : S.rate) / 0.8);
    if ('preservesPitch' in player) player.preservesPitch = true;
    player.onended = done;
    player.onerror = () => { if (playing === token) synth(t, slow, done); };
    const p = player.play(); if (p && p.catch) p.catch(() => { if (playing === token) synth(t, slow, done); });
    return;
  }
  synth(t, slow, done);
}
function synth(t, slow, done) {
  if (!('speechSynthesis' in window)) { toast('This browser cannot play Arabic speech.'); return; }
  if (!voice) pickVoice();
  if (!voice && !warned) { warned = true; toast('No Arabic voice found. On iPhone: Settings › Accessibility › Spoken Content › Voices › Arabic.'); }
  const u = new SpeechSynthesisUtterance(t);
  u.lang = voice ? voice.lang : 'ar-SA';
  if (voice) u.voice = voice;
  u.rate = slow ? Math.max(0.45, S.rate - 0.3) : S.rate;
  u.onend = done;
  speechSynthesis.speak(u);
}
let actx = null;
function tone(ok) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 880] : [220, 180];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? 'sine' : 'square'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, actx.currentTime + i * 0.11);
      g.gain.exponentialRampToValueAtTime(ok ? 0.18 : 0.06, actx.currentTime + i * 0.11 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + i * 0.11 + 0.18);
      o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + i * 0.11); o.stop(actx.currentTime + i * 0.11 + 0.2);
    });
  } catch (e) { /* sound is optional */ }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); speak(b.dataset.say, !!b.dataset.slow); }
});

let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3600);
}
function updateStats() {
  $('#stStreak b').textContent = S.last === today() || isYesterday(S.last) ? S.streak : 0;
  $('#stXp b').textContent = S.xp;
}
function isYesterday(d) { if (!d) return false; const y = new Date(); y.setDate(y.getDate() - 1); return y.toISOString().slice(0, 10) === d; }

/* ---------- building exercises ---------- */
const letterBy = ch => LET.find(x => x.ch === ch);
const NONJOIN = 'اأإآدذرزوؤة';
function forms(ch) {
  const t = 'ـ';
  if (NONJOIN.includes(ch)) return [[ch, 'alone'], [ch, 'start'], [t + ch, 'middle'], [t + ch, 'end']];
  return [[ch, 'alone'], [ch + t, 'start'], [t + ch + t, 'middle'], [t + ch, 'end']];
}
function others(list, item, n, key) { return pick(list.filter(x => x[key] !== item[key]), n).map(x => x[key]); }

function letterCard(L) {
  return { t: 'teach', html: `
    <div class="letter-hero"><div class="big-ar">${L.ch}</div><div>${spkBtn(L.name, 'big')}</div></div>
    <h2 style="text-align:center">${esc(L.en)} <span class="ar">${L.name}</span></h2>
    <div class="tx"><p>${L.sound}</p></div>
    <div class="forms">${forms(L.ch).map(f => `<div><span class="ar">${f[0]}</span><small>${f[1]}</small></div>`).join('')}</div>
    <div class="exs"><div class="ex">${spkBtn(L.ex)}<span class="ar">${L.ex}</span><span class="en">${esc(L.exEn)}<span class="tr">${esc(L.exTr)}</span></span></div></div>` };
}
function genLetters(l) {
  const ls = l.letters.map(letterBy);
  const out = [], ex = [];
  ls.forEach(L => {
    out.push(letterCard(L));
    out.push({ t: 'trace', ch: L.ch, name: L.en });
  });
  ls.forEach(L => {
    ex.push({ t: 'c', ask: 'Which letter is this?', big: L.ch, opts: [L.en, ...others(ls.length > 3 ? ls : LET, L, 3, 'en')], say: L.name });
    ex.push({ t: 'l', ask: 'Tap the letter you hear', say: L.name, opts: [L.ch, ...others(ls.length > 3 ? ls : LET, L, 3, 'ch')] });
    const f = forms(L.ch)[2 + Math.floor(Math.random() * 2)];
    ex.push({ t: 'c', ask: `This is the ${f[1]} form of which letter?`, big: f[0], opts: [L.ch, ...others(LET, L, 3, 'ch')] });
    ex.push({ t: 'c', ask: `Which letter does this word start with? (${esc(L.exEn)})`, bigSm: L.ex, say: L.ex, opts: [L.ch, ...others(ls.length > 3 ? ls : LET, L, 3, 'ch')] });
    ex.push({ t: 'c', ask: `Which letter makes this sound? ${L.sound.replace(/<[^>]+>/g, '').split('.')[0]}.`, opts: [L.ch, ...others(ls, L, Math.min(3, ls.length - 1), 'ch')] });
  });
  ex.push({ t: 'm', pairs: shuffle(ls).slice(0, 5).map(L => [L.ch, L.en]) });
  return out.concat(shuffle(ex));
}
function vocabCards(words) {
  const cards = [];
  for (let i = 0; i < words.length; i += 5) {
    const ch = words.slice(i, i + 5);
    cards.push({ t: 'teach', html: `<h2>New words</h2><p class="muted small">Tap the blue button to hear each word. The slow button plays it slowly.</p>
      <div class="exs">${ch.map(w => `<div class="ex">${spkBtn(w.ar)}<span class="ar">${w.ar}</span><span class="en">${esc(w.en)}${S.translit && w.tr ? `<span class="tr">${esc(w.tr)}</span>` : ''}</span></div>`).join('')}</div>` });
  }
  return cards;
}
function genVocab(words, pool, opt = {}) {
  const ex = [];
  pool = pool && pool.length >= 4 ? pool : VOCAB;
  const near = w => { const p = words.length >= 4 ? words : pool; return p.filter(x => x.ar !== w.ar && x.en !== w.en); };
  words.forEach((w, i) => {
    const kind = i % 4;
    const dis = pick(near(w), 3);
    if (kind === 0) ex.push({ t: 'c', ask: 'What does this mean?', bigSm: w.ar, say: w.ar, opts: [w.en, ...dis.map(x => x.en)] });
    if (kind === 1) ex.push({ t: 'c', ask: `How do you say “${esc(w.en)}”?`, opts: [w.ar, ...dis.map(x => x.ar)] });
    if (kind === 2) ex.push({ t: 'l', ask: 'Tap what you hear', say: w.ar, opts: [w.ar, ...dis.map(x => x.ar)] });
    if (kind === 3) ex.push({ t: 'c', ask: 'Listen, then choose the meaning', say: w.ar, sayOnly: true, opts: [w.en, ...dis.map(x => x.en)] });
  });
  // a second pass the other way round so every word is met twice
  words.forEach((w, i) => {
    const dis = pick(near(w), 3);
    if (i % 2 === 0) ex.push({ t: 'c', ask: `Choose “${esc(w.en)}”`, opts: [w.ar, ...dis.map(x => x.ar)] });
    else ex.push({ t: 'c', ask: 'What does this mean?', bigSm: w.ar, say: w.ar, opts: [w.en, ...dis.map(x => x.en)] });
  });
  const typeable = words.filter(w => norm(w.ar).length <= 9 && !norm(w.ar).includes(' '));
  pick(typeable, opt.type == null ? 3 : opt.type).forEach(w => ex.push({ t: 'k', ask: `Type “${esc(w.en)}” in Arabic`, ans: [w.ar], hintAr: w.ar, say: w.ar }));
  pick(words, opt.say == null ? 2 : opt.say).forEach(w => ex.push({ t: 'say', ar: w.ar, en: w.en }));
  for (let i = 0; i + 3 < words.length && i < 15; i += 5) ex.push({ t: 'm', pairs: words.slice(i, i + 5).map(w => [w.ar, w.en]) });
  return ex;
}
function fromQ(q) {
  const [t, a, b, c] = q;
  if (t === 'c') return { t: 'c', ask: a, opts: b, note: c };
  if (t === 'l') return { t: 'l', ask: 'Tap what you hear', say: a, opts: b, note: c };
  if (t === 'b') return { t: 'b', ask: a, ans: b, extra: c || '' };
  if (t === 'k') return { t: 'k', ask: a, ans: b.split('|'), note: c };
  if (t === 's') return { t: 'say', ar: a, en: b };
  if (t === 'm') return { t: 'm', pairs: a };
  return null;
}
function teachCard(c) {
  const [h, p, exs] = c;
  return { t: 'teach', html: `<h2>${fmt(h)}</h2><div class="tx">${fmt(p)}</div>${exs && exs.length ? `<div class="exs">${exs.map(e => `<div class="ex">${spkBtn(e[0])}<span class="ar">${e[0]}</span><span class="en">${fmt(esc(e[1]))}</span></div>`).join('')}</div>` : ''}` };
}
function textScreen(l) { return { t: 'text', l }; }

function buildSession(l) {
  let items = [];
  if (l.kind === 'test') return buildTest(l);
  if (l.intro) items.push(...l.intro.map(teachCard));
  if (l.letters) items.push(...genLetters(l));
  if (l.text) items.push(textScreen(l));
  const words = (l.v || []).map(parseV);
  if (words.length && l.kind !== 'read') items.push(...vocabCards(words));
  if (l.teach) items.push(...l.teach.map(teachCard));
  let ex = [];
  if (words.length) ex.push(...genVocab(words, null, l.kind === 'read' ? { type: 1, say: 0 } : {}));
  if (l.q) ex.push(...l.q.map(fromQ).filter(Boolean));
  if (l.keepOrder) items.push(...ex); else items.push(...shuffle(ex));
  if (l.write) items.push({ t: 'write', l });
  return items;
}
function unitPool(u) {
  const ex = [];
  u.lessons.forEach(l => {
    if (l.kind === 'test') return;
    if (l.letters) ex.push(...genLetters(l).filter(e => e.t !== 'teach' && e.t !== 'trace'));
    const w = (l.v || []).map(parseV);
    if (w.length) ex.push(...genVocab(w, null, { type: 1, say: 0 }).filter(e => e.t !== 'm'));
    if (l.q) ex.push(...l.q.map(fromQ).filter(e => e && e.t !== 'say'));
  });
  return ex;
}
function buildTest(l) {
  let pool = [];
  if (l.scope === 'all') UNITS.forEach(u => { if (u.n >= (l.from || 0)) pool.push(...unitPool(u)); });
  else pool = unitPool(l.unit);
  if (l.q) pool.push(...l.q.map(fromQ).filter(Boolean));
  return [{ t: 'teach', html: `<h2>${esc(l.title)}</h2><div class="tx"><p>${esc(l.desc || '')}</p>
    <p><b>The exam is a maze.</b> Use the arrows (or swipe) to walk right, left, up and down. Every <b>?</b> gate is a question: answer it right and the gate opens. A wrong answer sends you back one step, and the gate asks you a new question.</p>
    <p>Reach the <b>exit flag</b> to pass and open the next unit. Gold stars in the side paths are bonus questions.</p></div>` },
    { t: 'maze', pool: shuffle(pool), w: l.mw || 7, h: l.mh || 9, gates: l.size || 12 }];
}

/* ---------- session runner ---------- */
let R = null;
function startLesson(id, mode) {
  const l = byId(id);
  let queue;
  if (mode === 'review') queue = S.mistakes.slice(-15).reverse().map(m => Object.assign({}, m.e, { fromReview: m.id }));
  else queue = buildSession(l);
  if (!queue.length) { toast('Nothing to practise here yet.'); return; }
  R = { l, mode, queue, i: 0, graded: 0, first: 0, total: queue.length, seen: new Set(), start: Date.now(), hash: location.hash };
  document.body.classList.add('in-lesson');
  showEx();
}
function leave(go) {
  stopSound();
  R = null; document.body.classList.remove('in-lesson');
  location.hash = go || '#/';
  route();
}
function lessonShell(inner, footInner, cls = '') {
  const pct = R.mz ? Math.round(100 * R.mz.opened / R.mz.need) : Math.round(100 * Math.min(R.i, R.total) / R.total);
  view.innerHTML = `<div class="lbar"><button class="x" id="quit" aria-label="Leave lesson">${ICON.x}</button><div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></div>
  <div class="lbody">${inner}</div><div class="foot ${cls}" id="foot"><div class="in">${footInner}</div></div>`;
  $('#quit').onclick = () => { if (R.i === 0 || confirm('Leave this lesson? Your answers in it will not be saved.')) leave(R.mode === 'review' ? '#/' : '#/'); };
  window.scrollTo(0, 0);
}
function showEx() {
  if (R.i >= R.queue.length) return finish();
  const e = R.queue[R.i];
  const T = { maze: exMaze, teach: exTeach, c: exChoice, l: exChoice, b: exBuild, k: exType, m: exMatch, trace: exTrace, say: exSay, text: exText, write: exWrite }[e.t];
  T(e);
}
function next() { if (R.after) { const f = R.after; R.after = null; f(); return; } R.i++; showEx(); }
function checkFoot(label = 'Check', enabled = false) { return `<button class="btn wide" id="chk"${enabled ? '' : ' disabled'}>${label}</button>`; }
function grade(e, ok, correctHtml) {
  const firstTime = !R.seen.has(e);
  R.seen.add(e);
  if (firstTime) { R.graded++; if (ok) R.first++; S.answered++; if (ok) S.right++; }
  if (e.fromReview && ok) S.mistakes = S.mistakes.filter(m => m.id !== e.fromReview);
  if (!ok) {
    if (firstTime && !e.fromReview && R.l) {
      const clean = Object.assign({}, e); delete clean.fromReview;
      S.mistakes.push({ id: Date.now() + '' + Math.random().toString(36).slice(2, 6), lid: R.l.id, e: clean });
      if (S.mistakes.length > 120) S.mistakes = S.mistakes.slice(-120);
    }
    if (!R.mz) { R.queue.push(e); R.total = Math.max(R.total, R.queue.length); }   // mistakes come back at the end
  }
  R.lastOk = ok;
  save();
  tone(ok);
  const foot = $('#foot');
  foot.className = 'foot ' + (ok ? 'ok' : 'no');
  const praise = ['Correct!', 'Nice!', 'Great job!', 'Excellent!', 'ممتاز!', 'أحسنت!'];
  foot.querySelector('.in').innerHTML = `<div class="fb"><h3>${ok ? ICON.ok : ICON.no} ${ok ? fmt(praise[Math.floor(Math.random() * praise.length)]) : 'Not quite'}</h3>
    ${!ok && correctHtml ? `<p>Correct answer: ${correctHtml}</p>` : ''}${e.note ? `<p>${fmt(e.note)}</p>` : ''}</div><button class="btn wide" id="cont">Continue</button>`;
  $('#cont').onclick = next; $('#cont').focus();
}

function exTeach(e) {
  lessonShell(`<div class="teach">${e.html}</div>`, `<button class="btn wide" id="cont">Continue</button>`);
  $('#cont').onclick = next;
}
function exChoice(e) {
  const opts = e.shuf || (e.shuf = shuffle(e.opts.map((o, i) => ({ o, ok: i === 0 }))));
  const arOpts = opts.every(x => hasAr(x.o));
  const twoCol = arOpts && opts.every(x => norm(x.o).length <= 6) && opts.length === 4;
  let top = `<div class="ask">${fmt(e.ask)}</div>`;
  if (e.t === 'l' || e.sayOnly) top += `<div class="prompt-ar">${spkBtn(e.say, 'big')}${spkBtn(e.say, '', true)}</div>`;
  else if (e.big) top += `<div class="prompt-ar"><div class="big-ar">${e.big}</div>${e.say ? spkBtn(e.say) : ''}</div>`;
  else if (e.bigSm) top += `<div class="prompt-ar"><div class="big-ar ${norm(e.bigSm).length > 12 ? 'sm' : 'mid'}">${e.bigSm}</div>${e.say ? spkBtn(e.say) : ''}</div>`;
  lessonShell(top + `<div class="opts${twoCol ? ' two' : ''}">${opts.map((x, i) => `<button class="opt${hasAr(x.o) ? ' ar' : ''}${hasAr(x.o) && norm(x.o).length <= 2 ? ' one' : ''}" data-i="${i}">${hasAr(x.o) ? x.o : fmt(esc(x.o))}</button>`).join('')}</div>`, checkFoot());
  if (e.t === 'l' || e.sayOnly) setTimeout(() => speak(e.say), 250);
  let sel = -1;
  $$('.opt').forEach(b => b.onclick = () => {
    $$('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.i;
    if (hasAr(opts[sel].o) && e.t !== 'l') speak(opts[sel].o);
    $('#chk').disabled = false;
  });
  $('#chk').onclick = () => {
    const ok = opts[sel].ok;
    $$('.opt').forEach((b, i) => { b.disabled = true; if (opts[i].ok) b.classList.add('right'); else if (i === sel) b.classList.add('wrong'); });
    const right = opts.find(x => x.ok).o;
    grade(e, ok, hasAr(right) ? `<span class="ar">${right}</span>` : esc(right));
  };
}
function exBuild(e) {
  const words = e.ans.split(' ');
  const isAr = hasAr(e.ans);
  const extra = e.extra ? e.extra.split(' ') : [];
  const tiles = e.tiles || (e.tiles = shuffle(words.concat(extra)));
  const chosen = [];
  const cls = isAr ? 'ar' : '';
  lessonShell(`<div class="ask">${fmt(e.ask)}</div><div class="answer-line${isAr ? '' : ' ltr'}" id="ans"></div><div class="bank${isAr ? '' : ' ltr'}" id="bank">${tiles.map((w, i) => `<button class="tile ${cls}" data-i="${i}">${isAr ? w : esc(w)}</button>`).join('')}</div>`, checkFoot());
  const ans = $('#ans');
  const draw = () => {
    ans.innerHTML = chosen.map((i, k) => `<button class="tile ${cls}" data-k="${k}">${isAr ? tiles[i] : esc(tiles[i])}</button>`).join('');
    $$('#bank .tile').forEach(b => b.classList.toggle('used', chosen.includes(+b.dataset.i)));
    $$('#ans .tile').forEach(b => b.onclick = () => { chosen.splice(+b.dataset.k, 1); draw(); });
    $('#chk').disabled = !chosen.length;
  };
  $$('#bank .tile').forEach(b => b.onclick = () => { if (!chosen.includes(+b.dataset.i)) { chosen.push(+b.dataset.i); if (isAr) speak(tiles[+b.dataset.i]); draw(); } });
  $('#chk').onclick = () => {
    const got = chosen.map(i => tiles[i]).join(' ');
    const ok = norm(got) === norm(e.ans);
    $$('.tile').forEach(b => b.disabled = true);
    grade(e, ok, isAr ? `<span class="ar">${e.ans}</span>` : esc(e.ans));
    if (ok && isAr) speak(e.ans);
  };
}
const KB = [['ض','ص','ث','ق','ف','غ','ع','ه','خ','ح','ج'], ['ش','س','ي','ب','ل','ا','ت','ن','م','ك','ط'], ['ئ','ء','ؤ','ر','ى','ة','و','ز','ظ','د','ذ'], ['أ','إ','آ','لا']];
function exType(e) {
  let val = '';
  const useNative = !!S.nativeKb;
  const box = useNative ? `<input class="typebox native" id="ti" dir="rtl" lang="ar" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="اكتب هنا">` : `<div class="typebox" id="tb" aria-live="polite"><span class="caret"></span></div>`;
  const kb = useNative ? '' : `<div class="kb" id="kb">${KB.map((r, ri) => `<div class="kr">${r.map(k => `<button data-k="${k}">${k}</button>`).join('')}${ri === 3 ? '<button class="w dk" data-k=" ">space</button><button class="w dk" data-k="del" aria-label="Delete">⌫</button>' : ''}</div>`).join('')}</div>`;
  lessonShell(`<div class="ask">${fmt(e.ask)}</div>${e.say ? `<div class="prompt-ar">${spkBtn(e.say)}${spkBtn(e.say, '', true)}</div>` : ''}${box}${kb}
    <div class="kswitch"><button id="kbsw">${useNative ? 'Use the Abjad keyboard' : 'Use my phone’s Arabic keyboard'}</button></div>`, checkFoot());
  const set = v => { val = v; if (!useNative) $('#tb').innerHTML = `${esc(val)}<span class="caret"></span>`; $('#chk').disabled = !norm(val); };
  if (useNative) { const ti = $('#ti'); ti.oninput = () => set(ti.value); setTimeout(() => ti.focus(), 100); }
  else $$('#kb button').forEach(b => b.onclick = () => { const k = b.dataset.k; set(k === 'del' ? [...val].slice(0, -1).join('') : val + k); });
  $('#kbsw').onclick = () => { S.nativeKb = !useNative; save(); exType(e); };
  $('#chk').onclick = () => {
    const ok = e.ans.some(a => norm(a) === norm(val));
    if (useNative) $('#ti').disabled = true; else $$('#kb button').forEach(b => b.disabled = true);
    grade(e, ok, `<span class="ar">${e.ans[0]}</span>`);
    if (e.say) speak(e.say);
  };
}
function exMatch(e) {
  const left = e.L || (e.L = shuffle(e.pairs.map((p, i) => ({ s: p[0], i }))));
  const right = e.Rt || (e.Rt = shuffle(e.pairs.map((p, i) => ({ s: p[1], i }))));
  lessonShell(`<div class="ask">Tap the matching pairs</div><div class="match">${left.map((x, k) => `<button class="opt${hasAr(x.s) ? ' ar' : ''}" data-side="L" data-i="${x.i}" style="grid-column:1;grid-row:${k + 1}">${hasAr(x.s) ? x.s : esc(x.s)}</button>`).join('')}${right.map((x, k) => `<button class="opt${hasAr(x.s) ? ' ar' : ''}" data-side="R" data-i="${x.i}" style="grid-column:2;grid-row:${k + 1}">${hasAr(x.s) ? x.s : esc(x.s)}</button>`).join('')}</div>`,
    `<button class="btn wide" disabled>Match all the pairs</button>`);
  let a = null, misses = 0, left_ = e.pairs.length;
  $$('.match .opt').forEach(b => b.onclick = () => {
    if (hasAr(b.textContent)) speak(b.textContent);
    if (!a || a.dataset.side === b.dataset.side) { $$('.match .opt.sel').forEach(x => x.classList.remove('sel')); a = b; b.classList.add('sel'); return; }
    if (a.dataset.i === b.dataset.i) {
      [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('right'); setTimeout(() => x.classList.add('gone'), 250); });
      a = null; left_--;
      if (!left_) { tone(true); setTimeout(() => grade(e, misses < 2, ''), 350); }
    } else {
      misses++; const p = a; [p, b].forEach(x => x.classList.add('wrong')); tone(false);
      setTimeout(() => [p, b].forEach(x => x.classList.remove('wrong', 'sel')), 450); a = null;
    }
  });
}
function exTrace(e) {
  lessonShell(`<div class="ask">Trace the letter ${esc(e.name)} with your finger</div><p class="muted small" style="margin-top:-8px">Arabic is written from right to left. Follow the grey letter, then try it once more on your own.</p>
    <div class="pad" id="pad"><div class="ghost">${e.ch}</div><canvas id="cv"></canvas></div>
    <div class="row" style="justify-content:center;margin-top:12px">${spkBtn(letterBy(e.ch) ? letterBy(e.ch).name : e.ch)}<button class="btn ghost" id="clr">Clear</button></div>`, `<button class="btn wide" id="cont">Done</button>`);
  pad($('#cv'));
  $('#clr').onclick = () => { const c = $('#cv'); c.getContext('2d').clearRect(0, 0, c.width, c.height); };
  $('#cont').onclick = next;
}
function pad(cv) {
  const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  cv.width = r.width * dpr; cv.height = r.height * dpr;
  const g = cv.getContext('2d'); g.scale(dpr, dpr); g.lineWidth = 14; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#0E7C5A';
  let on = false;
  const pt = ev => { const b = cv.getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; };
  cv.onpointerdown = ev => { on = true; cv.setPointerCapture(ev.pointerId); const [x, y] = pt(ev); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.1, y); g.stroke(); };
  cv.onpointermove = ev => { if (!on) return; const [x, y] = pt(ev); g.lineTo(x, y); g.stroke(); };
  cv.onpointerup = cv.onpointercancel = () => { on = false; };
}
function exSay(e) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  lessonShell(`<div class="ask">Say this out loud</div><div class="prompt-ar">${spkBtn(e.ar)}${spkBtn(e.ar, '', true)}</div><div class="big-ar ${norm(e.ar).length > 10 ? 'sm' : 'mid'}">${e.ar}</div><p class="muted" style="text-align:center">${esc(e.en || '')}</p>
    ${SR ? `<div style="text-align:center"><button class="spk big" id="mic" aria-label="Speak now" style="background:var(--sun);box-shadow:0 5px 0 var(--sun-d);color:#2A1C00">${ICON.mic}</button><p class="small muted" id="heard">Tap the microphone and say it.</p></div>` : `<p class="small muted" style="text-align:center">Listen, then say it out loud two times.</p>`}`,
    `<button class="btn wide" id="cont">I said it</button>`);
  $('#cont').onclick = next;
  if (!SR) return;
  $('#mic').onclick = () => {
    try {
      const rec = new SR(); rec.lang = 'ar-AE'; rec.interimResults = false; rec.maxAlternatives = 3;
      $('#heard').textContent = 'Listening…';
      rec.onresult = ev => {
        const alts = [...ev.results[0]].map(x => x.transcript);
        const ok = alts.some(t => norm(t).includes(norm(e.ar)) || norm(e.ar).includes(norm(t)) && norm(t).length > 1);
        $('#heard').innerHTML = `I heard: <span class="ar">${esc(alts[0])}</span> ${ok ? '✓' : ''}`;
        tone(ok); if (ok) toast('Great pronunciation!');
      };
      rec.onerror = () => { $('#heard').textContent = 'The microphone did not work here. Just say it out loud.'; };
      rec.start();
    } catch (err) { $('#heard').textContent = 'The microphone is not available. Just say it out loud.'; }
  };
}
function textHtml(l, showEn) {
  const t = l.text;
  return `<h2 class="page-h">${fmt(t.title)}</h2>${t.by ? `<p class="muted small ar" dir="rtl" style="text-align:left">${esc(t.by)}</p>` : ''}
  <div class="row" style="margin:10px 0 12px;flex-wrap:wrap"><button class="btn ghost" id="readAll">${ICON.spk.replace('<svg', '<svg width="20" height="20" fill="currentColor"')} Read it to me</button><button class="btn ghost" id="enT">${showEn ? 'Hide' : 'Show'} English</button></div>
  <div class="text-lines${t.poem ? ' poem' : ''}">${t.lines.map((x, i) => `<div class="tline" data-i="${i}"><div class="row"><span class="ar">${t.poem && x[0].includes(' ... ') ? x[0].split(' ... ').map(h => `<span class="hemi">${h}</span>`).join('') : x[0]}</span>${spkBtn(x[0].replace(' ... ', '، '))}</div><div class="en"${showEn ? '' : ' hidden'}>${fmt(esc(x[1]))}</div></div>`).join('')}</div>
  ${l.v ? `<h3 style="margin:18px 0 8px">Key words</h3><div class="exs">${l.v.map(parseV).map(w => `<div class="ex">${spkBtn(w.ar)}<span class="ar">${w.ar}</span><span class="en">${esc(w.en)}</span></div>`).join('')}</div>` : ''}`;
}
function wireText(l, rerender) {
  $('#enT').onclick = () => rerender(!$('.tline .en:not([hidden])'));
  $$('.tline').forEach(d => d.querySelector('.ar').onclick = () => d.querySelector('.en').hidden = !d.querySelector('.en').hidden);
  $('#readAll').onclick = () => {
    const lines = l.text.lines; let i = 0;
    const go = () => { $$('.tline').forEach(x => x.classList.remove('hl')); if (i >= lines.length) return; const d = $(`.tline[data-i="${i}"]`); if (!d) return; d.classList.add('hl'); d.scrollIntoView({ block: 'center', behavior: 'smooth' }); speak(lines[i][0], false, () => { i++; go(); }); };
    go();
  };
}
function exText(e) {
  const draw = showEn => {
    lessonShell(`<p class="pill sun">Read the text. Tap a line to see it in English.</p>${textHtml(e.l, showEn)}`, `<button class="btn wide" id="cont">I have read it</button>`);
    wireText(e.l, draw); $('#cont').onclick = next;
  };
  draw(e.l.kind === 'read' && e.l.unit.n < 3);
}
function exWrite(e) {
  const w = e.l.write;
  const saved = S.writings[e.l.id] || '';
  lessonShell(`<p class="pill sun">Writing task</p><h2 class="page-h">${fmt(esc(w.title || 'Your turn to write'))}</h2>
    <div class="tx"><p>${fmt(w.task)}</p></div>
    ${w.hints ? `<div class="exs">${w.hints.map(h => `<div class="ex"><span class="ar">${h[0]}</span><span class="en">${esc(h[1])}</span></div>`).join('')}</div>` : ''}
    <p class="small muted" style="margin-top:14px">Write in Arabic below. Your writing is saved on this phone. Use your phone’s Arabic keyboard (Settings › General › Keyboard › Add New Keyboard › Arabic).</p>
    <textarea class="write" id="wr" dir="rtl" lang="ar" placeholder="اكتب هنا…">${esc(saved)}</textarea>
    <h3 style="margin:14px 0 4px">Check your work</h3><div class="checklist">${w.check.map((c, i) => `<label><input type="checkbox" data-i="${i}"><span>${fmt(esc(c))}</span></label>`).join('')}</div>
    <button class="btn ghost wide" id="showModel">Show a model answer</button><div class="model" id="model" hidden><b>Model answer</b><div class="ar">${w.model}</div>${w.modelEn ? `<p class="small muted">${esc(w.modelEn)}</p>` : ''}</div>`,
    `<button class="btn wide" id="cont">Save and finish</button>`);
  $('#wr').oninput = () => { S.writings[e.l.id] = $('#wr').value; save(); };
  $('#showModel').onclick = () => { $('#model').hidden = !$('#model').hidden; };
  $('#cont').onclick = () => { S.writings[e.l.id] = $('#wr').value; save(); next(); };
}
/* ---------- the exam maze ---------- */
function makeMaze(W, H) {
  // walls[y][x] = {n,e,s,w} true when closed; carved with a randomised depth-first search
  const c = Array.from({ length: H }, () => Array.from({ length: W }, () => ({ n: 1, e: 1, s: 1, w: 1, v: 0 })));
  const D = { n: [0, -1, 's'], s: [0, 1, 'n'], e: [1, 0, 'w'], w: [-1, 0, 'e'] };
  const st = [[0, 0]]; c[0][0].v = 1;
  while (st.length) {
    const [x, y] = st[st.length - 1];
    const nb = shuffle(Object.keys(D)).filter(d => { const nx = x + D[d][0], ny = y + D[d][1]; return nx >= 0 && ny >= 0 && nx < W && ny < H && !c[ny][nx].v; });
    if (!nb.length) { st.pop(); continue; }
    const d = nb[0], nx = x + D[d][0], ny = y + D[d][1];
    c[y][x][d] = 0; c[ny][nx][D[d][2]] = 0; c[ny][nx].v = 1; st.push([nx, ny]);
  }
  // open a few extra walls so there are real left/right choices, not one long corridor
  for (let k = 0; k < Math.round(W * H / 9); k++) {
    const x = Math.floor(Math.random() * (W - 1)), y = Math.floor(Math.random() * H);
    c[y][x].e = 0; c[y][x + 1].w = 0;
  }
  return { c, D };
}
function mazePath(M, W, H, gates) {
  const prev = {}, q = [[0, 0]], seen = { '0,0': 1 };
  while (q.length) {
    const [x, y] = q.shift();
    if (x === W - 1 && y === H - 1) break;
    for (const d of 'nesw') {
      if (M.c[y][x][d]) continue;
      const k = (x + M.D[d][0]) + ',' + (y + M.D[d][1]);
      if (seen[k] || gates[k] === 'shut') continue;
      seen[k] = 1; prev[k] = x + ',' + y; q.push([x + M.D[d][0], y + M.D[d][1]]);
    }
  }
  const out = []; let k = (W - 1) + ',' + (H - 1);
  if (!prev[k]) return out;
  while (k && k !== '0,0') { out.unshift(k); k = prev[k]; }
  return out;
}
function exMaze(e) {
  if (!R.mz) {
    const W = e.w, H = e.h, M = makeMaze(W, H);
    const gates = {};
    // gates spread evenly along the shortest way out, then one more on every other route that would skip them
    const main = mazePath(M, W, H, {}).slice(0, -1);
    const n = Math.min(e.gates, main.length);
    for (let i = 0; i < n; i++) gates[main[Math.floor((i + 0.5) * main.length / n)]] = 'shut';
    let guard = 0, p;
    const exitK = (W - 1) + ',' + (H - 1);
    while ((p = mazePath(M, W, H, gates).filter(k => k !== exitK && k !== '0,0')).length && guard++ < 50) gates[p[Math.floor(p.length / 2)]] = 'shut';
    const need = Object.keys(gates).length;
    // the gates block the solver while placing them; afterwards they are just closed gates
    Object.keys(gates).forEach(k => gates[k] = 'q');
    const cells = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = x + ',' + y; if (!gates[k] && k !== '0,0' && k !== (W - 1) + ',' + (H - 1)) cells.push(k); }
    pick(cells, 3).forEach(k => gates[k] = 'star');
    R.mz = { M, W, H, gates, x: 0, y: 0, need, opened: 0, bonus: 0, pool: e.pool.slice() };
  }
  drawMaze();
}
function nextQ() { const z = R.mz; if (!z.pool.length) z.pool = shuffle(z.used || []); const q = z.pool.pop(); (z.used = z.used || []).push(q); delete q.shuf; delete q.tiles; delete q.L; delete q.Rt; return q; }
function drawMaze() {
  const z = R.mz, cs = Math.max(30, Math.floor(Math.min((window.innerWidth - 36) / z.W, (window.innerHeight - 360) / z.H, 64)));
  let cells = '';
  for (let y = 0; y < z.H; y++) for (let x = 0; x < z.W; x++) {
    const c = z.M.c[y][x], k = x + ',' + y, g = z.gates[k];
    const b = w => w ? '3px solid #16212B' : '3px solid transparent';
    const inner = x === z.x && y === z.y ? '<span class="mz-me">أ</span>' : (x === z.W - 1 && y === z.H - 1) ? '<span class="mz-exit">⚑</span>' : g === 'q' ? '<span class="mz-gate">?</span>' : g === 'star' ? '<span class="mz-star">★</span>' : '';
    cells += `<div class="mz-c" style="border-top:${b(c.n)};border-right:${b(c.e)};border-bottom:${b(c.s)};border-left:${b(c.w)}">${inner}</div>`;
  }
  lessonShell(`<div class="ask" style="margin-bottom:4px">Find the way out</div><p class="small muted" style="margin:0 0 10px">${z.opened} of ${z.need} gates opened${z.bonus ? `, ${z.bonus} bonus star${z.bonus > 1 ? 's' : ''}` : ''}. Swipe or use the arrows.</p>
    <div class="maze" id="maze" style="grid-template-columns:repeat(${z.W},${cs}px);grid-template-rows:repeat(${z.H},${cs}px);--cs:${cs}px">${cells}</div>
    <div class="dpad"><button data-d="n" aria-label="Up">▲</button><button data-d="w" aria-label="Left">◀</button><button data-d="e" aria-label="Right">▶</button><button data-d="s" aria-label="Down">▼</button></div>`,
    `<button class="btn ghost wide" id="giveup">Leave the maze</button>`);
  $$('.dpad button').forEach(b => b.onclick = () => move(b.dataset.d));
  $('#giveup').onclick = () => { if (confirm('Leave the maze? You will need to start it again.')) leave('#/'); };
  const mz = $('#maze'); let sx, sy;
  mz.addEventListener('touchstart', ev => { sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; }, { passive: true });
  mz.addEventListener('touchend', ev => {
    const dx = ev.changedTouches[0].clientX - sx, dy = ev.changedTouches[0].clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : (dy > 0 ? 's' : 'n'));
  });
}
addEventListener('keydown', ev => { if (!R || !R.mz || R.after) return; const d = { ArrowUp: 'n', ArrowDown: 's', ArrowLeft: 'w', ArrowRight: 'e' }[ev.key]; if (d && $('#maze')) { ev.preventDefault(); move(d); } });
function move(d) {
  const z = R.mz; if (!z || R.after) return;
  // slide along a corridor until a junction, a gate or a wall
  let steps = 0;
  const go = () => {
    const c = z.M.c[z.y][z.x];
    if (c[d]) return done();
    const nx = z.x + z.M.D[d][0], ny = z.y + z.M.D[d][1], k = nx + ',' + ny;
    const g = z.gates[k];
    if (g) return ask(k, g, nx, ny);
    z.x = nx; z.y = ny; steps++;
    if (nx === z.W - 1 && ny === z.H - 1) { drawMaze(); R.escaped = true; tone(true); return setTimeout(finish, 450); }
    const open = 'nesw'.split('').filter(q => !z.M.c[ny][nx][q]).length;
    if (open !== 2 || steps > 12) return done();
    go();
  };
  const done = () => { drawMaze(); if (!steps) { const m = $('#maze'); m && m.animate && m.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 180 }); } };
  go();
}
function ask(k, g, nx, ny) {
  const z = R.mz, q = nextQ();
  if (!q) { delete z.gates[k]; return drawMaze(); }
  R.after = () => {
    if (R.lastOk) {
      delete z.gates[k]; z.x = nx; z.y = ny;
      if (g === 'q') z.opened++; else { z.bonus++; toast('Bonus star! +5 points'); }
      if (nx === z.W - 1 && ny === z.H - 1) { drawMaze(); R.escaped = true; tone(true); return setTimeout(finish, 450); }
    }
    drawMaze();
  };
  const T = { teach: exTeach, c: exChoice, l: exChoice, b: exBuild, k: exType, m: exMatch, say: exSay }[q.t] || exChoice;
  T(q);
}
function finish() {
  const l = R.l, review = R.mode === 'review';
  const acc = R.graded ? Math.round(100 * R.first / R.graded) : 100;
  const mins = Math.max(1, Math.round((Date.now() - R.start) / 60000));
  let gained = 0, passed = true;
  if (!review) {
    passed = l.kind !== 'test' || !!R.escaped;
    if (passed) {
      gained = l.kind === 'test' ? 30 + 5 * (R.mz ? R.mz.bonus : 0) : 10 + (acc >= 90 ? 5 : 0);
      const prev = S.done[l.id];
      S.done[l.id] = { best: Math.max(acc, prev ? prev.best : 0), times: (prev ? prev.times : 0) + 1 };
    }
  } else gained = 5;
  S.xp += gained;
  if (S.last !== today()) { S.streak = isYesterday(S.last) ? S.streak + 1 : 1; S.last = today(); }
  save(); updateStats();
  const nextL = !review && passed ? ALL[l.n + 1] : null;
  view.innerHTML = `<div class="end"><div class="badge" style="${passed ? '' : 'background:#E1E7EB;box-shadow:0 8px 0 #C6D0D6'}">${passed ? ICON.star : ICON.book}</div>
    <h1>${review ? 'Review done!' : passed ? (l.kind === 'test' ? 'You escaped the maze!' : 'Lesson complete!') : 'Almost there'}</h1>
    <p class="muted">${passed ? (acc >= 90 ? 'Excellent work. أَحْسَنْتَ!' : 'Good work. Keep going!') : `Look at the Notes for this unit, then try the maze again.`}</p>
    <div class="scores"><div><b>+${gained}</b><span>points</span></div><div><b>${acc}%</b><span>first try</span></div><div><b>${mins}</b><span>min</span></div></div>
    <div class="btns" style="display:grid;gap:12px">${nextL && unlocked(nextL) ? `<button class="btn wide" id="goNext">Next: ${esc(nextL.title)}</button>` : ''}
    ${!passed ? `<button class="btn wide" id="again">Try again</button>` : ''}<button class="btn ghost wide" id="home">Back to the path</button></div></div>`;
  window.scrollTo(0, 0);
  const lid = l && l.id;
  const go = h => { R = null; document.body.classList.remove('in-lesson'); location.hash = h; route(); };
  $('#home').onclick = () => go('#/');
  if ($('#goNext')) $('#goNext').onclick = () => { R = null; startLesson(nextL.id); };
  if ($('#again')) $('#again').onclick = () => { R = null; startLesson(lid); };
}

/* ---------- pages ---------- */
function setTab(t) { $$('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === t)); }
function nodeIcon(l) {
  if (l.kind === 'read') return ICON.book; if (l.kind === 'write') return ICON.pen; if (l.kind === 'test') return ICON.cup;
  return `<span class="ic">${l.glyph || (l.letters ? l.letters[0] : 'أ')}</span>`;
}
function pageLearn() {
  setTab('learn');
  const cur = ALL.find(l => !S.done[l.id] && unlocked(l));
  const offs = [0, 46, 70, 46, 0, -46, -70, -46];
  view.innerHTML = `${S.mistakes.length ? `<div class="review-bar"><div class="card"><div style="flex:1"><b>Review your mistakes</b><div class="small muted">${S.mistakes.length} question${S.mistakes.length > 1 ? 's' : ''} to practise again</div></div><button class="btn sun" id="rev">Review</button></div></div>` : ''}
  ${UNITS.map(u => `<section class="unit" style="--u:${u.col[0]};--u-d:${u.col[1]}" id="unit-${u.n}">
    <div class="unit-head"><div><h2>Unit ${u.n + 1}: ${esc(u.title)}</h2><div class="ar">${u.ar}</div><p>${esc(u.desc)}</p></div><a class="notes" href="#/notes/${u.n}">Notes</a></div>
    <div class="path">${u.lessons.map((l, k) => { const st = S.done[l.id] ? 'done' : unlocked(l) ? '' : 'locked'; return `<button class="node ${st}${cur === l ? ' cur' : ''}" data-id="${l.id}" style="transform:translateX(${offs[k % offs.length]}px)" aria-label="${esc(l.title)}${st === 'locked' ? ' (locked)' : ''}">${cur === l ? '<span class="start-tag">START</span>' : ''}${st === 'locked' ? ICON.lock : nodeIcon(l)}<span class="lbl">${esc(l.title)}</span></button>`; }).join('')}</div></section>`).join('')}`;
  $$('.node').forEach(b => b.onclick = () => openSheet(byId(b.dataset.id)));
  if ($('#rev')) $('#rev').onclick = () => startLesson(null, 'review');
  if (cur && !pageLearn.scrolled) { pageLearn.scrolled = true; const n = $(`.node[data-id="${cur.id}"]`); if (n && cur.n > 2) setTimeout(() => n.scrollIntoView({ block: 'center' }), 60); }
}
function openSheet(l) {
  const u = l.unit, ok = unlocked(l), d = S.done[l.id];
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet" style="--u:${u.col[0]}" role="dialog" aria-modal="true" aria-label="${esc(l.title)}"><span class="kind">${KIND[l.kind] || 'Lesson'}</span><h3>${fmt(esc(l.title))}</h3>
    <p>${fmt(esc(l.desc || ''))}${d ? `<br><span class="pill">Best score ${d.best}%</span>` : ''}</p>
    <div class="btns">${ok ? `<button class="btn wide" id="go">${d ? 'Practise again' : 'Start'}</button>` : `<p class="muted">Finish the lesson before this one to open it.</p>`}
    ${l.text ? `<a class="btn ghost wide" href="#/read/${l.id}">Just read the text</a>` : ''}<button class="btn ghost wide" id="cl">Close</button></div></div>`;
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.onclick = ev => { if (ev.target === bg) close(); };
  $('#cl', bg).onclick = close;
  if ($('#go', bg)) $('#go', bg).onclick = () => { close(); startLesson(l.id); };
  $$('a', bg).forEach(a => a.addEventListener('click', close));
}
function pageLetters() {
  setTab('letters');
  const vowels = [['بَ', 'ba', 'fatḥa'], ['بُ', 'bu', 'ḍamma'], ['بِ', 'bi', 'kasra'], ['بْ', 'b', 'sukūn'], ['بّ', 'bb', 'shadda'], ['بًا', 'ban', 'tanwīn'], ['بَا', 'baa', 'long a'], ['بُو', 'boo', 'long u'], ['بِي', 'bee', 'long i']];
  view.innerHTML = `<h1 class="page-h">The Arabic alphabet</h1><p class="page-p">28 letters, written from right to left. Tap a letter to hear it, see its forms and practise writing it.</p>
    <div class="lgrid">${LET.map((L, i) => `<button data-i="${i}"><span class="ar">${L.ch}</span><small>${esc(L.en)}</small></button>`).join('')}</div>
    <h2 class="page-h" style="margin-top:22px">Vowel marks</h2><p class="page-p">Small marks above or below a letter give it its vowel. Tap to hear them on the letter ب.</p>
    <div class="vgrid">${vowels.map(v => `<button data-say="${v[0]}"><span class="ar">${v[0]}</span><small>${v[1]} · ${v[2]}</small></button>`).join('')}</div>`;
  $$('.lgrid button').forEach(b => b.onclick = () => {
    const L = LET[+b.dataset.i]; speak(L.name);
    const bg = document.createElement('div'); bg.className = 'sheet-bg';
    bg.innerHTML = `<div class="sheet teach" role="dialog" aria-modal="true">${letterCard(L).html}<h3 style="margin:16px 0 8px">Practise writing it</h3><div class="pad"><div class="ghost">${L.ch}</div><canvas></canvas></div><div class="btns" style="margin-top:14px"><button class="btn ghost wide" id="cl">Close</button></div></div>`;
    document.body.appendChild(bg); pad($('canvas', bg));
    bg.onclick = ev => { if (ev.target === bg) bg.remove(); }; $('#cl', bg).onclick = () => bg.remove();
  });
}
function pageRead(id) {
  setTab('read');
  const reads = ALL.filter(l => l.text);
  if (id) {
    const l = byId(id); if (!l) return pageRead();
    const draw = showEn => {
      view.innerHTML = `<p><a href="#/read">‹ All texts</a></p>${textHtml(l, showEn)}<div style="margin-top:18px">${unlocked(l) ? `<button class="btn wide" id="prac">Answer the questions</button>` : `<p class="muted">Reach this lesson on the path to answer its questions.</p>`}</div>`;
      wireText(l, draw); if ($('#prac')) $('#prac').onclick = () => startLesson(l.id);
    };
    return draw(false);
  }
  view.innerHTML = `<h1 class="page-h">Reading room</h1><p class="page-p">Every text in the course, from first words to Grade 12 literature. Each one can read itself aloud.</p>
    <div class="list">${reads.map(l => `<a class="li" href="#/read/${l.id}" style="--u:${l.unit.col[0]}"><span class="ic">${ICON.book.replace('<svg', '<svg width="24" height="24" fill="#fff"')}</span><span style="flex:1"><b><span class="ar">${l.text.title}</span></b><small>Unit ${l.unit.n + 1} · ${esc(l.title)}</small></span>${S.done[l.id] ? '<span class="pill">done</span>' : ''}</a>`).join('')}</div>`;
}
function pageNotes(open) {
  setTab('notes');
  view.innerHTML = `<h1 class="page-h">Notes</h1><p class="page-p">Every explanation from the lessons, unit by unit. Use it to revise before a test.</p>
    <input class="search" id="q" type="search" placeholder="Search, e.g. plural, كان, past tense">
    <div id="nl">${UNITS.map(u => `<details class="unit-notes" data-u="${u.n}"${+open === u.n ? ' open' : ''}><summary><span>Unit ${u.n + 1}: ${esc(u.title)}</span><span class="ar">${u.ar}</span></summary><div class="inner">${u.lessons.map(l => (l.intro || []).concat(l.teach || []).map(c => `<div class="note" data-s="${esc((c[0] + ' ' + c[1]).replace(/<[^>]+>/g, '').toLowerCase())}"><h4>${fmt(c[0])}</h4><div class="tx">${fmt(c[1])}</div>${c[2] ? `<div class="exs">${c[2].map(e => `<div class="ex">${spkBtn(e[0])}<span class="ar">${e[0]}</span><span class="en">${fmt(esc(e[1]))}</span></div>`).join('')}</div>` : ''}</div>`).join('')).join('') || '<p class="muted">This unit is practice with letters and words: open the Letters tab.</p>'}</div></details>`).join('')}</div>`;
  if (open != null) { const d = $(`details[data-u="${open}"]`); if (d) setTimeout(() => d.scrollIntoView({ block: 'start' }), 50); }
  $('#q').oninput = () => {
    const q = norm($('#q').value.toLowerCase());
    $$('details.unit-notes').forEach(d => {
      let any = false;
      $$('.note', d).forEach(n => { const hit = !q || norm(n.dataset.s).includes(q); n.hidden = !hit; any = any || hit; });
      d.hidden = !any; if (q && any) d.open = true;
    });
  };
}
function pageMe() {
  setTab('me');
  const done = Object.keys(S.done).length;
  const acc = S.answered ? Math.round(100 * S.right / S.answered) : 0;
  const sw = (id, on, b, s) => `<div class="set"><div><b>${b}</b><small>${s}</small></div><button class="sw" id="${id}" role="switch" aria-checked="${on}" aria-label="${b}"></button></div>`;
  view.innerHTML = `<h1 class="page-h">My progress</h1>
    <div class="mestats"><div><b>${S.xp}</b><span>points</span></div><div><b>${S.last === today() || isYesterday(S.last) ? S.streak : 0}</b><span>days in a row</span></div><div><b>${done} / ${ALL.length}</b><span>lessons done</span></div><div><b>${acc}%</b><span>answers right</span></div></div>
    ${!document.documentElement.classList.contains('iosweb') ? '' : `<div class="install"><b>Use it like an app</b>In Safari tap the Share button, then “Add to Home Screen”. Abjad then opens full screen, without the browser bars.</div>`}
    <h2 class="page-h" style="font-size:21px">Settings</h2>
    <div class="set"><div><b>Speaking speed</b><small>How fast the Arabic voice reads.</small></div><div class="seg" id="rate">${[[0.6, 'Slow'], [0.8, 'Normal'], [1, 'Fast']].map(r => `<button data-r="${r[0]}" class="${Math.abs(S.rate - r[0]) < .01 ? 'on' : ''}">${r[1]}</button>`).join('')}</div></div>
    <div class="set"><div><b>Test the voice</b><small>If you hear nothing, turn up the media volume. The sound works with the silent switch on.</small></div>${spkBtn('مَرْحَبًا، أَنَا أَتَعَلَّمُ اللُّغَةَ العَرَبِيَّةَ')}</div>
    ${sw('swTr', S.translit, 'Show English sounds', 'Shows how new words sound in English letters, e.g. kitaab.')}
    ${sw('swTe', S.teacher, 'Teacher mode', 'Opens every lesson, so a teacher can jump to any unit.')}
    <div class="set"><div><b>Start again</b><small>Deletes all progress on this phone.</small></div><button class="btn ghost" id="reset" style="min-height:40px;padding:8px 14px">Reset</button></div>
    <p class="small muted" style="margin-top:18px">Abjad was built by <a href="../">Ibrahim Ammar</a>. Progress is stored only on this device.</p>`;
  $$('#rate button').forEach(b => b.onclick = () => { S.rate = +b.dataset.r; save(); pageMe(); speak('مَرْحَبًا'); });
  $('#swTr').onclick = () => { S.translit = !S.translit; save(); pageMe(); };
  $('#swTe').onclick = () => { S.teacher = !S.teacher; save(); pageMe(); toast(S.teacher ? 'All lessons are open.' : 'Lessons open one by one again.'); };
  $('#reset').onclick = () => { if (confirm('Delete all progress on this phone? This cannot be undone.')) { const keep = { rate: S.rate, translit: S.translit }; S = Object.assign({}, DEF, keep); save(); updateStats(); pageMe(); } };
}

/* ---------- router ---------- */
function route() {
  // inside a lesson, ignore our own hash; any other hash (e.g. the phone's Back gesture) leaves the lesson
  if (R) { if (location.hash === R.hash) return; R = null; }
  stopSound();
  const h = location.hash.replace(/^#\/?/, '').split('/');
  document.body.classList.remove('in-lesson');
  $$('.sheet-bg').forEach(x => x.remove());
  if (h[0] === 'letters') pageLetters();
  else if (h[0] === 'read') pageRead(h[1]);
  else if (h[0] === 'notes') pageNotes(h[1]);
  else if (h[0] === 'me') pageMe();
  else if (h[0] === 'lesson' && h[1] && byId(h[1]) && unlocked(byId(h[1]))) startLesson(h[1]);
  else pageLearn();
  if (!R) window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
updateStats();
route();
window.__abjad = { sayClean, speakable, clipId, ALL, UNITS, buildSession, unitPool, genVocab, norm, S: () => S, R: () => R };
})();
