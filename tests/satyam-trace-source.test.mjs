import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createBrowserHarness } from "./helpers/browser-harness.mjs";

const documentsIndexUrl = new URL(
  "../data/documents/index.json",
  import.meta.url,
);
const dataRootUrl = new URL("../data/", import.meta.url);
const manifestUrl = new URL("../data/media-manifest.json", import.meta.url);

test("the Satyam 1 trace uses existing, source-backed archive records and media", async () => {
  const harness = createBrowserHarness();
  await harness.load("data/archive/collections/videos.js");
  await harness.load("data/archive/collections/photos.js");
  await harness.load("data/archive/collections/utau.js");
  await harness.load("data/archive/collections/music.js");
  await harness.load("data/archive/collections/sound.js");
  await harness.load("data/archive/collections/field-recordings.js");
  await harness.load("data/archive/collections/notes.js");
  await harness.load("data/archive/collections/texts.js");
  await harness.load("data/archive/collections/performances.js");
  await harness.load("data/archive.js");
  await harness.load("data/relationships/record-links.js");
  await harness.load("data/relationships/place-links.js");
  await harness.load("data/relationships/trails.js");
  await harness.load("js/relationships.js");

  const archive = harness.window.JIHANKI_ARCHIVE;
  const byId = new Map(archive.map((record) => [record.id, record]));
  const earlier = byId.get("photo-127");
  const visit = byId.get("daily-2026-08-03");
  const present = byId.get("photo-173");

  assert.ok(
    earlier,
    "earlier Satyam 1 photograph must retain its catalogue ID",
  );
  assert.ok(visit, "3 August visit chapter must retain its catalogue ID");
  assert.ok(
    present,
    "present-day Satyam 1 photograph must retain its catalogue ID",
  );

  assert.equal(earlier.type, "image");
  assert.equal(
    earlier.file,
    "media/photo/photos_from_japan/August/3/3.8.26.12.19-2.png",
  );
  assert.match(earlier.description, /earlier ridge\/lookout photograph/i);

  assert.equal(visit.type, "text");
  assert.equal(visit.documentId, "daily-2026-08-03");
  assert.equal(visit.date, "2026-08-03");

  assert.equal(present.type, "image");
  assert.equal(
    present.file,
    "media/photo/photos_from_japan/unidentified_date/addition_4 (1).jpg",
  );
  assert.match(present.description, /present-day grassy clearing/i);
  assert.match(
    present.description,
    /does not show the former Satyam No\. 7 sarin-production plant/i,
  );

  const index = JSON.parse(await readFile(documentsIndexUrl, "utf8"));
  const documentEntry = index.documents.find(
    (entry) => entry.id === visit.documentId,
  );
  assert.ok(
    documentEntry,
    "the visit record must resolve through the canonical manifest",
  );
  const chapter = JSON.parse(
    await readFile(new URL(documentEntry.path, dataRootUrl), "utf8"),
  );
  const editorial = documentEntry.editorialPath
    ? JSON.parse(
        await readFile(
          new URL(documentEntry.editorialPath, dataRootUrl),
          "utf8",
        ),
      )
    : null;
  assert.equal(chapter.id, visit.documentId);
  assert.equal(chapter.status, "source-derived");
  assert.equal(Object.hasOwn(chapter, "sourceProvenance"), false);
  assert.ok(
    Array.isArray(editorial?.sourceProvenance) &&
      editorial.sourceProvenance.length > 0,
  );
  assert.ok(
    editorial.sourceProvenance.some(
      (entry) =>
        entry.migrationStatus === "migrated-to-json; source-file-removed",
    ),
  );

  const visitSection = chapter.sections.find(
    (section) =>
      section.id ===
      "koba-san-drives-us-to-satyam-1-the-former-kamikuishiki-com",
  );
  assert.ok(
    visitSection,
    "the chapter must preserve the Koba-san visit account",
  );
  const sourceText = visitSection.blocks
    .filter((block) => block.type === "paragraph")
    .map((block) => block.text)
    .join("\n");
  assert.match(
    sourceText,
    /Koba-san drove us to the former Kamikuishiki compound/i,
  );
  assert.match(sourceText, /Satyam No\. 7 is separate from the Satyam 1 site/i);

  const imageSources = visitSection.blocks
    .filter((block) => block.type === "image")
    .map((block) => block.src);
  assert.ok(imageSources.includes(earlier.file));
  assert.ok(imageSources.includes(present.file));

  const manifest = JSON.parse(await readFile(manifestUrl, "utf8"));
  const manifestPaths = new Set(manifest.files.map((entry) => entry.path));
  assert.ok(manifestPaths.has(earlier.file));
  assert.ok(manifestPaths.has(present.file));
});

test("the optional Satyam 1 trace completes only after all three stable records are visited", async () => {
  const visited = [];
  const awarded = [];
  const window = {
    addEventListener() {},
    JIHANKI_MUSEUM: { trail: () => visited },
    JIHANKI_COLLECTION: {
      addFieldPass(definition) {
        awarded.push(definition);
        return { created: true };
      },
    },
  };
  const harness = createBrowserHarness({ window });

  await harness.load("data/archive/collections/videos.js");
  await harness.load("data/archive/collections/photos.js");
  await harness.load("data/archive/collections/utau.js");
  await harness.load("data/archive/collections/music.js");
  await harness.load("data/archive/collections/sound.js");
  await harness.load("data/archive/collections/field-recordings.js");
  await harness.load("data/archive/collections/notes.js");
  await harness.load("data/archive/collections/texts.js");
  await harness.load("data/archive/collections/performances.js");
  await harness.load("data/archive.js");
  await harness.load("data/relationships/record-links.js");
  await harness.load("data/relationships/place-links.js");
  await harness.load("data/relationships/trails.js");
  await harness.load("js/relationships.js");
  await harness.load("js/memory-traces.js");

  const trace = harness.window.JIHANKI_MEMORY_TRACES;
  assert.ok(
    trace,
    "the curated trace must initialise when its source links exist",
  );
  assert.equal(trace.traceId, "satyam-1-then-visit-now");
  assert.equal(
    trace.check(),
    false,
    "an incomplete visit trail must not award the trace",
  );

  visited.push(
    { id: "photo-127" },
    { id: "daily-2026-08-03" },
    { id: "photo-173" },
  );

  assert.equal(trace.check(), true);
  assert.equal(awarded.length, 1);
  assert.equal(awarded[0].id, "satyam-1-then-visit-now");
  assert.equal(awarded[0].sourceIds.length, 3);
  assert.equal(awarded[0].sourceIds[0], "photo-127");
  assert.equal(awarded[0].sourceIds[1], "daily-2026-08-03");
  assert.equal(awarded[0].sourceIds[2], "photo-173");
});

test("the Satyam 1 trace keeps its authored relationship edges", async () => {
  const harness = createBrowserHarness();
  await harness.load("data/archive/collections/videos.js");
  await harness.load("data/archive/collections/photos.js");
  await harness.load("data/archive/collections/utau.js");
  await harness.load("data/archive/collections/music.js");
  await harness.load("data/archive/collections/sound.js");
  await harness.load("data/archive/collections/field-recordings.js");
  await harness.load("data/archive/collections/notes.js");
  await harness.load("data/archive/collections/texts.js");
  await harness.load("data/archive/collections/performances.js");
  await harness.load("data/archive.js");
  await harness.load("data/relationships/record-links.js");
  await harness.load("data/relationships/place-links.js");
  await harness.load("data/relationships/trails.js");
  await harness.load("js/relationships.js");

  const definitions = harness.window.JIHANKI_RELATIONSHIPS.linkDefinitions;
  const hasLink = (from, to) =>
    (definitions[from] || []).some((link) => link.id === to);

  assert.equal(hasLink("photo-127", "daily-2026-08-03"), true);
  assert.equal(hasLink("daily-2026-08-03", "photo-127"), true);
  assert.equal(hasLink("daily-2026-08-03", "photo-173"), true);
  assert.equal(hasLink("photo-173", "daily-2026-08-03"), true);
  assert.equal(hasLink("photo-127", "photo-173"), true);
  assert.equal(hasLink("photo-173", "photo-127"), true);
});
