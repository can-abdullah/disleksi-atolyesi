const CACHE_NAME = 'disleksi-ogretmen-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './ortak/style.css',
  './ortak/engine.js'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  const event_clean = caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('disleksi-ogretmen-') && k !== CACHE_NAME).map((k) => caches.delete(k))));
  e.waitUntil(event_clean);
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((c) => c || fetch(e.request)));
});
