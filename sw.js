// Service minimal pour que Chrome propose « Installer ».
// Il ne garde rien en mémoire : tout passe directement à Google.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
