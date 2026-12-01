/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

const CACHE_NAME = 'bikupe-v5';
const ARCHIVOS_BASE = [
  './',
  './index.html',
  './bik.css',
  './manifest.json',
  './datos.json',
  './consumo.json',
  './tablon.json',
  './icon-192.png',
  './icon-512.png',
  './KumbhSans-VariableFont_YOPQ,wght.ttf'
];

// Instalación: guarda los archivos principales, datos y fuente en caché
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ARCHIVOS_BASE);
    })
  );
  self.skipWaiting();
});

// Activación: elimina cachés de versiones anteriores y toma el control
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Peticiones: intenta responder desde la red, actualiza caché y, si falla, tira de caché
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((respuestaRed) => {
        if (respuestaRed && respuestaRed.status === 200 && respuestaRed.type === 'basic') {
          const copia = respuestaRed.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copia));
        }
        return respuestaRed;
      })
      .catch(() => caches.match(event.request))
  );
});
