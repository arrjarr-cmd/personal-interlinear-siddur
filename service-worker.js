const CACHE_NAME = "personal-siddur-v14";
const APP_SHELL = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./icons/siddur-mark.svg",
  "./content/tefillin-guide-v1.0.html",
  "./content/shacharit/service-map.html",
  "./content/shacharit/learning-sunday-shacharit.html",
  "./content/shacharit/davening-builder.html",
  "./content/shacharit/davening-builder.css?v=4",
  "./content/shacharit/davening-builder.js?v=4",
  "./content/shacharit/opening.html",
  "./content/shacharit/interlinear.html",
  "./content/shacharit/amidah.html",
  "./content/shacharit/tachanun-sunday.html",
  "./content/shacharit/ashrei-uva-letzion.html",
  "./content/shacharit/song-of-day-sunday.html",
  "./content/shacharit/kaveh-aleinu.html",
  "./content/shacharit/word-glosses.js?v=20261214d",
  "./content/post-prayer/six-remembrances.html",
  "./content/post-prayer/daily-tehillim.html",
  "./reader-enhancements.js",
  "./reader-enhancements.js?v=20261212d"
];

self.addEventListener("install", event => {
  event.waitUntil(Promise.all([
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)),
    self.skipWaiting()
  ]));
});

self.addEventListener("activate", event => {
  event.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith("personal-siddur-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    )),
    self.clients.claim()
  ]));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return await caches.match(request) ||
          await caches.match("./offline.html") ||
          await caches.match("./index.html");
      }
    })());
    return;
  }

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      throw error;
    }
  })());
});
