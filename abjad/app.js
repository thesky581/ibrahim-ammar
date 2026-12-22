/* Abjad engine: path, lessons, exercises, progress. All content lives in data/*.js (window.ABJAD). */
(function () {
'use strict';
const A = window.ABJAD;
const AR = window.ABJAD_AR || null;          // the optional Arabic interface (data/ar.js); null in the normal site
if (!AR) { document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr'; }
const UNITS = A.units;
const LET = A.letters;                       // [{ch,name,en,sound,ex,exTr,exEn}]
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const view = $('#view');

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hasAr = s => /[\u0600-\u06FF]/.test(s);
// Arabic-only text gets its own right-to-left block; text with any English letters stays left-to-right
const arOnly = s => hasAr(s) && !/[A-Za-z]/.test(String(s).replace(/<[^>]+>|&[a-z]+;/g, ''));
// one run of Arabic: letters, marks, spaces, blanks (____), digits and Arabic punctuation, never ( ) or Latin
const AR_RUN = /(?:_+[ \t]*)?[\u0621-\u063A\u0641-\u064A\u0671-\u06D3\uFB50-\uFDFF\uFE70-\uFEFC](?:[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFC_ \t\/.!0-9\u0660-\u0669]*[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFC_0-9\u0660-\u0669])?/g;
const blank = s => s.replace(/_{2,}/g, '<span class="blank"></span>');
// wrap each Arabic run inside English text so it reads right to left on its own
const fmt = s => AR ? blank(String(s)) : String(s).replace(/(<[^>]*>)|([^<]+)/g, (m, tag, txt) => tag || txt.replace(AR_RUN, r => `<span class="ar">${blank(r)}</span>`));
// a question: short Arabic words stay inline, an Arabic phrase or sentence gets its own line
function askHtml(a) {
  if (AR) return `<div class="ask">${blank(String(a))}</div>`;
  // a question written in Arabic, as in the school book, with a small English line under it (none in the hard text)
  if (A.asks && a in A.asks) return `<div class="ask"><span class="ask-ar" dir="rtl" lang="ar">${blank(a)}</span>${A.asks[a] ? `<small class="ask-en">${esc(A.asks[a])}</small>` : ''}</div>`;
  a = String(a); const out = [], re = new RegExp(AR_RUN.source, 'g'); let last = 0, m;
  while ((m = re.exec(a))) {
    const r = m[0].trim();
    if (!/\s|_/.test(r)) continue;
    out.push(fmt(a.slice(last, m.index)), `<span class="ask-ar" dir="rtl" lang="ar">${blank(r)}</span>`);
    last = m.index + m[0].length;
  }
  out.push(fmt(last ? a.slice(last).replace(/^\s*[,،.]\s*/, ' ') : a));
  return `<div class="ask">${out.join('')}</div>`;
}
const txt = s => arOnly(s) ? `<span class="ar" dir="rtl" lang="ar">${s}</span>` : fmt(esc(s));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const norm = s => String(s).replace(/[ً-ٰٟـ]/g, '').replace(/[؟?!.,،:؛"«»()]/g, '').replace(/\s+/g, ' ').trim();
const parseV = s => { const [ar, tr, en] = s.split('|'); return { ar, tr, en }; };
const today = () => new Date().toISOString().slice(0, 10);
const ICON = {
  spk: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  redo: '<svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 1 1-7.4 5H2l3.5-4L9 9H6.7A6 6 0 1 0 12 6z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  turtle: '<svg viewBox="0 0 24 24"><path d="M4 14c0-4 3.6-7 8-7s8 3 8 7H4zm-1 1h18l-1.5 2H18v2h-2v-2H8v2H6v-2H4.5zM20 10l2-1v3h-1.5"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 4c3-1 6-1 8 1 2-2 5-2 8-1v15c-3-1-6-1-8 1-2-2-5-2-8-1z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5z"/><circle cx="17" cy="9" r="2.8"/><path d="M15.5 13.6c3.5-.4 6.5 1.8 6.5 5.4V20h-4.5"/></svg>',
  ear: '<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 3-2 4-3 5.5S14 18 12 19.5 8.5 20 8 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-1.5 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M3 21l1-5L16 4l4 4L8 20zM14 6l4 4"/></svg>',
  cup: '<svg viewBox="0 0 24 24"><path d="M7 3h10v3h3v3a4 4 0 0 1-4 4 5 5 0 0 1-3 2.6V19h3v2H8v-2h3v-3.4A5 5 0 0 1 8 13a4 4 0 0 1-4-4V6h3zm-1 5v1a2 2 0 0 0 1 1.7V8zm12 0v2.7A2 2 0 0 0 19 9V8z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3zm6-3a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.9V22h2v-2.1a8 8 0 0 0 7-7.9z"/></svg>',
  ok: '<svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
  no: '<svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>'
};
const exRow = (ar, en, say = ar) => { if (AR) en = AR.gloss(en, ar); return `<div class="ex">${say ? spkBtn(say) : ''}<div class="ex-b"><div class="ar" dir="rtl" lang="ar">${ar}</div>${en ? `<div class="en" dir="${AR ? 'rtl' : 'ltr'}">${en}</div>` : ''}</div></div>`; };
const spkBtn = (text, cls = '', slow) => `<button type="button" class="spk ${cls}${slow ? ' slow' : ''}" data-say="${esc(text)}"${slow ? ' data-slow="1"' : ''} aria-label="${slow ? 'Play slowly' : 'Play sound'}">${slow ? ICON.turtle : ICON.spk}</button>`;

/* ---------- saved progress ---------- */
const KEY = 'abjad.v1';
const DEF = { ses: {}, wb: {}, done: {}, xp: 0, streak: 0, last: '', mistakes: [], teacher: false, rate: 0.8, translit: true, writings: {}, answered: 0, right: 0 };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign({}, DEF); }
const save = () => { S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: progress lasts for this visit only */ } if (window.__cloudPush) window.__cloudPush(); };

/* ---------- self-study explanations (data/study-*.js) ---------- */
// each entry replaces a lesson's explanation screens and adds a "why" line to its questions, by position
Object.entries(A.study || {}).forEach(([id, st]) => {
  const l = UNITS.flatMap(u => u.lessons).find(x => x.id === id);
  if (!l) return;
  if (st.teach) { if (l.intro) l.intro = st.teach; else l.teach = st.teach; }
  (st.why || []).forEach((w, i) => { const q = (l.q || [])[i]; if (!w || !q) return; if (q[0] === 'b') q[4] = w; else if (q[0] === 'c' || q[0] === 'l' || q[0] === 'k') q[3] = w; });
});

/* ---------- lessons index ---------- */
const ALL = [];
UNITS.forEach((u, ui) => {
  u.n = ui;
  u.lessons.forEach(l => { l.unit = u; l.n = ALL.length; ALL.push(l); });
});
const byId = id => ALL.find(l => l.id === id);
const unlocked = l => S.teacher || l.n === 0 || !!S.done[ALL[l.n - 1].id] || !!S.done[l.id];
const VOCAB = [];
ALL.forEach(l => (l.v || []).forEach(s => VOCAB.push(parseV(s))));
const KIND = { letters: 'Letters', vocab: 'New words', grammar: 'Grammar', read: 'Reading', listen: 'Listening', write: 'Writing', test: 'Unit exam', sounds: 'Sounds', review: 'Revision' };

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
let soundBtn = null;
function soundUi(btn) {
  if (soundBtn && soundBtn !== btn) { soundBtn.classList.remove('on'); if (soundBtn._ic) soundBtn.innerHTML = soundBtn._ic; }
  soundBtn = btn || null;
  if (btn && !btn.classList.contains('on')) { btn._ic = btn.innerHTML; btn.classList.add('on'); btn.innerHTML = ICON.stop; }
  const f = document.getElementById('stopFab'); if (f) f.hidden = !playing;
  document.body.classList.toggle('snd', !!playing);
}
function stopSound() { if (readQ) { const q = readQ; readQ = null; q.stop = true; if (q.onstop) q.onstop(); } haltAudio(); }
function haltAudio() {
  playing = null; soundUi(null);
  try { player.onended = player.onerror = null; player.pause(); } catch (e) {}
  try { if ('speechSynthesis' in window && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); } catch (e) {}
}
let readQ = null;
function speak(text, slow, onend, btn) {
  const t = sayClean(text);
  if (!t || !speakable(t)) { if (onend) setTimeout(onend, 0); return; }
  haltAudio();
  const token = playing = {};
  const done = () => { if (playing === token) { playing = null; soundUi(null); if (onend) onend(); } };
  soundUi(btn);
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
  if (e.target.closest('#stopFab')) { stopSound(); return; }
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); if (b.classList.contains('on')) stopSound(); else { if (readQ) stopSound(); speak(b.dataset.say, !!b.dataset.slow, null, b); } }
});

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function enter(el) { if (!el || calm() || !el.animate) return; el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
function confetti(n = 110) {
  if (calm()) return;
  const c = document.createElement('canvas'), d = devicePixelRatio || 1; c.className = 'confetti';
  c.width = innerWidth * d; c.height = innerHeight * d; document.body.appendChild(c);
  const g = c.getContext('2d'); g.scale(d, d);
  const cols = [cssVar('--gold'), '#E8D3A2', cssVar('--muted'), cssVar('--ok'), cssVar('--gold-d')];
  const P = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .42, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4, r: Math.random() * 6.3, vr: (Math.random() - .5) * .35, w: 5 + Math.random() * 6, h: 3 + Math.random() * 5, c: cols[Math.floor(Math.random() * cols.length)] }));
  const t0 = performance.now();
  const step = t => {
    g.clearRect(0, 0, innerWidth, innerHeight);
    P.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); });
    if (t - t0 < 2200) requestAnimationFrame(step); else c.remove();
  };
  requestAnimationFrame(step);
}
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
const sounds = () => !AR && S.translit;      // English-letter sounds are only for the English interface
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
    <h2 style="text-align:center">${AR ? '' : esc(L.en) + ' '}<span class="ar">${L.name}</span></h2>
    <div class="tx"><p>${AR ? AR.html(L.sound) : L.sound}</p></div>
    <div class="forms">${forms(L.ch).map(f => `<div><span class="ar">${f[0]}</span><small>${f[1]}</small></div>`).join('')}</div>
    <div class="exs">${exRow(L.ex, `${esc(L.exEn)}<span class="tr">${esc(L.exTr)}</span>`)}</div>` };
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
  // at most 4 questions per letter and 18 in all, each kind of question kept in the mix
  const capped = shuffle(ex).slice(0, Math.min(18, 4 * ls.length));
  capped.push({ t: 'm', pairs: shuffle(ls).slice(0, 5).map(L => [L.ch, L.en]) });
  return out.concat(capped);
}
function vocabCards(words) {
  const cards = [];
  for (let i = 0; i < words.length; i += 5) {
    const ch = words.slice(i, i + 5);
    cards.push({ t: 'teach', html: `<h2>New words</h2><p class="muted small">Tap the speaker to hear each word.</p>
      <div class="exs">${ch.map(w => exRow(w.ar, `${esc(w.en)}${sounds() && w.tr ? `<span class="tr">${esc(w.tr)}</span>` : ''}`)).join('')}</div>` });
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
  // a second pass the other way round for half the words (picked at random), so key words come back without filling the lesson
  shuffle(words).slice(0, Math.ceil(words.length / 2)).forEach((w, i) => {
    const dis = pick(near(w), 3);
    if (i % 2 === 0) ex.push({ t: 'c', ask: `Choose “${esc(w.en)}”`, opts: [w.ar, ...dis.map(x => x.ar)] });
    else ex.push({ t: 'c', ask: 'What does this mean?', bigSm: w.ar, say: w.ar, opts: [w.en, ...dis.map(x => x.en)] });
  });
  const typeable = words.filter(w => norm(w.ar).length <= 9 && !norm(w.ar).includes(' '));
  pick(typeable, opt.type == null ? 2 : opt.type).forEach(w => ex.push({ t: 'k', ask: `Type “${esc(w.en)}” in Arabic`, ans: [w.ar], hintAr: w.ar, say: w.ar }));
  pick(words, opt.say == null ? 1 : opt.say).forEach(w => ex.push({ t: 'say', ar: w.ar, en: w.en }));
  for (let i = 0; i + 3 < words.length && i < 10; i += 5) ex.push({ t: 'm', pairs: words.slice(i, i + 5).map(w => [w.ar, w.en]) });
  return ex;
}
function fromQ(q) {
  const [t, a, b, c] = q;
  if (t === 'c') return { t: 'c', ask: a, opts: b, note: c };
  if (t === 'l') return { t: 'l', ask: 'Tap what you hear', say: a, opts: b, note: c };
  if (t === 'b') return { t: 'b', ask: a, ans: b, extra: c || '', note: q[4] };
  if (t === 'k') return { t: 'k', ask: a, ans: b.split('|'), note: c };
  if (t === 's') return { t: 'say', ar: a, en: b };
  if (t === 'm') return { t: 'm', pairs: a };
  return null;
}
const qKey = e => e.t + ':' + norm(String(e.t === 'm' ? e.pairs.map(p => p[0]).join() : e.t === 'b' ? e.ans : e.t === 'k' ? e.ans[0] : e.t === 'say' ? e.ar : (e.opts || [])[0] || e.ask));
const ansKey = e => norm(String(e.t === 'b' ? e.ans : e.t === 'k' ? e.ans[0] : e.t === 'say' ? e.ar : e.t === 'm' ? e.pairs.map(p => p[0]).join() : (e.opts || [])[0] || ''));
// drop questions whose answer was already asked (keeps the first one)
function uniq(ex, byAnswer) { const seen = new Set(); return ex.filter(e => { const k = byAnswer ? ansKey(e) : qKey(e); if (!k || seen.has(k)) return false; seen.add(k); return true; }); }
// keep every written question, then fill up to max with vocab drills
function capLesson(qs, vocab, max) { qs = uniq(qs); return qs.concat(uniq(vocab).slice(0, Math.max(6, max - qs.length))); }
// a self-check inside an explanation: the answer stays hidden until the student taps
const tryBox = (t, ar) => t ? `<div class="try"><b class="try-h">${ar ? 'جَرِّبْ بِنَفْسِكَ' : 'Try it yourself'}</b><div class="tx">${fmt(t[0])}</div><button type="button" class="btn ghost try-b">${ar ? 'أَظْهِرِ الجَوَابَ' : 'Show the answer'}</button><div class="try-a tx" hidden>${fmt(t[1])}${t[2] ? `<p class="muted">${fmt(t[2])}</p>` : ''}</div></div>` : '';
// Arabic explanation with an English version behind a button (units 7 and up): x.en = [title, html], x.tryEn = [q, a]
const enBtn = () => `<button type="button" class="langbtn" data-lang>${S.en ? 'عَرَبِيّ' : 'English'}</button>`;
function cardHtml(c, tag = 'h2') {
  const [h, p, exs, x = {}] = c;
  const exHtml = exs && exs.length ? `<div class="exs">${exs.map(e => exRow(e[0], fmt(esc(e[1])))).join('')}</div>` : '';
  if (AR) return `<div class="bi-ar" dir="rtl" lang="ar"><${tag}>${fmt(h)}</${tag}><div class="tx">${fmt(p)}</div></div>${exHtml}<div class="bi-ar" dir="rtl" lang="ar">${tryBox(x.try, true)}</div>`;
  if (!x.en) return `<${tag}>${fmt(h)}</${tag}><div class="tx">${fmt(p)}</div>${exHtml}${tryBox(x.try)}`;
  return `<div class="bi">${enBtn()}<div class="bi-ar" dir="rtl" lang="ar"><${tag}>${fmt(h)}</${tag}><div class="tx">${fmt(p)}</div></div><div class="bi-en"><${tag}>${fmt(x.en[0])}</${tag}><div class="tx">${fmt(x.en[1])}</div></div></div>${exHtml}<div class="bi-ar" dir="rtl" lang="ar">${tryBox(x.try, true)}</div><div class="bi-en">${tryBox(x.tryEn)}</div>`;
}
function teachCard(c) { return { t: 'teach', html: cardHtml(c) }; }
// a "why" line: plain text, or [Arabic, English]
const whyHtml = w => AR ? fmt(Array.isArray(w) ? w[0] : w) : Array.isArray(w) ? `<span class="bi-ar" dir="rtl" lang="ar">${fmt(w[0])}</span><span class="bi-en">${fmt(w[1])}</span> ${enBtn()}` : fmt(w);
const setLang = () => { document.body.classList.toggle('show-en', !AR && !!S.en); $$('[data-lang]').forEach(b => { b.textContent = S.en ? 'عَرَبِيّ' : 'English'; }); };
document.addEventListener('click', ev => { if (!ev.target.closest('[data-lang]')) return; S.en = !S.en; save(); setLang(); });
document.addEventListener('click', ev => { const b = ev.target.closest('.try-b'); if (!b) return; const a = b.nextElementSibling; a.hidden = false; b.remove(); });
function textScreen(l) { return { t: 'text', l }; }

function buildReview(l) {
  const src = (l.from || []).map(byId).filter(Boolean);
  const cards = [{ t: 'teach', html: `<h2>${fmt(esc(l.title))}</h2><div class="tx"><p>${fmt(esc(l.desc || ''))}</p><p>First a short reminder of each rule, then mixed questions from these lessons:</p></div><ul class="recap">${src.map(x => `<li>${fmt(esc(x.title))}</li>`).join('')}</ul>` }];
  src.forEach(x => { const c = (x.teach || x.intro || [])[0]; if (c) cards.push(teachCard(c)); });
  let ex = [];
  src.forEach(x => {
    const w = (x.v || []).map(parseV);
    if (w.length) ex.push(...pick(genVocab(w, null, { type: 1, say: 0 }).filter(e => e.t !== 'm'), 3));
    if (x.letters) ex.push(...pick(genLetters(x).filter(e => e.t !== 'teach' && e.t !== 'trace'), 3));
    ex.push(...pick((x.q || []).map(fromQ).filter(e => e && e.t !== 'say'), 4));
  });
  if (l.q) ex.push(...l.q.map(fromQ).filter(Boolean));
  return cards.concat(uniq(shuffle(ex), true).slice(0, l.size || 12));
}
const LESSON_MAX = 16;
function buildSession(l) {
  let items = [];
  if (l.kind === 'test') return buildTest(l);
  if (l.kind === 'review') return buildReview(l);
  if (l.kind === 'listen') return vocabCards((l.v || []).map(parseV)).concat([{ t: 'listen', l }], (l.q || []).map(fromQ).filter(Boolean), [{ t: 'text', l, after: true }]);
  const stepped = (arr, more) => { const n = arr.length; return arr.map((c, i) => Object.assign(teachCard(c), n > 1 ? { step: `Explanation ${i + 1} of ${n}`, more } : {})); };
  if (l.intro) items.push(...stepped(l.intro, !!(l.letters || l.text || (l.v && l.v.length))));
  if (l.letters) items.push(...genLetters(l));
  if (l.text) items.push(textScreen(l));
  const words = (l.v || []).map(parseV);
  if (words.length && l.kind !== 'read') items.push(...vocabCards(words));
  if (l.teach) items.push(...stepped(l.teach));
  const vex = words.length ? genVocab(words, null, l.kind === 'read' ? { type: 1, say: 0 } : {}) : [];
  const qex = l.q ? l.q.map(fromQ).filter(Boolean) : [];
  const ex = l.keepOrder ? qex.concat(vex) : capLesson(qex, shuffle(vex), l.kind === 'read' ? 12 : LESSON_MAX);
  if (l.keepOrder) items.push(...ex); else items.push(...shuffle(ex));
  if (l.write) items.push({ t: 'write', l });
  return items;
}
function unitPool(u) {
  const ex = [], voc = [];
  u.lessons.forEach(l => {
    if (l.kind === 'test' || l.kind === 'review') return;
    if (l.letters) ex.push(...genLetters(l).filter(e => e.t !== 'teach' && e.t !== 'trace'));
    const w = (l.v || []).map(parseV);
    if (w.length) voc.push(...genVocab(w, null, { type: 1, say: 0 }).filter(e => e.t !== 'm'));
    if (l.q) ex.push(...l.q.map(fromQ).filter(e => e && e.t !== 'say'));
  });
  // each answer once; vocabulary at most a third of the pool
  const q = uniq(shuffle(ex), true), v = uniq(shuffle(voc), true);
  return uniq(q.concat(v.slice(0, Math.max(6, Math.round(q.length / 2)))), true);
}
function buildTest(l) {
  let pool = [];
  if (l.scope === 'all') UNITS.forEach(u => { if (u.n >= (l.from || 0)) pool.push(...unitPool(u)); });
  else pool = unitPool(l.unit);
  if (l.q) pool.push(...l.q.map(fromQ).filter(Boolean));
  return [{ t: 'teach', html: `<h2>${esc(l.title)}</h2><div class="tx"><p>${esc(l.desc || '')}</p>
    <p><b>The exam is a maze.</b> Swipe or use the arrows to walk. Gates <b>?</b> stand all over the maze, in every corridor. Each gate is a question: answer it right and it opens. Answer wrong and it stays shut with a new question.</p>
    <p>The <b>exit is locked</b> until you have opened three quarters of the gates, so you cannot skip the questions. Gold stars are bonus questions.</p></div>` },
    { t: 'maze', pool: uniq(shuffle(pool), true), w: l.mw || 5, h: l.mh || 6, dense: l.dense }];
}

/* ---------- session runner ---------- */
let R = null;
const PL_N = 5, PL_PASS = 4;
function plBlock(u) {
  const pool = unitPool(UNITS[u]).filter(e => ['c', 'l', 'b', 'k'].includes(e.t));
  return pick(pool, PL_N).map(e => Object.assign({}, e, { plU: u }));
}
function startPlacement() {
  const intro = { t: 'teach', html: `<h2>Placement test</h2><div class="tx"><p>This test finds the right unit for you. It starts with the alphabet and gets harder unit by unit.</p><p>You get <b>${PL_N} questions</b> from each unit. Answer <b>${PL_PASS} or more</b> right and you move on to the next unit. The test stops at the first unit you have not mastered, and you start learning there.</p><p>Do not guess wildly: a wrong placement only makes the course harder.</p></div>` };
  R = { l: null, mode: 'placement', queue: [intro, ...plBlock(0)], i: 0, graded: 0, first: 0, total: 1 + PL_N * 3, seen: new Set(), start: Date.now(), hash: location.hash, pl: { u: 0, ok: 0, n: 0, passed: 0 } };
  document.body.classList.add('in-lesson');
  showEx();
}
function plNext() {
  const p = R.pl;
  if (p.n < PL_N) return false;
  if (p.ok >= PL_PASS) {
    p.passed = p.u + 1;
    if (p.u + 1 < UNITS.length) { p.u++; p.ok = 0; p.n = 0; R.queue.push(...plBlock(p.u)); R.total = R.queue.length + PL_N; return false; }
  }
  return true;
}
function finishPlacement() {
  const n = R.pl.passed;
  UNITS.slice(0, n).forEach(u => u.lessons.forEach(l => { if (!S.done[l.id]) S.done[l.id] = { best: 0, times: 0, placed: true }; }));
  S.placed = n; save(); updateStats();
  const u = UNITS[Math.min(n, UNITS.length - 1)];
  view.innerHTML = `<div class="end"><div class="badge">${ICON.star}</div><h1>${n ? `You start at Unit ${u.n + 1}` : 'You start at the beginning'}</h1>
    <p class="muted">${n ? `You know the first ${n} unit${n > 1 ? 's' : ''} well, so they are marked done. You can still open and practise them at any time.` : 'The first unit teaches the alphabet from zero. Good luck!'}</p>
    <p class="ar" dir="rtl" style="display:block;font-size:24px;margin:14px 0">${u.ar}</p>
    <div class="btns" style="display:grid;gap:12px"><button class="btn wide" id="home">Go to the course</button></div></div>`;
  window.scrollTo(0, 0);
  $('#home').onclick = () => { R = null; document.body.classList.remove('in-lesson'); pageLearn.scrolled = false; location.hash = '#/'; route(); };
}
function startLesson(id, mode) {
  const l = byId(id);
  let queue;
  if (mode === 'review') queue = S.mistakes.slice(-15).reverse().map(m => Object.assign({}, m.e, { fromReview: m.id }));
  else queue = buildSession(l);
  if (!queue.length) { toast('Nothing to practise here yet.'); return; }
  if (l && l.unit) keepUnit(l.unit).catch(() => {});
  R = { l, mode, queue, i: 0, graded: 0, first: 0, total: queue.length, seen: new Set(), start: Date.now(), hash: location.hash };
  document.body.classList.add('in-lesson');
  showEx();
}
function askSheet(title, text, yes, no = 'Stay') {
  return new Promise(res => {
    const bg = document.createElement('div'); bg.className = 'sheet-bg';
    bg.innerHTML = `<div class="sheet" role="alertdialog" aria-modal="true" aria-label="${esc(title)}"><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="btns"><button class="btn wide" id="sNo">${esc(no)}</button><button class="btn ghost wide" id="sYes">${esc(yes)}</button></div></div>`;
    document.body.appendChild(bg);
    const end = v => { bg.remove(); res(v); };
    bg.onclick = ev => { if (ev.target === bg) end(false); };
    $('#sNo', bg).onclick = () => end(false); $('#sYes', bg).onclick = () => end(true);
    $('#sNo', bg).focus();
  });
}
function leave(go) {
  stopSound();
  R = null; document.body.classList.remove('in-lesson');
  location.hash = go || '#/';
  route();
}
/* Look back: in a unit marked lookBack, the text stays one tap away while its questions are answered, as in a paper exam */
const canLook = () => !!(R && !R.mz && R.l && R.l.text && R.l.unit.lookBack && CUR && (CUR.t === 'write' || (A.asks && CUR.ask in A.asks)));
function lookSheet() {
  const t = R.l.text, lv = vLevel(R.l), bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet look" role="dialog" aria-modal="true" aria-label="The text"><h3 class="text-title" dir="rtl" lang="ar">${lessVowels(t.title, lv)}</h3><div class="look-t ar" dir="rtl" lang="ar">${t.lines.map(x => `<p>${x[0].split(' ... ').map(h => lessVowels(h, lv)).join(t.poem ? '<br>' : ' ')}</p>`).join('')}</div><div class="btns look-b"><button class="btn wide" id="lookX">Back to the question</button></div></div>`;
  document.body.appendChild(bg);
  const from = document.activeElement, end = () => { bg.remove(); removeEventListener('keydown', key); if (from && from.isConnected) from.focus(); };
  const key = ev => { if (ev.key === 'Escape') end(); };
  addEventListener('keydown', key);
  bg.onclick = ev => { if (ev.target === bg) end(); };
  $('#lookX', bg).onclick = end; $('#lookX', bg).focus({ preventScroll: true }); $('.sheet', bg).scrollTop = 0;
}
function lessonShell(inner, footInner, cls = '') {
  const pct = R.mz ? Math.min(100, Math.round(100 * R.mz.opened / R.mz.need)) : Math.round(100 * Math.min(R.i, R.total) / R.total);
  view.innerHTML = `<div class="lbar"><button class="x" id="quit" aria-label="Leave lesson">${ICON.x}</button>${canBack() ? `<button class="x" id="back" aria-label="Back to the previous step">${ICON.back}</button>` : ''}${IN_CLASS ? '<span class="live-dot" role="img" aria-label="Your teacher can follow this lesson live" title="Your teacher can follow this lesson live"></span>' : ''}<div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></div>
  <div class="lbody">${canLook() ? `<button type="button" class="btn ghost look-open" id="look">${ICON.book} Look back at the text</button>` : ''}${inner}</div><div class="foot ${cls}" id="foot"><div class="in">${footInner}</div></div>`;
  document.body.classList.toggle('in-maze', cls === 'mz-foot');
  $('#quit').onclick = async () => { if ((R.i === 0 && !R.mz) || await (R.mz ? askSheet('Leave the maze?', 'You will start a new maze next time.', 'Leave the maze') : askSheet('Leave this lesson?', 'Your answers in it will not be saved.', 'Leave the lesson'))) leave('#/'); };
  if ($('#back')) $('#back').onclick = goBack;
  if ($('#look')) $('#look').onclick = lookSheet;
  window.scrollTo(0, 0);
  if (!R.mz || !R.mz.drawn) enter($('.lbody'));
}
/* Back: return to the explanation or text before this step (questions are not undone) */
function canBack() { if (!R || R.mz || R.mode === 'placement' || R.after || R.i < 1) return false; const p = R.queue[R.i - 1]; return !!p && (p.t === 'teach' || p.t === 'text'); }
function goBack() { if (!canBack()) return; stopSound(); R.i--; showEx(); }
let CUR = null;                              // the question on screen (in Arabic mode a translated copy)
function showEx() {
  if (R.i >= R.queue.length) return finish();
  const e = CUR = AR ? AR.item(R.queue[R.i]) : R.queue[R.i];
  const T = { maze: exMaze, teach: exTeach, c: exChoice, l: exChoice, b: exBuild, k: exType, m: exMatch, trace: exTrace, say: exSay, text: exText, listen: exListen, write: exWrite }[e.t];
  T(e);
}
function next() {
  if (R.after) { const f = R.after; R.after = null; f(); return; }
  if (R.mode === 'placement' && R.i + 1 >= R.queue.length && plNext()) return finishPlacement();
  R.i++; showEx();
}
function checkFoot(label = 'Check', enabled = false) { return `<button class="btn wide" id="chk"${enabled ? '' : ' disabled'}>${label}</button>`; }
function grade(shown, ok, correctHtml) {
  const e = AR ? AR.orig(shown) : shown;     // progress and mistakes always keep the original question
  const firstTime = !R.seen.has(e);
  R.seen.add(e);
  if (firstTime) { R.graded++; if (ok) R.first++; S.answered++; if (ok) S.right++; }
  if (R.mode === 'placement') { R.pl.n++; if (ok) R.pl.ok++; }
  if (e.wid && R.seen.size && firstTime) markWord(e.wid, ok);
  if (e.fromReview && ok) S.mistakes = S.mistakes.filter(m => m.id !== e.fromReview);
  if (!ok) {
    if (firstTime && !e.fromReview && R.l && R.mode !== 'placement' && R.mode !== 'words') {
      const clean = Object.assign({}, e); delete clean.fromReview;
      S.mistakes.push({ id: Date.now() + '' + Math.random().toString(36).slice(2, 6), lid: R.l.id, e: clean });
      if (S.mistakes.length > 120) S.mistakes = S.mistakes.slice(-120);
    }
    if (!R.mz && R.mode !== 'placement') { R.queue.push(e); R.total = Math.max(R.total, R.queue.length); }   // mistakes come back at the end
  }
  R.lastOk = ok;
  save();
  tone(ok);
  const foot = $('#foot');
  foot.className = 'foot ' + (ok ? 'ok' : 'no');
  const praise = ['Correct!', 'Nice!', 'Great job!', 'Excellent!', 'مُمْتَاز!', 'أَحْسَنْتَ!'];
  foot.querySelector('.in').innerHTML = `<div class="fb"><h3>${ok ? ICON.ok : ICON.no} ${ok ? fmt(praise[Math.floor(Math.random() * praise.length)]) : 'Not quite'}</h3>
    ${!ok && correctHtml ? `<p>Correct answer: ${correctHtml}</p>` : ''}${shown.note ? `<p>${whyHtml(shown.note)}</p>` : ''}${!ok && R.l && (R.l.teach || R.l.intro || []).length ? '<button type="button" class="linkbtn" id="again">See the explanation again</button>' : ''}</div><button class="btn wide" id="cont">Continue</button>`;
  $('#cont').onclick = next; $('#cont').focus(); setLang();
  if ($('#again')) $('#again').onclick = () => explainAgain(R.l);
}

function explainAgain(l) {
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet teach" role="dialog" aria-modal="true" aria-label="Explanation">${(l.teach || l.intro || []).map(noteCard).join('')}<div class="btns" style="margin-top:14px"><button class="btn wide" id="cl">Back to the question</button></div></div>`;
  document.body.appendChild(bg);
  bg.onclick = ev => { if (ev.target === bg) bg.remove(); }; $('#cl', bg).onclick = () => bg.remove();
}
function exTeach(e) {
  const last = !e.more && e.step && /(\d+) of \1$/.test(e.step);
  const bk = canBack();
  lessonShell(`<div class="teach">${e.step ? `<small class="step">${e.step}</small>` : ''}${e.html}</div>`, `<div class="foot-2">${bk ? '<button class="btn ghost" id="back2">Back</button>' : ''}<button class="btn wide" id="cont">${last ? 'Start the questions' : 'Continue'}</button></div>`);
  $('#cont').onclick = next; if ($('#back2')) $('#back2').onclick = goBack;
}
function exChoice(e) {
  const opts = e.shuf || (e.shuf = shuffle(e.opts.map((o, i) => ({ o, ok: i === 0 }))));
  const arOpts = opts.every(x => arOnly(x.o));
  const twoCol = arOpts && opts.every(x => norm(x.o).length <= 6) && opts.length === 4;
  let top = `${askHtml(e.ask)}`;
  if (e.t === 'l' || e.sayOnly) top += `<div class="prompt-ar">${spkBtn(e.say, 'big')}${spkBtn(e.say, '', true)}</div>`;
  else if (e.pic) top += `<div class="prompt-pic" aria-hidden="true">${e.pic}</div>`;
  else if (e.big) top += `<div class="prompt-ar"><div class="big-ar">${e.big}</div>${e.say ? spkBtn(e.say) : ''}</div>`;
  else if (e.bigSm) top += `<div class="prompt-ar"><div class="big-ar ${norm(e.bigSm).length > 12 ? 'sm' : 'mid'}">${e.bigSm}</div>${e.say ? spkBtn(e.say) : ''}</div>`;
  lessonShell(top + `<div class="opts${twoCol || e.picOpts ? ' two' : ''}${e.picOpts ? ' pics' : ''}">${opts.map((x, i) => `<button class="opt${arOnly(x.o) ? ' ar' : ''}${arOnly(x.o) && norm(x.o).length <= 2 ? ' one' : ''}${AR && AR.made.has(x.o) ? ' tr' : ''}" data-i="${i}"${arOnly(x.o) ? ' dir="rtl" lang="ar"' : ''}>${arOnly(x.o) ? x.o : fmt(esc(x.o))}</button>`).join('')}</div>`, checkFoot());
  if (e.t === 'l' || e.sayOnly) setTimeout(() => speak(e.say), 250);
  let sel = -1;
  $$('.opt').forEach(b => b.onclick = () => {
    $$('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.i;
    if (hasAr(opts[sel].o) && e.t !== 'l' && !(AR && (e.mute || AR.made.has(opts[sel].o)))) speak(opts[sel].o);
    $('#chk').disabled = false;
  });
  $('#chk').onclick = () => {
    const ok = opts[sel].ok;
    $$('.opt').forEach((b, i) => { b.disabled = true; if (opts[i].ok) b.classList.add('right'); else if (i === sel) b.classList.add('wrong'); });
    const right = opts.find(x => x.ok).o;
    grade(e, ok, txt(right));
  };
}
function exBuild(e) {
  const words = e.ans.split(' ');
  const isAr = arOnly(e.ans);
  const extra = e.extra ? e.extra.split(' ') : [];
  const tiles = e.tiles || (e.tiles = shuffle(words.concat(extra)));
  const chosen = [];
  const cls = isAr ? 'ar' : '';
  lessonShell(`${askHtml(e.ask)}${AR && e.say ? `<div class="prompt-ar">${spkBtn(e.say, 'big')}${spkBtn(e.say, '', true)}</div>` : ''}<div class="answer-line${isAr ? '' : ' ltr'}" id="ans"></div><div class="bank${isAr ? '' : ' ltr'}" id="bank">${tiles.map((w, i) => `<button class="tile ${cls}" data-i="${i}">${isAr ? w : esc(w)}</button>`).join('')}</div>`, checkFoot());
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
  const box = useNative ? `<input class="typebox native" id="ti" dir="rtl" lang="ar" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="اُكْتُبْ هُنَا">` : `<div class="typebox" id="tb" aria-live="polite"><span class="caret"></span></div>`;
  const kb = useNative ? '' : `<div class="kb" id="kb">${KB.map((r, ri) => `<div class="kr">${r.map(k => `<button data-k="${k}">${k}</button>`).join('')}${ri === 3 ? '<button class="w dk" data-k=" ">space</button><button class="w dk" data-k="del" aria-label="Delete">⌫</button>' : ''}</div>`).join('')}</div>`;
  lessonShell(`${askHtml(e.ask)}${e.say ? `<div class="prompt-ar">${spkBtn(e.say)}${spkBtn(e.say, '', true)}</div>` : ''}${box}${kb}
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
  lessonShell(`<div class="ask">Tap the matching pairs</div><div class="match">${left.map((x, k) => `<button class="opt${arOnly(x.s) ? ' ar' : ''}${AR && AR.made.has(x.s) ? ' tr' : ''}" data-side="L" data-i="${x.i}" style="grid-column:1;grid-row:${k + 1}">${txt(x.s)}</button>`).join('')}${right.map((x, k) => `<button class="opt${arOnly(x.s) ? ' ar' : ''}${AR && AR.made.has(x.s) ? ' tr' : ''}" data-side="R" data-i="${x.i}" style="grid-column:2;grid-row:${k + 1}">${txt(x.s)}</button>`).join('')}</div>`,
    `<button class="btn wide" disabled>Match all the pairs</button>`);
  let a = null, misses = 0, left_ = e.pairs.length;
  $$('.match .opt').forEach(b => b.onclick = () => {
    if (arOnly(b.textContent) && !(AR && AR.made.has(b.textContent))) speak(b.textContent);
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
  lessonShell(`<div class="ask">Trace the letter ${esc(e.name)} with your finger</div><p class="muted small" style="margin-top:-8px">Arabic is written from right to left. Follow the grey letter, and do not forget its dots.</p>
    <div class="pad" id="pad"><canvas class="gcv" id="gcv"></canvas><canvas id="cv"></canvas></div>
    <p class="trace-msg" id="tmsg" aria-live="polite"></p>
    <div class="row" style="justify-content:center;margin-top:4px">${spkBtn(letterBy(e.ch) ? letterBy(e.ch).name : e.ch)}<button class="btn ghost" id="clr">Clear</button><button class="btn ghost" id="skip" hidden>Skip for now</button></div>`, `<button class="btn wide" id="cont">Check</button>`);
  const cv = $('#cv'), strokes = pad(cv), msg = (t, ok) => { const m = $('#tmsg'); m.textContent = t; m.className = 'trace-msg' + (ok === true ? ' ok' : ok === false ? ' bad' : ''); };
  let shape = null, fails = 0, passed = false;
  ghostLetter($('#gcv'), e.ch).then(m => { shape = m; });
  $('#clr').onclick = () => { cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); strokes.length = 0; if (!passed) msg(''); };
  $('#skip').onclick = next;
  $('#cont').onclick = () => {
    if (passed) return next();
    if (!strokes.some(s => s.length)) return msg('Draw the letter on the grey shape first.');
    if (!shape) return msg('One moment…');
    const r = checkTrace(shape, strokes);
    if (r.ok) { passed = true; tone(true); msg('Well done! That is the letter ' + e.name + '.', true); $('#cont').textContent = 'Continue'; $('#skip').hidden = true; return; }
    fails++; tone(false);
    msg(r.why === 'off' ? 'Not quite. Keep your line on the grey letter.' : r.why === 'dots' ? 'Almost! Draw the dots (or the small marks) too.' : 'Not quite. Trace the whole letter, from start to end.', false);
    if (fails >= 3) $('#skip').hidden = false;
  };
}
// draws the grey letter to fill the pad and returns its shape: a grid of ink cells, grouped into parts (body, dots)
async function ghostLetter(gc, ch) {
  try { await document.fonts.ready; } catch (err) { /* draw with what we have */ }
  const r = gc.getBoundingClientRect(), W = r.width, H = r.height, dpr = window.devicePixelRatio || 1;
  const fam = getComputedStyle(document.documentElement).getPropertyValue('--arf') || 'serif';
  const place = g => {
    g.font = `500 100px ${fam}`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.direction = 'rtl';
    let m = g.measureText(ch);
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight || 60, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || 60;
    const size = Math.min(100 * W * 0.66 / w, 100 * H * 0.66 / h);
    g.font = `500 ${size}px ${fam}`; m = g.measureText(ch);
    return [W / 2 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2];
  };
  gc.width = W * dpr; gc.height = H * dpr;
  const g = gc.getContext('2d'); g.scale(dpr, dpr); g.fillStyle = cssVar('--ghost');
  let [x, y] = place(g); g.fillText(ch, x, y);
  // a plain copy at 1 pixel per point, read back to find the ink
  const off = document.createElement('canvas'); off.width = Math.round(W); off.height = Math.round(H);
  const o = off.getContext('2d'); o.fillStyle = '#000'; [x, y] = place(o); o.fillText(ch, x, y);
  const px = o.getImageData(0, 0, off.width, off.height).data, C = 4, cols = Math.ceil(off.width / C), rows = Math.ceil(off.height / C);
  const ink = new Uint8Array(cols * rows);
  for (let j = 0; j < off.height; j++) for (let i = 0; i < off.width; i++) if (px[(j * off.width + i) * 4 + 3] > 120) ink[((j / C) | 0) * cols + ((i / C) | 0)] = 1;
  // group touching ink cells into parts, so the dots count as their own parts
  const part = new Int32Array(cols * rows).fill(-1), parts = [];
  for (let k = 0; k < ink.length; k++) {
    if (!ink[k] || part[k] >= 0) continue;
    const list = [], stack = [k]; part[k] = parts.length;
    while (stack.length) {
      const c = stack.pop(), ci = c % cols, cj = (c / cols) | 0; list.push(c);
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const ni = ci + di, nj = cj + dj, n = nj * cols + ni;
        if (ni >= 0 && nj >= 0 && ni < cols && nj < rows && ink[n] && part[n] < 0) { part[n] = parts.length; stack.push(n); }
      }
    }
    parts.push(list);
  }
  return { C, cols, rows, ink, parts, tol: Math.max(18, W * 0.07) };
}
// fair but not strict: most of the line must sit on the letter, most of the letter must be traced, and every dot must be touched
function checkTrace(sh, strokes) {
  const { C, cols, rows, ink, parts } = sh, R = Math.ceil(sh.tol / C);
  const pts = [];
  strokes.forEach(s => s.forEach((p, i) => {
    const q = s[i - 1] || p, d = Math.hypot(p[0] - q[0], p[1] - q[1]), n = Math.max(1, Math.ceil(d / 3));
    for (let t = 1; t <= n; t++) pts.push([q[0] + (p[0] - q[0]) * t / n, q[1] + (p[1] - q[1]) * t / n]);
  }));
  const grow = cells => {
    const g = new Uint8Array(cols * rows);
    cells.forEach(c => {
      const ci = c % cols, cj = (c / cols) | 0;
      for (let dj = -R; dj <= R; dj++) for (let di = -R; di <= R; di++) {
        if (di * di + dj * dj > R * R) continue;
        const ni = ci + di, nj = cj + dj;
        if (ni >= 0 && nj >= 0 && ni < cols && nj < rows) g[nj * cols + ni] = 1;
      }
    });
    return g;
  };
  const cellOf = p => { const i = Math.floor(p[0] / C), j = Math.floor(p[1] / C); return i >= 0 && j >= 0 && i < cols && j < rows ? j * cols + i : -1; };
  const inkCells = []; ink.forEach((v, k) => { if (v) inkCells.push(k); });
  if (!inkCells.length) return { ok: true };
  const nearInk = grow(inkCells), drawn = [...new Set(pts.map(cellOf).filter(c => c >= 0))], nearDrawn = grow(drawn);
  const onLetter = pts.filter(p => { const c = cellOf(p); return c >= 0 && nearInk[c]; }).length / (pts.length || 1);
  const cover = list => list.filter(c => nearDrawn[c]).length / list.length;
  const big = parts.reduce((a, p) => Math.max(a, p.length), 0);
  const body = parts.filter(p => p.length >= big * 0.25), small = parts.filter(p => p.length < big * 0.25);
  const bodyCover = cover(body.flat());
  if (onLetter < 0.75) return { ok: false, why: 'off' };
  if (bodyCover < 0.7) return { ok: false, why: 'more' };
  if (small.some(p => cover(p) < 0.3)) return { ok: false, why: 'dots' };
  return { ok: true };
}
function pad(cv) {
  const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  cv.width = r.width * dpr; cv.height = r.height * dpr;
  const g = cv.getContext('2d'); g.scale(dpr, dpr); g.lineWidth = 14; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = cssVar('--gold');
  let on = false;
  const strokes = [];
  const pt = ev => { const b = cv.getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; };
  cv.onpointerdown = ev => { on = true; cv.setPointerCapture(ev.pointerId); const [x, y] = pt(ev); strokes.push([[x, y]]); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.1, y); g.stroke(); };
  cv.onpointermove = ev => { if (!on) return; const [x, y] = pt(ev); strokes[strokes.length - 1].push([x, y]); g.lineTo(x, y); g.stroke(); };
  cv.onpointerup = cv.onpointercancel = () => { on = false; };
  return strokes;
}
function exSay(e) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  lessonShell(`<div class="ask">Say this out loud</div><div class="prompt-ar">${spkBtn(e.ar)}${spkBtn(e.ar, '', true)}</div><div class="big-ar ${norm(e.ar).length > 10 ? 'sm' : 'mid'}">${e.ar}</div><p class="muted" style="text-align:center">${esc(e.en || '')}</p>
    ${SR ? `<div style="text-align:center"><button class="spk big" id="mic" aria-label="Speak now" style="background:var(--gold);color:var(--on-gold)">${ICON.mic}</button><p class="small muted" id="heard">Tap the microphone and say it.</p></div>` : `<p class="small muted" style="text-align:center">Listen, then say it out loud two times.</p>`}`,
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
/* Late units show fewer vowel marks in their reading texts, like real books.
   Level 1 (units 11-12): no sukūn inside words and no vowel before a matching long letter.
   Level 2 (units 13-14): vowels only on the last letter of each word, plus shadda.
   Level 3 (units 15-16): shadda and tanwīn only. The student can always show every mark. */
let VFULL = false;
const vLevel = l => { if (l && l.text && l.text.full) return 0; const n = l && l.unit ? l.unit.n : 0; return n >= 14 ? 3 : n >= 12 ? 2 : n >= 10 ? 1 : 0; };
function lessVowels(txt, lv) {
  if (!lv || VFULL || txt.includes('﴿')) return txt;
  const SH = '\u0651', SUK = '\u0652', SHORT = '\u064E\u064F\u0650', TAN = '\u064B\u064C\u064D';
  const isMark = c => /[\u064B-\u0652\u0670]/.test(c), isLetter = c => /[\u0621-\u064A]/.test(c);
  return txt.split(/(\s+)/).map(w => {
    let last = -1; for (let i = 0; i < w.length; i++) if (isLetter(w[i])) last = i;
    let out = '', base = -1;
    for (let i = 0; i < w.length; i++) {
      const c = w[i];
      if (!isMark(c)) { if (isLetter(c)) base = i; out += c; continue; }
      const fin = base === last;
      let keep = true;
      if (c === SH || c === '\u0670') keep = true;
      else if (lv === 3) keep = TAN.includes(c);
      else if (lv === 2) keep = fin || TAN.includes(c);
      else if (!fin) {
        let j = i + 1; while (j < w.length && isMark(w[j])) j++;
        const nx = w[j];
        if (c === SUK) keep = false;
        else if ((c === '\u064E' && nx === '\u0627') || (c === '\u064F' && nx === '\u0648') || (c === '\u0650' && nx === '\u064A')) keep = false;
      }
      if (keep) out += c;
    }
    return out;
  }).join('');
}
function textHtml(l, showEn) {
  const t = l.text, lv = vLevel(l);
  return `<h2 class="text-title" dir="rtl" lang="ar">${lessVowels(t.title, lv)}</h2>${t.by ? `<p class="muted small ar" dir="rtl" style="text-align:right;display:block">${esc(t.by)}</p>` : ''}
  <div class="row" style="margin:10px 0 12px;flex-wrap:wrap"><button class="btn ghost" id="readAll">${ICON.spk.replace('<svg', '<svg width="20" height="20" fill="currentColor"')} Read it to me</button>${AR ? '' : `<button class="btn ghost" id="enT">${showEn ? 'Hide' : 'Show'} English</button>`}${lv ? `<button class="btn ghost" id="vT">${VFULL ? 'Fewer vowel marks' : 'Show all vowel marks'}</button>` : ''}</div>${lv && !VFULL ? '<p class="muted small">Fewer vowel marks here, like in real books. Read from the words you know.</p>' : ''}
  <div class="text-lines${t.poem ? ' poem' : ''}">${t.lines.map((x, i) => `<div class="tline" data-i="${i}"><div class="row"><span class="ar">${t.poem && x[0].includes(' ... ') ? x[0].split(' ... ').map(h => `<span class="hemi">${lessVowels(h, lv)}</span>`).join('') : lessVowels(x[0], lv)}</span>${spkBtn(x[0].replace(' ... ', '، '))}</div>${AR ? '' : `<div class="en"${showEn ? '' : ' hidden'}>${fmt(esc(x[1]))}</div>`}</div>`).join('')}</div>
  ${l.v ? `<h3 style="margin:18px 0 8px">Key words</h3><div class="exs">${l.v.map(parseV).map(w => exRow(w.ar, esc(w.en))).join('')}</div>` : ''}`;
}
function wireText(l, rerender) {
  if (!AR) $('#enT').onclick = () => rerender(!$('.tline .en:not([hidden])'));
  if ($('#vT')) $('#vT').onclick = () => { VFULL = !VFULL; rerender(!!$('.tline .en:not([hidden])')); };
  if (!AR) $$('.tline').forEach(d => d.querySelector('.ar').onclick = () => d.querySelector('.en').hidden = !d.querySelector('.en').hidden);
  $('#readAll').onclick = () => {
    const rb = $('#readAll'), lbl = rb.innerHTML;
    if (readQ) { stopSound(); return; }
    const lines = l.text.lines; let i = 0; const q = readQ = { stop: false, onstop: () => { rb.innerHTML = lbl; document.querySelectorAll('.tline.hl').forEach(x => x.classList.remove('hl')); } };
    rb.innerHTML = ICON.stop.replace('<svg', '<svg width="18" height="18" fill="currentColor"') + ' Stop reading';
    const go = () => { $$('.tline').forEach(x => x.classList.remove('hl')); if (i >= lines.length || q.stop) { if (readQ === q) readQ = null; rb.innerHTML = lbl; return; } const d = $(`.tline[data-i="${i}"]`); if (!d) return; d.classList.add('hl'); d.scrollIntoView({ block: 'center', behavior: 'smooth' }); speak(lines[i][0], false, () => { i++; go(); }, d.querySelector('.spk')); };
    go();
  };
}
function exText(e) {
  const draw = showEn => {
    lessonShell(`<p class="pill sun">${e.after ? 'Now read what you heard. Tap a line to see it in English.' : 'Read the text. Tap a line to see it in English.'}</p>${textHtml(e.l, showEn)}`, `<button class="btn wide" id="cont">${e.after ? 'Finish' : 'I have read it'}</button>`);
    wireText(e.l, draw); $('#cont').onclick = next;
  };
  draw(e.l.kind === 'read' && e.l.unit.n < 3);
}
/* listening: play the whole text line by line without showing it; the words can be shown if needed */
function exListen(e) {
  const l = e.l, lines = l.text.lines;
  let at = 0, slow = false, heard = false;
  lessonShell(`<div class="listen"><p class="pill sun">Listen first, without reading. Play it as many times as you like.</p>
    <h2 class="text-title" dir="rtl" lang="ar">${l.text.title}</h2>
    <div class="ls-player"><button class="ls-play" id="lsPlay" aria-label="Play">${ICON.play}</button>
      <div class="ls-info"><div class="ls-bar" aria-hidden="true"><i id="lsBar"></i></div><small id="lsLine">${lines.length} sentences</small></div></div>
    <div class="row ls-ctl"><button class="btn ghost" id="lsBack">Back one sentence</button><button class="btn ghost" id="lsSlow">Slower</button><button class="btn ghost" id="lsShow">Show the words</button></div>
    <div id="lsText" class="ls-text" hidden></div></div>`, `<button class="btn wide" id="cont">Answer the questions</button>`);
  const btn = $('#lsPlay'), bar = $('#lsBar'), info = $('#lsLine');
  const show = () => { bar.style.width = Math.round(100 * at / lines.length) + '%'; info.textContent = at >= lines.length ? 'Finished. Play again or answer the questions.' : `Sentence ${at + 1} of ${lines.length}`; $$('#lsText .tline').forEach((d, i) => d.classList.toggle('hl', i === at)); };
  const stop = () => { stopSound(); btn.innerHTML = ICON.play; btn.setAttribute('aria-label', 'Play'); };
  const play = () => {
    if (at >= lines.length) at = 0;
    const q = readQ = { stop: false, onstop: () => { btn.innerHTML = ICON.play; btn.setAttribute('aria-label', 'Play'); } };
    btn.innerHTML = ICON.pause; btn.setAttribute('aria-label', 'Pause');
    const go = () => {
      if (q.stop) return;
      show();
      if (at >= lines.length) { heard = true; if (readQ === q) readQ = null; btn.innerHTML = ICON.play; btn.setAttribute('aria-label', 'Play again'); return; }
      speak(lines[at][0], slow, () => { if (q.stop) return; at++; setTimeout(go, 450); });
    };
    go();
  };
  btn.onclick = () => readQ ? stop() : play();
  $('#lsBack').onclick = () => { const was = !!readQ; stop(); at = Math.max(0, Math.min(at, lines.length) - 1); show(); if (was) play(); };
  $('#lsSlow').onclick = ev => { slow = !slow; ev.target.textContent = slow ? 'Normal speed' : 'Slower'; if (readQ) { stop(); play(); } };
  $('#lsShow').onclick = ev => {
    const box = $('#lsText');
    if (box.hidden) { box.innerHTML = lines.map((x, i) => `<div class="tline" data-i="${i}"><span class="ar" dir="rtl" lang="ar">${lessVowels(x[0], vLevel(l))}</span></div>`).join(''); box.hidden = false; ev.target.textContent = 'Hide the words'; show(); }
    else { box.hidden = true; ev.target.textContent = 'Show the words'; }
  };
  $('#cont').onclick = () => { stop(); if (!heard && !confirm('You have not heard the whole text yet. Go to the questions anyway?')) return; next(); };
  show();
}
function exWrite(e) {
  const w = e.l.write;
  const saved = S.writings[e.l.id] || '';
  lessonShell(`<p class="pill sun">Writing task</p><h2 class="page-h">${fmt(esc(w.title || 'Your turn to write'))}</h2>
    <div class="tx"><p>${fmt(w.task)}</p></div>
    ${w.hints ? `<div class="exs">${w.hints.map(h => exRow(h[0], fmt(esc(h[1])), '')).join('')}</div>` : ''}
    <p class="small muted" style="margin-top:14px">Write in Arabic below. Your writing is saved on this phone. Use your phone’s Arabic keyboard (Settings › General › Keyboard › Add New Keyboard › Arabic).</p>
    <textarea class="write" id="wr" dir="rtl" lang="ar" placeholder="اُكْتُبْ هُنَا…">${esc(saved)}</textarea>
    <h3 style="margin:14px 0 4px">Check your work</h3><div class="checklist">${w.check.map((c, i) => `<label><input type="checkbox" data-i="${i}"><span>${fmt(esc(c))}</span></label>`).join('')}</div>
    <button class="btn ghost wide" id="showModel">Show a model answer</button><div class="model" id="model" hidden><b>Model answer</b><div class="ar" dir="rtl">${w.model.replace(/\n/g, "<br>")}</div>${w.modelEn ? `<p class="small muted">${esc(w.modelEn)}</p>` : ''}</div>`,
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
    const exitK = (W - 1) + ',' + (H - 1);
    const gates = {};
    // first block every route to the exit, then fill the rest of the maze so no corridor is free
    const main = mazePath(M, W, H, {}).slice(0, -1);
    const n0 = Math.min(Math.ceil(main.length / 3), main.length);
    for (let i = 0; i < n0; i++) gates[main[Math.floor((i + 0.5) * main.length / n0)]] = 'q';
    let guard = 0, p;
    while ((p = mazePath(M, W, H, Object.fromEntries(Object.keys(gates).map(k => [k, 'shut']))).filter(k => k !== exitK && k !== '0,0')).length && guard++ < 60) gates[p[Math.floor(p.length / 2)]] = 'q';
    const free = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = x + ',' + y; if (!gates[k] && k !== '0,0' && k !== exitK && !(x <= 1 && y <= 1)) free.push(k); }
    const target = Math.round(W * H * (e.dense || 0.47));
    // spread: never two free cells in a row along the way, so every side path has a gate too
    shuffle(free).forEach(k => { if (Object.keys(gates).length < target - 3) gates[k] = 'q'; });
    const total = Object.keys(gates).length;
    const need = Math.ceil(total * 0.75);
    const deadEnd = k => { const [x, y] = k.split(',').map(Number); return 'nesw'.split('').filter(d => !M.c[y][x][d]).length === 1; };
    pick(free.filter(k => !gates[k] && deadEnd(k)), 3).forEach(k => gates[k] = 'star');
    R.mz = { M, W, H, gates, x: 0, y: 0, total, need, opened: 0, bonus: 0, pool: e.pool.slice() };
  }
  drawMaze();
}
function nextQ() { const z = R.mz; if (!z.pool.length) z.pool = shuffle(z.used || []); const q = z.pool.pop(); (z.used = z.used || []).push(q); delete q.shuf; delete q.tiles; delete q.L; delete q.Rt; return q; }
function drawMaze() {
  const z = R.mz;
  if (!z.cs) z.cs = Math.max(26, Math.floor(Math.min((Math.min(window.innerWidth, 640) - 36) / z.W, (window.innerHeight - 330) / z.H, 64)));
  const cs = z.cs;
  let cells = '';
  for (let y = 0; y < z.H; y++) for (let x = 0; x < z.W; x++) {
    const c = z.M.c[y][x], k = x + ',' + y, g = z.gates[k];
    const b = w => w ? '3px solid var(--wall)' : '3px solid transparent';
    const gi = g ? Object.keys(z.gates).indexOf(k) : 0;
    const inner = (x === z.x && y === z.y ? '<span class="mz-me">أ</span>' : (x === z.W - 1 && y === z.H - 1) ? (z.opened >= z.need ? '<span class="mz-exit">⚑</span>' : `<span class="mz-lock">${ICON.lock}</span>`) : g === 'q' ? `<span class="mz-gate${z.shake === k ? ' shake' : ''}" style="--d:${gi * 35}ms">?</span>` : g === 'star' ? `<span class="mz-star" style="--d:${gi * 35}ms">★</span>` : '') + (z.burst === k ? '<span class="mz-burst"></span>' : '');
    cells += `<div class="mz-c" style="border-top:${b(c.n)};border-right:${b(c.e)};border-bottom:${b(c.s)};border-left:${b(c.w)}">${inner}</div>`;
  }
  const keys = Array.from({ length: z.need }, (_, i) => `<i class="${i < z.opened ? 'on' : ''}${i === z.opened - 1 && z.burst ? ' new' : ''}"></i>`).join('');
  lessonShell(`<div class="mz-head"><div><div class="ask" style="margin:0">Find the way out</div><p class="small muted mz-msg${z.msg ? ' on' : ''}" style="margin:2px 0 0" role="status">${z.msg || (z.opened >= z.need ? 'The exit is open. Walk to the flag.' : `Open ${z.need - z.opened} more gate${z.need - z.opened > 1 ? 's' : ''} to unlock the exit.`)}${!z.msg && z.bonus ? ` ${z.bonus} bonus star${z.bonus > 1 ? 's' : ''}.` : ''}</p></div>${z.combo >= 3 ? `<span class="combo">${z.combo} in a row</span>` : ''}</div>
    <div class="keys${z.opened >= z.need ? ' full' : ''}" aria-label="${z.opened} of ${z.need} gates opened">${keys}<span class="kl">${z.opened >= z.need ? ICON.check : ICON.lock}</span></div>
    <div class="maze${z.drawn ? '' : ' first'}${z.justOpen ? ' unlocked' : ''}" id="maze" style="grid-template-columns:repeat(${z.W},${cs}px);grid-template-rows:repeat(${z.H},${cs}px);--cs:${cs}px">${cells}</div>
    <div class="dpad"><button data-d="n" aria-label="Up">▲</button><button data-d="w" aria-label="Left">◀</button><button data-d="e" aria-label="Right">▶</button><button data-d="s" aria-label="Down">▼</button></div>`,
    `<button class="btn ghost wide" id="giveup">Leave the maze</button>`, 'mz-foot');
  const me = $('.mz-me');
  if (z.from && me && me.animate && !calm()) { const dx = (z.from[0] - z.x) * cs, dy = (z.from[1] - z.y) * cs, dist = Math.abs(z.from[0] - z.x) + Math.abs(z.from[1] - z.y); if (dist) me.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: Math.min(110 * dist, 520), easing: 'cubic-bezier(.3,.7,.3,1)' }); }
  z.from = null; z.burst = null; z.shake = null; z.justOpen = false; z.drawn = true; z.msg = null;
  // still taller than the screen? shrink the cells once so the arrows and the button stay visible
  const over = document.documentElement.scrollHeight - window.innerHeight;
  if (over > 2 && z.cs > 26 && !z.fitted) { z.fitted = true; z.cs = Math.max(26, z.cs - Math.ceil(over / z.H)); return drawMaze(); }
  $$('.dpad button').forEach(b => b.onclick = () => move(b.dataset.d));
  $('#giveup').onclick = async () => { if (await askSheet('Leave the maze?', 'You will start a new maze next time.', 'Leave the maze')) leave('#/'); };
  const mz = $('#maze'); let sx, sy;
  mz.addEventListener('touchstart', ev => { sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; }, { passive: true });
  mz.addEventListener('touchend', ev => {
    const dx = ev.changedTouches[0].clientX - sx, dy = ev.changedTouches[0].clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : (dy > 0 ? 's' : 'n'));
  });
}
addEventListener('resize', () => { if (R && R.mz && !R.after && $('#maze')) { R.mz.cs = 0; R.mz.fitted = false; drawMaze(); } });
addEventListener('keydown', ev => { if (!R || !R.mz || R.after) return; const d = { ArrowUp: 'n', ArrowDown: 's', ArrowLeft: 'w', ArrowRight: 'e' }[ev.key]; if (d && $('#maze')) { ev.preventDefault(); move(d); } });
function move(d) {
  const z = R.mz; if (!z || R.after) return;
  // slide along a corridor until a junction, a gate or a wall
  let steps = 0; z.from = [z.x, z.y];
  const go = () => {
    const c = z.M.c[z.y][z.x];
    if (c[d]) return done();
    const nx = z.x + z.M.D[d][0], ny = z.y + z.M.D[d][1], k = nx + ',' + ny;
    const g = z.gates[k];
    if (g) return ask(k, g, nx, ny);
    if (nx === z.W - 1 && ny === z.H - 1 && z.opened < z.need) { z.msg = `The exit is locked. Open ${z.need - z.opened} more gate${z.need - z.opened > 1 ? 's' : ''} first.`; return done(); }
    z.x = nx; z.y = ny; steps++;
    if (nx === z.W - 1 && ny === z.H - 1) { drawMaze(); R.escaped = true; tone(true); confetti(); return setTimeout(finish, 1100); }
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
      z.from = [z.x, z.y]; delete z.gates[k]; z.x = nx; z.y = ny; z.burst = k; z.combo = (z.combo || 0) + 1;
      if (g === 'q') { z.opened++; if (z.opened === z.need) { z.justOpen = true; Object.keys(z.gates).forEach(gk => { if (z.gates[gk] === 'q') delete z.gates[gk]; }); z.msg = 'The exit is open, and every gate with it. Walk to the flag.'; } } else { z.bonus++; z.msg = 'Bonus star! +5 points.'; }
    } else { z.shake = k; z.combo = 0; }
    const unlockedNow = z.justOpen;
    drawMaze();
    if (unlockedNow) confetti(60);
  };
  const T = { teach: exTeach, c: exChoice, l: exChoice, b: exBuild, k: exType, m: exMatch, say: exSay }[q.t] || exChoice;
  T(CUR = AR ? AR.item(q, true) : q);
}
function finish() {
  const l = R.l, review = R.mode === 'review';
  const acc = R.graded ? Math.round(100 * R.first / R.graded) : 100;
  const mins = Math.max(1, Math.round((Date.now() - R.start) / 60000));
  let gained = 0, passed = true;
  if (l.kind === 'words') { gained = 5; }
  else if (!review) {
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
  const nextL = !review && passed && l.kind !== 'words' ? ALL[l.n + 1] : null;
  document.body.classList.remove('in-maze');
  view.innerHTML = `<div class="end"><div class="badge${passed ? '' : ' off'}">${passed ? ICON.star : ICON.book}</div>
    <h1>${review ? 'Review done!' : passed ? (l.kind === 'test' ? 'You escaped the maze!' : 'Lesson complete!') : 'Almost there'}</h1>
    <p class="muted">${passed ? (acc >= 90 ? 'Excellent work. أَحْسَنْتَ!' : 'Good work. Keep going!') : `Read the notes for this unit, then try the maze again.`}</p>
    <div class="scores"><div><b>+${gained}</b><span>points</span></div><div><b>${acc}%</b><span>first try</span></div><div><b>${mins}</b><span>min</span></div></div>
    <div class="btns" style="display:grid;gap:12px">${nextL && unlocked(nextL) ? `<button class="btn wide" id="goNext">Next: ${esc(nextL.title)}</button>` : ''}
    ${!passed ? `<button class="btn wide" id="again">Try again</button>` : ''}<button class="btn ghost wide" id="home">${l.back ? 'Back to the words' : 'Back to the path'}</button></div></div>`;
  window.scrollTo(0, 0); enter($('.end'));
  if (passed && !review && (l.kind === 'test' || acc >= 90)) setTimeout(() => confetti(l.kind === 'test' ? 140 : 70), 200);
  const lid = l && l.id;
  const go = h => { R = null; document.body.classList.remove('in-lesson'); location.hash = h; route(); };
  $('#home').onclick = () => go(l.back || '#/');
  if ($('#goNext')) $('#goNext').onclick = () => { R = null; startLesson(nextL.id); };
  if ($('#again')) $('#again').onclick = () => { R = null; startLesson(lid); };
}

/* ---------- pages ---------- */
function setTab(t) { $$('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === t)); }
function nodeIcon(l) {
  if (l.kind === 'read') return ICON.book; if (l.kind === 'listen') return ICON.ear; if (l.kind === 'write') return ICON.pen; if (l.kind === 'test') return ICON.cup; if (l.kind === 'review') return ICON.redo;
  return `<span class="ic" dir="rtl">${l.glyph || (l.letters ? l.letters[0] : 'أ')}</span>`;
}
function pageLearn() {
  setTab('learn');
  const cur = ALL.find(l => !S.done[l.id] && unlocked(l));
  const total = ALL.length, done = ALL.filter(l => S.done[l.id]).length;
  let openU; try { openU = JSON.parse(localStorage.getItem('abjad-open-units')); } catch (e) {}
  if (!Array.isArray(openU)) openU = done ? [] : [0];
  const hero = cur ? `<div class="hero"><div class="hero-t"><small>${done ? 'Continue' : 'Start here'}, unit ${cur.unit.n + 1} of ${UNITS.length}</small><b>${fmt(esc(cur.title))}</b><span class="muted small">${done} of ${total} stages done</span></div><button class="btn" id="cont">${done ? 'Continue' : 'Begin'}</button></div>` : `<div class="hero"><div class="hero-t"><b>Course complete</b><span class="muted small">All ${total} stages done. Practise any of them again.</span></div></div>`;
  const offer = !done && !S.placed ? `<div class="review-bar"><div><b>Already know some Arabic?</b><small>Take the placement test and skip what you know.</small></div><button class="btn ghost" id="place">Test me</button></div>` : '';
  const sess = SESS.length ? `<a class="sess-row" href="#/sessions"><span class="ic">${ICON.cup}</span><span><b>Intensive sessions</b><small>90-minute plans for studying with a teacher</small></span><span class="chev r"></span></a>` : '';
  const cls = isTeacher() ? `<a class="sess-row" href="#/teach"><span class="ic">${ICON.users}</span><span><b>My classes</b><small>See how your students are doing</small></span><span class="chev r"></span></a>` : '';
  view.innerHTML = `${hero}${offer}${cls}${sess}${S.mistakes.length ? `<div class="review-bar"><div><b>Review your mistakes</b><small>${S.mistakes.length} question${S.mistakes.length > 1 ? 's' : ''} to practise again</small></div><button class="btn ghost" id="rev">Review</button></div>` : ''}
  ${UNITS.map(u => { const ud = u.lessons.filter(l => S.done[l.id]).length, open = openU.includes(u.n), all = ud === u.lessons.length; return `<details class="unit${all ? ' all' : ''}" id="unit-${u.n}"${open ? ' open' : ''}>
    <summary class="unit-head"><span class="uh-num">${all ? ICON.check : u.n + 1}</span><span class="uh-t"><span class="uh-n">Unit ${u.n + 1}</span><b>${fmt(esc(u.title))}</b><span class="uh-ar" dir="rtl" lang="ar">${u.ar}</span></span><span class="uh-c">${ud}/${u.lessons.length}</span><span class="chev" aria-hidden="true"></span></summary>
    <div class="unit-body"><p class="uh-d">${fmt(esc(u.desc))}</p><div class="uh-row"><div class="uh-prog" aria-hidden="true"><i style="width:${Math.round(100 * ud / u.lessons.length)}%"></i></div><a class="notes" href="#/notes/${u.n}">${ICON.book}Notes</a></div>
    <ol class="stages">${u.lessons.map((l, k) => { const st = S.done[l.id] ? 'done' : unlocked(l) ? 'open' : 'locked'; return `<li class="${st}${l.kind === 'test' ? ' exam' : ''}${cur === l ? ' cur' : ''}"><button class="stage" data-id="${l.id}" aria-label="${esc(l.title)}${st === 'locked' ? ' (locked)' : st === 'done' ? ' (done)' : ''}">
      <span class="mk">${st === 'done' ? ICON.check : st === 'locked' ? ICON.lock : l.kind === 'test' ? ICON.cup : `<span class="num">${k + 1}</span>`}</span>
      <span class="st-b"><b>${fmt(esc(l.title))}</b><small>${KIND[l.kind] || 'Lesson'}${S.done[l.id] ? (S.done[l.id].placed ? ', passed in the placement test' : `, best ${S.done[l.id].best}%`) : ''}</small></span>${cur === l ? '<span class="go">Start</span>' : ''}</button></li>`; }).join('')}</ol></div></details>`; }).join('')}`;
  $$('.stage').forEach(b => b.onclick = () => openSheet(byId(b.dataset.id)));
  if ($('#cont')) $('#cont').onclick = () => startLesson(cur.id);
  if ($('#rev')) $('#rev').onclick = () => startLesson(null, 'review');
  if ($('#place')) $('#place').onclick = startPlacement;
  // only animate a unit the student opens; the one that starts open stays still, and the page no longer jumps down by itself
  let ready = false; setTimeout(() => { ready = true; }, 300);
  $$('details.unit').forEach(d => d.addEventListener('toggle', () => {
    if (!ready) return;
    if (d.open) enter(d.querySelector('.unit-body'));
    try { localStorage.setItem('abjad-open-units', JSON.stringify($$('details.unit').filter(x => x.open).map(x => +x.id.slice(5)))); } catch (e) {}
  }));
}
function openSheet(l) {
  const u = l.unit, ok = unlocked(l), d = S.done[l.id];
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(l.title)}"><span class="kind">Unit ${u.n + 1}, ${KIND[l.kind] || 'Lesson'}</span><h3>${fmt(esc(l.title))}</h3>
    <p>${fmt(esc(l.desc || ''))}${d && !d.placed ? `<br><span class="pill">Best score ${d.best}%</span>` : ''}</p>
    <div class="btns">${ok ? `<button class="btn wide" id="go">${d ? 'Practise again' : 'Start'}</button>` : `<p class="muted">Finish the stage before this one to open it.</p>`}
    ${l.text ? `<a class="btn ghost wide" href="#/read/${l.id}">Just read the text</a>` : ''}${(l.teach || l.intro || l.v) && l.kind !== 'test' ? `<a class="btn ghost wide" href="#/notes/${u.n}/${l.id}">Read the notes</a>` : ''}<button class="btn ghost wide" id="cl">Close</button></div></div>`;
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.onclick = ev => { if (ev.target === bg) close(); };
  $('#cl', bg).onclick = close;
  if ($('#go', bg)) $('#go', bg).onclick = () => { close(); startLesson(l.id); };
  $$('a', bg).forEach(a => a.addEventListener('click', close));
}

/* ---------- vocabulary sets with pictures ---------- */
const WS = (window.ABJAD.wordSets || []).map((st, i) => Object.assign(st, { n: i, list: st.words.map(w => ({ pic: w[0], ar: w[1], tr: w[2], en: w[3], set: st.id })) }));
const WALL = WS.flatMap(st => st.list);
const dayN = () => Math.floor(Date.now() / 864e5);
const wordOfDay = () => WALL.length ? WALL[(dayN() * 37) % WALL.length] : null;
// spaced review: box 0..5; a word comes back after 0,1,2,4,7,14 days
const GAP = [0, 1, 2, 4, 7, 14];
const wbox = w => S.wb[w.ar] || null;
const isDue = w => { const b = wbox(w); return b && b.d <= dayN(); };
const learned = w => { const b = wbox(w); return !!b && b.b >= 3; };
function markWord(ar, ok) {
  const b = S.wb[ar] || { b: 0, d: 0 };
  b.b = ok ? Math.min(5, b.b + 1) : Math.max(0, b.b - 2);
  b.d = dayN() + GAP[b.b]; S.wb[ar] = b;
}
function wordQuiz(words, title, back) {
  const pool = words.length >= 6 ? words : WALL;
  const others = (w, k, n = 3) => pick(pool.filter(x => x[k] !== w[k] && x.ar !== w.ar), n).map(x => x[k]);
  const ex = [];
  shuffle(words).forEach((w, i) => {
    const k = i % 3;
    if (k === 0) ex.push({ t: 'c', wid: w.ar, ask: 'What is this in Arabic?', pic: w.pic, opts: [w.ar, ...others(w, 'ar')] });
    if (k === 1) ex.push({ t: 'l', wid: w.ar, ask: 'Listen, then tap the picture', say: w.ar, opts: [w.pic, ...others(w, 'pic')], picOpts: true });
    if (k === 2) ex.push(AR ? { t: 'c', wid: w.ar, ask: 'What does this mean?', bigSm: w.ar, say: w.ar, opts: [w.pic, ...others(w, 'pic')], picOpts: true } : { t: 'c', wid: w.ar, ask: 'What does this mean?', bigSm: w.ar, say: w.ar, opts: [w.en, ...others(w, 'en')] });
  });
  const m = shuffle(words).slice(0, 5), queue = ex.slice(0, 14);
  if (m.length >= 4) queue.push({ t: 'm', pairs: m.map(w => [w.pic, w.ar]) });
  const l = { id: 'words', kind: 'words', title, back };
  R = { l, mode: 'words', queue, i: 0, graded: 0, first: 0, seen: new Set(), start: Date.now(), hash: location.hash };
  R.total = R.queue.length;
  document.body.classList.add('in-lesson');
  showEx();
}
function wordTile(w) {
  const b = wbox(w);
  return `<div class="wt${learned(w) ? ' known' : ''}"><span class="wt-pic" aria-hidden="true">${w.pic}</span><span class="wt-ar" dir="rtl" lang="ar">${w.ar}</span>${AR ? '' : `<span class="wt-en">${esc(w.en)}${S.translit ? `<i>${esc(w.tr)}</i>` : ''}</span>`}${spkBtn(w.ar)}${b ? `<span class="wt-b" title="Known level ${b.b} of 5">${'●'.repeat(b.b)}${'○'.repeat(5 - b.b)}</span>` : ''}</div>`;
}
function pageWords(id, mode) {
  setTab('words');
  const st = id ? WS.find(x => x.id === id) : null;
  if (st && mode === 'cards') return wordCards(st);
  if (st) {
    const k = st.list.filter(learned).length;
    view.innerHTML = `<p class="back"><a href="#/words">‹ All word sets</a></p>
      <div class="set-head"><span class="set-pic" aria-hidden="true">${st.pic}</span><div><small class="muted">Vocabulary ${st.n + 1}</small><h1 class="page-h" style="margin:0">${esc(st.title)}</h1><div class="uh-ar" dir="rtl" lang="ar">${st.ar}</div></div></div>
      <p class="page-p">${k} of ${st.list.length} words known. Look at each picture, listen, then test yourself.</p>
      <div class="row" style="gap:10px;margin-bottom:16px"><a class="btn" href="#/words/${st.id}/cards" style="flex:1">Flashcards</a><button class="btn ghost" id="quiz" style="flex:1">Quiz me</button></div>
      <div class="wgrid">${st.list.map(wordTile).join('')}</div>
      <div class="pager">${st.n > 0 ? `<a class="btn ghost" href="#/words/${WS[st.n - 1].id}">‹ ${esc(WS[st.n - 1].title)}</a>` : '<span></span>'}${st.n < WS.length - 1 ? `<a class="btn ghost" href="#/words/${WS[st.n + 1].id}">${esc(WS[st.n + 1].title)} ›</a>` : ''}</div>`;
    $('#quiz').onclick = () => wordQuiz(st.list, st.title, '#/words/' + st.id);
    return;
  }
  const wd = wordOfDay(), due = WALL.filter(isDue), known = WALL.filter(learned).length;
  view.innerHTML = `<h1 class="page-h">Vocabulary</h1><p class="page-p">${WS.length} picture sets, ${WALL.length} words. Open a set every few days; words you know come back to be checked at the right time.</p>
    ${wd ? `<div class="wod"><span class="wod-pic" aria-hidden="true">${wd.pic}</span><div class="wod-t"><small>Word of the day</small><b dir="rtl" lang="ar">${wd.ar}</b>${AR ? '' : `<span>${esc(wd.en)}</span>`}</div>${spkBtn(wd.ar, 'big')}</div>` : ''}
    <div class="review-bar"><div><b>${due.length ? `${due.length} word${due.length > 1 ? 's' : ''} to check today` : 'Nothing to check today'}</b><small>${known} of ${WALL.length} words known</small></div>${due.length ? '<button class="btn" id="due">Check them</button>' : ''}</div>
    <div class="sets">${WS.map(st => { const k = st.list.filter(learned).length; return `<a class="setc" href="#/words/${st.id}"><span class="set-pic" aria-hidden="true">${st.pic}</span><span class="sc-t"><small>Vocabulary ${st.n + 1}</small><b>${esc(st.title)}</b><span class="sc-ar" dir="rtl" lang="ar">${st.ar}</span></span><span class="sc-p"><i style="width:${Math.round(100 * k / st.list.length)}%"></i></span></a>`; }).join('')}</div>`;
  if ($('#due')) $('#due').onclick = () => wordQuiz(due.slice(0, 12), 'Words to check', '#/words');
}
function wordCards(st) {
  let i = 0, open = false;
  const order = shuffle(st.list);
  const draw = () => {
    const w = order[i];
    view.innerHTML = `<p class="back"><a href="#/words/${st.id}">‹ ${esc(st.title)}</a></p>
      <p class="small muted" style="text-align:center;margin:0 0 10px">Card ${i + 1} of ${order.length}. Say the word, then turn the card.</p>
      <button class="fcard${open ? ' open' : ''}" id="fc" aria-label="Turn the card"><span class="fc-pic" aria-hidden="true">${w.pic}</span>${open ? `<span class="fc-ar" dir="rtl" lang="ar">${w.ar}</span>${AR ? '' : `<span class="fc-en">${esc(w.en)}${S.translit ? ` · <i>${esc(w.tr)}</i>` : ''}</span>`}` : '<span class="fc-hint">Tap to see the word</span>'}</button>
      ${open ? `<div class="row" style="gap:10px;margin-top:16px"><button class="btn ghost" id="again" style="flex:1">Not yet</button><button class="btn" id="knew" style="flex:1">I knew it</button></div>` : ''}`;
    enter($('#fc'));
    $('#fc').onclick = () => { if (!open) { open = true; draw(); speak(w.ar); } else speak(w.ar); };
    const go = ok => { markWord(w.ar, ok); save(); open = false; i++; if (i >= order.length) { toast('Set done! Well done.'); location.hash = '#/words/' + st.id; } else draw(); };
    if ($('#knew')) { $('#knew').onclick = () => go(true); $('#again').onclick = () => go(false); }
  };
  draw();
}

/* ---------- intensive sessions (90 minutes with a teacher) ---------- */
const SESS = window.ABJAD.sessions || [];
const PART = { warm: 'Warm-up', rules: 'Rules', drill: 'Drill', read: 'Reading', speak: 'Speaking', write: 'Writing', quiz: 'Quick check' };
let CLK = { id: null, acc: 0, t0: 0 }, clkTimer = null;
const clkMs = () => CLK.acc + (CLK.t0 ? Date.now() - CLK.t0 : 0);
const mmss = ms => { const t = Math.floor(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
function drillItem(q) {
  let [t, a, b] = q;
  if (AR) { const e = AR.item(fromQ(q)); a = e.ask; if (t === 'c') b = e.opts; if (e.say) a += ' ' + spkBtn(e.say); }
  if (t === 'c') { const ok = b[0]; return `<li>${askHtml(a)}<div class="d-opts">${shuffle(b).map(o => `<span class="${arOnly(o) ? 'ar' : ''}"${arOnly(o) ? ' dir="rtl"' : ''}>${arOnly(o) ? o : fmt(esc(o))}</span>`).join('')}</div><details><summary>Answer</summary>${txt(ok)}</details></li>`; }
  if (t === 'b') return `<li>${askHtml(a)}<div class="d-opts">${shuffle(b.split(' ')).map(w => `<span class="ar" dir="rtl">${w}</span>`).join('')}</div><details><summary>Answer</summary><span class="ar" dir="rtl">${b}</span></details></li>`;
  if (t === 'k') return `<li>${askHtml(a)}<details><summary>Answer</summary><span class="ar" dir="rtl">${b.split('|')[0]}</span></details></li>`;
  return '';
}
function partBody(pt) {
  const steps = pt.steps ? `<ol class="steps">${pt.steps.map(x => `<li>${fmt(esc(x))}</li>`).join('')}</ol>` : '';
  const items = pt.items ? `<div class="exs">${pt.items.map(x => exRow(x[0], fmt(esc(x[1])))).join('')}</div>` : '';
  if (pt.kind === 'rules') return `<p class="small muted">Write these on the board and explain them with the examples. Ask the student to make one new example for each rule.</p>${pt.from.map(byId).filter(Boolean).map(l => { const c = (l.teach || l.intro || [])[0]; return c ? `<div class="s-rule">${noteCard(c)}</div>` : ''; }).join('')}`;
  if (pt.kind === 'drill') {
    const qs = shuffle(pt.from.map(byId).filter(Boolean).flatMap(l => (l.q || []).filter(q => ['c', 'b', 'k'].includes(q[0])))).slice(0, 12);
    return `<p class="small muted">The student answers aloud or on paper; open each answer to check. <button class="linkbtn" data-redraw>New questions</button></p><ol class="drill">${qs.map(drillItem).join('')}</ol>`;
  }
  if (pt.kind === 'read') return pt.from.map(byId).filter(Boolean).map(l => `<div class="s-read"><h4 class="text-title" style="font-size:24px" dir="rtl" lang="ar">${l.text.title}</h4>
    <p class="small muted">The student reads each line aloud, then explains it in English. Correct the endings as you go.</p>
    <div class="exs">${l.text.lines.map(x => exRow(x[0].replace(' ... ', '، '), fmt(esc(x[1])))).join('')}</div>
    <h5>Questions</h5><ol class="drill">${(l.q || []).filter(q => q[0] === 'c').map(drillItem).join('')}</ol></div>`).join('');
  if (pt.kind === 'write') {
    const l = pt.lesson && byId(pt.lesson), w = l && l.write;
    if (w) return `<div class="tx"><p><b>${fmt(esc(w.title || ''))}</b></p><p>${fmt(w.task)}</p></div>${w.hints ? `<div class="exs">${w.hints.map(h => exRow(h[0], fmt(esc(h[1])), '')).join('')}</div>` : ''}
      <h5>Check together</h5><ul class="steps">${w.check.map(c => `<li>${fmt(esc(c))}</li>`).join('')}</ul><details class="model"><summary>Model answer</summary><div class="ar" dir="rtl">${w.model.replace(/\n/g, "<br>")}</div>${w.modelEn ? `<p class="small muted">${esc(w.modelEn)}</p>` : ''}</details>`;
    return `<div class="tx"><p>${fmt(esc(pt.task || ''))}</p></div>${items}${pt.model ? `<details class="model"><summary>Model answer</summary><div class="ar" dir="rtl">${pt.model.replace(/\n/g, "<br>")}</div></details>` : ''}`;
  }
  if (pt.kind === 'quiz') { const l = byId(pt.lesson); return `<p class="small muted">The student does this on the screen alone. Mistakes go into “Review your mistakes” for later.</p>${l ? `<button class="btn wide" data-run="${l.id}">Start: ${fmt(esc(l.title))}</button>` : ''}`; }
  return steps + items;
}
function pageSessions(id) {
  setTab('learn');
  const se = id && SESS.find(x => x.id === id);
  if (!se) {
    view.innerHTML = `<p class="back"><a href="#/">‹ Learn</a></p><h1 class="page-h">Intensive sessions</h1>
      <p class="page-p">Lesson plans for a teacher and a student together: 90 minutes each, in seven timed parts. Each session reviews two units in depth, with answers ready for the teacher. They are open to everyone; each works best once you have finished its units, or with a teacher beside you.</p>
      <div class="list">${SESS.map((x, i) => { const d = (S.ses[x.id] || []).length; return `<a class="li" href="#/sessions/${x.id}"><span class="ic">${i + 1}</span><span style="flex:1"><b>${esc(x.title)}</b><small>Units ${x.units.map(u => UNITS.findIndex(y => y.id === u) + 1).join(' and ')} · 90 min${d ? ` · ${d} of ${x.parts.length} parts done` : ''}</small></span></a>`; }).join('')}</div>`;
    return;
  }
  const done = S.ses[se.id] || (S.ses[se.id] = []);
  let t = 0;
  view.innerHTML = `<p class="back"><a href="#/sessions">‹ All sessions</a></p><small class="uh-n">Intensive session ${SESS.indexOf(se) + 1} · Units ${se.units.map(u => UNITS.findIndex(y => y.id === u) + 1).join(' and ')}</small>
    <h1 class="page-h" style="margin-top:2px">${esc(se.title)}</h1><div class="uh-ar" dir="rtl" lang="ar" style="text-align:left">${se.ar}</div>
    <p class="page-p">${esc(se.goal)}</p>${(() => {
      const us = se.units.map(u => UNITS.find(y => y.id === u)).filter(Boolean);
      const left = us.filter(u => u.lessons.some(l => !S.done[l.id]));
      if (S.teacher || !left.length) return '';
      const nums = left.map(u => UNITS.indexOf(u) + 1);
      return `<p class="tip">Open to everyone. We recommend finishing ${nums.length > 1 ? 'Units ' + nums.join(' and ') : 'Unit ' + nums[0]} first, or doing this session with a teacher beside you.</p>`;
    })()}
    <div class="clock" id="clock"><div><b id="clkT">0:00</b><small id="clkP">of 90:00</small></div><div class="clk-bar"><i id="clkB"></i></div><button class="btn" id="clkGo">Start the clock</button></div>
    <ol class="parts">${se.parts.map((pt, i) => { const from = t; t += pt.min; return `<li class="${done.includes(i) ? 'done' : ''}"><details${i === 0 ? ' open' : ''}><summary><span class="p-min">${from}–${t}′</span><span class="p-t"><small>${PART[pt.kind]} · ${pt.min} min</small><b>${fmt(esc(pt.title))}</b></span><span class="chev"></span></summary>
      <div class="p-body">${partBody(pt)}<label class="p-done"><input type="checkbox" data-i="${i}"${done.includes(i) ? ' checked' : ''}> This part is done</label></div></details></li>`; }).join('')}</ol>
    <div class="install"><b>Homework</b>${esc(se.hw)}</div>
    <button class="btn ghost wide" id="sesReset" style="margin-top:6px">Clear the ticks for this session</button>`;
  const tick = () => {
    if (!$('#clkT')) { clearInterval(clkTimer); clkTimer = null; return; }
    const ms = CLK.id === se.id ? clkMs() : 0, min = ms / 60000;
    $('#clkT').textContent = mmss(ms); $('#clkB').style.width = Math.min(100, 100 * min / 90) + '%';
    let acc = 0, cur = se.parts.findIndex(p => (acc += p.min) > min);
    $('#clkP').textContent = cur < 0 ? 'Time is up' : `of 90:00 · now: ${PART[se.parts[cur].kind]}`;
    $$('.parts>li').forEach((li, i) => li.classList.toggle('now', i === cur && !!CLK.t0 && CLK.id === se.id));
    $('#clkGo').textContent = CLK.id === se.id && CLK.t0 ? 'Pause' : CLK.id === se.id && CLK.acc ? 'Carry on' : 'Start the clock';
  };
  $('#clkGo').onclick = () => {
    if (CLK.id !== se.id) CLK = { id: se.id, acc: 0, t0: 0 };
    if (CLK.t0) { CLK.acc += Date.now() - CLK.t0; CLK.t0 = 0; } else CLK.t0 = Date.now();
    tick(); if (!clkTimer) clkTimer = setInterval(tick, 1000);
  };
  tick(); if (CLK.id === se.id && CLK.t0 && !clkTimer) clkTimer = setInterval(tick, 1000);
  $$('.p-done input').forEach(c => c.onchange = () => { const i = +c.dataset.i; S.ses[se.id] = c.checked ? [...new Set(done.concat(i))] : done.filter(x => x !== i); done.splice(0, done.length, ...S.ses[se.id]); save(); c.closest('li').classList.toggle('done', c.checked); });
  $$('[data-run]').forEach(b => b.onclick = () => startLesson(b.dataset.run));
  $$('[data-redraw]').forEach(b => b.onclick = () => { const li = b.closest('li'), i = [...li.parentNode.children].indexOf(li); li.querySelector('.p-body').innerHTML = partBody(se.parts[i]) + li.querySelector('.p-done').outerHTML; pageSessions(se.id); $$('.parts>li')[i].querySelector('details').open = true; });
  $('#sesReset').onclick = () => { S.ses[se.id] = []; save(); pageSessions(se.id); };
  $$('.parts details').forEach(d => d.addEventListener('toggle', () => { if (d.open) enter(d.querySelector('.p-body')); }));
}
function pageLetters() {
  setTab('notes');
  const vowels = [['بَ', 'ba', 'fatḥa'], ['بُ', 'bu', 'ḍamma'], ['بِ', 'bi', 'kasra'], ['بْ', 'b', 'sukūn'], ['بّ', 'bb', 'shadda'], ['بًا', 'ban', 'tanwīn'], ['بَا', 'baa', 'long a'], ['بُو', 'boo', 'long u'], ['بِي', 'bee', 'long i']];
  if (AR) ['فتحة', 'ضمة', 'كسرة', 'سكون', 'شدّة', 'تنوين الفتح', 'مدّ بالألف', 'مدّ بالواو', 'مدّ بالياء'].forEach((n, i) => { vowels[i][2] = n; });
  view.innerHTML = `<h1 class="page-h">The Arabic alphabet</h1><p class="page-p">28 letters, written from right to left. Tap a letter to hear it, see its forms and practise writing it.</p>
    <div class="lgrid">${LET.map((L, i) => `<button data-i="${i}"><span class="ar">${L.ch}</span><small>${esc(AR ? L.name : L.en)}</small></button>`).join('')}</div>
    <h2 class="page-h" style="margin-top:22px">Vowel marks</h2><p class="page-p">Small marks above or below a letter give it its vowel. Tap to hear them on the letter ب.</p>
    <div class="vgrid">${vowels.map(v => `<button data-say="${v[0]}"><span class="ar">${v[0]}</span><small>${AR ? v[2] : `${v[1]} · ${v[2]}`}</small></button>`).join('')}</div>`;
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
    <div class="list">${reads.map(l => `<a class="li" href="#/read/${l.id}"><span class="ic">${ICON.book}</span><span style="flex:1"><b class="ar" dir="rtl">${l.text.title}</b><small>Unit ${l.unit.n + 1}, ${fmt(esc(l.title))}</small></span>${S.done[l.id] ? '<span class="pill">done</span>' : ''}</a>`).join('')}</div>`;
}
function noteCard(c) {
  return `<div class="note">${cardHtml(c, 'h4')}</div>`;
}
function lessonNotes(l) {
  const cards = (l.intro || []).concat(l.teach || []);
  const words = (l.v || []).map(parseV);
  if (!cards.length && !words.length && !l.letters) return '';
  return `<section class="lnotes" id="n-${l.id}"><h3>${fmt(esc(l.title))}</h3>
    ${l.letters ? `<div class="exs">${l.letters.map(letterBy).map(L => exRow(L.ch + '  ' + L.ex, AR ? L.name : `${esc(L.en)}: ${esc(L.exEn)}`, L.name)).join('')}</div>` : ''}
    ${cards.map(noteCard).join('')}
    ${words.length ? `<details class="words"><summary>Word list (${words.length})</summary><div class="exs">${words.map(w => exRow(w.ar, esc(w.en))).join('')}</div></details>` : ''}</section>`;
}
function pageNotes(open, lid) {
  setTab('notes');
  const u = open != null && UNITS[+open];
  if (u) {
    view.innerHTML = `<p class="back"><a href="#/notes">‹ All units</a></p><span class="uh-n">Unit ${u.n + 1}</span><h1 class="page-h">${fmt(esc(u.title))}</h1><div class="uh-ar" dir="rtl" lang="ar">${u.ar}</div><p class="page-p">${fmt(esc(u.desc))}</p>
      ${u.lessons.map(lessonNotes).join('')}
      <div class="pager">${u.n > 0 ? `<a class="btn ghost" href="#/notes/${u.n - 1}">‹ Unit ${u.n}</a>` : '<span></span>'}${u.n < UNITS.length - 1 ? `<a class="btn ghost" href="#/notes/${u.n + 1}">Unit ${u.n + 2} ›</a>` : ''}</div>`;
    if (lid) { const n = document.getElementById('n-' + lid); if (n) setTimeout(() => n.scrollIntoView({ block: 'start' }), 60); }
    return;
  }
  const count = u => u.lessons.reduce((a, l) => a + (l.intro || []).length + (l.teach || []).length + (l.v ? 1 : 0) + (l.letters ? 1 : 0), 0);
  view.innerHTML = `<h1 class="page-h">Notes</h1><p class="page-p">Every rule and word list from the lessons, unit by unit. Read them before an exam.</p>
    <input class="search" id="q" type="search" placeholder="Search: plural, كَانَ, past tense…">
    <div id="hits"></div>
    <div class="list" id="ul"><a class="li" href="#/letters"><span class="ic ar" style="font-family:var(--arh)">أ</span><span style="flex:1"><b>The alphabet chart</b><small>All 28 letters, their forms and the vowel marks</small></span></a>${UNITS.map(u => `<a class="li" href="#/notes/${u.n}"><span class="ic">${u.n + 1}</span><span style="flex:1"><b>${fmt(esc(u.title))}</b><small class="ar" dir="rtl">${u.ar}</small></span><span class="cnt">${count(u)}</span></a>`).join('')}</div>`;
  const all = [];
  UNITS.forEach(u => u.lessons.forEach(l => (l.intro || []).concat(l.teach || []).forEach(c => all.push({ u, l, c, s: norm((c[0] + ' ' + c[1] + ' ' + (c[2] || []).map(e => e.join(' ')).join(' ')).replace(/<[^>]+>/g, '').toLowerCase()) }))));
  $('#q').oninput = () => {
    const q = norm($('#q').value.toLowerCase());
    $('#ul').hidden = !!q;
    const hits = q ? all.filter(x => x.s.includes(q)).slice(0, 30) : [];
    $('#hits').innerHTML = !q ? '' : hits.length ? hits.map(x => `<div class="hit"><a class="small" href="#/notes/${x.u.n}/${x.l.id}">Unit ${x.u.n + 1}, ${fmt(esc(x.l.title))}</a>${noteCard(x.c)}</div>`).join('') : '<p class="muted">Nothing found. Try another word, in English or Arabic.</p>';
  };
}

/* ---------- accounts: progress saved to Supabase ---------- */
const CFG = window.ABJAD.cloud || {};
const CLOUD_ON = !!(CFG.url && CFG.key);
let SB = null, USER = null, pushT = null;
function loadSb() {
  if (SB || !CLOUD_ON) return Promise.resolve(SB);
  return new Promise((ok, no) => {
    const sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    sc.onload = () => { SB = window.supabase.createClient(CFG.url, CFG.key); ok(SB); };
    sc.onerror = () => no(new Error('Could not reach the account server. Check the internet connection.'));
    document.head.appendChild(sc);
  });
}
// keeps the best of both copies, so studying on two devices never loses work
function mergeState(a, b) {
  const m = Object.assign({}, DEF, a, b);
  m.done = Object.assign({}, a.done, b.done);
  Object.keys(m.done).forEach(k => { const x = (a.done || {})[k], y = (b.done || {})[k]; if (x && y) m.done[k] = { best: Math.max(x.best || 0, y.best || 0), times: Math.max(x.times || 0, y.times || 0) }; });
  m.wb = Object.assign({}, a.wb);
  Object.entries(b.wb || {}).forEach(([k, v]) => { const o = m.wb[k]; if (!o || v.b > o.b || (v.b === o.b && v.d > o.d)) m.wb[k] = v; });
  m.ses = Object.assign({}, a.ses);
  Object.entries(b.ses || {}).forEach(([k, v]) => { m.ses[k] = [...new Set((m.ses[k] || []).concat(v))]; });
  m.writings = Object.assign({}, a.writings, b.writings);
  ['xp', 'answered', 'right'].forEach(k => { m[k] = Math.max(a[k] || 0, b[k] || 0); });
  const newer = (a.at || 0) >= (b.at || 0) ? a : b;
  ['streak', 'last', 'mistakes', 'rate', 'translit', 'teacher', 'at'].forEach(k => { if (newer[k] !== undefined) m[k] = newer[k]; });
  return m;
}
async function cloudPull() {
  if (!USER) return;
  const { data, error } = await SB.from('progress').select('data').eq('user_id', USER.id).maybeSingle();
  if (error) throw error;
  if (data && data.data) { S = mergeState(data.data, S); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
  await cloudSave();
}
async function cloudSave() {
  if (!USER) return;
  const name = (USER.user_metadata || {}).name || '';
  const { error } = await SB.from('progress').upsert({ user_id: USER.id, name, data: S, updated_at: new Date().toISOString() });
  if (error) console.warn('Abjad sync:', error.message);
}
window.__cloudPush = () => { if (!USER) return; clearTimeout(pushT); pushT = setTimeout(cloudSave, 2500); };
const isTeacher = () => !!(USER && (USER.user_metadata || {}).role === 'teacher');
async function cloudStart() {
  if (!CLOUD_ON) return;
  try {
    await loadSb();
    const { data } = await SB.auth.getSession();
    USER = data.session ? data.session.user : null;
    if (USER) checkClass();
    if (USER) { await cloudPull(); updateStats(); if (location.hash === '' || location.hash === '#/' || location.hash.startsWith('#/me')) route(); }
    SB.auth.onAuthStateChange((ev, ses) => { USER = ses ? ses.user : null; });
  } catch (e) { console.warn('Abjad sync:', e.message); }
}
function accountCard() {
  if (!CLOUD_ON) return '';
  if (USER) {
    const nm = (USER.user_metadata || {}).name;
    return `<div class="acct"><div class="acct-av">${esc((nm || USER.email || '?').trim()[0].toUpperCase())}</div><div class="acct-t"><b>${esc(nm || 'Your account')}</b><small>${isTeacher() ? 'Teacher account' : 'Student account'} · ${esc(USER.email)}</small></div><button class="btn ghost" id="signout" style="min-height:40px;padding:8px 14px">Sign out</button></div>`;
  }
  return `<div class="acct-box"><b>Save your progress</b><small>Make a free account to carry on from any phone or computer.</small><button class="btn wide" id="signin" style="margin-top:12px">Sign in or create an account</button></div>`;
}
function authSheet(mode = 'in') {
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  const draw = () => {
    bg.innerHTML = `<form class="sheet auth" role="dialog" aria-modal="true" novalidate>
      <h3>${mode === 'up' ? 'Create your account' : mode === 'reset' ? 'Reset your password' : 'Sign in'}</h3>
      ${mode === 'up' ? `<fieldset class="role"><legend>I am a</legend><label><input type="radio" name="role" value="student" checked> Student</label><label><input type="radio" name="role" value="teacher"> Teacher</label></fieldset><label>Your name<input name="name" autocomplete="name" required></label>` : ''}
      <label>Email<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
      ${mode !== 'reset' ? `<label>Password<input name="pw" type="password" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" minlength="6" required></label>` : ''}
      <p class="auth-msg" id="amsg" role="status"></p>
      <button class="btn wide" type="submit">${mode === 'up' ? 'Create account' : mode === 'reset' ? 'Send the reset email' : 'Sign in'}</button>
      <p class="auth-sw">${mode === 'in' ? 'New here? <a href="#" data-m="up">Create an account</a> · <a href="#" data-m="reset">Forgot the password?</a>' : 'Have an account? <a href="#" data-m="in">Sign in</a>'}</p>
    </form>`;
    $$('[data-m]', bg).forEach(a => a.onclick = ev => { ev.preventDefault(); mode = a.dataset.m; draw(); });
    const f = $('form', bg), msg = $('#amsg', bg);
    f.onsubmit = async ev => {
      ev.preventDefault();
      const v = Object.fromEntries(new FormData(f)), btn = $('button[type=submit]', f);
      if (!/^\S+@\S+\.\S+$/.test(v.email || '')) { msg.textContent = 'Write a full email address, like name@example.com.'; return; }
      if (mode !== 'reset' && (v.pw || '').length < 6) { msg.textContent = 'The password needs at least 6 characters.'; return; }
      if (mode === 'up' && !(v.name || '').trim()) { msg.textContent = 'Write your name.'; return; }
      btn.disabled = true; msg.textContent = 'One moment…';
      try {
        await loadSb();
        if (mode === 'reset') {
          const { error } = await SB.auth.resetPasswordForEmail(v.email, { redirectTo: location.origin + location.pathname });
          if (error) throw error; msg.textContent = 'Check your email for a link to set a new password.'; btn.disabled = false; return;
        }
        const r = mode === 'up'
          ? await SB.auth.signUp({ email: v.email, password: v.pw, options: { data: { name: v.name.trim(), role: v.role === 'teacher' ? 'teacher' : 'student' }, emailRedirectTo: location.origin + location.pathname } })
          : await SB.auth.signInWithPassword({ email: v.email, password: v.pw });
        if (r.error) throw r.error;
        if (!r.data.session) { msg.textContent = 'Almost done: open the email we sent you and tap the link, then sign in here.'; btn.disabled = false; return; }
        USER = r.data.session.user; checkClass(); await cloudPull(); updateStats(); bg.remove(); toast(isTeacher() ? 'Signed in as a teacher.' : 'Signed in. Your progress is saved to your account.'); route();
      } catch (e) {
        btn.disabled = false;
        msg.textContent = /invalid login/i.test(e.message) ? 'The email or password is wrong.' : /already registered/i.test(e.message) ? 'This email already has an account. Sign in instead.' : e.message;
      }
    };
  };
  draw(); document.body.appendChild(bg);
  bg.onclick = ev => { if (ev.target === bg) bg.remove(); };
  setTimeout(() => { const i = $('input', bg); if (i) i.focus(); }, 50);
}

/* ---------- notifications: study reminder and word of the day ---------- */
const PUSH_FN = (CFG.url || '') + '/functions/v1/abjad-push';
async function pushTest() {
  const { data } = await SB.auth.getSession();
  const r = await fetch(PUSH_FN, { method: 'POST', headers: { Authorization: 'Bearer ' + (data.session ? data.session.access_token : CFG.key), 'Content-Type': 'application/json' }, body: '{"test":true}' });
  const j = await r.json().catch(() => ({}));
  toast(r.ok && j.subs ? 'Test sent. It should arrive in a few seconds.' : (j.error || 'Could not send the test.'));
}
const PUSH_OK = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const b64u = s => { const p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); };
async function pushState() {
  if (!PUSH_OK) return 'none';
  const reg = await navigator.serviceWorker.getRegistration('./');
  const sub = reg && await reg.pushManager.getSubscription();
  return sub ? 'on' : Notification.permission === 'denied' ? 'blocked' : 'off';
}
async function pushOn() {
  if (!USER) { toast('Sign in first, so the reminders know where to go.'); authSheet(); return; }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { toast('Notifications are blocked. Allow them in the phone settings for this app.'); return; }
  const reg = await navigator.serviceWorker.register('sw.js', { scope: './' });
  await navigator.serviceWorker.ready;
  const kr = await fetch(PUSH_FN + '?key=1', { headers: { Authorization: 'Bearer ' + CFG.key } });
  if (!kr.ok) { toast('Could not reach the reminder server. Try again later.'); return; }
  const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u((await kr.json()).publicKey) });
  const hour = +($('#nhour') ? $('#nhour').value : 17);
  const { error } = await SB.from('push_subs').upsert({ endpoint: sub.endpoint, user_id: USER.id, sub: sub.toJSON(), hour, tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dubai' }, { onConflict: 'endpoint' });
  if (error) { toast('Could not save the reminder: ' + error.message); return; }
  toast('Reminders are on.'); pageMe();
}
async function pushOff() {
  const reg = await navigator.serviceWorker.getRegistration('./');
  const sub = reg && await reg.pushManager.getSubscription();
  if (sub) { if (SB) await SB.from('push_subs').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); }
  toast('Reminders are off.'); pageMe();
}
async function drawPushRow() {
  const el = $('#pushRow'); if (!el) return;
  const st = await pushState(), ios = document.documentElement.classList.contains('iosweb') && !navigator.standalone;
  el.innerHTML = `<div><b>Reminders</b><small>${st === 'none' ? (ios ? 'On iPhone, first add Abjad to the Home Screen (see above), then open it from there.' : 'This browser cannot show notifications.') : st === 'blocked' ? 'Notifications are blocked for Abjad in the settings.' : 'A daily nudge to study, and a new word with its meaning.'}</small>
    ${st === 'off' ? `<label class="small muted" style="display:flex;gap:8px;align-items:center;margin-top:8px">Remind me at <select id="nhour">${[7, 12, 16, 17, 18, 19, 20, 21].map(h => `<option value="${h}"${h === 17 ? ' selected' : ''}>${h}:00</option>`).join('')}</select></label>` : ''}</div>
    ${st === 'on' ? '<div style="display:flex;gap:8px"><button class="btn ghost" id="pTest" style="min-height:40px;padding:8px 12px">Send a test</button><button class="btn ghost" id="pOff" style="min-height:40px;padding:8px 12px">Turn off</button></div>' : st === 'off' ? '<button class="btn" id="pOn" style="min-height:40px;padding:8px 14px">Turn on</button>' : ''}`;
  if ($('#pOn')) $('#pOn').onclick = () => pushOn().catch(e => toast(e.message));
  if ($('#pTest')) $('#pTest').onclick = () => pushTest().catch(e => toast(e.message));
  if ($('#pOff')) $('#pOff').onclick = () => pushOff().catch(e => toast(e.message));
}
function pageMe() {
  setTab('me');
  const done = Object.keys(S.done).length;
  const acc = S.answered ? Math.round(100 * S.right / S.answered) : 0;
  const sw = (id, on, b, s) => `<div class="set"><div><b>${b}</b><small>${s}</small></div><button class="sw" id="${id}" role="switch" aria-checked="${on}" aria-label="${b}"></button></div>`;
  view.innerHTML = `<h1 class="page-h">My progress</h1>
    <div class="mestats"><div><b>${S.xp}</b><span>points</span></div><div><b>${S.last === today() || isYesterday(S.last) ? S.streak : 0}</b><span>days in a row</span></div><div><b>${done} / ${ALL.length}</b><span>lessons done</span></div><div><b>${acc}%</b><span>answers right</span></div></div>
    ${!document.documentElement.classList.contains('iosweb') ? '' : `<div class="install"><b>Use it like an app</b>In Safari tap the Share button, then “Add to Home Screen”. Abjad then opens full screen, without the browser bars.</div>`}
    ${accountCard()}
    ${USER ? (isTeacher() ? `<a class="sess-row" href="#/teach"><span class="ic">${ICON.users}</span><span><b>My classes</b><small>Make a class, share its code, and follow your students</small></span><span class="chev r"></span></a>` : '<div class="set" id="classRow"></div>') : ''}
    ${CLOUD_ON ? '<div class="set" id="pushRow"></div>' : ''}
    ${SW_OK ? `<div class="set" id="offRow"><div><b>Use without internet</b><small>${Object.keys(S.offline || {}).length >= UNITS.length ? 'Every unit is saved on this device, sound included.' : `Lessons and progress work offline. Sound is saved for ${Object.keys(S.offline || {}).length} of ${UNITS.length} units; each unit saves itself when you start it.`}</small></div><button class="btn ghost" id="offAll" style="min-height:40px;padding:8px 14px">Save all (86 MB)</button></div>` : ''}
    <h2 class="page-h" style="font-size:21px">Settings</h2>
    <div class="set"><div><b>Speaking speed</b><small>How fast the Arabic voice reads.</small></div><div class="seg" id="rate">${[[0.6, 'Slow'], [0.8, 'Normal'], [1, 'Fast']].map(r => `<button data-r="${r[0]}" class="${Math.abs(S.rate - r[0]) < .01 ? 'on' : ''}">${r[1]}</button>`).join('')}</div></div>
    <div class="set"><div><b>Test the voice</b><small>If you hear nothing, turn up the media volume. The sound works with the silent switch on.</small></div>${spkBtn('مَرْحَبًا، أَنَا أَتَعَلَّمُ اللُّغَةَ العَرَبِيَّةَ')}</div>
    <div class="set"><div><b>${AR ? 'لغة الموقع' : 'العربية'}</b><small>${AR ? 'الموقع الآن بالعربية. ويمكنك العودة إلى الإنجليزية.' : 'Show the whole site in Arabic: buttons, lessons and questions.'}</small></div><button class="btn ghost" id="uiLang" data-raw lang="${AR ? 'en' : 'ar'}" style="min-height:40px;padding:8px 14px">${AR ? 'English' : 'العربية'}</button></div>
    ${AR ? '' : sw('swTr', S.translit, 'Show English sounds', 'Shows how new words sound in English letters, e.g. kitaab.')}
    ${sw('swTe', S.teacher, 'Open every lesson', 'Lets you jump to any unit, for example while studying with a teacher.')}
    <div class="set"><div><b>Placement test</b><small>Find your level again. Units you pass are marked done.</small></div><button class="btn ghost" id="place" style="min-height:40px;padding:8px 14px">Start</button></div>
    <div class="set"><div><b>Start again</b><small>Deletes all progress on this phone.</small></div><button class="btn ghost" id="reset" style="min-height:40px;padding:8px 14px">Reset</button></div>
    <p class="small muted" style="margin-top:18px">Abjad was built by <a href="../">Ibrahim Ammar</a>. ${USER ? 'Progress is saved to your account.' : 'Progress is stored on this device' + (CLOUD_ON ? ' until you sign in.' : '.')}</p>`;
  if ($('#signin')) $('#signin').onclick = () => authSheet();
  if ($('#signout')) $('#signout').onclick = async () => { await cloudSave(); await sendLive(true); await SB.auth.signOut(); USER = null; IN_CLASS = false; toast('Signed out. Progress stays on this device too.'); pageMe(); };
  if (CLOUD_ON) drawPushRow();
  if ($('#classRow')) drawClassRow();
  $$('#rate button').forEach(b => b.onclick = () => { S.rate = +b.dataset.r; save(); pageMe(); speak('مَرْحَبًا'); });
  $('#uiLang').onclick = () => { try { localStorage.setItem('abjad.ui', AR ? 'en' : 'ar'); } catch (e) { return; } location.reload(); };
  if (!AR) $('#swTr').onclick = () => { S.translit = !S.translit; save(); pageMe(); };
  $('#swTe').onclick = () => { S.teacher = !S.teacher; save(); pageMe(); toast(S.teacher ? 'All lessons are open.' : 'Lessons open one by one again.'); };
  if ($('#offAll')) $('#offAll').onclick = async ev => { const b = ev.target; if (!navigator.onLine) { toast('Connect to the internet first.'); return; } b.disabled = true; const r = await keepAll(p => { b.textContent = Math.round(100 * p.done / p.total) + '%'; }); toast(r.failed ? `Saved, but ${r.failed} clips failed. Try again on Wi-Fi.` : 'Everything is saved. Abjad now works without internet.'); pageMe(); };
  $('#place').onclick = startPlacement;
  $('#reset').onclick = () => { if (confirm(USER ? 'Delete all progress on this phone and in your account? This cannot be undone.' : 'Delete all progress on this phone? This cannot be undone.')) { const keep = { rate: S.rate, translit: S.translit }; S = Object.assign({}, DEF, keep); save(); if (USER) cloudSave(); updateStats(); pageMe(); } };
}


/* ---------- classes: students join with a code, teachers follow them ---------- */
async function drawClassRow() {
  const el = $('#classRow'); if (!el) return;
  el.innerHTML = '<div><b>My class</b><small>Loading…</small></div>';
  const { data, error } = await SB.from('class_members').select('class_id, classes(name, teacher_name)').eq('student_id', USER.id);
  if (error) { el.innerHTML = `<div><b>My class</b><small>Could not load: ${esc(error.message)}</small></div>`; return; }
  IN_CLASS = data.length > 0;
  if (data.length) {
    el.innerHTML = `<div><b>My class</b><small>${data.map(m => `${esc(m.classes ? m.classes.name : 'Class')}${m.classes && m.classes.teacher_name ? ' with ' + esc(m.classes.teacher_name) : ''}`).join(', ')}. Your teacher can see your progress, and can follow your lessons live while you study.</small></div><button class="btn ghost" id="clLeave" style="min-height:40px;padding:8px 14px">Leave</button>`;
    $('#clLeave').onclick = async () => {
      if (!confirm('Leave this class? Your teacher will stop seeing your progress.')) return;
      const { error: e2 } = await SB.from('class_members').delete().eq('student_id', USER.id).in('class_id', data.map(m => m.class_id));
      if (!e2) { await sendLive(true); IN_CLASS = false; }
      toast(e2 ? 'Could not leave: ' + e2.message : 'You left the class.'); drawClassRow();
    };
    return;
  }
  el.innerHTML = `<div style="flex:1"><b>Join a class</b><small>If your teacher gave you a code, write it here. Your teacher will then see your progress.</small>
    <form id="clJoin" class="joinrow"><input name="code" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="e.g. K7QM2X" aria-label="Class code"><button class="btn" style="min-height:40px;padding:8px 16px">Join</button></form>
    <p class="small muted" style="margin:6px 0 0"><a href="#" id="beTeacher">I am a teacher</a></p></div>`;
  $('#clJoin').onsubmit = async ev => {
    ev.preventDefault();
    const code = ev.target.code.value.trim();
    if (code.length < 4) { toast('Write the full code from your teacher.'); return; }
    const { data: r, error: e2 } = await SB.rpc('abjad_join_class', { join_code: code });
    if (e2) { toast(e2.message); return; }
    IN_CLASS = true;
    await cloudSave();
    toast(`You joined ${r && r[0] ? r[0].class_name : 'the class'}.`); drawClassRow();
  };
  $('#beTeacher').onclick = async ev => {
    ev.preventDefault();
    if (!confirm('Turn this into a teacher account? You can then make classes and follow students.')) return;
    const { data: u, error: e3 } = await SB.auth.updateUser({ data: { role: 'teacher' } });
    if (e3) { toast(e3.message); return; }
    USER = u.user; toast('This is now a teacher account.'); location.hash = '#/teach';
  };
}
const ago = t => { const m = Math.round((Date.now() - new Date(t)) / 60000); return m < 2 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : m < 2880 ? 'yesterday' : Math.round(m / 1440) + ' days ago'; };
function studentStats(d) {
  d = d || {};
  const done = d.done || {}, n = ALL.filter(l => done[l.id]).length;
  const cur = ALL.find(l => !done[l.id]);
  const scores = Object.values(done).map(x => x.best || 0);
  return { n, unit: cur ? cur.unit.n + 1 : UNITS.length, curTitle: cur ? cur.title : 'Course complete', acc: d.answered ? Math.round(100 * d.right / d.answered) : null,
    xp: d.xp || 0, streak: d.last === today() || isYesterday(d.last) ? d.streak || 0 : 0, mistakes: (d.mistakes || []).length,
    avg: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    units: UNITS.map(u => ({ u, d: u.lessons.filter(l => done[l.id]).length, t: u.lessons.length })) };
}
async function pageTeach(cid) {
  setTab('me');
  if (!CLOUD_ON) { view.innerHTML = '<h1 class="page-h">My classes</h1><p class="page-p">Classes need the account server, which is not set up here.</p>'; return; }
  view.innerHTML = '<h1 class="page-h">My classes</h1><p class="muted">Loading…</p>';
  try { await loadSb(); if (!USER) { const { data } = await SB.auth.getSession(); USER = data.session ? data.session.user : null; } } catch (e) { view.innerHTML = `<h1 class="page-h">My classes</h1><p class="page-p">${esc(e.message)}</p>`; return; }
  if (!USER) { view.innerHTML = '<h1 class="page-h">My classes</h1><p class="page-p">Sign in with a teacher account to see your classes.</p><button class="btn" id="tIn">Sign in</button>'; $('#tIn').onclick = () => authSheet(); return; }
  if (!isTeacher()) { view.innerHTML = '<h1 class="page-h">My classes</h1><p class="page-p">This page is for teacher accounts. Students can join a class from the Me page.</p><a class="btn" href="#/me">Go to Me</a>'; return; }
  const { data: classes, error } = await SB.from('classes').select('id, name, code, created_at').eq('teacher_id', USER.id).order('created_at');
  if (error) { view.innerHTML = `<h1 class="page-h">My classes</h1><p class="page-p">Could not load your classes: ${esc(error.message)}</p>`; return; }
  const ids = classes.map(c => c.id);
  const { data: mem } = ids.length ? await SB.from('class_members').select('class_id, student_id, joined_at').in('class_id', ids) : { data: [] };
  const sids = [...new Set((mem || []).map(m => m.student_id))];
  const { data: prog } = sids.length ? await SB.from('progress').select('user_id, name, data, updated_at').in('user_id', sids) : { data: [] };
  const P = Object.fromEntries((prog || []).map(p => [p.user_id, p]));
  const { data: lv } = sids.length ? await SB.from('live_state').select('user_id, state, updated_at').in('user_id', sids) : { data: [] };
  const LIVE = new Set((lv || []).filter(x => x.state && x.state.phase === 'lesson' && Date.now() - new Date(x.updated_at) < 3 * 60000).map(x => x.user_id));
  if (cid) {
    const c = classes.find(x => x.id === cid.split(':')[0]);
    const sid = cid.split(':')[1];
    if (c && sid) return teachStudent(c, sid, P[sid]);
  }
  const card = c => {
    const kids = (mem || []).filter(m => m.class_id === c.id).map(m => ({ m, p: P[m.student_id] })).sort((a, b) => new Date(b.p ? b.p.updated_at : 0) - new Date(a.p ? a.p.updated_at : 0));
    return `<section class="tclass"><div class="tc-head"><div><b>${esc(c.name)}</b><small>${kids.length} student${kids.length === 1 ? '' : 's'}</small></div>
      <div class="tc-code"><small>Join code</small><button class="code" data-copy="${esc(c.code)}" aria-label="Copy the join code ${esc(c.code)}">${esc(c.code)}</button></div></div>
      ${kids.length ? `<div class="tc-list">${kids.map(({ m, p }) => { const st = studentStats(p && p.data); return `<a class="tstu" href="#/teach/${c.id}:${m.student_id}">
        <span class="acct-av">${esc(((p && p.name) || '?').trim()[0] || '?').toUpperCase()}</span>
        <span class="ts-t"><b>${esc((p && p.name) || 'New student')}${LIVE.has(m.student_id) ? ' <span class="live-tag">Live</span>' : ''}</b><small>Unit ${st.unit} · ${fmt(esc(st.curTitle))}</small><span class="uh-prog" aria-hidden="true"><i style="width:${Math.round(100 * st.n / ALL.length)}%"></i></span></span>
        <span class="ts-n"><b>${st.n}/${ALL.length}</b><small>${st.acc === null ? 'no answers yet' : st.acc + '% right'}</small><small>${p ? ago(p.updated_at) : 'not active yet'}</small></span></a>`; }).join('')}</div>`
      : `<p class="small muted">No students yet. Give them the code <b>${esc(c.code)}</b>: they sign in, open <b>Me</b>, and write it under “Join a class”.</p>`}
      <p class="tc-foot"><button class="linkbtn" data-del="${c.id}" data-name="${esc(c.name)}">Delete this class</button></p></section>`;
  };
  view.innerHTML = `<h1 class="page-h">My classes</h1><p class="page-p">Make a class and give your students its code. Once they join, you see their lessons, scores and mistakes here. Students can leave a class at any time.</p>
    ${classes.map(card).join('')}
    <form id="newClass" class="tnew"><label>New class<input name="name" maxlength="60" placeholder="e.g. Grade 10 B, evening group" required></label><button class="btn">Make the class</button></form>`;
  $('#newClass').onsubmit = async ev => {
    ev.preventDefault();
    const name = ev.target.name.value.trim(); if (!name) return;
    const { error: e2 } = await SB.from('classes').insert({ name, teacher_name: (USER.user_metadata || {}).name || null });
    if (e2) { toast('Could not make the class: ' + e2.message); return; }
    toast('Class made. Share its code with your students.'); pageTeach();
  };
  $$('[data-copy]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Code copied.'); } catch (e) { toast('The code is ' + b.dataset.copy); } });
  $$('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(`Delete the class “${b.dataset.name}”? Students stay in Abjad with their progress, but they leave this class.`)) return;
    const { error: e3 } = await SB.from('classes').delete().eq('id', b.dataset.del);
    toast(e3 ? 'Could not delete: ' + e3.message : 'Class deleted.'); pageTeach();
  });
}
function teachStudent(c, sid, p) {
  const st = studentStats(p && p.data), d = (p && p.data) || {};
  const mistakes = (d.mistakes || []).slice(-8).reverse();
  view.innerHTML = `<p class="back"><a href="#/teach">‹ ${esc(c.name)}</a></p>
    <h1 class="page-h">${esc((p && p.name) || 'New student')}</h1>
    <p class="page-p">${p ? 'Last active ' + ago(p.updated_at) + '.' : 'This student has not studied since joining.'} Now on unit ${st.unit}: ${fmt(esc(st.curTitle))}.</p>
    <div id="liveBox" class="livebox off"><p class="small muted">Connecting…</p></div>
    <div class="mestats"><div><b>${st.n} / ${ALL.length}</b><span>stages done</span></div><div><b>${st.acc === null ? '–' : st.acc + '%'}</b><span>answers right</span></div><div><b>${st.streak}</b><span>days in a row</span></div><div><b>${st.xp}</b><span>points</span></div></div>
    <h2 class="page-h" style="font-size:19px">Units</h2>
    <div class="tunits">${st.units.map(x => `<div class="tu${x.d === x.t ? ' all' : ''}"><span>Unit ${x.u.n + 1}<small>${fmt(esc(x.u.title))}</small></span><span class="uh-prog" aria-hidden="true"><i style="width:${Math.round(100 * x.d / x.t)}%"></i></span><b>${x.d}/${x.t}</b></div>`).join('')}</div>
    <h2 class="page-h" style="font-size:19px">Questions to practise again (${st.mistakes})</h2>
    ${mistakes.length ? `<ul class="tmist">${mistakes.map(m => { const l = byId(m.lid), e = m.e || {}; return `<li><small>${l ? `Unit ${l.unit.n + 1} · ${fmt(esc(l.title))}` : ''}</small>${e.ask ? askHtml(AR ? AR.item(e).ask : e.ask) : ''}${e.say || e.ar ? `<span class="ar" dir="rtl" lang="ar">${esc(e.say || e.ar)}</span>` : ''}</li>`; }).join('')}</ul>` : '<p class="small muted">None at the moment.</p>'}
    <p class="tc-foot"><button class="linkbtn" id="rmStu">Remove from this class</button></p>`;
  watchStudent(sid).catch(e => { const b = $('#liveBox'); if (b) b.innerHTML = '<p class="small muted">Live view is not available: ' + esc(e.message) + '</p>'; });
  $('#rmStu').onclick = async () => {
    if (!confirm('Remove this student from the class? You will stop seeing their progress.')) return;
    const { error } = await SB.from('class_members').delete().eq('class_id', c.id).eq('student_id', sid);
    toast(error ? 'Could not remove: ' + error.message : 'Student removed.'); location.hash = '#/teach';
  };
}

/* ---------- live view: the teacher follows the student's question screen while they study ---------- */
let IN_CLASS = false, liveT = null, liveLast = 0, livePhase = '', WATCH = null, watchTick = null, watchRow = null;
async function checkClass() {
  if (!USER || isTeacher()) { IN_CLASS = false; return; }
  const { count } = await SB.from('class_members').select('class_id', { count: 'exact', head: true }).eq('student_id', USER.id);
  IN_CLASS = !!count;
}
function liveSnapshot() {
  const lesson = document.body.classList.contains('in-lesson') || !!$('.end', view);
  if (!lesson || !R && !$('.end', view)) return { phase: 'idle' };
  const c = view.cloneNode(true);
  $$('input', view).forEach((x, k) => { const y = $$('input', c)[k]; if (y) y.setAttribute('value', x.value); });
  $$('canvas', c).forEach(x => x.replaceWith(Object.assign(document.createElement('p'), { className: 'muted small', textContent: '(drawing on the phone)' })));
  $$('script,style,.confetti', c).forEach(x => x.remove());
  let html = c.innerHTML;
  if (html.length > 120000) html = html.slice(0, 120000);
  const l = R && R.l;
  return { rtl: AR ? 1 : 0, phase: $('.end', view) ? 'end' : 'lesson', html, title: l ? l.title : (R && R.mode === 'review' ? 'Mistakes review' : ''), unit: l && l.unit ? l.unit.n + 1 : null, step: R ? Math.min(R.i + 1, R.queue.length) : null, total: R ? R.queue.length : null };
}
async function sendLive(idle) {
  if (!USER || !SB || !IN_CLASS) return;
  const st = idle ? { phase: 'idle' } : liveSnapshot();
  if (st.phase === 'idle' && livePhase === 'idle') return;
  livePhase = st.phase; liveLast = Date.now();
  st.away = document.visibilityState === 'hidden';
  const { error } = await SB.from('live_state').upsert({ user_id: USER.id, state: st, updated_at: new Date().toISOString() });
  if (error) console.warn('Abjad live:', error.message);
}
function liveSoon() {
  if (!IN_CLASS || liveT) return;
  liveT = setTimeout(() => { liveT = null; sendLive(); }, Math.max(150, 450 - (Date.now() - liveLast)));
}
new MutationObserver(liveSoon).observe(view, { childList: true, subtree: true, attributes: true, characterData: true });
document.addEventListener('input', liveSoon, true);
document.addEventListener('visibilitychange', () => { if (IN_CLASS) sendLive(); });
setInterval(() => { if (IN_CLASS && livePhase && livePhase !== 'idle' && Date.now() - liveLast > 60000) sendLive(); }, 20000);   // a heartbeat while studying

// the teacher's side: only safe pieces of the student's screen are shown (no scripts, links or pictures from outside)
const LIVE_TAGS = new Set('div span p b i em strong small h1 h2 h3 h4 ul ol li button label br hr fieldset legend sup sub u mark section table thead tbody tr td th svg path rect circle g polyline polygon line ellipse input'.split(' '));
const LIVE_ATTRS = new Set('class dir lang role aria-label aria-hidden data-i data-side data-k viewbox d x y width height rx ry cx cy r points fill stroke stroke-width stroke-linecap stroke-linejoin x1 y1 x2 y2 transform value disabled'.split(' '));
function liveClean(html) {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const walk = el => {
    [...el.children].forEach(ch => {
      const tag = ch.tagName.toLowerCase();
      if (!LIVE_TAGS.has(tag)) { if (/^(script|style|iframe|object|embed|link|meta|img|video|audio|canvas|form|a|template|foreignobject)$/.test(tag)) { ch.remove(); return; } const sp = document.createElement('span'); sp.textContent = ch.textContent; ch.replaceWith(sp); return; }
      [...ch.attributes].forEach(a => {
        const n = a.name.toLowerCase();
        if (n === 'style') { const v = a.value.replace(/\s+/g, ''); if (!/^((width:\d+(\.\d+)?%|grid-(column|row):\d+);?)+$/.test(v)) ch.removeAttribute(a.name); return; }
        if (!LIVE_ATTRS.has(n) || /javascript:|url\(/i.test(a.value)) ch.removeAttribute(a.name);
      });
      if (tag === 'input') ch.setAttribute('readonly', '');
      walk(ch);
    });
  };
  const root = doc.body.firstElementChild; walk(root);
  return root.innerHTML;
}
function stopWatch() {
  if (WATCH && SB) SB.removeChannel(WATCH);
  WATCH = null; watchRow = null; clearInterval(watchTick); watchTick = null;
}
function drawWatch() {
  const box = $('#liveBox'); if (!box) return;
  const r = watchRow, st = r && r.state;
  const fresh = r && Date.now() - new Date(r.updated_at) < 3 * 60000;
  if (!st || st.phase === 'idle' || !fresh) {
    box.className = 'livebox off';
    box.innerHTML = `<div class="live-h"><span class="live-st"><i></i>Not in a lesson right now</span></div><p class="small muted">${r ? 'Last seen ' + ago(r.updated_at) + '. ' : ''}This updates by itself: when the student opens a lesson, you will see their screen here.</p>`;
    return;
  }
  box.className = 'livebox on';
  box.innerHTML = `<div class="live-h"><span class="live-st"><i></i>${st.phase === 'end' ? 'Just finished' : 'Live now'}</span><small>${st.unit ? 'Unit ' + st.unit + ' · ' : ''}${fmt(esc(AR ? AR.plain(st.title || '') : st.title || ''))}${st.step && st.phase !== 'end' ? ` · step ${st.step} of ${st.total}` : ''}</small></div>
    ${st.away ? '<p class="small live-away">Abjad is in the background on the student’s phone.</p>' : ''}
    <div class="live-screen" dir="${st.rtl ? 'rtl' : 'ltr'}" inert aria-label="The student’s screen">${liveClean(st.html || '')}</div>`;
}
async function watchStudent(sid) {
  stopWatch();
  const { data } = await SB.from('live_state').select('state, updated_at').eq('user_id', sid).maybeSingle();
  watchRow = data; drawWatch();
  WATCH = SB.channel('live-' + sid).on('postgres_changes', { event: '*', schema: 'public', table: 'live_state', filter: 'user_id=eq.' + sid }, p => { if (p.new && p.new.state) { watchRow = p.new; drawWatch(); } }).subscribe();
  watchTick = setInterval(drawWatch, 20000);
}

/* ---------- offline ---------- */
const SW_OK = 'serviceWorker' in navigator;
if (SW_OK && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => {});
let UNIT_CLIPS = null;
const unitClips = () => UNIT_CLIPS || (UNIT_CLIPS = fetch('audio/units.json').then(r => r.json()).catch(() => ({})));
function saveClips(ids, onProgress) {
  return navigator.serviceWorker.ready.then(reg => new Promise(res => {
    const ch = new MessageChannel();
    ch.port1.onmessage = ev => { if (onProgress) onProgress(ev.data); if (ev.data.end) res(ev.data); };
    reg.active.postMessage({ type: 'save', ids }, [ch.port2]);
  }));
}
/* quietly keep the sound of the unit being studied, so its lessons work without internet later */
async function keepUnit(u) {
  if (!SW_OK || !navigator.onLine || (navigator.connection && navigator.connection.saveData)) return;
  S.offline = S.offline || {};
  if (S.offline[u.id]) return;
  const m = await unitClips(); const ids = m[u.id]; if (!ids || !ids.length) return;
  const r = await saveClips(ids); if (!r.failed) { S.offline[u.id] = 1; save(); }
}
async function keepAll(onProgress) {
  const m = await unitClips(); const ids = [...new Set(Object.values(m).flat())];
  const r = await saveClips(ids, onProgress);
  if (!r.failed) { S.offline = {}; UNITS.forEach(u => { S.offline[u.id] = 1; }); save(); }
  return r;
}
addEventListener('online', () => { if (typeof cloudSave === 'function') cloudSave(); toast('Back online. Your progress is synced.'); });
addEventListener('offline', () => toast('You are offline. Saved lessons still work.'));
/* ---------- router ---------- */
function route() {
  // inside a lesson, ignore our own hash; any other hash (e.g. the phone's Back gesture) leaves the lesson
  if (R) { if (location.hash === R.hash) return; R = null; }
  stopSound();
  const h = location.hash.replace(/^#\/?/, '').split('/');
  document.body.classList.remove('in-lesson', 'in-maze');
  $$('.sheet-bg').forEach(x => x.remove());
  stopWatch();
  if (h[0] === 'letters') pageLetters();
  else if (h[0] === 'words') pageWords(h[1], h[2]);
  else if (h[0] === 'sessions') pageSessions(h[1]);
  else if (h[0] === 'read') pageRead(h[1]);
  else if (h[0] === 'notes') pageNotes(h[1], h[2]);
  else if (h[0] === 'me') pageMe();
  else if (h[0] === 'teach') pageTeach(h[1]);
  else if (h[0] === 'lesson' && h[1] && byId(h[1]) && unlocked(byId(h[1]))) startLesson(h[1]);
  else pageLearn();
  if (!R) { window.scrollTo(0, 0); enter(view); }
}
addEventListener('hashchange', route);
cloudStart();
setLang();
updateStats();
route();
window.__abjad = { showEx: () => showEx(), startLesson, askHtml, fmt, startPlacement, sayClean, speakable, clipId, ALL, UNITS, buildSession, unitPool, genVocab, norm, S: () => S, R: () => R, cur: () => CUR, testCloud: (sb, user, inClass) => { SB = sb; USER = user; if (inClass !== undefined) IN_CLASS = inClass; } };
})();

/* light / dark switch: the choice is kept on this device */
function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
(function () {
  const b = document.getElementById('themeBtn'); if (!b) return;
  const set = t => {
    document.documentElement.dataset.theme = t;
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'light' ? '#F6ECE8' : '#101216';
    b.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  };
  set(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  b.onclick = () => { const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('abjad.theme', t); } catch (e) {} set(t); };
})();
