/* Masar import: reads text a student copies from their university's pages or PDFs.
   - parsePlan: a study plan (courses, credits, prerequisites, requirement groups)
   - parseTranscript: courses already taken and their grades, and the last semester on record
   - parseClassTimes: next semester's class sections and their meeting times
   - pdfText: the text of a PDF, line by line, read in the browser (nothing is uploaded)
   Every reader is forgiving: it keeps what it recognises and reports what it skipped. */
(function (root) {
'use strict';
const M = root.Masar;
const SEASONS = ['Fall', 'Spring', 'Summer'];
const NOT_CODES = new Set(['TOTAL', 'YEAR', 'LEVEL', 'PAGE', 'ROOM', 'SEC', 'SECT', 'SECTION', 'CR', 'CH', 'CRS', 'HRS', 'GPA', 'CGPA', 'TERM', 'FALL', 'SPRING', 'SUMMER', 'AND', 'OR', 'NO', 'NUMBER', 'ID', 'BLDG', 'HALL', 'LAB', 'STUDY', 'PLAN', 'SEMESTER', 'CREDIT', 'CREDITS', 'HOURS', 'TEL', 'FAX', 'BOX', 'PO']);
// letters + number (MIS 220, CS-110, ENGL101, CHEM 101L) or a 5-8 digit number (0401220)
const CODE = /(?<![A-Za-z0-9])([A-Z]{2,6})\s?-?\s?(\d{3,4}[A-Z]?)(?![A-Za-z0-9])|(?<![\d:.\/-])(\d{5,8})(?![\d:.\/])/g;

function codesInLine(line) {
  const out = [];
  CODE.lastIndex = 0;
  let m;
  while ((m = CODE.exec(line))) {
    if (m[1] && NOT_CODES.has(m[1])) continue;
    out.push({ code: m[3] ? m[3] : m[1] + ' ' + m[2], numeric: !!m[3], start: m.index, end: m.index + m[0].length });
  }
  return out;
}
const lines = text => String(text || '').replace(/ /g, ' ').split(/\r?\n/).map(l => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean);
const titleCase = s => (s === s.toUpperCase() && /[A-Z]{3}/.test(s) ? s.toLowerCase().replace(/\b([a-z])/g, c => c.toUpperCase()).replace(/\b(And|Of|In|For|The|To|With|On)\b/g, w => w.toLowerCase()).replace(/\b(Ii|Iii|Iv|It|Uae|Erp|Ai)\b/g, w => w.toUpperCase()) : s);

/* ---------- prerequisites written in everyday words ---------- */
function cleanPrereq(raw) {
  let s = String(raw || '');
  s = s.replace(/\bco-?\s?req(?:uisite)?s?\b[\s\S]*$/i, ' ');                       // co-requisites are not prerequisites
  s = s.replace(/\b(senior)\s+(standing|level|status)\b/ig, ' 90 credits ')
    .replace(/\b(junior)\s+(standing|level|status)\b/ig, ' 60 credits ')
    .replace(/\b(sophomore)\s+(standing|level|status)\b/ig, ' 30 credits ')
    .replace(/(\d{2,3})\s*\+?\s*(?:credit hours?|credits?|cr\.?\s*hrs?\.?|c\.?h\.?|hours|hrs)(?![A-Za-z])/ig, ' $1 credits ');
  const toks = [];
  const re = /(\()|(\))|\b(and)\b|(&|,|;|\+)|\b(or)\b|(\/)|(\d{2,3}) credits|(?<![A-Za-z0-9])([A-Za-z]{2,6})\s?-?\s?(\d{3,4}[A-Za-z]?)(?![A-Za-z0-9])|(?<![\d:.])(\d{5,8})(?![\d:.])/gi;
  let m;
  while ((m = re.exec(s))) {
    if (m[1]) toks.push('(');
    else if (m[2]) toks.push(')');
    else if (m[3] || m[4]) toks.push('and');
    else if (m[5] || m[6]) toks.push('or');
    else if (m[7]) toks.push(m[7] + ' credits');
    else if (m[8]) { if (!NOT_CODES.has(m[8].toUpperCase())) toks.push(m[8].toUpperCase() + ' ' + m[9].toUpperCase()); }
    else if (m[10]) toks.push(m[10]);
  }
  // tidy: no operator at the ends or twice in a row, no empty brackets
  const out = [];
  for (const t of toks) {
    const op = t === 'and' || t === 'or';
    const prev = out[out.length - 1];
    if (op && (!prev || prev === 'and' || prev === 'or' || prev === '(')) { if (prev === 'and' || prev === 'or') out[out.length - 1] = t === 'or' || prev === 'or' ? 'or' : 'and'; continue; }
    if (t === ')' && (prev === '(' || prev === 'and' || prev === 'or')) { while (out.length && (out[out.length - 1] === 'and' || out[out.length - 1] === 'or')) out.pop(); if (out[out.length - 1] === '(') { out.pop(); continue; } }
    out.push(t);
  }
  while (out.length && (out[out.length - 1] === 'and' || out[out.length - 1] === 'or' || out[out.length - 1] === '(')) out.pop();
  let str = out.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
  try { M.parsePrereq(str); } catch (e) {
    str = out.filter(t => t !== '(' && t !== ')' && t !== 'and' && t !== 'or').join(' and ');   // brackets didn't match: keep every course, all required
  }
  return str;
}

/* ---------- a study plan ---------- */
const GROUP_WORDS = /\b(requirements?|electives?|core|major|college|university|general education|compulsory|mandatory|optional|minor|concentration|track|foundation|specialization|specialisation|courses|common|school|department|program(?:me)?|institutional)\b/i;
const TERM_WORDS = /^(?:year|level|semester|term|first|second|third|fourth|fifth|sixth|seventh|eighth|1st|2nd|3rd|4th|summer)\b/i;
const creditsInText = s => { const m = /(\d{1,3})\s*(?:credit hours?|credits?|cr\.?\s*hrs?\.?|c\.?\s?h\.?|hours|hrs)(?![A-Za-z])/i.exec(s); return m ? +m[1] : 0; };

function parsePlan(text) {
  const notes = [], groups = [], courses = [], seen = new Set();
  let cur = null, total = 0, seasonsFound = 0, skipped = 0;
  const groupFor = (name, credits, type) => {
    let g = groups.find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!g) { g = { id: 'g' + groups.length, name, type, credits: 0 }; groups.push(g); }
    if (credits) g.credits = credits;
    return g;
  };
  for (const line of lines(text)) {
    const found = codesInLine(line);
    const first = found[0];
    const lead = first ? line.slice(0, first.start).trim() : line;
    const isCourse = first && /^(?:[-•*·]|\(?\d{1,3}[.)]?)?$/.test(lead);   // a code at the start, maybe after a row number
    if (!isCourse) {
      // a heading, a note or a total
      if (/[A-Za-z]{3}/.test(line) && line.length < 110) {
        const cr = creditsInText(line);
        if (/\btotal\b/i.test(line) && cr >= 60 && cr <= 220 && !GROUP_WORDS.test(line.replace(/total/i, ''))) { total = cr; continue; }
        if (/\btotal\b/i.test(line) && !cr) { const n = +(line.match(/\b(\d{2,3})\b/) || [])[1]; if (n >= 60 && n <= 220) total = n; continue; }
        const choose = /\b(?:choose|select|pick|take)\s+(?:any\s+)?(\d+|one|two|three|four|five|six)\s+(?:courses?|of)\b/i.exec(line);
        const nWords = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
        if (TERM_WORDS.test(line) && !GROUP_WORDS.test(line)) continue;          // "Year 2, Semester 1": not a requirement group
        if (GROUP_WORDS.test(line) && !/^(?:course|code|title|prerequisite|cr)/i.test(line)) {
          const name = line.replace(/\(.*?\)/g, '').replace(/\d+\s*(?:credit hours?|credits?|cr\.?\s*hrs?\.?|c\.?\s?h\.?|hours|hrs)/ig, '').replace(/[:\-–|]+\s*$/, '').replace(/\s+/g, ' ').trim();
          if (name.length < 3) continue;
          const lower = line.toLowerCase();
          const type = /\bfree\b/.test(lower) ? 'free' : /elective|optional|choose|select/.test(lower) ? 'pick' : 'all';
          cur = groupFor(titleCase(name), cr, type);
          if (choose) { cur.type = cur.type === 'free' ? 'free' : 'pick'; cur.credits = cur.credits || (nWords[choose[1].toLowerCase()] || +choose[1]) * 3; }
        } else if (choose && cur) {
          cur.type = cur.type === 'free' ? 'free' : 'pick';
          cur.credits = cr || (nWords[choose[1].toLowerCase()] || +choose[1]) * 3;
        }
      }
      continue;
    }
    const code = M.normCode(first.code);
    if (seen.has(code)) continue;                       // the same course listed again, e.g. in a semester-by-semester table
    // after the code: title words, credits, maybe lecture/lab hours, then prerequisites
    const rest = line.slice(first.end).replace(/^\s*[|:\-–]\s*/, '');
    const toks = rest.split(/\s*\|\s*|\s+/).filter(Boolean);
    const title = []; let cr = 0, i = 0;
    for (; i < toks.length; i++) {
      const t = toks[i];
      if (/^\d{1,2}(?:\.0)?$/.test(t) && +t <= 12) { cr = +t; i++; break; }
      if (codesInLine(t + ' ' + (toks[i + 1] || '')).some(c => c.start === 0) && title.length) break;   // prerequisites started with no credits column
      if (/^(?:none|nil|n\/a|-+|—|–)$/i.test(t) && title.length) break;
      title.push(t);
    }
    while (i < toks.length && /^\d{1,2}(?:\.0)?$/.test(toks[i]) && +toks[i] <= 12) i++;    // lecture and lab hours
    let preText = toks.slice(i).join(' ');
    // if credits came after the prerequisites ("... MIS 101 3"), they were swallowed by the title loop; look again
    if (!cr) { const m = /(?:^|\s)(\d{1,2})(?:\.0)?\s*$/.exec(rest); if (m && +m[1] <= 12) cr = +m[1]; }
    const offered = SEASONS.filter(s => new RegExp('\\b' + s + (s === 'Fall' ? '|\\bautumn' : '') + '\\b', 'i').test(preText + ' ' + title.join(' ')));
    if (offered.length) seasonsFound++;
    let name = title.join(' ').replace(/\b(fall|autumn|spring|summer)\b.*$/i, '').replace(/[\s|,;:\-–]+$/, '').trim();
    preText = preText.replace(/\b(fall|autumn|spring|summer)\b/ig, ' ');
    if (!name || /^\d+$/.test(name)) { skipped++; name = code; }
    if (!cur) cur = groupFor('Courses', 0, 'all');
    seen.add(code);
    courses.push({ code, name: titleCase(name), cr: cr || 3, group: cur.id, pre: cleanPrereq(preText), offered: offered.length ? offered : SEASONS.slice() });
  }
  // groups with no courses only make sense as free electives
  const used = new Set(courses.map(c => c.group));
  const kept = groups.filter(g => used.has(g.id) || (g.type === 'free' && g.credits) || (g.type === 'pick' && g.credits));
  for (const g of kept) if (!used.has(g.id) && g.type === 'pick') g.type = 'free';
  for (const g of kept) {
    if (g.type === 'pick' && !g.credits) {
      const pool = courses.filter(c => c.group === g.id).reduce((s, c) => s + c.cr, 0);
      g.credits = Math.max(3, Math.round(pool / 6) * 3);
      notes.push(`The plan didn't say how many credits to choose from "${g.name}", so Masar guessed ${g.credits}. Fix it below if it's wrong.`);
    }
    if (g.type === 'all') delete g.credits;
  }
  const sumGroups = kept.reduce((s, g) => s + (g.type === 'all' ? courses.filter(c => c.group === g.id).reduce((a, c) => a + c.cr, 0) : g.credits), 0);
  if (seasonsFound < courses.length / 2 && courses.length) notes.push("The plan doesn't say which semesters each course is taught, so Masar assumes every semester, summer included, for the courses that don't say. Untick any that are wrong.");
  if (total && total > sumGroups) notes.push(`The plan says ${total} credits in total, but its groups add up to ${sumGroups}. Add the missing group, often free electives.`);
  if (skipped) notes.push(`${skipped} course${skipped > 1 ? 's have' : ' has'} no name in the text, so ${skipped > 1 ? 'they show' : 'it shows'} the code instead.`);
  return { name: 'My study plan', totalCredits: total || sumGroups, groups: kept, courses, notes };
}

/* ---------- semesters written in many ways ---------- */
// "Fall 2026", "Spring Semester 2027", "2026/2027 Fall", "Fall 2026-2027", "First Semester 2026/2027"
function termIn(line) {
  const season = w => { w = w.toLowerCase(); return /fall|autumn|first|1st/.test(w) ? 'Fall' : /spring|second|2nd/.test(w) ? 'Spring' : /summer|third|3rd/.test(w) ? 'Summer' : null; };
  const year = (y1, y2, s) => { y1 = +y1; if (!y2) return y1; let b = +y2; if (b < 100) b += Math.floor(y1 / 100) * 100; return s === 'Fall' ? y1 : b; };
  let m = /\b(fall|autumn|spring|summer|(?:first|second|third|1st|2nd|3rd)\s+semester)\b[^\d\n]{0,14}((?:19|20)\d\d)(?:\s*[\/-]\s*(\d{2,4}))?/i.exec(line);
  if (m) { const s = season(m[1]); return { season: s, year: year(m[2], m[3], s) }; }
  m = /\b((?:19|20)\d\d)(?:\s*[\/-]\s*(\d{2,4}))?\s*[-,:]?\s*(fall|autumn|spring|summer|(?:first|second|third|1st|2nd|3rd)\s+semester)\b/i.exec(line);
  if (m) { const s = season(m[3]); return { season: s, year: year(m[1], m[2], s) }; }
  return null;
}
const termRank = t => t.year * 3 + ['Spring', 'Summer', 'Fall'].indexOf(t.season);

/* ---------- a transcript, or just a list of courses taken ---------- */
const GRADE_TOKEN = /^(A\+|A-|A|B\+|B-|B|C\+|C-|C|D\+|D-|D|F|FA|FW|WF|W|WP|WD|I|IP|P|NP|TR|T|S|U|NC|CR|PASS|FAIL)$/;
const GRADE_MAP = { 'A+': 'A', 'D-': 'D', FA: 'F', FW: 'F', WF: 'F', NP: 'F', U: 'F', FAIL: 'F', TR: 'P', T: 'P', CR: 'P', S: 'P', PASS: 'P' };
const SKIP = new Set(['W', 'WP', 'WD', 'I', 'NC']);

function parseTranscript(text, prog) {
  const rows = [];
  let term = null, termsSeen = 0, latest = null;
  for (const line of lines(text)) {
    const t = termIn(line);
    if (t) { termsSeen++; if (!latest || termRank(t) > termRank(latest)) latest = t; }
    const found = codesInLine(line).filter(c => !c.numeric || prog.courses.has(c.code));   // a bare number counts only if it is in the plan
    if (!found.length) { if (t) term = t; continue; }
    const lineTerm = t || term;
    if (found.length > 1 && !/\b(A|B|C|D)[+-]?\s*$|\bF\s*$|\bIP\b|progress/i.test(line)) {
      // a list such as "MIS 101, MIS 210, CS 110": all passed
      for (const f of found) rows.push({ code: M.normCode(f.code), grade: lineTerm ? null : 'P', term: lineTerm, cr: 0 });
      continue;
    }
    const f = found.find(c => prog.courses.has(M.normCode(c.code))) || found[0];
    const after = line.slice(f.end).split(/[\s|,;]+/).filter(Boolean);
    let grade = null;
    if (/\b(in progress|registered|enrolled|current|ongoing|not graded|not yet graded)\b/i.test(line)) grade = 'IP';
    else for (let i = after.length - 1; i >= 0; i--) {
      const g = after[i].toUpperCase().replace(/[()*]/g, '');
      if (!GRADE_TOKEN.test(g)) continue;
      // a grade follows the credits ("3 B+"), a dash, or ends the line; "Programming I" is a title, not an Incomplete
      const prev = after[i - 1], last = after.slice(i + 1).every(x => /^[\d.]+$/.test(x));
      const afterNumber = prev != null && /^[\d.]+$/.test(prev);
      const ambiguous = /^(I|T|S|U|P|W|CR)$/.test(g);
      if (afterNumber || (!ambiguous && last && (prev == null || /^[-–:|]$/.test(prev) || !/^[A-Za-z]{2,}$/.test(prev) || i === after.length - 1))) { grade = g; break; }
    }
    const crTok = after.find(x => /^\d(?:\.0+)?$/.test(x) && +x >= 1 && +x <= 6);
    const name = after.filter(x => /^[A-Za-z&]{2,}$/.test(x) && !GRADE_TOKEN.test(x.toUpperCase())).join(' ');
    rows.push({ code: M.normCode(f.code), grade, term: lineTerm, cr: crTok ? +crTok : 0, name });
  }
  const grades = {}, outside = new Map(), skipped = [];
  for (const r of rows) {
    let g = r.grade;
    if (g == null) g = r.term && latest && termRank(r.term) === termRank(latest) ? 'IP' : 'P';   // no grade yet in the newest semester: still in progress
    g = GRADE_MAP[g] || g;
    if (SKIP.has(g)) { skipped.push(r.code); continue; }
    if (prog.courses.has(r.code)) {
      // retakes: a pass stands even if an older attempt was an F; the newest attempt wins otherwise
      if (grades[r.code] && grades[r.code] !== 'F' && g === 'F') continue;
      grades[r.code] = g;
    } else {
      const prev = outside.get(r.code);
      if (prev && prev.grade !== 'F' && g === 'F') continue;
      outside.set(r.code, { code: r.code, name: titleCase(r.name || ''), cr: r.cr || (prev && prev.cr) || 3, grade: g });
    }
  }
  const start = latest ? M.termAt(latest, 1) : null;
  return { grades, outside: [...outside.values()], skipped, latest, start: start && { season: start.season, year: start.year }, termsSeen };
}


/* ---------- what's left, in the student's own words ----------
   "I took everything except the internship, marketing, project management and quality management,
    and one elective other than data analytics and DSS"
   Courses are found by code, by name ("project management" finds "IT Project Management"),
   or by initials ("DSS" finds "Decision Support Systems"). */
const STOP = new Set(['the', 'a', 'an', 'my', 'of', 'in', 'for', 'to', 'and', 'with', 'on', 'i', 'course', 'courses', 'class', 'classes', 'subject', 'subjects', 'introduction', 'intro', 'principles', 'fundamentals', 'basics']);
const NUM = { one: 1, a: 1, an: 1, single: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const words = s => String(s).toLowerCase().replace(/[^a-z0-9& ]+/g, ' ').split(/\s+/).filter(Boolean);
const stem = w => w.replace(/(ies)$/, 'y').replace(/(?<=[a-z]{3})s$/, '');
const sameWord = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a)));

function findCourse(phrase, prog, prefer) {
  const code = codesInLine(phrase.toUpperCase())[0];
  if (code && prog.courses.has(M.normCode(code.code))) return { code: M.normCode(code.code), sure: true };
  const ws = words(phrase).map(stem).filter(w => !STOP.has(w));
  if (!ws.length) return null;
  let best = null;
  for (const c of prog.courses.values()) {
    const nw = words(c.name).map(stem);
    const key = nw.filter(w => !STOP.has(w));
    const initials = key.map(w => w[0]).join('');
    let score = 0;
    if (ws.length === 1 && ws[0].length >= 2 && ws[0].length <= 5 && ws[0] === initials) score = 3;      // DSS, ERP, TQM
    else if (ws.every(w => nw.some(n => sameWord(w, n)))) score = 2 + ws.length / Math.max(1, key.length);   // every word found in the name
    if (!score) continue;
    if (prefer && prefer(c)) score += 0.01;
    if (!best || score > best.score) best = { code: c.code, score, sure: true };
    else if (score === best.score) best.tie = (best.tie || [best.code]).concat(c.code);
  }
  return best;
}

function parseLeft(text, prog) {
  let t = ' ' + String(text || '').replace(/[\u2018\u2019]/g, "'").replace(/\b(i|we)'(ve|m|d|ll)\b/gi, '$1 $2').replace(/\s+/g, ' ') + ' ';
  const out = { left: [], taken: [], electives: [], unmatched: [], ties: [], said: null, mode: null };
  const said = /\b(?:only\s+)?(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:courses?\s+|classes\s+|subjects\s+)?(?:are\s+)?(?:left|remaining|remain)\b/i.exec(t);
  if (said) { out.said = NUM[said[1].toLowerCase()] || +said[1]; t = t.replace(said[0], ' , '); }
  // "one elective other than X and Y", "two free electives", "an elective besides X"
  const elecRe = /\b(\d+|one|a|an|two|three|four|five|six|single)\s+(more\s+)?(free\s+|major\s+|university\s+|college\s+)?electives?(?:\s+courses?)?(?:\s+(?:other than|besides|apart from|except(?: for)?|not|aside from)\s+((?:(?!\b(?:and (?:the|my|also)|plus)\b)[^.;])+?))?(?=\s*(?:[.;]|$|,\s*(?:and\s+)?(?:the|my|plus)\b|\band (?:the|my|also)\b))/ig;
  let m;
  while ((m = elecRe.exec(t))) {
    const n = NUM[m[1].toLowerCase()] || +m[1];
    const kind = (m[3] || '').trim().toLowerCase();
    const notList = (m[4] || '').split(/\s*(?:,|\band\b|&|\/|\bor\b)\s*/).map(x => x.trim()).filter(Boolean);
    out.electives.push({ n, free: kind === 'free', not: notList });
  }
  t = t.replace(elecRe, ' , ');
  out.mode = /\b(left|remaining|except|apart from|other than|but|still need|need to take|didn'?t take|did not take|haven'?t taken|have not taken|missing|to go)\b/i.test(t) || /\b(all|everything)\b/i.test(t) ? 'left' : 'took';
  // what remains is a list of courses
  const body = t.replace(/\b(i|ve|m|i have|have|took|taken|take|passed|finished|completed|done|all of them|all|everything|every course|except(?: for)?|apart from|other than|but|only|left|remaining|still|need to|need|didn'?t|did not|haven'?t|have not|missing|to go|are|is|courses?|classes|subjects|the rest|plus|also)\b/gi, ' , ');
  const parts = body.split(/\s*(?:,|;|\.|\band\b|&|\+|\/|\n)\s*/).map(x => x.trim()).filter(x => x && words(x).some(w => !STOP.has(w)));
  for (const ph of parts) {
    const f = findCourse(ph, prog);
    if (!f) out.unmatched.push(ph);
    else { (out.mode === 'left' ? out.left : out.taken).push(f.code); if (f.tie) out.ties.push({ phrase: ph, codes: f.tie }); }
  }
  out.left = [...new Set(out.left)]; out.taken = [...new Set(out.taken)];
  return out;
}

// turn what was understood into a student record: grades, elective picks and credits done in each group
function studentFromLeft(r, prog, start) {
  const grades = {}, picks = {}, groupDone = {}, notes = [];
  const leftSet = new Set(r.left);
  const groupsOf = code => prog.courses.get(code).group;
  const pickGroups = prog.groups.filter(g => g.type === 'pick'), freeGroups = prog.groups.filter(g => g.type === 'free');
  // electives: which group each "N electives other than ..." talks about
  const elecFor = new Map();
  for (const e of r.electives) {
    let g = null;
    const notCodes = e.not.map(n => { const f = findCourse(n, prog, c => prog.groups.find(x => x.id === c.group).type === 'pick'); if (!f) r.unmatched.push(n); return f && f.code; }).filter(Boolean);
    if (e.free) g = freeGroups[0];
    else if (notCodes.length) g = prog.groups.find(x => x.id === groupsOf(notCodes[0]));
    if (!g) g = pickGroups.slice().sort((a, b) => b.credits - a.credits)[0] || freeGroups[0];
    if (!g) { notes.push(`Your study plan has no elective group, so "${e.n} elective${e.n > 1 ? 's' : ''}" was left out.`); continue; }
    const cur = elecFor.get(g.id) || { n: 0, not: [] };
    cur.n += e.n; cur.not.push(...notCodes);
    elecFor.set(g.id, cur);
  }
  if (r.mode === 'took') {
    for (const k of r.taken) grades[k] = 'P';
  } else {
    for (const g of prog.groups) {
      if (g.type === 'all') { for (const k of g.courses) if (!leftSet.has(k)) grades[k] = 'P'; continue; }
      const e = elecFor.get(g.id);
      const namedLeft = g.courses.filter(k => leftSet.has(k));
      for (const k of namedLeft) picks[k] = true;
      for (const k of e ? e.not : []) grades[k] = 'P';
      const doneNamed = (e ? e.not : []).reduce((s, k) => s + prog.courses.get(k).cr, 0);
      const avg = g.courses.length ? Math.round(g.courses.reduce((s, k) => s + prog.courses.get(k).cr, 0) / g.courses.length) : 3;
      const leftCr = namedLeft.reduce((s, k) => s + prog.courses.get(k).cr, 0) + (e ? e.n * avg : 0);
      const unnamed = Math.max(0, g.credits - leftCr - doneNamed);
      if (unnamed) groupDone[g.id] = unnamed;
      if (doneNamed + leftCr > g.credits && e) notes.push(`"${g.name}" needs ${g.credits} credits, but the electives you named and the ones left add up to ${doneNamed + leftCr}. Masar plans what the study plan asks for.`);
    }
  }
  return { start, grades, picks, groupDone, outside: [], notes };
}

/* ---------- next semester's class times ---------- */
const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_WORD = /^(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)(?:day|nesday|sday|rsday|urday)?\.?$/i;
const DAY_WORD_IX = { mon: 0, tue: 1, tues: 1, wed: 2, thu: 3, thur: 3, thurs: 3, fri: 4, sat: 5, sun: 6 };
const COMPACT = { M: 0, T: 1, Tu: 1, TU: 1, W: 2, R: 3, Th: 3, TH: 3, F: 4, S: 5, Sa: 5, SA: 5, U: 6, Su: 6, SU: 6 };
function daysOf(tok) {
  tok = tok.replace(/[.,]$/, '');
  const parts = tok.split(/[\/,&]/).filter(Boolean);
  if (parts.length > 1) { const all = parts.map(daysOf); return all.every(Boolean) ? [].concat(...all) : null; }
  const w = DAY_WORD.exec(tok);
  if (w) return [DAY_WORD_IX[w[1].toLowerCase()]];
  if (!/^[MTWRFSU][MTWRFSUhua]{0,9}$/.test(tok)) return null;
  const out = [];
  const re = /Th|TH|Tu|TU|Su|SU|Sa|SA|M|T|W|R|F|S|U/gy;
  let m, at = 0;
  while ((m = re.exec(tok))) { out.push(COMPACT[m[0]]); at = re.lastIndex; }
  return at === tok.length && out.length ? out : null;
}
const TIME = /(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?\s*(?:-|–|—|to)\s*(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?/ig;
function minutes(h, m, ap, other) {
  h = +h; m = +(m || 0);
  const a = ap ? ap[0].toLowerCase() : null;
  if (a === 'p' && h < 12) h += 12;
  else if (a === 'a' && h === 12) h = 0;
  else if (!a && !other && h >= 1 && h <= 7) h += 12;    // "2:00" with no am/pm is an afternoon class
  return h * 60 + m;
}
function parseClassTimes(text) {
  const sections = [], problems = [];
  let last = null;
  for (const line of lines(text)) {
    const found = codesInLine(line);
    const meetings = [];
    TIME.lastIndex = 0;
    const times = [];
    let m;
    while ((m = TIME.exec(line))) {
      if (!m[2] && !m[5]) continue;                         // "1-3" alone is not a time range
      let s = minutes(m[1], m[2], m[3], null), e = minutes(m[4], m[5], m[6], null);
      if (m[6] && !m[3]) { const s2 = minutes(m[1], m[2], m[6], null); if (s2 < e && e - s2 <= 300) s = s2; }   // "10:00-11:15 AM"
      if (e <= s && e + 720 > s) e += 720;
      if (e > s && e - s <= 360) times.push({ s, e, start: m.index, end: m.index + m[0].length });
    }
    times.forEach((t, ti) => {
      // the days right before the time, or right after it
      const before = line.slice(ti ? times[ti - 1].end : 0, t.start).split(/\s+|\|/).filter(Boolean);
      let days = [];
      for (let i = before.length - 1; i >= 0; i--) { const d = daysOf(before[i]); if (d) days = d.concat(days); else if (days.length || !/^[-–:,|]$/.test(before[i])) { if (days.length) break; if (before.length - i > 2) break; } }
      if (!days.length) {
        const after = line.slice(t.end, times[ti + 1] ? times[ti + 1].start : undefined).split(/\s+|\|/).filter(Boolean);
        for (const tok of after) { const d = daysOf(tok); if (d) days.push(...d); else if (days.length) break; else if (!/^[-–:,|]$/.test(tok)) break; }
      }
      for (const d of [...new Set(days)]) meetings.push({ d, s: t.s, e: t.e });
    });
    const code = found.length && (!times.length || found[0].start < times[0].start) ? M.normCode(found[0].code) : null;
    if (!code) {
      if (meetings.length && last) last.meetings.push(...meetings);        // a lab or a second meeting on its own line
      else if (times.length && !meetings.length) problems.push(`No days found in "${line.slice(0, 60)}"`);
      continue;
    }
    let sec = (/\b(?:sec(?:tion)?\.?|grp|group)\s*#?\s*([A-Za-z]?\d{1,3}[A-Za-z]?)\b/i.exec(line) || [])[1];
    if (!sec) {
      const after = line.slice(found[0].end, times.length ? times[0].start : undefined).split(/\s+|\|/).filter(Boolean);
      const t = after.find((x, i) => /^0*\d{1,3}[A-Z]?$/.test(x) && !(i > 0 && /^\d{1,2}$/.test(x) && +x <= 6 && after.slice(i + 1).some(y => /^0*\d{1,3}$/.test(y))));
      if (t) sec = t;
    }
    sec = sec ? sec.replace(/^0+(?=\d)/, '') : null;
    const name = line.slice(found[0].end, times.length ? times[0].start : undefined).split(/\s+|\|/).filter(x => /^[A-Za-z&]{2,}$/.test(x) && !daysOf(x) && !/^(sec|section|grp|group|lecture|lab|lec|tut|room|online)$/i.test(x)).join(' ');
    let s = sections.find(x => x.code === code && sec && x.id === sec);
    if (!s) {
      s = { code, id: sec || String(sections.filter(x => x.code === code).length + 1), meetings: [], name: titleCase(name) };
      sections.push(s);
    }
    s.meetings.push(...meetings);
    if (!meetings.length && !/online|tba|arranged|asynchronous/i.test(line)) problems.push(`No class time found for ${code}${sec ? ' section ' + sec : ''}`);
    last = s;
  }
  // a section listed twice under the same id: merge, drop repeated meetings
  for (const s of sections) s.meetings = s.meetings.filter((m, i, a) => a.findIndex(x => x.d === m.d && x.s === m.s && x.e === m.e) === i);
  return { sections, problems };
}
const hhmm = t => { const h = Math.floor(t / 60), m = t % 60; return (h % 12 || 12) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' am' : ' pm'); };

/* ---------- PDFs: text, line by line, read with pdf.js on this device ---------- */
let pdfjs = null;
async function pdfText(file) {
  if (!pdfjs) {
    pdfjs = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
  }
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const out = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const items = (await (await doc.getPage(p)).getTextContent()).items.filter(i => i.str && i.str.trim());
    // group pieces of text into rows by their height on the page, then read each row left to right
    const rows = [];
    for (const it of items) {
      const y = it.transform[5], x = it.transform[4], h = Math.abs(it.transform[3]) || 10;
      let r = rows.find(r => Math.abs(r.y - y) < h * 0.5);
      if (!r) { r = { y, parts: [] }; rows.push(r); }
      r.parts.push({ x, s: it.str, w: it.width || 0 });
    }
    rows.sort((a, b) => b.y - a.y);
    for (const r of rows) {
      r.parts.sort((a, b) => a.x - b.x);
      let line = '', end = null;
      for (const q of r.parts) { line += (end != null && q.x - end > 12 ? ' | ' : end != null && q.x - end > 1 ? ' ' : '') + q.s; end = q.x + q.w; }
      out.push(line.trim());
    }
  }
  return out.join('\n');
}

root.MasarImport = { parsePlan, parseTranscript, parseLeft, studentFromLeft, findCourse, parseClassTimes, cleanPrereq, termIn, codesInLine, daysOf, pdfText, hhmm, DAY_NAMES };
})(typeof window !== 'undefined' ? window : globalThis);
