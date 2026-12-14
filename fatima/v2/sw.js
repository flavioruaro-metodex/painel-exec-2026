// MEX-FATIMA v2.0 - service worker: rede primeiro, cache como reserva, UMA entrada por pagina (porta de entrada e paineis)
const C = 'mex-fatima-v2';
const ASSETS = ['./', 'index.html', 'operacao.html', 'semanal.html', 'executivo.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.indexOf('versao.json') !== -1) return;
  const u = new URL(e.request.url); u.search = ''; u.hash = '';
  const k = u.pathname.endsWith('/') ? new Request(u.href + 'index.html') : new Request(u.href);
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(k, cp)); } return r; })
    .catch(() => caches.match(k).then(m => m || caches.match('./index.html'))));
});
