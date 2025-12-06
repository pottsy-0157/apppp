const CACHE_NAME = "progress-tracker-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/workouts.html",
  "/session.html",
  "/history.html",
  "/stats.html",
  "/measurements.html",
  "/admin.html",
  "/account.html",
  "/styles.css",
  "/script.js",
  "/workouts.js",
  "/history.js",
  "/stats.js",
  "/measurements.js",
  "/toast.js",
  "/confirm-dialog.js",
  "/rest-timer.js",
  "/pr-tracker.js",
  "/theme-toggle.js",
  "/goals.html",
  "/goals.js",
  "/exercises.html",
  "/exercises.js",
  "/bottom-nav.js",
  "/gestures.js",
  "/sounds.js",
  "/recommendations.js",
  "/share.js",
  "/challenges.html",
  "/challenges.js",
];

// Install event - cache resources
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Opened cache");
      return cache.addAll(urlsToCache);
    })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Cache hit - return response
      if (response) {
        return response;
      }
      return fetch(event.request);
    })
  );
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
