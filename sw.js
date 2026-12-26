// Generado por pwa/service-worker.ts al hacer el build. No editar.
const CACHE = "no-response-b5526936970f";
const PREFIX = "no-response-";
const ASSETS = ["./","./assets/GameDesk-BfAe4cwn.js","./assets/en-41e949251e81.bin","./assets/es-46bfa4962cab.bin","./assets/index-CiJlJ4Gu.js","./assets/keys-79bf4ebd4bb6.bin","./assets/rules-d3e014655a2c.bin","./assets/style-Cdg1C64V.css","./index.html","./manifest.webmanifest","./no-response/meta/icon-192.png","./no-response/meta/icon-32.png","./no-response/meta/icon-512.png","./no-response/meta/icon-maskable-512.png","./no-response/sprites/LICENSE-abdell-gba.txt","./no-response/sprites/bg-act1.png","./no-response/sprites/bg-act2.png","./no-response/sprites/bg-act3.png","./no-response/sprites/bg-act4.png","./no-response/sprites/char-hero-back.png","./no-response/sprites/char-hero.png","./no-response/sprites/char-iris.png","./no-response/sprites/char-nora.png","./no-response/sprites/char-recruiter.png","./no-response/sprites/char-sara.png","./no-response/sprites/icons.png","./no-response/sprites/orig-ats-screen.png","./no-response/sprites/orig-bots.png","./no-response/sprites/orig-boxes.png","./no-response/sprites/orig-card.png","./no-response/sprites/orig-daily-board.png","./no-response/sprites/orig-db-core.png","./no-response/sprites/orig-mail.png","./no-response/sprites/orig-minibot.png","./no-response/sprites/orig-papers.png","./no-response/sprites/orig-portal.png","./no-response/sprites/orig-skyline.png","./no-response/sprites/orig-tie.png"];
const BUNDLES = new Set(ASSETS.filter(path => path.startsWith('./assets/'))
  .map(path => new URL(path, self.location.href).pathname));

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      // Only install writes the offline shell. A navigation can be a manifest or a different build.
      fetch(request)
        .catch(() => caches.match('./', { cacheName: CACHE }).then((hit) => hit || caches.match('./index.html', { cacheName: CACHE }))),
    );
    return;
  }

  event.respondWith(
    // Precache and module requests can differ in Origin. Only our hashed build files
    // have identical bytes regardless of request headers.
    caches.match(request, { cacheName: CACHE, ignoreSearch: true, ignoreVary: BUNDLES.has(url.pathname) }).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});
