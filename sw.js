// Offline cache Service Worker for JEE Main 2027 Open Study Studio
const CACHE_NAME = "jee-2027-studio-v86";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css?v=86",
  "./lib/katex/katex.min.css",
  "./lib/katex/katex.min.js",
  "./data/basics-core.js?v=72",
  "./basics.js?v=72",
  "./mission175.js?v=72",
  "./analysis.js?v=85",
  "./organic-mastery.js?v=84",
  "./study-enrich.js?v=84",
  "./knowledge-base.js?v=85",
  "./app.js?v=86",
  "./labs/engine.js?v=84",
  "./labs/challenges.js?v=66",
  "./labs/physics.js?v=66",
  "./labs/phy-drive.js?v=76",
  "./labs/chemistry.js?v=66",
  "./labs/inorganic.js?v=80",
  "./labs/chem-drive.js?v=75",
  "./labs/organic-master.js?v=84",
  "./labs/maths.js?v=82",
  "./labs/math-drive.js?v=77",
  "./labs/favorites.js?v=81",
  "./firebase-sync.js?v=58",
  "./firebase-applet-config.json?v=54",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./lib/pdf.min.mjs",
  "./lib/pdf.worker.min.mjs",
  "./assets/handbook.pdf",
  "./assets/weightage.pdf",
  "./data/study-data.js",
  "./data/drive-and-syllabus.js",
  "./data/kota-handwritten.js?v=86",
  "./data/master-notes.js",
  "./data/archive-5yr-data.js",
  "./data/study-guides-index.js",
  "./data/ncert-77.js?v=34",
  "./data/daily-129.js?v=52",
  "./data/handbook-cards.js",
  "./data/solved-2026-index.js?v=41",
  "./data/chem-study-vault.json",
  "./data/chem-hq-reference.json",
  "./data/organic-mastery-kb.json",
  "./data/phy-hq-reference.json",
  "./data/math-hq-reference.json",
  "./data/kb/ingestion-summary.json?v=85",
  "./data/kb/kg-deltas.json?v=85",
  "./data/kb/organic-reactions.json?v=85",
  "./data/kb/advanced-question-bank.json?v=85",
  "./data/kb/gap-analysis.json?v=85",
  "./bank/qtop.json",
  "./bank/solutions.json",
  "./cbt/index.html",
  "./cbt/cbt.css?v=45",
  "./cbt/cbt.js?v=57",
  "./cbt/packs/fm1/solutions.json"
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
  if (event.request.headers.has("range")) return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const isShell = event.request.mode === "navigate" || /\/(index\.html|app\.js|study-enrich\.js|knowledge-base\.js|organic-mastery\.js|chem100\.js|basics\.js|basics-core\.js|mission175\.js|analysis\.js|firebase-sync\.js|firebase-applet-config\.json|styles\.css)$/.test(url.pathname) || /\/data\/(chem-hq-reference|chem-study-vault|organic-mastery-kb|phy-hq-reference|math-hq-reference)\.json$/.test(url.pathname) || /\/data\/kb\/.*\.json$/.test(url.pathname);
  if (isShell) {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" }).then((resp) => {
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
