/* Expiry Keeper: the logic, with no page code, so tests.html can check it.
   Dates are plain "YYYY-MM-DD" strings, counted in whole days with UTC so a time zone or
   daylight-saving change can never shift a date by one. */
(function (root) {
'use strict';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// The kinds of document, with when to start and what is usually needed.
// General guidance only: the page tells people to check the official service.
const TYPES = [
  { id: 'eid', name: 'Emirates ID', remind: 30, needs: ['Your current Emirates ID', 'Passport with a valid residence visa', 'A recent passport photo'], where: 'ICP app or website, or a typing centre' },
  { id: 'visa', name: 'Residence visa', remind: 60, needs: ['Passport valid for at least 6 more months', 'Medical fitness test', 'Valid health insurance', "Your sponsor's documents (employer, family or property)"], where: 'Your employer, or ICP / GDRFA for family visas' },
  { id: 'passport', name: 'Passport', remind: 180, needs: ['Your current passport', 'Recent passport photos', "Your embassy's application form"], where: "Your country's embassy or consulate", tip: 'Many countries only let you in with 6 months left on your passport, so renew early.' },
  { id: 'licence', name: 'Driving licence', remind: 30, needs: ['Your current licence', 'Emirates ID', 'Eye test'], where: 'Your emirate\'s police or transport app' },
  { id: 'mulkiya', name: 'Car registration', remind: 30, needs: ['Valid car insurance', 'Passed vehicle inspection', 'All traffic fines paid'], where: 'Your emirate\'s police or transport app', tip: 'Renew the car insurance first: registration needs it.' },
  { id: 'carins', name: 'Car insurance', remind: 30, needs: ['Registration card (mulkiya)', 'Driving licence', 'Quotes from two or three insurers to compare'], where: 'Your insurer or a comparison site' },
  { id: 'health', name: 'Health insurance', remind: 30, needs: ['Emirates ID', 'Current policy number'], where: 'Your employer or insurer' },
  { id: 'tenancy', name: 'Tenancy contract', remind: 90, needs: ['Notice to your landlord, as your contract says', 'Emirates ID and passport copies', 'Cheques or payment plan'], where: 'Ejari (Dubai) or Tawtheeq (Abu Dhabi)', tip: 'Contracts often ask for notice 60 to 90 days ahead if you want to change terms or leave.' },
  { id: 'trade', name: 'Trade licence', remind: 45, needs: ['Current licence', 'Tenancy contract for the business', 'Partner and owner documents'], where: 'Your economic department or free zone' },
  { id: 'other', name: 'Something else', remind: 30, needs: [], where: '' }
];
const typeOf = id => TYPES.find(t => t.id === id) || TYPES[TYPES.length - 1];

/* ---------- dates ---------- */
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && (() => { const [y, m, d] = s.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d; })();
const dayNo = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const fromDayNo = n => new Date(n * 864e5).toISOString().slice(0, 10);
const daysBetween = (from, to) => dayNo(to) - dayNo(from);
const addDays = (s, n) => fromDayNo(dayNo(s) + n);
// 31 Jan + 1 month = 28/29 Feb, not 3 March; 29 Feb + 1 year = 28 Feb
function addMonths(s, n) {
  const [y, m, d] = s.split('-').map(Number);
  const t = (m - 1) + n, Y = y + Math.floor(t / 12), M = ((t % 12) + 12) % 12;
  const last = new Date(Date.UTC(Y, M + 1, 0)).getUTCDate();
  return `${Y}-${String(M + 1).padStart(2, '0')}-${String(Math.min(d, last)).padStart(2, '0')}`;
}
const todayLocal = (now = new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const longDate = s => { const [y, m, d] = s.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };

// "in 3 days", "today", "5 days ago", "in 2 months", "in 1 year and 2 months"
function inWords(days) {
  if (days === 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days === -1) return 'yesterday';
  const a = Math.abs(days);
  let txt;
  if (a < 45) txt = `${a} days`;
  else if (a < 365) { const mo = Math.round(a / 30.44); txt = `${mo} month${mo > 1 ? 's' : ''}`; }
  else { const all = Math.round(a / 30.44), y = Math.floor(all / 12), mo = all % 12; txt = `${y} year${y > 1 ? 's' : ''}` + (mo ? ` and ${mo} month${mo > 1 ? 's' : ''}` : ''); }
  return days > 0 ? `in ${txt}` : `${txt} ago`;
}

/* ---------- status ---------- */
// overdue: past the date; now: inside its reminder window (time to start); soon: within twice the window; fine: later
function status(doc, today) {
  const left = daysBetween(today, doc.expires);
  const remind = doc.remind != null ? doc.remind : typeOf(doc.type).remind;
  let level = 'fine';
  if (left < 0) level = 'overdue';
  else if (left <= remind) level = 'now';
  else if (left <= remind * 2) level = 'soon';
  return { left, remind, level, startOn: addDays(doc.expires, -remind) };
}
const ORDER = { overdue: 0, now: 1, soon: 2, fine: 3 };
function sortDocs(docs, today) {
  return docs.map(d => ({ doc: d, st: status(d, today) })).sort((a, b) => ORDER[a.st.level] - ORDER[b.st.level] || a.st.left - b.st.left || a.doc.person.localeCompare(b.doc.person));
}
function summary(docs, today) {
  const s = { overdue: 0, now: 0, soon: 0, fine: 0 };
  for (const d of docs) s[status(d, today).level]++;
  return s;
}
// "Your" for Me/I, else "Sara's" / "James'"
const owner = p => /^(me|i|myself)$/i.test(p.trim()) ? 'Your' : p + (/s$/i.test(p) ? "'" : "'s");
// warnings that come from two documents together
function links(docs, today) {
  const out = [];
  for (const reg of docs.filter(d => d.type === 'mulkiya')) {
    const ins = docs.filter(d => d.type === 'carins' && d.person === reg.person);
    for (const i of ins) if (dayNo(i.expires) < dayNo(reg.expires) && daysBetween(today, i.expires) >= 0)
      out.push({ ids: [reg.id, i.id], text: `${owner(reg.person)} car insurance ends ${inWords(daysBetween(today, i.expires))}, before the car registration does. Registration can't be renewed without valid insurance.` });
  }
  for (const v of docs.filter(d => d.type === 'visa')) {
    for (const p of docs.filter(d => d.type === 'passport' && d.person === v.person))
      if (daysBetween(v.expires, p.expires) < 183)
        out.push({ ids: [v.id, p.id], text: `${owner(v.person)} passport has less than 6 months left when the visa is due for renewal. Renew the passport first.` });
    for (const e of docs.filter(d => d.type === 'eid' && d.person === v.person))
      if (Math.abs(daysBetween(v.expires, e.expires)) > 31)
        out.push({ ids: [v.id, e.id], text: `${owner(v.person)} Emirates ID and visa end on different dates. They are usually renewed together, so check whether one can wait for the other.` });
  }
  return out;
}

/* ---------- calendar file (.ics), read by iPhone, Android, Outlook and Google Calendar ---------- */
const icsEscape = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// lines longer than 75 bytes are folded: CRLF then a space (RFC 5545 3.1)
function fold(line) {
  const enc = new TextEncoder(); const out = []; let cur = '', bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}
const compact = s => s.replace(/-/g, '');
function toICS(docs, { now = new Date() } = {}) {
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Expiry Keeper//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Renewals'];
  for (const d of docs) {
    const t = typeOf(d.type), name = d.type === 'other' && d.label ? d.label : t.name, remind = d.remind != null ? d.remind : t.remind;
    const desc = [`${name} for ${d.person} expires on ${longDate(d.expires)}.`, t.needs.length ? 'Usually needed: ' + t.needs.join('; ') + '.' : '', t.where ? 'Where: ' + t.where + '.' : '', d.note ? 'Note: ' + d.note : ''].filter(Boolean).join('\n');
    L.push('BEGIN:VEVENT', `UID:${d.id}@expiry-keeper`, `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(d.expires)}`, `DTEND;VALUE=DATE:${compact(addDays(d.expires, 1))}`,
      `SUMMARY:${icsEscape(`${name} expires (${d.person})`)}`, `DESCRIPTION:${icsEscape(desc)}`, 'TRANSP:TRANSPARENT');
    for (const before of [...new Set([remind, 7])].filter(n => n > 0).sort((a, b) => b - a))
      L.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEscape(`${name} for ${d.person} expires in ${before} days`)}`, `TRIGGER:-P${before}D`, 'END:VALARM');
    L.push('END:VEVENT');
  }
  L.push('END:VCALENDAR');
  return L.map(fold).join('\r\n') + '\r\n';
}

/* ---------- saving ---------- */
let seq = 0;
const newId = () => Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 6);
function clean(d) {
  if (!d || typeof d !== 'object') return null;
  const person = String(d.person || '').slice(0, 40).trim(), expires = String(d.expires || '');
  if (!person || !isDate(expires)) return null;
  const type = TYPES.some(t => t.id === d.type) ? d.type : 'other';
  const remind = d.remind === '' || d.remind == null ? null : Math.max(0, Math.min(365, Math.round(+d.remind) || 0));
  return { id: String(d.id || newId()), person, type, label: String(d.label || '').slice(0, 60).trim(), expires, remind, note: String(d.note || '').slice(0, 300).trim(), done: Array.isArray(d.done) ? d.done.map(Number).filter(n => n >= 0 && n < 20) : [] };
}
function fromBackup(text) {
  let data;
  try { data = JSON.parse(text); } catch (e) { throw new Error('This file is not an Expiry Keeper backup.'); }
  const list = Array.isArray(data) ? data : data && Array.isArray(data.documents) ? data.documents : null;
  if (!list) throw new Error('This file is not an Expiry Keeper backup.');
  const docs = list.map(clean).filter(Boolean);
  return { docs, skipped: list.length - docs.length };
}

root.Keeper = { owner, TYPES, typeOf, isDate, daysBetween, addDays, addMonths, todayLocal, longDate, inWords, status, sortDocs, summary, links, toICS, fold, icsEscape, clean, fromBackup, newId };
})(typeof window !== 'undefined' ? window : globalThis);
