const CACHE_NAME = 'avr-fuse-calc-v1';
const FILES = [
  '/AVR_Fuse_Calculator_Geo/',
  '/AVR_Fuse_Calculator_Geo/index.html',
  '/AVR_Fuse_Calculator_Geo/manifest.json'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(FILES);
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});
