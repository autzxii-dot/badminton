// Minimal service worker: makes the page installable. It caches nothing,
// so the app is always the latest deployed version.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
