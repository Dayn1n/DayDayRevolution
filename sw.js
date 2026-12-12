/* DayDayRevolution static PWA Service Worker (cache daydayrev-37959ce18f05) */
"use strict";

const CACHE_PREFIX = "daydayrev-";
const CACHE_NAME = "daydayrev-37959ce18f05";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg",
  "./themes.json",
  "./packs.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        PRECACHE_URLS.map((u) => cache.add(new Request(u, { cache: "reload" })).catch(() => null))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

function relPath(url) {
  const scopePath = new URL(self.registration.scope).pathname;
  if (url.pathname.startsWith(scopePath)) {
    return url.pathname.slice(scopePath.length);
  }
  return url.pathname.replace(/^\/+/, "");
}

function isNetworkFirst(req, rel) {
  return (
    req.mode === "navigate" ||
    rel === "" ||
    rel === "index.html" ||
    rel === "themes.json" ||
    rel === "packs.json" ||
    rel === "manifest.webmanifest" ||
    rel === "milkpresets/index.json" ||
    rel === "milkpresets/link-skip.json"
  );
}

function isImmutableAsset(rel) {
  return (
    rel.startsWith("vendor/") ||
    rel.startsWith("songs/") ||
    rel.startsWith("milkpresets/") ||
    rel === "icon-192.png" ||
    rel === "icon-512.png" ||
    rel === "icon.svg"
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.protocol !== "https:" && url.protocol !== "http:") return;

  const rel = relPath(url);
  if (isNetworkFirst(req, rel)) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => null);
          }
          return res;
        })
        .catch(async () => {
          const hit = await caches.match(req);
          if (hit) return hit;
          if (req.mode === "navigate") {
            return (await caches.match("./index.html")) || (await caches.match("./"));
          }
          throw new Error("Offline and uncached: " + rel);
        })
    );
    return;
  }

  if (isImmutableAsset(rel)) {
    event.respondWith(
      caches.match(req).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          if (res && res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => null);
          }
          return res;
        });
      })
    );
  }
});
