// Bump both cache namespaces when the app shell changes so existing visitors do not
// receive stale runtime assets after the next service-worker update.
const SHELL_CACHE = "jihanki-shell-v79";
const RUNTIME_CACHE = "jihanki-runtime-v79";
const SHELL = [
  "./",
  "./index.html",
  "./css/machine-shell.css",
  "./css/game-action-buttons.css",
  "./assets/jihanki_main.png",
  "./media/photo/link_preview.png",
  "./assets/placeholder.png",
  "./css/archive-system.css",
  "./css/jihanki-analog.css",
  "./css/media-record.css",
  "./css/collection.css",
  "./css/chronology.css",
  "./css/memory-map.css",
  "./css/sound-lab.css",
  "./css/aokigahara.css",
  "./data/archive.js",
  "./data/documents.json",
  "./js/archive-documents.js",
  "./js/categories.js",
  "./js/events.js",
  "./js/boot-status.js",
  "./js/inventory.js",
  "./js/relationships.js",
  "./js/geography.js",
  "./js/temporal.js",
  "./js/receipts.js",
  "./js/collection.js",
  "./js/museum.js",
  "./js/audio.js",
  "./js/markdown.js",
  "./js/maintenance.js",
  "./js/anomalies.js",
  "./js/video.js",
  "./js/media-record.js",
  "./js/personality.js",
  "./js/discovery.js",
  "./js/map.js",
  "./js/field-impressions.js",
  "./js/memory-traces.js",
  "./js/quiet-signals.js",
  "./assets/maps/japan-prefectures.svg",
  "./js/soundscape.js",
  "./js/listening-room.js",
  "./js/interaction-model.js",
  "./js/machine.js",
  "./js/game-conditions.js",
  "./js/game-state.js",
  "./js/game-save.js",
  "./js/game-engine.js",
  "./js/game/cabinet-host.mjs",
  "./data/game/world.json",
  "./data/game/schemas.json",
  "./media/photo/photos_from_japan/taki_photos (24).png",
  "./media/sound/jihanki-sfx/jihanki-music-loop.opus",
  "./media/sound/jihanki-sfx/button-sound.opus",
  "./media/sound/jihanki-sfx/additional/take_off.opus",
  "./media/sound/jihanki-sfx/additional/pickup_close.opus",
  "./css/modular-style.css",
  "./css/crt-game.css",
  "./css/machine-screen.css",
  "./css/artifact.css",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith("jihanki-") &&
                ![SHELL_CACHE, RUNTIME_CACHE].includes(key),
            )
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const pathname = url.pathname.toLowerCase();
  if (/\.(mp4|mov|webm)$/i.test(pathname)) return;
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(SHELL_CACHE);
            await cache.put(request, response.clone());
          }
          return response;
        } catch (_) {
          const cached = await caches.match(request);
          if (cached) return cached;
          const shell = await caches.match(
            new URL("./index.html", self.registration.scope).href,
          );
          return shell || Response.error();
        }
      })(),
    );
    return;
  }
  if (
    !/\.(html|mjs|js|css|md|json|png|jpe?g|webp|gif|svg|txt|opus|wav|ogg|mp3)$/i.test(
      pathname,
    )
  )
    return;
  event.respondWith(
    caches.open(RUNTIME_CACHE).then(async (cache) => {
      // The shell cache is the first-visit offline fallback; runtime entries are added
      // only after a visitor has requested the corresponding resource.
      const shell = await caches.open(SHELL_CACHE);
      const cached =
        (await cache.match(request)) || (await shell.match(request));
      const refresh = fetch(request).then(async (response) => {
        if (response.ok && response.type === "basic") {
          const size = Number(response.headers.get("content-length") || 0);
          const isAudio = /\.(opus|wav|ogg|mp3)$/i.test(pathname);
          if ((size > 0 && size <= 12 * 1024 * 1024) || (!size && !isAudio))
            await cache.put(request, response.clone());
        }
        return response;
      });
      if (cached) {
        event.waitUntil(refresh.catch(() => null));
        return cached;
      }
      return refresh.catch(() =>
        shell.match(request).then((response) => response || Response.error()),
      );
    }),
  );
});
