// Sends Abjad's notifications. Runs every hour from GitHub Actions (abjad-push.yml).
// Each student picks a reminder hour. At that hour, a reminder goes out if they have not studied today.
// At 10:00 their time, everyone gets the word of the day with its meaning.
import webpush from 'web-push';
import fs from 'node:fs';
import vm from 'node:vm';

const { SUPABASE_SERVICE_KEY, VAPID_PRIVATE } = process.env;
const ctx = { ABJAD: {} };
vm.runInNewContext(fs.readFileSync('abjad/data/config.js', 'utf8') + fs.readFileSync('abjad/data/words.js', 'utf8'), ctx);
const SUPABASE_URL = ctx.ABJAD.cloud.url;
if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY || !VAPID_PRIVATE) { console.log('Notifications are not set up yet: secrets missing.'); process.exit(0); }
webpush.setVapidDetails('https://ibrahim-ammar.vercel.app/abjad/', ctx.ABJAD.cloud.vapid, VAPID_PRIVATE);

// same choice as the app's "Word of the day" card
const words = ctx.ABJAD.wordSets.flatMap(s => s.words);
const dayN = Math.floor(Date.now() / 864e5);
const [pic, ar, tr, en] = words[(dayN * 37) % words.length];

const api = (path, opt = {}) => fetch(`${SUPABASE_URL}/rest/v1/${path}`, { ...opt, headers: { apikey: SUPABASE_SERVICE_KEY, ...(SUPABASE_SERVICE_KEY.startsWith('sb_') ? {} : { Authorization: `Bearer ${SUPABASE_SERVICE_KEY}` }), 'Content-Type': 'application/json', ...(opt.headers || {}) } });
const subs = await (await api('push_subs?select=endpoint,user_id,sub,hour,tz')).json();
const prog = await (await api('progress?select=user_id,data')).json();
const last = Object.fromEntries(prog.map(p => [p.user_id, (p.data || {}).last || '']));

const local = tz => { const f = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()); const g = t => f.find(x => x.type === t).value; return { hour: +g('hour'), day: `${g('year')}-${g('month')}-${g('day')}` }; };
let sent = 0, gone = 0;
for (const s of subs) {
  let t; try { t = local(s.tz || 'Asia/Dubai'); } catch { t = local('Asia/Dubai'); }
  let msg = null;
  if (t.hour === 10) msg = { title: `${pic} Word of the day: ${ar}`, body: `${en} (${tr}). Tap to learn more words.`, tag: 'word', url: './#/words' };
  else if (t.hour === s.hour && last[s.user_id] !== t.day) msg = { title: 'Time for Arabic', body: `Five minutes keeps your streak going. Today's word: ${ar} = ${en}.`, tag: 'study', url: './' };
  if (!msg) continue;
  try { await webpush.sendNotification(s.sub, JSON.stringify(msg), { TTL: 3600 }); sent++; }
  catch (e) { if (e.statusCode === 404 || e.statusCode === 410) { await api(`push_subs?endpoint=eq.${encodeURIComponent(s.endpoint)}`, { method: 'DELETE' }); gone++; } else console.log('Send failed:', e.statusCode || e.message); }
}
console.log(`Subscriptions: ${subs.length}. Sent: ${sent}. Removed old: ${gone}.`);
