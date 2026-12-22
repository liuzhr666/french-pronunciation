const SHELL_CACHE = "fr-player-shell-v8";
const AUDIO_CACHE = "fr-player-audio-v1";
const AUDIO_MAX = 300;
const SHELL_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./法语碎片时间自测.html",
  "./workbook/app.js",
  "./跟读资源/词句库.js",
  "./跟读资源/课堂知识.js",
  "./跟读资源/icon-192.png",
  "./跟读资源/icon-512.png"
];
if (["127.0.0.1", "localhost"].includes(self.location.hostname)) {
  SHELL_URLS.push("./跟读资源/课堂知识全文.js");
}

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => Promise.allSettled(SHELL_URLS.map(u => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== SHELL_CACHE && k !== AUDIO_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

async function trimAudioCache(cache) {
  const keys = await cache.keys();
  if (keys.length <= AUDIO_MAX) return;
  const excess = keys.length - AUDIO_MAX;
  for (let i = 0; i < excess; i++) {
    await cache.delete(keys[i]);
  }
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;
  // Pass Range requests directly so iOS Safari streaming never breaks.
  if (req.headers.has("range")) return;

  // Each page URL includes a content hash. Cache only the pages that were opened.
  if (/\/workbook\/p\d{2}\.js$/.test(url.pathname) && url.searchParams.has("v")) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      const response = await fetch(req);
      if (response.ok) await cache.put(req, response.clone()).catch(() => {});
      return response;
    })());
    return;
  }

  if (url.pathname.endsWith(".mp3")) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(async cache => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res.ok && res.status === 200) {
          cache.put(req, res.clone()).then(() => trimAudioCache(cache)).catch(() => {});
        }
        return res;
      })
    );
    return;
  }

  // Network-first for HTML/JS shell so Tuesday updates appear immediately while staying offline-capable.
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
