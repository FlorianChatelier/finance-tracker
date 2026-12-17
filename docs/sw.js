/* Boussole : hors ligne. Page en réseau d'abord, fichiers compilés en cache d'abord. */
const C = 'boussole-v3';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), put = res => { const c = res.clone(); caches.open(C).then(x => x.put(r, c)); return res; };
  if (u.origin === location.origin && (r.mode === 'navigate' || u.pathname.endsWith('.html'))) e.respondWith(fetch(r).then(put).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html'))));
  else if (u.origin === location.origin) e.respondWith(caches.match(r).then(m => m || fetch(r).then(put)));
});
