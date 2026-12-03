/* JIHANKI offline shell and bounded runtime media cache. */
importScripts("./sw-shell.js");
const SHELL_CACHE = "jihanki-shell-" + self.JIHANKI_SHELL_VERSION;
const RUNTIME_CACHE = "jihanki-runtime-" + self.JIHANKI_SHELL_VERSION;
const MAX_RUNTIME_CACHE_ENTRIES = 40;
const MAX_RUNTIME_CACHE_BYTES = 48 * 1024 * 1024;
const CACHE_SIZE_HEADER = "X-Jihanki-Cache-Size";

function maxAssetBytes(pathname) {
  if (/\.(opus|wav|ogg|mp3)$/i.test(pathname)) return 8 * 1024 * 1024;
  if (/\.(png|jpe?g|webp|gif|svg)$/i.test(pathname)) return 3 * 1024 * 1024;
  if (/\.(html|mjs|js|css|md|json|txt)$/i.test(pathname))
    return 2 * 1024 * 1024;
  return 0;
}
async function trimRuntimeCache(cache) {
  const requests = await cache.keys(),
    entries = [];
  let total = 0;
  for (const request of requests) {
    const response = await cache.match(request);
    if (!response) continue;
    const size = Number(
      response.headers.get(CACHE_SIZE_HEADER) ||
        response.headers.get("content-length") ||
        0,
    );
    const bytes = Number.isFinite(size) && size > 0 ? size : 0;
    entries.push({ request, bytes });
    total += bytes;
  }
  while (
    entries.length > MAX_RUNTIME_CACHE_ENTRIES ||
    total > MAX_RUNTIME_CACHE_BYTES
  ) {
    const oldest = entries.shift();
    if (!oldest) break;
    await cache.delete(oldest.request);
    total -= oldest.bytes;
  }
}
async function storeRuntime(cache, request, response, pathname) {
  if (!response.ok || response.type !== "basic") return;
  const bytes = Number(response.headers.get("content-length") || 0),
    limit = maxAssetBytes(pathname);
  // Unknown-size resources are not cached: the cache must not accept an unbounded body.
  if (!Number.isSafeInteger(bytes) || bytes < 1 || !limit || bytes > limit)
    return;
  const headers = new Headers(response.headers);
  headers.set(CACHE_SIZE_HEADER, String(bytes));
  await cache.delete(request);
  await cache.put(
    request,
    new Response(response.clone().body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    }),
  );
  await trimRuntimeCache(cache);
}
async function touch(cache, request, response) {
  await cache.delete(request);
  await cache.put(request, response.clone());
  return response;
}
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(self.JIHANKI_SHELL))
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
                (key.startsWith("jihanki-shell-") ||
                  key.startsWith("jihanki-runtime-")) &&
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
          if (response.ok) return response;
        } catch (_) {}
        return (
          (await caches.match(
            new URL("./index.html", self.registration.scope).href,
          )) || Response.error()
        );
      })(),
    );
    return;
  }
  if (!maxAssetBytes(pathname)) return;
  event.respondWith(
    (async () => {
      const runtime = await caches.open(RUNTIME_CACHE),
        shell = await caches.open(SHELL_CACHE);
      const hit = await runtime.match(request);
      if (hit) {
        event.waitUntil(touch(runtime, request, hit.clone()));
        return hit;
      }
      const shellHit = await shell.match(request);
      if (shellHit) return shellHit;
      try {
        const response = await fetch(request);
        if (response.ok)
          await storeRuntime(runtime, request, response, pathname);
        return response;
      } catch (_) {
        return Response.error();
      }
    })(),
  );
});
