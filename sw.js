// Fino a gennaio 2027 qui c'era il service worker dell'editor. Questo lo sostituisce e si rimuove,
// altrimenti chi ha già aperto il sito continuerebbe a ricevere l'editor dalla radice.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  // Solo la cache della radice: quelle di editor/ e vai/ hanno un altro nome.
  event.waitUntil(
    caches.delete(`workbox-precache-v2-${self.registration.scope}`).then(() => self.registration.unregister()),
  );
});
