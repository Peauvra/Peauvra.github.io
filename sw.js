const CACHE = 'peauvra-v11';
const ASSETS = [
  './',
  './index.html',
  './app.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

// РџСЂРё СѓСЃС‚Р°РЅРѕРІРєРµ РєСЌС€РёСЂСѓРµРј РѕСЃРЅРѕРІРЅС‹Рµ С„Р°Р№Р»С‹
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

// РћС„Р»Р°Р№РЅ-СЃС‚СЂР°С‚РµРіРёСЏ: СЃРµС‚СЊ -> РєСЌС€ (С„РѕР»Р»Р±СЌРє РЅР° РєСЌС€)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
  );
});