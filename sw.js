const VERSION = 'v4';
const CACHE = `eshghe-abadi-${VERSION}`;
const FONT_CACHE = `eshghe-abadi-fonts-${VERSION}`;

const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './config.js',
  './online.js',
  './manifest.webmanifest',
  './assets/icons/icon.svg',
  './vibe_images/eshghe-abadi-app-icon_1797822503610_9acef71d.png',
  './assets/sara.png',
  './assets/negar.png',
  './assets/amir.png',
  './assets/leila.png',
  './assets/maryam.png',
  './assets/parsa.png',
  './assets/kian.png',
  './assets/arash.png',
  './assets/aria.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== CACHE && k !== FONT_CACHE && k.startsWith('eshghe-abadi-'))
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch {
    return (await cache.match(request)) || (await cache.match('./index.html'));
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
    return res;
  }).catch(() => null);
  if (cached) {
    network.catch(() => {});
    return cached;
  }
  const fresh = await network;
  if (fresh) return fresh;
  return new Response('', { status: 504, statusText: 'Offline' });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {
    e.respondWith(networkFirst(req));
    return;
  }
  if (url.origin === self.location.origin) {
    e.respondWith(staleWhileRevalidate(req, CACHE));
    return;
  }
  if (/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req, FONT_CACHE));
    return;
  }
  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(staleWhileRevalidate(req, CACHE));
  }
});
