// Bump V whenever you change index.html or a deck, so installed copies refresh.
const V = "review-show-v1";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png",
  "decks/investment-casting.js", "decks/non-metals.js", "decks/sand-casting.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || r.headers.has("range")) return;
  const ok = u.origin === location.origin || u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com";
  if (!ok) return;
  e.respondWith((async () => {
    const c = await caches.open(V);
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => {
      if (res.status === 200 || res.type === "opaque") { try { c.put(r, res.clone()); } catch (_) {} }
      return res;
    }).catch(() => hit || (r.mode === "navigate" ? c.match("index.html") : undefined));
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  })());
});
