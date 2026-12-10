#!/usr/bin/env node
/**
 * Structural SEO regression checks for the static JIHANKI public pages.
 * This checks source metadata and local preview assets; it is not a substitute
 * for live browser testing, an accessibility tree, or Search Console.
 */
import { access, readFile, readdir } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteConfig = JSON.parse(
  await readFile(join(root, "site.config.json"), "utf8"),
);
const base = siteConfig.baseUrl;
const defaultLanguage = siteConfig.defaultLanguage || "en";
const errors = [];
const ignoredDirectories = new Set([
  ".git",
  ".github",
  ".idea",
  "node_modules",
  "scripts",
  "tests",
  "docs",
  "assets",
  "css",
  "data",
  "js",
  "media",
]);
const report = (message) => errors.push(message);

async function htmlFiles(directory, results = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) await htmlFiles(full, results);
    } else if (entry.isFile() && entry.name.endsWith(".html"))
      results.push(full);
  }
  return results;
}

const tags = (html, tag) =>
  [...html.matchAll(new RegExp("<" + tag + "\\b[^>]*>", "gi"))].map(
    (match) => match[0],
  );
const value = (tag, key) =>
  tag
    .match(new RegExp("\\b" + key + "=[\\\"']([^\\\"']*)[\\\"']", "i"))?.[1]
    ?.trim() || "";
const byName = (html, name) =>
  tags(html, "meta").filter(
    (tag) => value(tag, "name").toLowerCase() === name.toLowerCase(),
  );
const byProperty = (html, property) =>
  tags(html, "meta").filter(
    (tag) => value(tag, "property").toLowerCase() === property.toLowerCase(),
  );
const countUnique = (values, label) => {
  const normalized = values.map((item) => item.trim().toLowerCase());
  if (new Set(normalized).size !== normalized.length)
    report("Duplicate " + label + " values found.");
};

const pages = [];
const titles = [];
const descriptions = [];
const canonicals = [];
for (const file of await htmlFiles(root)) {
  const html = await readFile(file, "utf8");
  const route = relative(root, file).split(sep).join("/");
  const redirect = /http-equiv=["']refresh["']/i.test(html);
  const robotsTag = byName(html, "robots")[0] || "";
  if (redirect || /noindex/i.test(value(robotsTag, "content"))) continue;

  const titleMatches = [...html.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)];
  if (titleMatches.length !== 1 || !titleMatches[0]?.[1].trim())
    report(route + ": expected exactly one non-empty title.");
  titles.push((titleMatches[0]?.[1] || "").replace(/<[^>]*>/g, "").trim());

  const descriptionsOnPage = byName(html, "description");
  if (
    descriptionsOnPage.length !== 1 ||
    !value(descriptionsOnPage[0] || "", "content")
  )
    report(route + ": expected exactly one meta description.");
  const description = value(descriptionsOnPage[0] || "", "content");
  descriptions.push(description);

  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] || "";
  if (!value(htmlTag, "lang")) report(route + ": html lang is missing.");

  const canonicalTags = tags(html, "link").filter((tag) =>
    /\brel=["']canonical["']/i.test(tag),
  );
  if (canonicalTags.length !== 1)
    report(route + ": expected exactly one canonical declaration.");
  const canonical = value(canonicalTags[0] || "", "href");
  if (
    !canonical.startsWith(base) ||
    canonical.includes("?") ||
    canonical.includes("#")
  )
    report(route + ": canonical must be an absolute clean production URL.");
  canonicals.push(canonical);

  for (const property of [
    "og:type",
    "og:site_name",
    "og:title",
    "og:description",
    "og:url",
    "og:image",
    "og:image:alt",
  ]) {
    const matches = byProperty(html, property);
    if (matches.length !== 1 || !value(matches[0] || "", "content"))
      report(route + ": missing or duplicate " + property + ".");
  }
  for (const name of [
    "twitter:card",
    "twitter:title",
    "twitter:description",
    "twitter:image",
    "twitter:image:alt",
  ]) {
    const matches = byName(html, name);
    if (matches.length !== 1 || !value(matches[0] || "", "content"))
      report(route + ": missing or duplicate " + name + ".");
  }
  if (value(byProperty(html, "og:url")[0] || "", "content") !== canonical)
    report(route + ": og:url must match canonical.");
  const ogImage = value(byProperty(html, "og:image")[0] || "", "content");
  const twitterImage = value(byName(html, "twitter:image")[0] || "", "content");
  if (!ogImage.startsWith("https://") || ogImage !== twitterImage)
    report(route + ": social image URLs must be matching absolute HTTPS URLs.");

  try {
    const imageUrl = new URL(ogImage);
    if (imageUrl.origin === new URL(base).origin) {
      const basePath = new URL(base).pathname;
      const localPath = decodeURIComponent(
        imageUrl.pathname.slice(basePath.length),
      );
      await access(join(root, localPath));
    }
  } catch (error) {
    report(
      route + ": social preview image is not resolvable: " + error.message,
    );
  }

  const jsonLdBlocks = [
    ...html.matchAll(
      /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  for (const block of jsonLdBlocks) {
    try {
      JSON.parse(block[1]);
    } catch (error) {
      report(route + ": invalid JSON-LD: " + error.message);
    }
  }
  if (jsonLdBlocks.length === 0)
    report(route + ": structured data is missing.");
  pages.push({ route, canonical, title: titles.at(-1), description });
}
countUnique(titles, "page title");
countUnique(descriptions, "meta description");
countUnique(canonicals, "canonical URL");

const internalPrototypeRoutes = [
  "css/layout/game_ui_direction/index.html",
  "css/layout/interaction_zone_map/index.html",
];
for (const route of internalPrototypeRoutes) {
  const file = join(root, route);
  let html = "";
  try {
    html = await readFile(file, "utf8");
  } catch {
    report(route + ": internal design prototype is missing.");
    continue;
  }
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] || "";
  if (value(htmlTag, "lang") !== defaultLanguage)
    report(
      route +
        ': internal prototype must declare lang="' +
        defaultLanguage +
        '".',
    );
  const robots = byName(html, "robots");
  const directives = new Set(
    value(robots[0] || "", "content")
      .toLowerCase()
      .split(",")
      .map((directive) => directive.trim()),
  );
  if (
    robots.length !== 1 ||
    !directives.has("noindex") ||
    !directives.has("nofollow")
  )
    report(
      route + ": internal prototype must declare robots noindex,nofollow.",
    );
  if (tags(html, "link").some((tag) => /\brel=["']canonical["']/i.test(tag)))
    report(
      route + ": internal prototype must not declare a public canonical URL.",
    );
  const titleMatches = [...html.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)];
  if (
    titleMatches.length !== 1 ||
    !titleMatches[0]?.[1].trim() ||
    titleMatches[0]?.[1].trim() === "Document"
  )
    report(
      route + ": internal prototype must have a descriptive document title.",
    );
}

const sitemap = await readFile(join(root, "sitemap.xml"), "utf8").catch(
  () => "",
);
if (!sitemap.includes("<urlset") || !sitemap.includes("</urlset>"))
  report("sitemap.xml is not a valid urlset.");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  match[1].trim(),
);
if (new Set(sitemapUrls).size !== sitemapUrls.length)
  report("sitemap.xml contains duplicate locations.");
for (const page of pages)
  if (!sitemapUrls.includes(page.canonical))
    report("Sitemap is missing " + page.canonical);
for (const url of sitemapUrls)
  if (!canonicals.includes(url))
    report("Sitemap contains a non-canonical or non-public URL: " + url);
if (sitemapUrls.some((url) => url.includes("/game.html")))
  report("Historical game redirect must remain outside the sitemap.");

const robots = await readFile(join(root, "robots.txt"), "utf8").catch(() => "");
if (!robots.includes("Sitemap: " + base + "sitemap.xml"))
  report("robots.txt must point to the confirmed production sitemap.");
if (errors.length) {
  console.error("JIHANKI SEO validation failed:");
  errors.forEach((error) => console.error(" - " + error));
  process.exit(1);
}
console.log("JIHANKI SEO validation passed.");
console.log(
  "Indexable HTML pages: " +
    pages.length +
    "; unique titles, descriptions and canonicals; social metadata, preview assets, JSON-LD, sitemap and robots checked.",
);
