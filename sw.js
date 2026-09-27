/* Offline cache for the Korea dashboard.
   Bump CACHE when you change index.html — old caches are dropped on activate. */
const CACHE = "korea-2026-v3";
// Every cache this app has ever made starts with this. Cache storage is shared
// by the whole michele-minervini.github.io site, so cleanup must only touch
// caches with this prefix — other apps there keep their offline copies too.
const PREFIX = "korea-";
const ASSETS = [
  "./",
  "./index.html",
  "./sources.md",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      // addAll fails the whole install if any single file 404s; tolerate that
      .then(c => Promise.allSettled(ASSETS.map(a => c.add(a))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Network-first so edits show up when there is signal,
   cache fallback so the whole thing works with none. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  e.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() =>
        caches.match(req).then(hit => hit || caches.match("./index.html"))
      )
  );
});
