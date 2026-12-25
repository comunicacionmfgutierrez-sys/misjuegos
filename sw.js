const CACHE_NAME = 'arcade-leandro-v2';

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
  './gatitos_en_apuros_1_1_con_salto_gigante.html',
  './La Batalla del Sabor - Cañoncitos de Membrillo.html'
];

// 1. Guarda los juegos en la memoria del celular
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// 2. Borra la versión vieja (v1) cuando ya se guardó la nueva (v2)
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

// 3. Cuando se abre un juego, lo carga desde la memoria (anda sin internet)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
