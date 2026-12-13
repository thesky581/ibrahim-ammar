/* Expiry Keeper: the page. Logic lives in keeper.js. */
(function () {
'use strict';
const K = window.Keeper, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const KEY = 'expiry.v1';
const LEVEL = { overdue: 'Expired', now: 'Start now', soon: 'Coming up', fine: 'Fine' };
const today = () => K.todayLocal();

/* ---------- state ---------- */
function exampleDocs() {
  const t = today(), d = n => K.addDays(t, n);
  return [
    { person: 'Me', type: 'eid', expires: d(12) },
    { person: 'Me', type: 'visa', expires: d(20) },
    { person: 'Me', type: 'passport', expires: d(130) },
    { person: 'Me', type: 'mulkiya', expires: d(45) },
    { person: 'Me', type: 'carins', expires: d(38), note: 'Policy with the old insurer: compare prices first' },
    { person: 'Sara', type: 'licence', expires: d(-5) },
    { person: 'Sara', type: 'passport', expires: d(520) },
    { person: 'Omar', type: 'health', expires: d(210) },
    { person: 'Home', type: 'tenancy', expires: d(130) }
  ].map(K.clean);
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || !Array.isArray(S.docs)) S = { docs: exampleDocs(), example: true, view: 'date', filter: null };
S.docs = S.docs.map(K.clean).filter(Boolean);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: still works until the tab closes */ } };
let editing = null, renewing = null;

const nameOf = d => d.type === 'other' && d.label ? d.label : K.typeOf(d.type).name;
const lowerName = d => d.type === 'eid' ? nameOf(d) : nameOf(d)[0].toLowerCase() + nameOf(d).slice(1);
const possessive = K.owner;

/* ---------- drawing ---------- */
function renderNext() {
  const t = today(), list = K.sortDocs(S.docs, t);
  if (!list.length) { $('next').innerHTML = `<p class="next-label">Next up</p><p class="next-main">Nothing added yet.</p><p class="next-sub">Add your first document on the right, and the most urgent one will show here.</p>`; $('next').className = 'next'; return; }
  const { doc, st } = list[0];
  const who = possessive(doc.person), what = lowerName(doc);
  const main = st.level === 'overdue' ? `${who} ${what} expired ${K.inWords(st.left)}.` : `${who} ${what} expires ${K.inWords(st.left)}.`;
  const sub = st.level === 'overdue' ? 'Renew it as soon as you can. Fines can start once a document has expired.'
    : st.level === 'now' ? `It's time to start: ${K.longDate(doc.expires)} is close.`
    : st.level === 'soon' ? `Start renewing on ${K.longDate(st.startOn)}.`
    : `Nothing needs renewing until ${K.longDate(st.startOn)}.`;
  $('next').className = 'next lvl-' + st.level;
  $('next').innerHTML = `<p class="next-label">Next up</p><p class="next-main">${esc(main)}</p><p class="next-sub">${esc(sub)}</p>`;
}
function renderCounts() {
  const c = K.summary(S.docs, today());
  $('counts').innerHTML = Object.keys(LEVEL).map(k => `<button class="count lvl-${k}" data-filter="${k}" aria-pressed="${S.filter === k}"><b>${c[k]}</b><span>${LEVEL[k]}</span></button>`).join('');
  $('counts').querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { S.filter = S.filter === b.dataset.filter ? null : b.dataset.filter; save(); renderCounts(); renderList(); });
}
function card({ doc, st }) {
  const t = K.typeOf(doc.type);
  const when = st.level === 'overdue' ? `Expired ${K.inWords(st.left)}` : `Expires ${K.inWords(st.left)}`;
  const startLine = st.level === 'overdue' ? 'Renew now' : st.level === 'now' ? `Time to start: the reminder was ${K.longDate(st.startOn)}` : `Start renewing on ${K.longDate(st.startOn)}`;
  const needs = t.needs.length ? `<details class="needs"${doc.done.length ? ' open' : ''}><summary>What you'll need (${doc.done.filter(i => i < t.needs.length).length} of ${t.needs.length} ready)</summary>
    <ul>${t.needs.map((n, i) => `<li><label><input type="checkbox" data-need="${doc.id}|${i}"${doc.done.includes(i) ? ' checked' : ''}> ${esc(n)}</label></li>`).join('')}</ul>
    ${t.where ? `<p class="where"><b>Where:</b> ${esc(t.where)}</p>` : ''}${t.tip ? `<p class="tip">${esc(t.tip)}</p>` : ''}</details>` : '';
  const actions = renewing === doc.id
    ? `<form class="renew" data-renew="${doc.id}"><label>New expiry date <input type="date" required value="${K.addMonths(doc.expires, 12)}"></label><button class="btn sm">Save</button><button class="btn ghost sm" type="button" data-act="cancel">Cancel</button><span class="renew-hint">Use the date printed on the new document.</span></form>`
    : `<div class="actions"><button class="btn sm" data-act="renewed" data-id="${doc.id}">I renewed it</button><button class="link" data-act="edit" data-id="${doc.id}">Edit</button><button class="link" data-act="delete" data-id="${doc.id}">Delete</button></div>`;
  return `<article class="doc lvl-${st.level}" id="doc-${esc(doc.id)}">
    <div class="doc-top"><div><span class="pill">${LEVEL[st.level]}</span><h3>${esc(nameOf(doc))}</h3><p class="who">${esc(doc.person)}</p></div>
      <div class="when"><b>${esc(when)}</b><span>${esc(K.longDate(doc.expires))}</span></div></div>
    <p class="start">${esc(startLine)}</p>${doc.note ? `<p class="note">${esc(doc.note)}</p>` : ''}${needs}${actions}</article>`;
}
function renderList() {
  const t = today();
  let rows = K.sortDocs(S.docs, t);
  if (S.filter) rows = rows.filter(r => r.st.level === S.filter);
  $('byDate').setAttribute('aria-pressed', S.view !== 'person'); $('byPerson').setAttribute('aria-pressed', S.view === 'person');
  const warns = K.links(S.docs, t);
  $('warnings').innerHTML = warns.map(w => `<p class="warn">${esc(w.text)}</p>`).join('');
  if (!S.docs.length) { $('list').innerHTML = `<p class="empty">No documents yet. Start with the one you worry about most, like an Emirates ID or a visa.</p>`; }
  else if (!rows.length) { $('list').innerHTML = `<p class="empty">Nothing in "${LEVEL[S.filter]}". <button class="link" id="showAll">Show everything</button></p>`; $('showAll').onclick = () => { S.filter = null; save(); renderCounts(); renderList(); }; }
  else if (S.view === 'person') {
    const people = [...new Set(rows.map(r => r.doc.person))];
    $('list').innerHTML = people.map(p => `<h3 class="person">${esc(p)}</h3>` + rows.filter(r => r.doc.person === p).map(card).join('')).join('');
  } else $('list').innerHTML = rows.map(card).join('');
  wireList();
}
function renderPeople() { $('people').innerHTML = [...new Set(S.docs.map(d => d.person))].map(p => `<option value="${esc(p)}">`).join(''); }
function renderAll() { renderNext(); renderCounts(); renderList(); renderPeople(); $('example').hidden = !S.example; }

/* ---------- list actions ---------- */
function wireList() {
  $('list').querySelectorAll('[data-need]').forEach(cb => cb.onchange = () => {
    const [id, i] = cb.dataset.need.split('|'), d = S.docs.find(x => x.id === id); if (!d) return;
    d.done = cb.checked ? [...new Set(d.done.concat(+i))] : d.done.filter(n => n !== +i);
    save(); const sum = cb.closest('details').querySelector('summary'); const n = K.typeOf(d.type).needs.length;
    sum.textContent = `What you'll need (${d.done.filter(x => x < n).length} of ${n} ready)`;
  });
  $('list').querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
    const id = b.dataset.id, d = S.docs.find(x => x.id === id);
    if (b.dataset.act === 'renewed') { renewing = id; renderList(); const inp = document.querySelector(`[data-renew="${CSS.escape(id)}"] input`); if (inp) inp.focus(); }
    else if (b.dataset.act === 'cancel') { renewing = null; renderList(); }
    else if (b.dataset.act === 'edit') startEdit(d);
    else if (b.dataset.act === 'delete' && confirm(`Delete ${possessive(d.person) === 'Your' ? 'your' : possessive(d.person)} ${lowerName(d)}? This can't be undone.`)) { S.docs = S.docs.filter(x => x.id !== id); S.example = S.example && S.docs.length > 0; save(); renderAll(); }
  });
  $('list').querySelectorAll('[data-renew]').forEach(f => f.onsubmit = e => {
    e.preventDefault();
    const d = S.docs.find(x => x.id === f.dataset.renew), v = f.querySelector('input').value;
    if (!d || !K.isDate(v)) return;
    if (K.daysBetween(today(), v) <= 0) { alert('The new expiry date should be in the future.'); return; }
    d.expires = v; d.done = []; renewing = null; save(); renderAll();
    flash(d.id);
  });
}
function flash(id) { const el = document.getElementById('doc-' + id); if (el) { el.classList.add('flash'); el.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setTimeout(() => el.classList.remove('flash'), 1600); } }

/* ---------- the form ---------- */
$('fType').innerHTML = K.TYPES.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('');
const syncType = () => { $('fLabelWrap').hidden = $('fType').value !== 'other'; if (!editing || $('fRemind').dataset.auto === '1') { $('fRemind').value = K.typeOf($('fType').value).remind; $('fRemind').dataset.auto = '1'; } };
$('fType').onchange = syncType;
$('fRemind').oninput = () => { $('fRemind').dataset.auto = '0'; };
function resetForm() {
  editing = null; $('addForm').reset(); $('fType').value = 'eid'; $('fRemind').dataset.auto = '1'; syncType();
  $('fSave').textContent = 'Add'; $('fCancel').hidden = true; $('addTitle').textContent = 'Add a document'; $('formMsg').textContent = '';
}
function startEdit(d) {
  editing = d.id; $('fPerson').value = d.person; $('fType').value = d.type; $('fLabel').value = d.label; $('fDate').value = d.expires;
  $('fRemind').value = d.remind != null ? d.remind : K.typeOf(d.type).remind; $('fRemind').dataset.auto = d.remind == null ? '1' : '0'; $('fNote').value = d.note;
  $('fLabelWrap').hidden = d.type !== 'other'; $('fSave').textContent = 'Save changes'; $('fCancel').hidden = false; $('addTitle').textContent = 'Edit document'; $('formMsg').textContent = '';
  $('addForm').scrollIntoView({ block: 'center' }); $('fPerson').focus();
}
$('fCancel').onclick = resetForm;
$('addForm').onsubmit = e => {
  e.preventDefault();
  const person = $('fPerson').value.trim(), date = $('fDate').value, type = $('fType').value;
  if (!person) { $('formMsg').textContent = 'Write whose document it is, for example "Me" or a name.'; $('fPerson').focus(); return; }
  if (!K.isDate(date)) { $('formMsg').textContent = 'Choose the expiry date printed on the document.'; $('fDate').focus(); return; }
  if (type === 'other' && !$('fLabel').value.trim()) { $('formMsg').textContent = 'Write what the document is.'; $('fLabel').focus(); return; }
  const auto = $('fRemind').dataset.auto === '1';
  const doc = K.clean({ id: editing || undefined, person, type, label: $('fLabel').value, expires: date, remind: auto ? null : $('fRemind').value, note: $('fNote').value,
    done: editing ? (S.docs.find(x => x.id === editing) || {}).done : [] });
  if (editing) S.docs = S.docs.map(x => x.id === editing ? doc : x); else S.docs.push(doc);
  if (S.filter && K.status(doc, today()).level !== S.filter) S.filter = null;
  save(); resetForm(); renderAll(); flash(doc.id);
};
$('startEmpty').onclick = () => { if (S.docs.length && !confirm('Remove the made-up examples?')) return; S = { docs: [], example: false, view: S.view, filter: null }; save(); resetForm(); renderAll(); $('fPerson').focus(); };
$('jumpAdd').onclick = () => { $('addForm').scrollIntoView({ block: 'center' }); $('fPerson').focus(); };
$('byDate').onclick = () => { S.view = 'date'; save(); renderList(); };
$('byPerson').onclick = () => { S.view = 'person'; save(); renderList(); };

/* ---------- files ---------- */
function download(name, type, text) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
$('dlIcs').onclick = () => {
  if (!S.docs.length) { alert('Add a document first.'); return; }
  download('renewals.ics', 'text/calendar;charset=utf-8', K.toICS(S.docs));
};
$('dlBackup').onclick = () => {
  download(`expiry-keeper-backup-${today()}.json`, 'application/json', JSON.stringify({ app: 'Expiry Keeper', saved: today(), documents: S.docs }, null, 2));
  $('bkMsg').textContent = `Saved ${S.docs.length} document${S.docs.length === 1 ? '' : 's'}.`;
};
$('restore').onchange = () => {
  const f = $('restore').files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const { docs, skipped } = K.fromBackup(String(rd.result));
      if (S.docs.length && !S.example && !confirm(`Replace your ${S.docs.length} documents with the ${docs.length} in this backup?`)) return;
      S.docs = docs; S.example = false; S.filter = null; save(); resetForm(); renderAll();
      $('bkMsg').textContent = `Restored ${docs.length} document${docs.length === 1 ? '' : 's'}${skipped ? `; ${skipped} broken entr${skipped === 1 ? 'y was' : 'ies were'} skipped` : ''}.`;
    } catch (e) { $('bkMsg').textContent = e.message; }
    $('restore').value = '';
  };
  rd.readAsText(f);
};

// a tab left open overnight moves to the new day
let shown = today();
setInterval(() => { if (today() !== shown) { shown = today(); renderAll(); } }, 60000);

resetForm(); save(); renderAll();
})();
