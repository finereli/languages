// Bump VERSION to drop every cached file on the next visit.
const VERSION = "hayde-v2";
const SHELL = ["/", "/manifest.webmanifest", "/favicon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function save(request, res) {
  if (res.ok) {
    const copy = res.clone();
    caches.open(VERSION).then((cache) => cache.put(request, copy));
  }
  return res;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;
  // API calls are always live (TTS audio is cached client-side in IndexedDB).
  if (url.pathname.startsWith("/api/")) return;

  // Build output has a hash in its name, so a cached copy is never stale.
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((res) => save(request, res))));
    return;
  }

  // Everything else - the page, the manifest, icons - keeps its name across
  // deploys, so go to the network first and use the cache only offline.
  const key = request.mode === "navigate" ? "/" : request;
  event.respondWith(
    fetch(request)
      .then((res) => save(key, res))
      .catch(() => caches.match(key))
  );
});
