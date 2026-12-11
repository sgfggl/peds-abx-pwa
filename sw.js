const CACHE_NAME = 'peds-abx-pwa-v1.2.2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './css/styles.css',
  './js/app.js',
  './js/calculators.js',
  './js/storage.js',
  './js/data/index.js',
  './js/data/penicillins.js',
  './js/data/cephalosporins.js',
  './js/data/carbapenems-other.js',
  './js/data/macrolides-gram-pos.js',
  './js/data/antifungals-antivirals.js',
  './js/data/pathogens.js',
  './js/data/pathogens-bacteria-ext.js',
  './js/data/pathogens-special-viral.js',
  './js/data/clinical-tools.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkRes;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
