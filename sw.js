// Offline cache Service Worker for JEE Main 2027 Open Study Studio
const CACHE_NAME = "jee-2027-studio-v38";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css?v=38",
  "./lib/katex/katex.min.css",
  "./lib/katex/katex.min.js",
  "./app.js?v=38",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./lib/pdf.min.mjs",
  "./lib/pdf.worker.min.mjs",
  "./data/study-data.js",
  "./data/search-index.js",
  "./data/drive-and-syllabus.js",
  "./data/master-notes.js",
  "./data/archive-5yr-data.js",
  "./data/study-guides-index.js",
  "./data/ncert-77.js?v=34",
  "./data/chem-pyq-notes.js",
  "./data/daily-129.js?v=35",
  "./data/handbook-cards.js",
  "./data/handbook-pdf.js",
  "./data/weightage-pdf.js",
  "./data/solved-2026-index.js?v=38",
  "./vault/index.json",
  "./vault/chem-hq-reference.json",
  "./bank/qtop.json",
  "./cbt/index.html",
  "./cbt/cbt.css",
  "./cbt/cbt.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        PRECACHE_URLS.map((u) => fetch(new Request(u, { cache: "reload" }))
          .then((r) => (r && r.ok ? cache.put(u, r) : null))
          .catch(() => null))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== "jee-2027-qpacks-v1").map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Stream large compiled PDFs directly (supports HTTP Range without bloating SW cache)
  if (url.pathname.endsWith("jee-main-2026-all-shifts-guide.pdf")) return;
  const isShell = event.request.mode === "navigate" || /\/(index\.html|app\.js|styles\.css)$/.test(url.pathname) || /\/vault\/.*\.json$/.test(url.pathname);
  if (isShell) {
    event.respondWith(
      fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
        }
        return resp;
      }).catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
        }
        return resp;
      }).catch(() => cached);
    })
  );
});
