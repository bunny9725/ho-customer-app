// The app that was here has moved. This removes the old offline copy from devices that opened it.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ho-kitchen-")).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
));
