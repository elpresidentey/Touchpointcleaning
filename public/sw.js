/* Touchpoint PWA service worker */
const SHELL_CACHE = "touchpoint-shell-v8";
const RUNTIME_CACHE = "touchpoint-runtime-v8";

/*
 * Only static, non-HTML files are precached. Pages are never cached: a cached
 * page points at build-specific script files that disappear on the next
 * deploy, which leaves a page that looks fine but has no working buttons.
 */
const APP_SHELL = [
  "/offline.html",
  "/logo.png",
  "/logo-mark.png",
  "/images/hero-cleaning.webp",
  "/images/hero-pest.webp",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

// Don't leave the user on a blank screen when the network stalls.
const NAVIGATION_TIMEOUT_MS = 12000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== SHELL_CACHE && key !== RUNTIME_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Let Next.js handle its RSC/prefetch requests directly.
  if (url.searchParams.has("_rsc")) return;

  // Never cache the admin area or API responses.
  if (url.pathname.startsWith("/admin") || url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), NAVIGATION_TIMEOUT_MS);

        try {
          return await fetch(request, { signal: controller.signal });
        } catch {
          return (await caches.match("/offline.html")) || Response.error();
        } finally {
          clearTimeout(timer);
        }
      })(),
    );
    return;
  }

  // Static assets: serve from cache first, then cache on a successful fetch.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        if (response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
