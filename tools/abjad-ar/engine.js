/* Abjad in Arabic (optional). Loaded only when the student turns Arabic on in Me › Settings; the normal site never reads this file.
   D: English sentence -> Arabic ({0}, {1}… are the Arabic examples inside the sentence, put back unchanged).
   Saved progress stays in the original form, so switching back and forth is always safe. */
(function () {
'use strict';
const A = window.ABJAD; if (!A) return;
const D = /*DICT*/{};
const NOTES = /*EXN*/{};   // short grammar notes beside an example
const WRITE = /*WRITE*/{};
const SES = /*SES*/{};

/* ---------- looking sentences up ---------- */
const AR_RUN = /(?:_+[ \t]*)?[\u0621-\u063A\u0640-\u064A\u0671-\u06D3\uFB50-\uFDFF\uFE70-\uFEFC](?:[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFC_ \t\/.!0-9\u0660-\u0669]*[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFC_0-9\u0660-\u0669])?/g;
const LATIN = /[A-Za-z]/;
const hasLatin = s => LATIN.test(String(s).replace(/<[^>]+>|&[a-z]+;/g, ''));
const made = new Set();
function split(s) {
  const runs = [];
  const k = String(s).replace(/<span class="ar"[^>]*>([\s\S]*?)<\/span>/g, '$1').replace(AR_RUN, m => { runs.push(m); return '{' + (runs.length - 1) + '}'; }).replace(/\s+/g, ' ').trim();
  return { k, runs };
}
const fill = (t, runs, wrap) => t.replace(/\{(\d+)\}/g, (m, i) => runs[i] === undefined ? '' : wrap ? wrap(runs[i]) : runs[i]);
const only = t => /^[\s{}\d]*$/.test(t);          // the translation is just the example itself
// plain text (titles, choices)
function plain(s) {
  if (typeof s !== 'string' || !hasLatin(s)) return s;
  const { k, runs } = split(s), t = D[k];
  if (t === undefined) return s;
  const out = tidy(fill(t, runs));
  if (!only(t)) made.add(out);
  return out;
}
// join the article to the example after it, and never end with two question marks
const tidy = s => s.replace(/الـ<span class="ar">(?!ال|ـ|_)/g, '<span class="ar">ال').replace(/للـ<span class="ar">/g, '<span class="ar">لل').replace(/لـ<span class="ar">ال/g, '<span class="ar">لل')
  .replace(/بـ<span class="ar">ال/g, '<span class="ar">بال').replace(/الـ(?=[\u0621-\u063A\u0641-\u064A])/g, 'ال').replace(/([؟!])(<\/span>)[؟!]/g, '$1$2')
  .replace(/<span class="ar">(ال|لل|بال)([تثدذرزسشصضطظن])(?=[\u064E-\u0650])(?![\u064E-\u0650]\u0651)/g, '<span class="ar">$1$2\u0651')
  .replace(/^علامَ تدل كلمة (<span class="ar">[^<]* [^<]*<\/span>)/, 'علامَ تدل عبارة $1').replace(/^ماذا بين /, 'ما العلاقة البلاغية بين ').replace(/^ماذا في (?=<span)/, 'ما الأسلوب البلاغي في ').replace(/^عمّ <span class="ar">كِنَايَة<\/span> /, 'عمّ يُكنى بقولنا ');
const span = r => `<span class="ar">${r}</span>`;
// text with markup (explanations, notes): the examples keep their own look
function html(s) {
  if (typeof s !== 'string' || !hasLatin(s)) return s;
  const { k, runs } = split(s), t = D[k];
  return t === undefined ? s : tidy(fill(t, runs, span));
}
const unesc = s => String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

/* ---------- counting: 1 سؤال، 2 سؤالان، 3 أسئلة، 11 سؤالًا، 100 سؤال ---------- */
function cnt(n, one, two, few, acc, gen) {
  n = +n; const r = n % 100;
  if (n === 1) return one; if (n === 2) return two;
  return n + ' ' + (r >= 3 && r <= 10 ? few : r >= 11 ? acc : gen);
}
const N = {
  stage: n => cnt(n, 'مرحلة واحدة', 'مرحلتان', 'مراحل', 'مرحلة', 'مرحلة'),
  q: n => cnt(n, 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا', 'سؤال'),
  gateAcc: n => cnt(n, 'بوابة واحدة', 'بوابتين', 'بوابات', 'بوابة', 'بوابة'),
  star: n => cnt(n, 'نجمة إضافية واحدة', 'نجمتان إضافيتان', 'نجوم إضافية', 'نجمة إضافية', 'نجمة إضافية'),
  word: n => cnt(n, 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة', 'كلمة'),
  student: n => +n === 0 ? 'لا طلاب بعد' : cnt(n, 'طالب واحد', 'طالبان', 'طلاب', 'طالبًا', 'طالب'),
  unit: n => cnt(n, 'الوحدة الأولى', 'الوحدتين الأوليين', 'وحدات', 'وحدة', 'وحدة'),
  minN: n => cnt(n, 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة'),
  min: n => cnt(n, 'دقيقة واحدة', 'دقيقتين', 'دقائق', 'دقيقة', 'دقيقة'),
  hour: n => cnt(n, 'ساعة واحدة', 'ساعتين', 'ساعات', 'ساعة', 'ساعة'),
  day: n => cnt(n, 'يوم واحد', 'يومين', 'أيام', 'يومًا', 'يوم'),
  clip: n => cnt(n, 'مقطع واحد', 'مقطعين', 'مقاطع', 'مقطعًا', 'مقطع'),
  sent: n => cnt(n, 'جملة واحدة', 'جملتان', 'جمل', 'جملة', 'جملة')
};
const units = s => { const u = s.split(' and '); return u.length > 1 ? 'الوحدتان ' + u.join(' و') : 'الوحدة ' + u[0]; };
const unitsAcc = s => { const u = s.split(' and '); return u.length > 1 ? 'الوحدتين ' + u.join(' و') : 'الوحدة ' + u[0]; };

/* ---------- letters ---------- */
const LET = A.letters, letterName = new Map(LET.map(L => [L.en, L.name]));
const first = s => String(s).replace(/<[^>]+>/g, '').split('.')[0];
const soundAsk = new Map(LET.map(L => [`Which letter makes this sound? ${first(L.sound)}.`, L]));
// two descriptions name their own letter, so the question uses a clue instead
const CLUE = { 'ا': 'حرف مدّ طويل، ويحمل همزة في أول الكلمة.', 'ض': 'دال مفخَّمة، وله نقطة واحدة من فوق.' };
const FORM = { alone: 'منفصلًا', start: 'في أول الكلمة', middle: 'في وسط الكلمة', end: 'في آخر الكلمة' };

/* ---------- questions ---------- */
const ASK = {
  'Which letter is this?': 'ما اسم هذا الحرف؟',
  'Tap the letter you hear': 'اختر الحرف الذي تسمعه',
  'What does this mean?': 'ما معنى هذه الكلمة؟',
  'Tap what you hear': 'اختر ما تسمعه',
  'Listen, then choose the meaning': 'استمع، ثم اختر المعنى',
  'What is this in Arabic?': 'ما الكلمة التي تدل على هذه الصورة؟',
  'Listen, then tap the picture': 'استمع، ثم اختر الصورة'
};
const put = s => { made.add(s); return s; };
function askText(e, c) {
  const a = String(e.ask);
  if (ASK[a]) return put(ASK[a]);
  if (!hasLatin(a)) return a;
  let m;
  if (/^Which letter does this word start with\?/.test(a)) return put('بأي حرف تبدأ هذه الكلمة؟');
  if ((m = a.match(/^This is the (\w+) form of which letter\?$/))) return put(`أي حرف يُكتب بهذا الشكل ${FORM[m[1]] || ''}؟`);
  if (soundAsk.has(a)) return put(`أي حرف هذا وصفه؟ ${CLUE[soundAsk.get(a).ch] || html(soundAsk.get(a).sound)}`);
  if ((m = a.match(/^(?:How do you say|Choose) “(\d+)”\??$/))) return put(`كيف يُكتب العدد ${m[1]} بالحروف؟`);
  if ((m = a.match(/^(?:How do you say|Choose) “([\s\S]*)”\??$/)) && D[split(unesc(m[1])).k] && !D[split(a).k]) {
    return put(`ما الكلمة المناسبة لهذا المعنى: ${plain(unesc(m[1]))}؟`);
  }
  if (e.t === 'k' && /^Type “[\s\S]*” in Arabic$/.test(a)) { c.say = c.say || voiced(e.ans[0]); return put('استمع، ثم اكتب الكلمة.'); }
  const { k, runs } = split(a);
  if (/^How do you read \{0\}/.test(k) && e.opts) {
    const bare = s => s.replace(/[\u064B-\u0652]/g, '');
    if (bare(runs[0]).length === 1) return put(`هل حرف ${span(runs[0])} مفتوح أم مضموم أم مكسور أم ساكن؟`);
    const same = s => String(s).replace(/\u0652$/, '');
    if (same(plain(e.opts[0])) === same(runs[0])) { c.say = runs[0]; c.sayOnly = true; c.mute = true; return put('استمع، ثم اختر الكتابة الصحيحة.'); }
    c.mute = true;
    return put(`كيف تُنطق ${span(runs[0])}؟`);
  }
  const t = D[k];
  if (t === undefined) {
    if (e.t === 'b') { c.say = e.ans; return put('استمع، ثم رتّب الكلمات.'); }
    return a;
  }
  if (e.t === 'k' && /^استمع/.test(t)) c.say = c.say || voiced(e.ans[0]);
  const block = /[:：]\s*\{(\d+)\}[.!؟]*$/.exec(t);
  // the same English words ask for a clock time in one lesson and for a kind of word in the others
  const t1 = /^أي وقت يقابل /.test(t) && e.opts && !/\d:\d/.test(e.opts[0]) ? t.replace('أي وقت يقابل', 'ما نوع') : t;
  return put(tidy(t1.replace(/\{(\d+)\}/g, (x, i) => {
    const r = runs[i]; if (r === undefined) return '';
    return block && block[1] === i && /\s|_/.test(r) ? `<span class="ask-ar" dir="rtl" lang="ar">${r}</span>` : span(r);
  })));
}
// typed answers are stored without vowels; the voice needs them to say the word correctly
const VOICE = { 'البيت كبير': 'البَيْتُ كَبِيرٌ', 'كتابي': 'كِتَابِي', 'كتب': 'كَتَبَ', 'يكتب': 'يَكْتُبُ', 'سأذهب': 'سَأَذْهَبُ', 'كتابان': 'كِتَابَانِ', 'معلمون': 'مُعَلِّمُونَ', 'سيارات': 'سَيَّارَاتٌ', 'سوق': 'سُوق', 'سعر': 'سِعْر', 'بارد': 'بَارِدٌ', 'كنا': 'كُنَّا', 'قلما': 'قَلَمًا', 'يكتبون': 'يَكْتُبُونَ' };
const voiced = t => VOICE[t] || t;
// questions whose word-by-word translation did not fit
const FIX = new Map(), fixKey = (ask, list) => ask + '\n' + (list || []).flat().join('|');
{ const F = /*FIX*/{};
  A.units.forEach(u => u.lessons.forEach(l => (l.q || []).forEach((q, i) => { const x = F[l.id + '.' + i]; if (x) FIX.set(q[0] === 'm' ? fixKey('', q[1]) : fixKey(q[1], q[2]), x); }))); }
const cache = new WeakMap(), from = new WeakMap();
const KINDS = 'c l b k m say trace'.split(' ');
function item(e, fresh) {
  if (!e || !KINDS.includes(e.t) || from.has(e)) return e;
  if (!fresh && cache.has(e)) return cache.get(e);
  const c = Object.assign({}, e); delete c.shuf; delete c.tiles; delete c.L; delete c.Rt;
  if (e.ask) c.ask = askText(e, c);
  if (e.opts && !e.picOpts) c.opts = e.opts.map(o => { if (letterName.has(o)) return letterName.get(o); return plain(o); });
  if (e.pairs) c.pairs = e.pairs.map(p => p.map(x => letterName.get(x) || plain(x)));
  const fx = FIX.get(e.pairs ? fixKey('', e.pairs) : fixKey(e.ask, e.opts));
  if (fx) {
    if (fx.a) c.ask = put(fx.a);
    if (fx.o) c.opts = fx.o.map((o, i) => hasLatin(e.opts[i]) ? put(o) : o);
    if (fx.p) c.pairs = c.pairs.map((p, i) => fx.p[i] ? [fx.p[i][0] || p[0], put(fx.p[i][1])] : p);
  }
  if (Array.isArray(e.note)) c.note = e.note[0]; else if (e.note) c.note = html(e.note);
  if (e.t === 'say') c.en = '';
  if (e.t === 'trace') c.name = letterName.get(e.name) || e.name;
  cache.set(e, c); from.set(c, e);
  return c;
}

/* ---------- course data: titles, descriptions, explanations ---------- */
const bare = s => String(s).replace(/ ?\([A-Za-z ]+\)/g, '').replace(/ = [a-z ]+(?=\))/g, '');   // small English hints inside the Arabic cards
const cards = cs => (cs || []).forEach(c => { const x = c[3] || {}; if (x.en) { c[1] = bare(c[1]); if (x.try) x.try = x.try.map(bare); return; } c[0] = html(c[0]); c[1] = html(c[1]); if (x.try) x.try = x.try.map(html); });
A.units.forEach(u => {
  u.title = plain(u.title); u.desc = plain(u.desc);
  u.lessons.forEach(l => {
    l.title = plain(l.title); if (l.desc) l.desc = plain(l.desc);
    cards(l.intro); cards(l.teach);
    const w = l.write, x = WRITE[l.id];
    if (w && x) { w.title = x[0]; w.task = x[1]; w.check = x[2]; w.modelEn = ''; if (w.hints) w.hints = w.hints.map(h => [h[0], '']); }
  });
});
Object.values(A.study || {}).forEach(st => cards(st.teach));
(A.wordSets || []).forEach(s => { s.title = s.ar; });
(A.sessions || []).forEach(s => {
  const x = SES[s.id]; if (!x) return;
  s.title = s.ar; s.goal = x.goal; s.hw = x.hw;
  s.parts.forEach((p, i) => {
    const [title, steps, notes, task] = x.p[i] || [];
    if (title) p.title = title; if (steps) p.steps = steps; if (task) p.task = task;
    if (p.items) p.items = p.items.map((it, k) => [it[0], (notes && notes[k]) || '']);
  });
});
// meanings under a word: only real vocabulary has an Arabic definition; example sentences need none
const words = new Set();
A.units.forEach(u => u.lessons.forEach(l => (l.v || []).forEach(v => words.add(v.split('|')[0]))));
LET.forEach(L => words.add(L.ex));
function gloss(en, ar) {
  if (!en) return '';
  const s = String(en).replace(/<span class="tr">[\s\S]*?<\/span>/g, '');
  if (!hasLatin(s)) return s;
  const n = NOTES[unesc(s)]; if (n) return n;
  if (!words.has(ar)) return '';
  const t = plain(unesc(s)); return hasLatin(t) ? '' : t;
}

/* ---------- buttons, messages and page texts ---------- */
const UI = /*UI*/{};
const UIH = /*UIH*/{};
const P = /*PAT*/[];
function ui(s) {
  const t = s.replace(/\s+/g, ' ').trim();
  if (!LATIN.test(t)) return s;
  const r = one(t);
  return r === t ? s : (/^\s/.test(s) ? ' ' : '') + r + (/\s$/.test(s) ? ' ' : '');
}
function one(t) {
  if (Object.prototype.hasOwnProperty.call(UI, t)) return UI[t];
  for (const [re, f] of P) { const m = t.match(re); if (m) return typeof f === 'string' ? t.replace(re, f) : f(...m); }
  if (t.includes(' · ')) return t.split(' · ').map(one).join(' · ');
  return t;
}
const SKIP = 'script,style,textarea,.live-screen,[data-raw]';
const ATTR = ['aria-label', 'title', 'placeholder'];
function attrs(el) { for (const a of ATTR) { const v = el.getAttribute(a); if (v && LATIN.test(v)) { const r = ui(v); if (r !== v) el.setAttribute(a, r); } } }
function walk(n) {
  if (n.nodeType === 3) { const p = n.parentElement; if (!LATIN.test(n.data) || !p || p.closest(SKIP)) return; const r = ui(n.data); if (r !== n.data) n.data = r; return; }
  if (n.nodeType !== 1 || n.closest(SKIP)) return;
  // whole paragraphs that carry bold words inside
  if (/^(P|DIV|SMALL)$/.test(n.tagName) && n.firstElementChild && n.innerHTML.length < 900) {
    const k = n.innerHTML.replace(/\s+/g, ' ').trim();
    for (const h in UIH) if (h === k) { n.innerHTML = UIH[h]; return; }
  }
  attrs(n);
  for (const c of [...n.childNodes]) walk(c);
}
new MutationObserver(ms => ms.forEach(m => {
  if (m.type === 'childList') m.addedNodes.forEach(walk);
  else if (m.type === 'characterData') walk(m.target);
  else if (m.target.nodeType === 1 && !m.target.closest(SKIP)) attrs(m.target);
})).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
walk(document.body);
const ask0 = window.confirm; window.confirm = m => ask0.call(window, ui(String(m)));
const root = document.documentElement; root.lang = 'ar'; root.dir = 'rtl';
document.title = 'أبجد: تعلّم العربية من الحروف إلى الصف الثاني عشر';
const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap'; document.head.appendChild(f);

window.ABJAD_AR = { plain, html, item, gloss, made, ui, orig: e => from.get(e) || e };
})();
