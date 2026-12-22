/* Abjad service worker: keeps the course working offline, and shows study reminders.
   Pages, code and lesson data: fresh from the network when online, the saved copy when offline.
   Sound clips: saved the first time they play (or when a unit is saved), then played from the phone. */
const SHELL = 'abjad-shell-v1', AUDIO = 'abjad-audio-v1', EXT = 'abjad-ext-v1';
const CORE = ['./', 'index.html', 'app.js', 'app.css', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png',
  'ornament.svg', 'ornament-rose.svg', 'pattern-gold.svg', 'pattern-rose.svg', 'audio/index.json', 'audio/units.json',
  'data/config.js', 'data/letters.js', 'data/readings.js', 'data/sessions.js', 'data/words.js', 'data/listening.js', 'data/ar.js',
  ...['01', '02', '03', '04', '05', '06', '06b', '06c', '07', '07b', '08', '08b', '09', '09b', '10', '12', '11']
    .flatMap(n => ['data/u' + n + '.js', 'data/study-u' + n + '.js'])];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('abjad-') && ![SHELL, AUDIO, EXT].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
    if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) { e.respondWith(audioFirst(req)); return; }
    e.respondWith(networkFirst(req));
    return;
  }
  // fonts and the sign-in library: use the saved copy, refresh it in the background
  if (/fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(url.hostname)) e.respondWith(savedThenRefresh(req));
});

async function networkFirst(req) {
  const c = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(stripQuery(req), res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(stripQuery(req)) || (req.mode === 'navigate' ? await c.match('index.html') : null);
    if (hit) return hit;
    throw err;
  }
}
async function audioFirst(req) {
  const c = await caches.open(AUDIO);
  const hit = await c.match(req.url);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) c.put(req.url, res.clone());
  return res;
}
async function savedThenRefresh(req) {
  const c = await caches.open(EXT);
  const hit = await c.match(req);
  const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}
const stripQuery = req => { const u = new URL(req.url); u.search = ''; return u.href.endsWith('/') ? u.href + 'index.html' : u.href; };

/* save a list of sound clips for offline use; the page sends {type:'save', ids:[...]} and gets progress back */
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type !== 'save' || !Array.isArray(d.ids)) return;
  const port = e.ports && e.ports[0];
  e.waitUntil((async () => {
    const c = await caches.open(AUDIO);
    let done = 0, failed = 0;
    const base = new URL('audio/', self.registration.scope).href;
    const queue = d.ids.slice();
    const worker = async () => {
      while (queue.length) {
        const id = queue.shift(), u = base + id + '.mp3';
        try { if (!(await c.match(u))) { const r = await fetch(u); if (r.ok) await c.put(u, r); else failed++; } } catch (err) { failed++; }
        done++;
        if (port && done % 20 === 0) port.postMessage({ done, total: d.ids.length });
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    if (port) port.postMessage({ done, total: d.ids.length, failed, end: true });
  })());
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Abjad', {
    body: d.body || 'Five minutes of Arabic today?',
    icon: 'icon-512.png', badge: 'icon-180.png', tag: d.tag || 'abjad', data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data && e.notification.data.url || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(self.registration.scope)) { c.navigate(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
