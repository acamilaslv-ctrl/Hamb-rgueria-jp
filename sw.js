const CACHE = 'jp-burger-v1';
const ASSETS = ['./index.html', './manifest.json', './icon-192.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

// Receber notificação push do pedido
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(
    self.registration.showNotification(data.title || '🍔 Novo Pedido!', {
      body: data.body || 'Um novo pedido chegou na Hamburgueria JP!',
      icon: './icon-192.svg',
      badge: './icon-192.svg',
      vibrate: [200, 100, 200, 100, 200],
      requireInteraction: true,
      tag: 'pedido-' + Date.now(),
      data: data
    })
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./index.html'));
});
