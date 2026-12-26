
const CACHE_NAME = 'arcade-leandro-v21';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.jpg',
  './kombate_argento.html',
  './LEEME.txt',
  './torre_michis-v5 (2).html',
  './maradona.png',
  './messi.png',
  './nomequemes.png',
  './viale.png',
  './samid.png',
  './moria.png',
  './susana.png',
  './enpedo.png',
  './boletero.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(url))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
