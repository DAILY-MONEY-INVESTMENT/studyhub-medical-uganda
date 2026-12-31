const CACHE = "studyhub-v1-curriculum-v1";
const SHELL = [
  "./", "./index.html", "./manifest.json",
  "./css/style.css", "./css/layout.css", "./css/components.css", "./css/dark-mode.css",
  "./js/app.js", "./js/router.js", "./js/theme.js", "./js/offline.js", "./js/ui.js",
  "./js/bookmarks.js", "./js/progress.js", "./js/calculators.js", "./js/quiz-engine.js",
  "./js/search-index.js", "./js/ads.js", "./js/install-prompt.js",
  "./js/program.js", "./js/security.js",
  "./js/views/dashboard.js", "./js/views/library.js", "./js/views/quiz.js",
  "./js/views/calculators.js", "./js/views/pharmacology.js", "./js/views/cases.js",
  "./js/views/procedures.js", "./js/views/documentation.js", "./js/views/dictionary.js",
  "./js/views/search.js", "./js/views/progress.js", "./js/views/pages.js", "./js/views/more.js",
  "./js/views/curriculum.js",
  "./data/categories.json", "./data/subjects.json", "./data/topics.json",
  "./data/pharmacology.json", "./data/procedures.json", "./data/cases.json",
  "./data/questions/bank.json",
  "./data/curriculum/nursing-cert.json",
  "./assets/images/logo.svg", "./assets/icons/favicon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./pages/about.html", "./pages/privacy.html", "./pages/disclaimer.html", "./pages/contact.html"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
