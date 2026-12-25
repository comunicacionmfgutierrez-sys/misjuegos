const CACHE_NAME = 'arcade-leandro-v2';

// Lista de archivos que se van a guardar en el celular para jugar sin internet
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.jpg',
  './CAT RUSH ROLO.html',
  './SUPER LEANDRO BROS.html',
  './VINOS CON ARTEMIS.html',
  './artemis-ii-mision-sistema-solar.html',
  './gatos-al-voley-8bit-v4 (1).html',
  './gatos_pirados_playa.html',
  './mortal-katbat-detallado_3 (1).html',
  './purr-fect-eras-1a1.html',
  './resident_michi_v4 (1).html',
  './tetris_de_michis_continuos (3).html',
  './ARTEMIS II-MISIÓN SISTEMA SOLAR.html',
  './AVENTURA FELINA.html',
  './gatito_sobre_hielo_camino_a_milano_cortina_2026.html',
  './LOS MICHIS-VIDA 16BITS.html',
  './MICHI CRUSH SAGA.html',
  './CATS GP.html',
  './volver_al_michi_futuro.html',
  './gatitos_en_apuros_1_1_con_salto_gigante.html'
];

// 1. Al instalar la app, descarga y guarda todo en caché
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Usa Promise.allSettled para que si un juego falla, igual se guarden los demás
      return Promise.allSettled(
        ASSETS.map((url) => cache.add(url).catch(() => {}))
      );
    })
  );
  self.skipWaiting();
});

// 2. Limpia versiones viejas del caché cuando actualices la app
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// 3. Cuando abrís un juego, busca primero en la memoria (offline) y si no está, en internet
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        return caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
      });
    })
  );
});
