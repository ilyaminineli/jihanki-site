#!/usr/bin/env node
/* Generate or validate the cabinet's offline dependency manifest. */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "sw-shell.js");
const origin = "https://jihanki.invalid/";
const required = new Set(["./", "./index.html"]);
const cssQueue = [];
const core = [
  "data/documents/index.json",
  "data/documents/search-index/index.json",
  "data/events/index.json",
  "data/media-manifest.json",
  "data/game/world.json",
  "data/game/schemas.json",
  "js/game/action-map.mjs",
  "assets/maps/japan-prefectures.svg",
  "media/photo/photos_from_japan/August/9/9.8.26.20.29.png",
];
function localUrl(value, base) {
  const v = String(value || "")
    .trim()
    .replace(/^['"]|['"]$/g, "");
  if (!v || /^(?:data:|blob:|javascript:|https?:|\/\/|#)/i.test(v)) return null;
  const u = new URL(v, new URL(base, origin));
  if (u.origin !== "https://jihanki.invalid") return null;
  const p = decodeURIComponent(u.pathname).replace(/^\/+/, "");
  if (!p || p === ".." || p.startsWith("../"))
    throw new Error("Unsafe shell URL: " + value);
  return "./" + p;
}
function add(value, base) {
  const p = localUrl(value, base);
  if (!p) return;
  required.add(p);
  if (p.endsWith(".css")) cssQueue.push(p.slice(2));
}
const html = await readFile(path.join(root, "index.html"), "utf8");
for (const m of html.matchAll(/<(?:script|img|source|link)\b[^>]*>/gi)) {
  const tag = m[0];
  const src = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
  const href = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
  if (src) add(src, "index.html");
  if (href && /\brel\s*=\s*["'][^"']*stylesheet/i.test(tag))
    add(href, "index.html");
}
for (const p of core) add(p, "index.html");

// The search shard manifest names query-loaded files. Include the complete
// generated shard tree in the install shell so every query remains available
// after the first successful offline-shell installation.
async function addSearchShardTree(directory) {
  const entries = await readdir(path.join(root, directory), {
    withFileTypes: true,
  });
  for (const entry of entries) {
    const relative = path.posix.join(directory, entry.name);
    if (entry.isDirectory()) await addSearchShardTree(relative);
    else if (entry.isFile() && entry.name.endsWith(".json"))
      add(relative, "index.html");
  }
}
await addSearchShardTree("data/documents/search-index");

const audio = await readFile(path.join(root, "js/audio.js"), "utf8");
for (const m of audio.matchAll(/["']((?:\.\/)?media\/[^"']+)["']/g))
  add(m[1], "index.html");
const world = JSON.parse(
  await readFile(path.join(root, "data/game/world.json"), "utf8"),
);
if (world.audio?.ambient) add(world.audio.ambient, "index.html");
const scanned = new Set();
while (cssQueue.length) {
  const css = cssQueue.shift();
  if (scanned.has(css)) continue;
  scanned.add(css);
  const source = await readFile(path.join(root, css), "utf8");
  for (const m of source.matchAll(/url\(\s*(?:(["'])(.*?)\1|([^)]*))\s*\)/gi))
    add(m[2] ?? m[3], css);
  for (const m of source.matchAll(/@import\s+(?:url\()?\s*["']([^"']+)["']/gi))
    add(m[1], css);
}
const current = await readFile(output, "utf8").catch(() => "");
const match = current.match(
  /self\.JIHANKI_SHELL\s*=\s*Object\.freeze\((\[[\s\S]*?\])\);/,
);
const versionMatch = current.match(
  /self\.JIHANKI_SHELL_VERSION\s*=\s*["']([^"']+)["']/,
);
let urls = [];
let manifestError = null;
if (!match) {
  manifestError = new Error("JIHANKI_SHELL array assignment was not found.");
} else {
  try {
    // A JavaScript array may legally include a trailing comma. Accept that
    // syntax while keeping the manifest data non-executable and JSON-parsed.
    const parsed = JSON.parse(match[1].replace(/,\s*\]/g, "]"));
    if (
      !Array.isArray(parsed) ||
      parsed.some((value) => typeof value !== "string")
    ) {
      throw new TypeError("JIHANKI_SHELL must be an array of strings.");
    }
    urls = parsed;
  } catch (error) {
    manifestError = error;
  }
}
const missing = manifestError
  ? []
  : [...required].filter((p) => !urls.includes(p));
const fnv = (list) => {
  let h = 2166136261;
  const input = JSON.stringify(list);
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "v-" + (h >>> 0).toString(16).padStart(8, "0");
};

// Fingerprint each dependency's Git blob identity, not merely its path.
// Text assets are normalised to LF so Windows and Linux checkouts agree.
async function versionFor(urls) {
  const digests = [];
  for (const url of urls) {
    if (url === "./") continue;
    const relative = url.slice(2);
    const bytes = await readFile(path.join(root, relative));
    const normalized =
      /\.(?:html|mjs|js|css|md|json|txt|svg|xml|webmanifest)$/i.test(relative)
        ? Buffer.from(bytes.toString("utf8").replace(/\r\n/g, "\n"), "utf8")
        : bytes;
    const header = Buffer.from("blob " + normalized.length + "\0", "utf8");
    const blobSha = createHash("sha1")
      .update(header)
      .update(normalized)
      .digest("hex");
    digests.push(url + ":" + blobSha);
  }
  return fnv(digests);
}

const expectedUrls = ["./", ...[...required].filter((p) => p !== "./").sort()];
const expectedVersion = await versionFor(expectedUrls);
const stale =
  JSON.stringify(urls) !== JSON.stringify(expectedUrls) ||
  versionMatch?.[1] !== expectedVersion;
if (!manifestError) {
  for (const p of urls) {
    if (p === "./") continue;
    if (!existsSync(path.join(root, p.slice(2))))
      throw new Error("Shell manifest points to missing file: " + p);
  }
}
if (process.argv.includes("--write")) {
  const sorted = expectedUrls;
  const outputText =
    "/* Generated from index.html and local CSS/audio dependencies. */\n" +
    "self.JIHANKI_SHELL_VERSION = " +
    JSON.stringify(expectedVersion) +
    ";\n" +
    "self.JIHANKI_SHELL = Object.freeze(" +
    JSON.stringify(sorted, null, 2) +
    ");\n";
  await writeFile(output, outputText);
  console.log("Wrote sw-shell.js (" + sorted.length + " dependencies).");
} else if (
  manifestError ||
  missing.length ||
  stale ||
  !versionMatch ||
  !match
) {
  console.error(
    "Offline shell manifest is incomplete or stale. Run node scripts/build-service-worker-shell.mjs --write",
  );
  if (manifestError) {
    console.error(
      " - Invalid JIHANKI_SHELL manifest: " + manifestError.message,
    );
  } else {
    for (const p of missing) console.error(" - missing: " + p);
  }
  process.exit(1);
} else {
  console.log(
    "Offline shell manifest covers all " +
      required.size +
      " discovered dependencies.",
  );
}
