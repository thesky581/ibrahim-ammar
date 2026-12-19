// Abjad notifications (deployed to Supabase as the abjad-push edge function).
// GET ?key=1  -> the public key the app needs to subscribe.
// POST {test:true} with a signed-in user's token -> one test notification to that user.
// POST (hourly, from pg_cron) -> at 10:00 local time the word of the day; at each student's chosen hour a study reminder if they have not studied today.
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';

const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
const json = (d: unknown, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
const SITE = 'https://ibrahim-ammar.vercel.app/abjad/';

async function keys() {
  let { data } = await sb.from('push_keys').select('public_key, private_key').eq('id', 1).maybeSingle();
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    await sb.from('push_keys').upsert({ id: 1, public_key: k.publicKey, private_key: k.privateKey }, { onConflict: 'id', ignoreDuplicates: true });
    ({ data } = await sb.from('push_keys').select('public_key, private_key').eq('id', 1).single());
  }
  return data!;
}

let WORDS: string[][] | null = null;
async function wordOfDay() {
  if (!WORDS) {
    const src = await (await fetch(SITE + 'data/words.js')).text();
    const ABJAD: { wordSets?: { words: string[][] }[] } = {};
    new Function('ABJAD', src)(ABJAD);
    WORDS = (ABJAD.wordSets || []).flatMap(s => s.words);
  }
  const dayN = Math.floor(Date.now() / 864e5); // same pick as the app's Word of the day card
  return WORDS[(dayN * 37) % WORDS.length];
}

function local(tz: string) {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = (t: string) => f.find(x => x.type === t)!.value;
  return { hour: +g('hour'), day: `${g('year')}-${g('month')}-${g('day')}` };
}

type Sub = { endpoint: string; user_id: string; sub: webpush.PushSubscription; hour: number; tz: string; last_word: string | null; last_study: string | null };
async function send(s: Sub, msg: Record<string, string>) {
  try { await webpush.sendNotification(s.sub, JSON.stringify(msg), { TTL: 3600 }); return 'sent'; }
  catch (e) {
    const code = (e as { statusCode?: number }).statusCode;
    if (code === 404 || code === 410) { await sb.from('push_subs').delete().eq('endpoint', s.endpoint); return 'gone'; }
    console.log('send failed', code || (e as Error).message); return 'failed';
  }
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const k = await keys();
    if (new URL(req.url).searchParams.get('key')) return json({ publicKey: k.public_key });
    webpush.setVapidDetails(SITE, k.public_key, k.private_key);
    const [pic, ar, tr, en] = await wordOfDay();
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};

    if (body.test) {
      const token = (req.headers.get('Authorization') || '').replace('Bearer ', '');
      const { data: u } = await sb.auth.getUser(token);
      if (!u?.user) return json({ error: 'Sign in first.' }, 401);
      const { data: subs } = await sb.from('push_subs').select('*').eq('user_id', u.user.id);
      const out = [];
      for (const s of (subs || []) as Sub[]) out.push(await send(s, { title: `${pic} ${ar}`, body: `${en} (${tr}). Reminders are working.`, tag: 'test', url: './#/words' }));
      return json({ subs: out.length, results: out });
    }

    const { data: subs } = await sb.from('push_subs').select('*');
    const { data: prog } = await sb.from('progress').select('user_id, data');
    const last = Object.fromEntries((prog || []).map(p => [p.user_id, (p.data || {}).last || '']));
    const utcDay = new Date().toISOString().slice(0, 10); // the app saves study days in UTC
    const stats = { subs: 0, word: 0, study: 0, gone: 0 };
    for (const s of (subs || []) as Sub[]) {
      stats.subs++;
      let t; try { t = local(s.tz || 'Asia/Dubai'); } catch { t = local('Asia/Dubai'); }
      if (t.hour === 10 && s.last_word !== t.day) {
        const r = await send(s, { title: `${pic} Word of the day: ${ar}`, body: `${en} (${tr}). Tap to learn more words.`, tag: 'word', url: './#/words' });
        if (r === 'gone') { stats.gone++; continue; }
        await sb.from('push_subs').update({ last_word: t.day }).eq('endpoint', s.endpoint); if (r === 'sent') stats.word++;
      }
      if (t.hour === s.hour && s.last_study !== t.day && last[s.user_id] !== utcDay) {
        const r = await send(s, { title: 'Time for Arabic', body: `Five minutes keeps your streak going. Today's word: ${ar} = ${en}.`, tag: 'study', url: './' });
        if (r === 'gone') { stats.gone++; continue; }
        await sb.from('push_subs').update({ last_study: t.day }).eq('endpoint', s.endpoint); if (r === 'sent') stats.study++;
      }
    }
    return json(stats);
  } catch (e) {
    console.log('error', (e as Error).message);
    return json({ error: (e as Error).message }, 500);
  }
});
