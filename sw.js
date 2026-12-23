// LabDeck service worker. Your study data is never stored here: it lives in your browser's own storage.
// The app page tries the network first so updates show up. If the network is slow (over 4 seconds) or
// you're offline, the saved copy opens instead. Fonts come from the saved copy once they've been saved.
const VERSION = "v60-0";
// Each copy of LabDeck on a site keeps its own cache, so a test copy can never clear the real one.
const SCOPE = self.registration ? self.registration.scope : "";
const CACHE = "labdeck-shell-" + VERSION + "|" + SCOPE;
const SHELL = ["./", "./index.html", "./labdeck-config.js", "./modules.md", "./manifest.webmanifest", "./icon-192.png", "./apple-touch-icon.png"];
const PAGE_WAIT = 4000;

self.addEventListener("install", e => {
  self.skipWaiting();
  // Each file is saved on its own, so one missing file doesn't stop the others from being saved.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))));
});

self.addEventListener("activate", e => {
  // Remove this copy's older caches, plus old-style caches from before v54 (they had no scope in the name).
  const mine = k => k.startsWith("labdeck-shell-") && k !== CACHE && (!k.includes("|") || k.endsWith("|" + SCOPE));
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(mine).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "api.github.com" || url.hostname.endsWith("githubusercontent.com")) return;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !isFont) return;
  const isPage = req.mode === "navigate";

  const save = res => {
    if (res && (res.ok || (isFont && res.type === "opaque"))) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  };
  // Only a page visit falls back to the app page. A missing picture stays missing instead of becoming a web page.
  const saved = () => caches.match(req, { ignoreSearch: true, cacheName: CACHE })
    .then(r => r || (isPage ? caches.match("./index.html", { cacheName: CACHE }) : undefined));

  if (isFont) {
    e.respondWith(caches.match(req, { cacheName: CACHE }).then(r => r || fetch(req).then(save)));
    return;
  }

  const net = fetch(req).then(save);
  if (!isPage) {
    e.respondWith(net.catch(() => saved().then(r => r || Response.error())));
    return;
  }

  e.respondWith(new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    const slow = setTimeout(() => saved().then(finish), PAGE_WAIT);
    net.then(r => { clearTimeout(slow); finish(r); })
      .catch(() => { clearTimeout(slow); saved().then(r => finish(r || Response.error())); });
  }));
});
