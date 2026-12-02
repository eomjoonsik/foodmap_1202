const scope = self.registration.scope;
const cacheName = 'songdo-map-v14-' + new URL(scope).pathname;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const url = new URL(event.request.url);
    const isHome = [scope, scope + 'index.html'].includes(url.origin + url.pathname);
    if (isHome && event.request.mode === 'navigate') {
      try {
        const fresh = await fetch(event.request);
        if (fresh.ok) return fresh;
      } catch {}
    }
    const cached = await cache.match(isHome ? scope + 'index.html' : event.request);
    return cached || fetch(event.request);
  })());
});
