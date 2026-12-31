/* Travosia PWA V1 — service worker : cache des visuels pour un chargement rapide. */
var CACHE = 'travosia-v3';
var ASSETS = [
  "./",
  "index.html",
  "app.html",
  "manifest-app.webmanifest",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "asset-02.png",
  "asset-03.jpg",
  "asset-04.jpg",
  "asset-05.jpg",
  "asset-06.jpg",
  "asset-07.jpg",
  "asset-08.jpg",
  "asset-09.jpg",
  "asset-10.jpg",
  "asset-11.jpg",
  "asset-12.jpg",
  "asset-13.jpg",
  "asset-14.jpg",
  "asset-15.jpg"
];
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      });
    })
  );
});
