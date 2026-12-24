import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const migrationScript = path.join(
  repoRoot,
  "scripts/migrate-legacy-documents.mjs",
);
const indexScript = path.join(repoRoot, "scripts/build-document-index.mjs");
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

function fixture() {
  return {
    schemaVersion: 1,
    documents: [
      {
        id: "daily-2026-07-25",
        title: "Water / Uno-Misaki",
        documentType: "travel-diary",
        date: "2026-07-25",
        status: "published",
        languages: ["en"],
        recordIds: ["photo-251"],
        tags: ["tunnel", "field recording"],
        sourceDocuments: [
          {
            path: "notes/uno-misaki.md",
            gitBlobSha: "a".repeat(40),
            role: "original account",
          },
        ],
        sourceProvenance: [
          { sourceId: "field-note-1", reason: "translation reference" },
        ],
        claims: [
          {
            id: "claim-1",
            statement: "A dated statement",
            status: "supported",
          },
        ],
        citations: [
          {
            id: "citation-1",
            title: "Archive source",
            url: "https://example.org/source",
            supports: ["claim-1"],
          },
        ],
        sections: [
          {
            id: "visit",
            title: "Visit",
            blocks: [
              { type: "paragraph", text: "Recorded near Uno-Misaki Tunnel." },
              { type: "paragraph", text: "宇の岬トンネルを訪れた。" },
            ],
          },
        ],
      },
      {
        id: "daily-2026-08-road-trip",
        title: "Kawaguchiko — Kyoto — Osaka",
        documentType: "travel-diary",
        date: "2026-08",
        status: "published",
        languages: ["en"],
        sections: [
          {
            id: "journey",
            title: "Journey",
            blocks: [{ type: "paragraph", text: "A multi-day road trip." }],
          },
        ],
      },
      {
        id: "japan-trip-2026",
        title: "Japan / Field Notes",
        documentType: "travel-journal",
        date: "2026",
        status: "published",
        languages: ["en"],
        sections: [
          {
            id: "overview",
            title: "Overview",
            blocks: [
              {
                type: "paragraph",
                text: "An overview without a day-level date.",
              },
            ],
          },
        ],
      },
      {
        id: "event-2026-08-15-nagahama-furusato-festival",
        title: "Nagahama Furusato Festival",
        documentType: "event-memory",
        date: "2026-08-15",
        status: "published",
        recordIds: ["photo-180"],
        sections: [
          {
            id: "event",
            title: "Event",
            blocks: [
              { type: "paragraph", text: "Fireworks opened above the lake." },
            ],
          },
        ],
      },
      {
        id: "julia-photo-review-entry-127",
        title: "Internal photo review",
        documentType: "internal-editorial-brief",
        date: "2026-12-01",
        status: "internal",
        visibility: "internal",
        sourceProvenance: [{ path: "private-review-source.txt" }],
        sections: [
          {
            id: "review",
            title: "Review",
            blocks: [{ type: "paragraph", text: "Unpublished review detail." }],
          },
        ],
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
  const result = run(migrationScript, [
    "--source",
    source,
    "--output-root",
    output,
  ]);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const manifest = readJson(path.join(output, "documents/index.json"));
  const byId = new Map(manifest.documents.map((entry) => [entry.id, entry]));
  assert.equal(
    byId.get("daily-2026-07-25").path,
    "events/2026/07/25-daily-2026-07-25/document.json",
  );
  assert.equal(
    byId.get("daily-2026-08-road-trip").path,
    "events/2026/08/road-trip/document.json",
  );
  assert.equal(
    byId.get("japan-trip-2026").path,
    "documents/journeys/japan-trip-2026/document.json",
  );
  assert.equal(
    byId.get("event-2026-08-15-nagahama-furusato-festival").path,
    "events/2026/08/15-event-2026-08-15-nagahama-furusato-festival/document.json",
  );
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
  writeFileSync(
    source,
    JSON.stringify({ schemaVersion: 1, documents: [original] }),
  );
  const result = run(migrationScript, [
    "--source",
    source,
    "--output-root",
    output,
  ]);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const manifest = readJson(path.join(output, "documents/index.json"));
  const entry = manifest.documents[0];
  const body = readJson(path.join(output, entry.path));
  const editorial = readJson(path.join(output, entry.editorialPath));
  const {
    sourceDocuments,
    sourceProvenance,
    claims,
    citations,
    ...expectedBody
  } = original;
  assert.deepEqual(body, expectedBody);
  assert.deepEqual(editorial, {
    documentId: original.id,
    sourceDocuments,
    sourceProvenance,
    claims,
    citations,
  });
});

test("document-index builder includes public Latin and Japanese terms but excludes editorial and internal text", (t) => {
  const temp = mkdtempSync(path.join(os.tmpdir(), "jihanki-doc-index-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const source = path.join(temp, "legacy.json");
  const output = path.join(temp, "data");
  writeFileSync(source, JSON.stringify(fixture()));
  const migrated = run(migrationScript, [
    "--source",
    source,
    "--output-root",
    output,
  ]);
  assert.equal(migrated.status, 0, migrated.stderr || migrated.stdout);
  const built = run(indexScript, ["--root", output, "--write"]);
  assert.equal(built.status, 0, built.stderr || built.stdout);
  const indexManifest = readJson(
    path.join(output, "documents/search-index/index.json"),
  );
  const indexDocuments = indexManifest.documentShards.flatMap(
    (shard) => readJson(path.join(output, shard.path)).documents,
  );
  const publicDoc = indexDocuments.find(
    (item) => item.id === "daily-2026-07-25",
  );
  assert.ok(publicDoc.terms.includes("recorded"));
  assert.ok(publicDoc.terms.includes("宇の"));
  assert.equal(publicDoc.terms.includes("https"), false);
  assert.equal(publicDoc.terms.includes("example"), false);
  assert.equal(
    indexDocuments.some((item) => item.id === "julia-photo-review-entry-127"),
    false,
  );
  const eventIndex = readJson(path.join(output, "events/index.json"));
  assert.deepEqual(
    eventIndex.events.map((item) => item.id),
    [
      "daily-2026-07-25",
      "daily-2026-08-road-trip",
      "event-2026-08-15-nagahama-furusato-festival",
    ],
  );
  const check = run(indexScript, ["--root", output, "--check"]);
  assert.equal(check.status, 0, check.stderr || check.stdout);
  const firstDocumentShard = path.join(
    output,
    indexManifest.documentShards[0].path,
  );
  writeFileSync(firstDocumentShard, "{}");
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
  const rejected = run(migrationScript, [
    "--source",
    source,
    "--output-root",
    output,
  ]);
  assert.notEqual(rejected.status, 0);
  assert.equal(existsSync(path.join(output, "documents/index.json")), false);
  const validSource = path.join(temp, "valid.json");
  writeFileSync(
    validSource,
    JSON.stringify({ schemaVersion: 1, documents: [fixture().documents[0]] }),
  );
  mkdirSync(path.join(output, "events/2026/07/25-daily-2026-07-25"), {
    recursive: true,
  });
  const sentinel = path.join(
    output,
    "events/2026/07/25-daily-2026-07-25/document.json",
  );
  writeFileSync(sentinel, "keep-existing");
  const overwrite = run(migrationScript, [
    "--source",
    validSource,
    "--output-root",
    output,
  ]);
  assert.notEqual(overwrite.status, 0);
  assert.equal(readFileSync(sentinel, "utf8"), "keep-existing");
});

test("the active archive is fully modular and the legacy aggregate file is absent", () => {
  assert.equal(
    existsSync(path.join(repoRoot, "data/documents.json")),
    false,
    "legacy aggregate file must remain deleted",
  );
  const manifest = readJson(path.join(repoRoot, "data/documents/index.json"));
  const searchManifest = readJson(
    path.join(repoRoot, "data/documents/search-index/index.json"),
  );
  const searchDocuments = searchManifest.documentShards.flatMap(
    (shard) => readJson(path.join(repoRoot, "data", shard.path)).documents,
  );
  const eventIndex = readJson(path.join(repoRoot, "data/events/index.json"));
  assert.equal(manifest.schemaVersion, 2);
  assert.ok(
    manifest.documents.length > 0,
    "document manifest must not be empty",
  );
  const ids = new Set(manifest.documents.map((entry) => entry.id));
  assert.equal(ids.size, manifest.documents.length);
  for (const entry of manifest.documents) {
    const body = readJson(path.join(repoRoot, "data", entry.path));
    assert.equal(body.id, entry.id, "body ID mismatch: " + entry.id);
    assert.ok(Array.isArray(body.sections), "sections missing: " + entry.id);
    for (const field of [
      "sourceDocuments",
      "sourceProvenance",
      "companionAccountProvenance",
      "claims",
      "citations",
    ])
      assert.equal(
        Object.hasOwn(body, field),
        false,
        "editorial field left in visitor body: " + entry.id + " / " + field,
      );
    if (entry.editorialPath) {
      const sidecar = readJson(
        path.join(repoRoot, "data", entry.editorialPath),
      );
      assert.equal(sidecar.documentId, entry.id);
      for (const key of Object.keys(sidecar))
        assert.ok(
          key === "documentId" ||
            [
              "sourceDocuments",
              "sourceProvenance",
              "companionAccountProvenance",
              "claims",
              "citations",
            ].includes(key),
          "unexpected sidecar field: " + entry.id + " / " + key,
        );
    }
  }
  const publicIds = manifest.documents
    .filter((entry) => entry.visibility !== "internal")
    .map((entry) => entry.id)
    .sort();
  assert.deepEqual(searchDocuments.map((entry) => entry.id).sort(), publicIds);
  const eventIds = manifest.documents
    .filter(
      (entry) =>
        entry.path.startsWith("events/") && entry.visibility !== "internal",
    )
    .map((entry) => entry.id)
    .sort();
  assert.deepEqual(eventIndex.events.map((entry) => entry.id).sort(), eventIds);
});
