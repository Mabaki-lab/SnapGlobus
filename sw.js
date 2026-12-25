// Service Worker: speichert den App-Code, damit die App auch offline startet.
// Deine Fotos/Videos liegen NICHT hier, sondern in der lokalen Datenbank.
// Bei jeder Änderung am App-Code die Versionsnummer erhöhen!
const CACHE = 'snap-globus-v2';
const FILES = [
  './', 'index.html', 'style.css', 'manifest.webmanifest',
  'js/app.js', 'js/db.js', 'js/zip.js', 'js/thumbs.js', 'js/cluster.js', 'js/demo.js',
  'vendor/globe.gl.min.js', 'vendor/earth-blue-marble.jpg',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)),
  );
});
