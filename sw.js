const CACHE = 'nursecayman-prep-v10';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png','./content-academia.js?v=20261226b','./content-exams.js?v=20261226b','./enhancement.js?v=20261226b','./content-oet-notes.js?v=20261226b','./content-ielts-long.js?v=20261226b','./content-teacher.js?v=20261226b','./enhancement2.js?v=20261226b','./favicon.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html')))
  );
});
