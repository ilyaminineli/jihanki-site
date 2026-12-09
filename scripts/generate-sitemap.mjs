#!/usr/bin/env node
/**
 * Build the public sitemap from the canonical public-works manifest.
 * data/archive.js is the source of public work routes (projectPath). The
 * cabinet homepage is included as the site root. Client-rendered archive
 * records without a standalone page are intentionally not given fake URLs.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteConfig = JSON.parse(
  await readFile(join(root, "site.config.json"), "utf8"),
);
const productionBase = siteConfig.baseUrl;
const outputPath = join(root, "sitemap.xml");
const ignoredDirectories = new Set([
  ".git",
  ".github",
  ".idea",
  "node_modules",
  "scripts",
  "tests",
  "docs",
  "assets",
  // Internal design prototypes are not public routes; validate their noindex
  // declarations explicitly in validate-seo.mjs instead.
  "css",
  "data",
  "js",
  "media",
]);

async function htmlFiles(directory, results = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) await htmlFiles(full, results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

async function loadPublicWorks() {
  const context = vm.createContext({ window: {} });
  vm.runInContext(
    await readFile(join(root, "data/archive/collections/videos.js"), "utf8"),
    context,
    { filename: "data/archive/collections/videos.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(join(root, "data/archive/collections/photos.js"), "utf8"),
    context,
    { filename: "data/archive/collections/photos.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(join(root, "data/archive/collections/utau.js"), "utf8"),
    context,
    { filename: "data/archive/collections/utau.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(join(root, "data/archive/collections/music.js"), "utf8"),
    context,
    { filename: "data/archive/collections/music.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(join(root, "data/archive/collections/sound.js"), "utf8"),
    context,
    { filename: "data/archive/collections/sound.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(
      join(root, "data/archive/collections/field-recordings.js"),
      "utf8",
    ),
    context,
    { filename: "data/archive/collections/field-recordings.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(join(root, "data/archive/collections/notes.js"), "utf8"),
    context,
    { filename: "data/archive/collections/notes.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(join(root, "data/archive/collections/texts.js"), "utf8"),
    context,
    { filename: "data/archive/collections/texts.js", timeout: 5000 },
  );
  vm.runInContext(
    await readFile(
      join(root, "data/archive/collections/performances.js"),
      "utf8",
    ),
    context,
    { filename: "data/archive/collections/performances.js", timeout: 5000 },
  );
  const javascript = await readFile(join(root, "data/archive.js"), "utf8");
  vm.runInContext(javascript, context, {
    filename: "data/archive.js",
    timeout: 5000,
  });
  return Array.from(context.window.JIHANKI_ARCHIVE || []);
}

const escapeXml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const errors = [];
const publicWorks = await loadPublicWorks();
const projectPaths = [
  ...new Set(
    publicWorks
      .map((record) => record?.projectPath)
      .filter((path) => typeof path === "string" && path.trim()),
  ),
];
const manifestPaths = new Set(["index.html", ...projectPaths]);

if (!publicWorks.length)
  errors.push("data/archive.js did not expose public works.");
if (!projectPaths.length)
  errors.push(
    "The public works manifest contains no standalone projectPath routes.",
  );

for (const manifestPath of manifestPaths) {
  const resolved = resolve(root, manifestPath);
  if (
    manifestPath.startsWith("/") ||
    manifestPath.includes(String.fromCharCode(92)) ||
    manifestPath.split("/").includes("..") ||
    !resolved.startsWith(root + sep)
  ) {
    errors.push("Unsafe public route in data/archive.js: " + manifestPath);
    continue;
  }
  if (!manifestPath.endsWith(".html")) {
    errors.push(
      "Public projectPath must point to an HTML document: " + manifestPath,
    );
  }
}

const discoveredHtml = await htmlFiles(root);
const selectedFiles = [...manifestPaths].map((path) => resolve(root, path));
const discoveredSet = new Set(discoveredHtml.map((file) => resolve(file)));
for (const file of selectedFiles) {
  if (!discoveredSet.has(file)) {
    errors.push(
      "Manifest public route does not exist: " +
        relative(root, file).split(sep).join("/"),
    );
  }
}

const routes = [];
for (const file of selectedFiles) {
  if (!discoveredSet.has(file)) continue;
  const html = await readFile(file, "utf8");
  const relativePath = relative(root, file).split(sep).join("/");
  if (/http-equiv=["']refresh["']/i.test(html)) {
    errors.push(
      "Manifest public route is a redirect and cannot be indexed: " +
        relativePath,
    );
    continue;
  }
  const robotsTag = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((tag) => /\bname=["']robots["']/i.test(tag));
  if (/noindex/i.test(robotsTag?.match(/\bcontent=["']([^"']+)/i)?.[1] || "")) {
    errors.push("Manifest public route is marked noindex: " + relativePath);
    continue;
  }
  const canonicalTag = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((tag) => /\brel=["']canonical["']/i.test(tag));
  const canonical =
    canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1]?.trim() || "";
  if (!canonical) {
    errors.push("Manifest public page has no canonical: " + relativePath);
    continue;
  }
  if (
    !canonical.startsWith(productionBase) ||
    canonical.includes("?") ||
    canonical.includes("#")
  ) {
    errors.push("Canonical is not a clean production URL: " + canonical);
    continue;
  }
  routes.push(canonical);
}

// An indexable HTML page outside the homepage and public-works manifest is an
// unregistered public route and must be reviewed before entering the sitemap.
for (const file of discoveredHtml) {
  const html = await readFile(file, "utf8");
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  const robotsTag = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((tag) => /\bname=["']robots["']/i.test(tag));
  if (/noindex/i.test(robotsTag?.match(/\bcontent=["']([^"']+)/i)?.[1] || ""))
    continue;
  const relativePath = relative(root, file).split(sep).join("/");
  if (!manifestPaths.has(relativePath)) {
    errors.push(
      "Indexable HTML route is missing from the public works manifest: " +
        relativePath,
    );
  }
}
if (new Set(routes).size !== routes.length)
  errors.push("Duplicate canonical URL found across manifest routes.");
if (!routes.includes(productionBase))
  errors.push("Homepage canonical is missing from the public route inventory.");

if (errors.length) {
  console.error("Sitemap generation failed:");
  errors.forEach((error) => console.error(" - " + error));
  process.exit(1);
}

routes.sort((a, b) =>
  a === productionBase ? -1 : b === productionBase ? 1 : a.localeCompare(b),
);
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.flatMap((url) => [
    "  <url>",
    "    <loc>" + escapeXml(url) + "</loc>",
    "  </url>",
  ]),
  "</urlset>",
  "",
].join("\n");

if (process.argv.includes("--check")) {
  const current = await readFile(outputPath, "utf8").catch(() => "");
  if (current !== xml) {
    console.error(
      "sitemap.xml is out of date. Run node scripts/generate-sitemap.mjs and commit the result.",
    );
    process.exit(1);
  }
  console.log(
    "Sitemap validation passed: " +
      routes.length +
      " manifest-backed public canonical routes.",
  );
} else {
  await writeFile(outputPath, xml);
  console.log(
    "Generated sitemap.xml with " +
      routes.length +
      " manifest-backed public canonical routes.",
  );
}
