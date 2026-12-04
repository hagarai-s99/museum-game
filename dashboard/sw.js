// Kill switch for the retired v6 task board.
// Installs, clears the old board's caches (alt board caches are left alone),
// unregisters itself and reloads any open clients so they land on the tombstone.
self.addEventListener('install', (e) => {
  e.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (!k.startsWith('monjez-alt-')) await caches.delete(k);
    }
    await self.registration.unregister();
    await self.clients.claim();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach((c) => c.navigate(c.url));
  })());
});

// No interception: everything goes to the network.
self.addEventListener('fetch', () => {});
