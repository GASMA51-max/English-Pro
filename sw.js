const CACHE_NAME = 'english-pro-v1';

// Instalación del Service Worker
self.addEventListener('install', (event) => {
  console.log('Service Worker: Instalado');
});

// Activación
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activo');
});

// Responder a peticiones (necesario para PWA)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});