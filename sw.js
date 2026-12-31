const CACHE_NAME = 'apexcanvas-v11';
const ASSETS = ['./', './index.html', './pricing.html', './terms.html', './privacy.html', './refunds.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  // Static icons & CDN libraries: cache-first for blazing fast speed
  if (url.includes('icon-') || url.includes('cdn.jsdelivr.net') || url.includes('cdnjs.cloudflare.com') || url.includes('unpkg.com') || url.includes('cdn.tailwindcss.com')) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request).then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
          return res;
        });
      })
    );
    return;
  }
  // HTML/app shell: network-first so updates always land cleanly
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
