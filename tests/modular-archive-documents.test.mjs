import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (relative) => JSON.parse(readFileSync(path.join(root, relative), "utf8"));

function createRuntime() {
  const requested = [];
  const errors = [];
  const context = vm.createContext({
    window: {},
    URL,
    location: { href: "https://jihanki.invalid/" },
    fetch: async (resource) => {
      const relative = String(resource).replace(/^\.\//, "");
      requested.push(relative);
      const target = path.resolve(root, relative);
      if (!target.startsWith(root + path.sep) || !existsSync(target))
        return { ok: false, status: 404, json: async () => null };
      return { ok: true, json: async () => JSON.parse(readFileSync(target, "utf8")) };
    },
    console: { error: (...args) => errors.push(args.join(" ")) },
  });
  const source = readFileSync(path.join(root, "js/archive-documents.js"), "utf8");
  vm.runInContext(source, context, { filename: "js/archive-documents.js" });
  return { api: context.window.JIHANKI_DOCUMENTS, ready: context.window.JIHANKI_DOCUMENTS_READY, requested, errors, context };
}

test("document boot fetches indexes only and leaves every body unloaded", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  assert.deepEqual(runtime.requested, [
    "data/documents/index.json",
    "data/documents/search-index.json",
  ]);
  assert.equal(runtime.api.isLoaded("daily-2026-07-25"), false);
  assert.equal(runtime.api.ids().length, 29);
});

test("opening one public document fetches only its body and caches repeat loads", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  const entry = runtime.api.entries().find((item) => item.id === "daily-2026-07-25");
  assert.ok(entry);
  const before = runtime.requested.length;
  const document = await runtime.api.load(entry.id);
  assert.equal(document.id, entry.id);
  assert.deepEqual(runtime.requested.slice(before), [entry.path]);
  assert.equal(runtime.api.isLoaded(entry.id), true);
  assert.ok(runtime.api.render(entry.id).length > 0);
  const second = await runtime.api.load(entry.id);
  assert.equal(second, document);
  assert.equal(runtime.requested.length, before + 1);
});

test("editorial proof stays in its sidecar and outside visitor search/rendering", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  const id = "kadoya-shoten-miura";
  const entry = runtime.api.entries().find((item) => item.id === id);
  assert.ok(entry?.editorialPath);
  const editorial = readJson(entry.editorialPath);
  assert.ok(editorial.citations.some((item) => item.url === "https://fujisan.ne.jp/sightseeing/1860"));
  assert.equal(runtime.api.searchText(id).includes("fujisan.ne.jp/sightseeing/1860"), false);
  await runtime.api.load(id);
  const html = runtime.api.render(id);
  assert.equal(html.includes("Sources and citations"), false);
  assert.equal(html.includes("Evidence and editorial status"), false);
  assert.equal(html.includes("Original testimony"), true);
});

test("internal review documents are not loadable or searchable through the visitor API", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  const id = "julia-photo-review-entry-127";
  assert.equal(await runtime.api.load(id), null);
  assert.equal(runtime.api.searchText(id), "");
  assert.equal(runtime.api.isLoaded(id), false);
});

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migrationScript = path.join(repoRoot, "scripts/migrate-legacy-documents.mjs");
const indexScript = path.join(repoRoot, "scripts/build-document-index.mjs");
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

function fixture() {
  return {
    schemaVersion: 1,
    documents: [
      {
        id: "daily-2026-07-25", title: "Water / Uno-Misaki", documentType: "travel-diary",
        date: "2026-07-25", status: "published", languages: ["en"], recordIds: ["photo-251"],
        tags: ["tunnel", "field recording"],
        sourceDocuments: [{ path: "notes/uno-misaki.md", gitBlobSha: "a".repeat(40), role: "original account" }],
        sourceProvenance: [{ sourceId: "field-note-1", reason: "translation reference" }],
        claims: [{ id: "claim-1", statement: "A dated statement", status: "supported" }],
        citations: [{ id: "citation-1", title: "Archive source", url: "https://example.org/source", supports: ["claim-1"] }],
        sections: [{ id: "visit", title: "Visit", blocks: [{ type: "paragraph", text: "Recorded near Uno-Misaki Tunnel." }, { type: "paragraph", text: "宇の岬トンネルを訪れた。" }] }],
      },
      {
        id: "daily-2026-08-road-trip", title: "Kawaguchiko — Kyoto — Osaka", documentType: "travel-diary",
        date: "2026-08", status: "published", languages: ["en"], sections: [{ id: "journey", title: "Journey", blocks: [{ type: "paragraph", text: "A multi-day road trip." }] }],
      },
      {
        id: "japan-trip-2026", title: "Japan / Field Notes", documentType: "travel-journal",
        date: "2026", status: "published", languages: ["en"], sections: [{ id: "overview", title: "Overview", blocks: [{ type: "paragraph", text: "An overview without a day-level date." }] }],
      },
      {
        id: "event-2026-08-15-nagahama-furusato-festival", title: "Nagahama Furusato Festival", documentType: "event-memory",
        date: "2026-08-15", status: "published", recordIds: ["photo-180"], sections: [{ id: "event", title: "Event", blocks: [{ type: "paragraph", text: "Fireworks opened above the lake." }] }],
      },
      {
        id: "julia-photo-review-entry-127", title: "Internal photo review", documentType: "internal-editorial-brief",
        date: "2026-12-01", status: "internal", visibility: "internal",
        sourceProvenance: [{ path: "private-review-source.txt" }],
        sections: [{ id: "review", title: "Review", blocks: [{ type: "paragraph", text: "Unpublished review detail." }] }],
      },
    ],
  };
}

function run(script, args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
}

test("migration maps supported event dates without inventing day precision", (t) => {
  const temp = mkdtempSync(path.join(os.tmpdir(), "jihanki-doc-migration-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const source = path.join(temp, "legacy.json");
  const output = path.join(temp, "data");
  writeFileSync(source, JSON.stringify(fixture(), null, 2));
  const result = run(migrationScript, ["--source", source, "--output-root", output]);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const manifest = readJson(path.join(output, "documents/index.json"));
  const byId = new Map(manifest.documents.map((entry) => [entry.id, entry]));
  assert.equal(byId.get("daily-2026-07-25").path, "events/2026/07/25-daily-2026-07-25/document.json");
  assert.equal(byId.get("daily-2026-08-road-trip").path, "events/2026/08/road-trip/document.json");
  assert.equal(byId.get("japan-trip-2026").path, "documents/journeys/japan-trip-2026/document.json");
  assert.equal(byId.get("event-2026-08-15-nagahama-furusato-festival").path, "events/2026/08/15-event-2026-08-15-nagahama-furusato-festival/document.json");
  assert.equal(byId.get("japan-trip-2026").date, "2026");
  assert.equal(byId.get("daily-2026-08-road-trip").date, "2026-08");
  assert.equal(byId.size, 5);
});

test("migration moves only editorial proof fields and preserves visitor document content", (t) => {
  const temp = mkdtempSync(path.join(os.tmpdir(), "jihanki-doc-sidecar-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const source = path.join(temp, "legacy.json");
  const output = path.join(temp, "data");
  const original = fixture().documents[0];
  writeFileSync(source, JSON.stringify({ schemaVersion: 1, documents: [original] }));
  const result = run(migrationScript, ["--source", source, "--output-root", output]);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const manifest = readJson(path.join(output, "documents/index.json"));
  const entry = manifest.documents[0];
  const body = readJson(path.join(output, entry.path));
  const editorial = readJson(path.join(output, entry.editorialPath));
  const { sourceDocuments, sourceProvenance, claims, citations, ...expectedBody } = original;
  assert.deepEqual(body, expectedBody);
  assert.deepEqual(editorial, { documentId: original.id, sourceDocuments, sourceProvenance, claims, citations });
});

test("document-index builder includes public Latin and Japanese terms but excludes editorial and internal text", (t) => {
  const temp = mkdtempSync(path.join(os.tmpdir(), "jihanki-doc-index-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const source = path.join(temp, "legacy.json");
  const output = path.join(temp, "data");
  writeFileSync(source, JSON.stringify(fixture()));
  const migrated = run(migrationScript, ["--source", source, "--output-root", output]);
  assert.equal(migrated.status, 0, migrated.stderr || migrated.stdout);
  const built = run(indexScript, ["--root", output, "--write"]);
  assert.equal(built.status, 0, built.stderr || built.stdout);
  const index = readJson(path.join(output, "documents/search-index.json"));
  const publicDoc = index.documents.find((item) => item.id === "daily-2026-07-25");
  assert.ok(publicDoc.terms.includes("recorded"));
  assert.ok(publicDoc.terms.includes("宇の岬トンネル"));
  assert.equal(publicDoc.terms.includes("https"), false);
  assert.equal(publicDoc.terms.includes("example"), false);
  assert.equal(index.documents.some((item) => item.id === "julia-photo-review-entry-127"), false);
  const eventIndex = readJson(path.join(output, "events/index.json"));
  assert.deepEqual(eventIndex.events.map((item) => item.id), [
    "daily-2026-07-25",
    "daily-2026-08-road-trip",
    "event-2026-08-15-nagahama-furusato-festival",
  ]);
  const check = run(indexScript, ["--root", output, "--check"]);
  assert.equal(check.status, 0, check.stderr || check.stdout);
  writeFileSync(path.join(output, "documents/search-index.json"), "{}");
  const stale = run(indexScript, ["--root", output, "--check"]);
  assert.notEqual(stale.status, 0);
});

test("migration rejects duplicate IDs and refuses to overwrite existing document files", (t) => {
  const temp = mkdtempSync(path.join(os.tmpdir(), "jihanki-doc-safety-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const source = path.join(temp, "legacy.json");
  const output = path.join(temp, "data");
  const duplicate = fixture();
  duplicate.documents.push({ ...duplicate.documents[0] });
  writeFileSync(source, JSON.stringify(duplicate));
  const rejected = run(migrationScript, ["--source", source, "--output-root", output]);
  assert.notEqual(rejected.status, 0);
  assert.equal(existsSync(path.join(output, "documents/index.json")), false);
  const validSource = path.join(temp, "valid.json");
  writeFileSync(validSource, JSON.stringify({ schemaVersion: 1, documents: [fixture().documents[0]] }));
  mkdirSync(path.join(output, "events/2026/07/25-daily-2026-07-25"), { recursive: true });
  const sentinel = path.join(output, "events/2026/07/25-daily-2026-07-25/document.json");
  writeFileSync(sentinel, "keep-existing");
  const overwrite = run(migrationScript, ["--source", validSource, "--output-root", output]);
  assert.notEqual(overwrite.status, 0);
  assert.equal(readFileSync(sentinel, "utf8"), "keep-existing");
});
