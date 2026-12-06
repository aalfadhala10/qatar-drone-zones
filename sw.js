// Service worker: lets the app open and work with no signal (in the desert, for example).
// - App files, map libraries and fonts: network first (always fresh when online), cached copy when offline.
// - Satellite tiles: cached as you view them, so places you looked at online still show offline.
// - Weather (Open-Meteo) is never cached: old weather is worse than none.
const CACHE = "dz-app-v1";
const TILES = "dz-tiles-v1";
const MAX_TILES = 400;
const TIMEOUT_MS = 4000;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./index.html", "./manifest.webmanifest"])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== TILES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// The page sends the files it loaded, so the first visit is fully cached too.
self.addEventListener("message", e => {
  if (!e.data || !Array.isArray(e.data.cache)) return;
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(e.data.cache.map(url =>
    c.match(url).then(hit => hit || fetch(url, { mode: sameOrigin(url) ? "same-origin" : "no-cors" })
      .then(r => (r.ok || r.type === "opaque") && c.put(url, r)).catch(() => {}))))));
});

const sameOrigin = url => new URL(url, self.location).origin === self.location.origin;

async function trimTiles(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await cache.delete(keys[i]);
}

async function cacheFirst(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") { await cache.put(req, res.clone()); if (name === TILES) trimTiles(cache); }
  return res;
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), TIMEOUT_MS))
    ]);
    if (res.ok || res.type === "opaque") cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(req, { ignoreSearch: req.mode === "navigate" });
    if (hit) return hit;
    if (req.mode === "navigate") return cache.match("./index.html");
    throw err;
  }
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("open-meteo.com")) return; // live data only
  if (url.hostname === "server.arcgisonline.com") { e.respondWith(cacheFirst(req, TILES)); return; }
  if (url.hostname === "fonts.gstatic.com") { e.respondWith(cacheFirst(req, CACHE)); return; }
  if (url.origin === self.location.origin || /cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com/.test(url.hostname)) {
    e.respondWith(networkFirst(req));
  }
});
