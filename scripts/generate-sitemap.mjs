#!/usr/bin/env node
/**
 * Build the public sitemap from static HTML routes.
 * Canonical indexable pages only; redirects and noindex pages are excluded.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const productionBase = "https://ilyaminineli.github.io/jihanki-site/";
const outputPath = join(root, "sitemap.xml");
const ignoredDirectories = new Set([
  ".git", ".github", ".idea", "node_modules", "scripts", "tests",
  "docs", "assets", "css", "data", "js", "media",
]);

async function htmlFiles(directory, results = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) await htmlFiles(full, results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) results.push(full);
  }
  return results;
}

const escapeXml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
const routes = [];
const errors = [];
for (const file of await htmlFiles(root)) {
  const html = await readFile(file, "utf8");
  if (/http-equiv=["']refresh["']/i.test(html) || /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) continue;
  const canonicalTag = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]).find(tag => /\brel=["']canonical["']/i.test(tag));
  const canonical = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1]?.trim() || "";
  if (!canonical) {
    errors.push("Indexable HTML page has no canonical: " + relative(root, file).split(sep).join("/"));
    continue;
  }
  if (!canonical.startsWith(productionBase) || canonical.includes("?") || canonical.includes("#")) {
    errors.push("Canonical is not a clean production URL: " + canonical);
    continue;
  }
  routes.push(canonical);
}
if (new Set(routes).size !== routes.length) errors.push("Duplicate canonical URL found across HTML pages.");
if (!routes.includes(productionBase)) errors.push("Homepage canonical is missing from the public route inventory.");
if (errors.length) {
  console.error("Sitemap generation failed:");
  errors.forEach(error => console.error(" - " + error));
  process.exit(1);
}
routes.sort((a, b) => a === productionBase ? -1 : b === productionBase ? 1 : a.localeCompare(b));
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.flatMap(url => ["  <url>", "    <loc>" + escapeXml(url) + "</loc>", "  </url>"]),
  '</urlset>',
  ""
].join("\n");

if (process.argv.includes("--check")) {
  const current = await readFile(outputPath, "utf8").catch(() => "");
  if (current !== xml) {
    console.error("sitemap.xml is out of date. Run node scripts/generate-sitemap.mjs and commit the result.");
    process.exit(1);
  }
  console.log("Sitemap validation passed: " + routes.length + " public canonical routes.");
} else {
  await writeFile(outputPath, xml);
  console.log("Generated sitemap.xml with " + routes.length + " public canonical routes.");
}
