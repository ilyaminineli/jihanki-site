importScripts("./sw-shell.js");
const SHELL_CACHE = "jihanki-shell-" + self.JIHANKI_SHELL_VERSION,
  RUNTIME_CACHE = "jihanki-runtime-" + self.JIHANKI_SHELL_VERSION,
  MAX_RUNTIME_CACHE_ENTRIES = 40,
  MAX_RUNTIME_CACHE_BYTES = 50331648,
  CACHE_SIZE_HEADER = "X-Jihanki-Cache-Size";
function maxAssetBytes(e) {
  return /\.(opus|wav|ogg|mp3)$/i.test(e)
    ? 8388608
    : /\.(png|jpe?g|webp|gif|svg)$/i.test(e)
      ? 3145728
      : /\.(html|mjs|js|css|md|json|txt)$/i.test(e)
        ? 2097152
        : 0;
}
async function trimRuntimeCache(e) {
  const t = await e.keys(),
    s = [];
  let n = 0;
  for (const a of t) {
    const t = await e.match(a);
    if (!t) continue;
    const i = Number(
        t.headers.get(CACHE_SIZE_HEADER) ||
          t.headers.get("content-length") ||
          0,
      ),
      r = Number.isFinite(i) && i > 0 ? i : 0;
    (s.push({ request: a, bytes: r }), (n += r));
  }
  for (; s.length > 40 || n > 50331648;) {
    const t = s.shift();
    if (!t) break;
    (await e.delete(t.request), (n -= t.bytes));
  }
}
async function storeRuntime(e, t, s, n) {
  if (!s.ok || "basic" !== s.type) return;
  const a = Number(s.headers.get("content-length") || 0),
    i = maxAssetBytes(n);
  if (!Number.isSafeInteger(a) || a < 1 || !i || a > i) return;
  const r = new Headers(s.headers);
  (r.set(CACHE_SIZE_HEADER, String(a)),
    await e.delete(t),
    await e.put(
      t,
      new Response(s.clone().body, {
        status: s.status,
        statusText: s.statusText,
        headers: r,
      }),
    ),
    await trimRuntimeCache(e));
}
async function touch(e, t, s) {
  return (await e.delete(t), await e.put(t, s.clone()), s);
}
(self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((e) => e.addAll(self.JIHANKI_SHELL))
      .then(() => self.skipWaiting()),
  );
}),
  self.addEventListener("activate", (e) => {
    e.waitUntil(
      caches
        .keys()
        .then((e) =>
          Promise.all(
            e
              .filter(
                (e) =>
                  (e.startsWith("jihanki-shell-") ||
                    e.startsWith("jihanki-runtime-")) &&
                  ![SHELL_CACHE, RUNTIME_CACHE].includes(e),
              )
              .map((e) => caches.delete(e)),
          ),
        )
        .then(() => self.clients.claim()),
    );
  }),
  self.addEventListener("fetch", (e) => {
    const t = e.request;
    if ("GET" !== t.method || t.headers.has("range")) return;
    const s = new URL(t.url);
    if (s.origin !== self.location.origin) return;
    const n = s.pathname.toLowerCase();
    /\.(mp4|mov|webm)$/i.test(n) ||
      ("navigate" !== t.mode
        ? maxAssetBytes(n) &&
          e.respondWith(
            (async () => {
              const s = await caches.open(RUNTIME_CACHE),
                a = await caches.open(SHELL_CACHE),
                i = await s.match(t);
              if (i) return (e.waitUntil(touch(s, t, i.clone())), i);
              const r = await a.match(t);
              if (r) return r;
              try {
                const e = await fetch(t);
                return (e.ok && (await storeRuntime(s, t, e, n)), e);
              } catch (e) {
                return Response.error();
              }
            })(),
          )
        : e.respondWith(
            (async () => {
              try {
                const e = await fetch(t);
                if (e.ok) return e;
              } catch (e) {}
              return (
                (await caches.match(
                  new URL("./index.html", self.registration.scope).href,
                )) || Response.error()
              );
            })(),
          ));
  }));
