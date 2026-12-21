#!/usr/bin/env node
/* JIHANKI repository integrity check. */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { validateRecordSchema } from "./archive-schema.mjs";
import { validateMediaManifest } from "./media-manifest.mjs";
import { validateMarkdownRepository } from "./markdown-links.mjs";

const root = process.cwd();
const issues = [];
const report = (message) => issues.push(message);
const read = (relative) => {
  const full = path.join(root, relative);
  if (!existsSync(full)) {
    report("Missing required file: " + relative);
    return "";
  }
  return readFileSync(full, "utf8");
};
const context = vm.createContext({ window: {} });

function checkUniqueLiteralKeys(source, startMarker, endMarker, label) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  if (start < 0 || end < 0) {
    report("Could not inspect " + label + " object keys.");
    return;
  }
  const keys = [
    ...source
      .slice(start, end)
      .matchAll(
        /^\s*(?:"([^"]+)"|([\p{ID_Start}_$][\p{ID_Continue}$]*))\s*:/gmu,
      ),
  ].map((match) => match[1] || match[2]);
  const seen = new Set();
  keys.forEach((key) => {
    if (seen.has(key)) report("Duplicate " + label + " key: " + key);
    seen.add(key);
  });
}
const archiveSource = read("data/archive.js");
const archiveTopLevelKeys = [
  "videos",
  "photos",
  "utau",
  "music",
  "sound",
  "fieldSound",
  "notes",
  "text",
  "performance",
];
const seenArchiveKeys = new Set(archiveTopLevelKeys);
const geographySource = read("js/geography.js");
checkUniqueLiteralKeys(
  geographySource,
  "const a = {",
  "    o = Object.freeze({",
  "geography record-location map",
);
checkUniqueLiteralKeys(
  geographySource,
  "    n = {",
  "    t = Object.freeze({",
  "geography place-description map",
);

try {
  vm.runInContext(read("data/archive/collections/videos.js"), context, {
    filename: "data/archive/collections/videos.js",
  });
  vm.runInContext(read("data/archive/collections/photos.js"), context, {
    filename: "data/archive/collections/photos.js",
  });
  vm.runInContext(read("data/archive/collections/utau.js"), context, {
    filename: "data/archive/collections/utau.js",
  });
  vm.runInContext(read("data/archive/collections/music.js"), context, {
    filename: "data/archive/collections/music.js",
  });
  vm.runInContext(read("data/archive/collections/sound.js"), context, {
    filename: "data/archive/collections/sound.js",
  });
  vm.runInContext(
    read("data/archive/collections/field-recordings.js"),
    context,
    { filename: "data/archive/collections/field-recordings.js" },
  );
  vm.runInContext(read("data/archive/collections/notes.js"), context, {
    filename: "data/archive/collections/notes.js",
  });
  vm.runInContext(read("data/archive/collections/texts.js"), context, {
    filename: "data/archive/collections/texts.js",
  });
  vm.runInContext(read("data/archive/collections/performances.js"), context, {
    filename: "data/archive/collections/performances.js",
  });
  vm.runInContext(read("data/archive.js"), context, {
    filename: "data/archive.js",
  });
  const sourceArchive = context.window.JIHANKI_ARCHIVE || [];
  const sourceIds = sourceArchive.map((record) => record.id);
  const duplicateSourceIds = sourceIds.filter(
    (id, index) => id && sourceIds.indexOf(id) !== index,
  );
  [...new Set(duplicateSourceIds)].forEach((id) =>
    report("Duplicate source archive id: " + id),
  );

  vm.runInContext(read("js/categories.js"), context, {
    filename: "js/categories.js",
  });
  vm.runInContext(read("js/geography.js"), context, {
    filename: "js/geography.js",
  });
  for (const file of [
    "data/relationships/record-links.js",
    "data/relationships/place-links.js",
    "data/relationships/trails.js",
    "data/relationships/events.js",
  ])
    vm.runInContext(read(file), context, { filename: file });
  vm.runInContext(read("js/relationships.js"), context, {
    filename: "js/relationships.js",
  });
  vm.runInContext(read("js/map.js"), context, { filename: "js/map.js" });

  const archive = context.window.JIHANKI_ARCHIVE || [];
  const categories = context.window.JIHANKI_CATEGORIES;
  const validStock = new Set([
    "new",
    "available",
    "low-stock",
    "sold-out",
    "restocking",
    "archived",
    "withdrawn",
  ]);
  const ids = new Set(),
    archiveTitles = new Set(),
    archiveMediaPaths = new Set();

  if (!archive.length) report("Archive is empty or failed to initialise.");
  archive.forEach((record, index) => {
    const prefix = "Record " + (record.id || "#" + (index + 1)) + ": ";
    validateRecordSchema(record).forEach((message) => report(prefix + message));
    if (/\bphoto-\d+\b/i.test(String(record.description || ""))) {
      report(
        prefix +
          "description contains a plain-text photo ID; use curated record relationships instead.",
      );
    }
    for (const field of ["id", "title", "type", "category"]) {
      if (!String(record[field] || "").trim())
        report(prefix + "missing required field " + field);
    }
    if (record.id) {
      if (ids.has(record.id)) report(prefix + "duplicate runtime ID");
      ids.add(record.id);
    }
    if (record.title) {
      if (archiveTitles.has(record.title))
        report(prefix + "duplicate archive title: " + record.title);
      archiveTitles.add(record.title);
    }
    if (record.file) {
      if (archiveMediaPaths.has(record.file))
        report(
          prefix +
            "media file is assigned to more than one archive record: " +
            record.file,
        );
      archiveMediaPaths.add(record.file);
    }
    if (categories?.categoryFor(record) === "unclassified") {
      report(prefix + "unknown physical category alias: " + record.category);
    }
    if (
      !validStock.has(String(record.stock?.status || "available").toLowerCase())
    ) {
      report(prefix + "invalid stock status: " + record.stock?.status);
    }
    for (const field of ["file", "image", "projectPath"]) {
      const target = record[field];
      if (!target || /^https?:\/\//i.test(target)) continue;
      const normalized = path.normalize(String(target).replace(/\\/g, "/"));
      const resolved = path.resolve(root, normalized);
      if (
        path.isAbsolute(String(target)) ||
        normalized.startsWith("..") ||
        (resolved !== root && !resolved.startsWith(root + path.sep))
      ) {
        report(prefix + field + " escapes the repository: " + target);
      } else if (!existsSync(resolved)) {
        report(prefix + field + " does not resolve: " + target);
      }
    }
  });

  const eliSoundGroups = [
    ["eli-texture-aoki-bird-1", "media/sound/eli/textures/aoki_bird_1.opus"],
    [
      "eli-texture-aoki-birds-and-crickets",
      "media/sound/eli/textures/aoki_birds_and_crickets.opus",
    ],
    ["eli-melody-music-box", "media/sound/eli/melodies/music_box.opus"],
    ["nagahama-vox-song_1", "media/sound/eli/vox/song_1.opus"],
    ["eli-fx-uno-misaki-coins", "media/sound/eli/fx/uno_misaki_coins.opus"],
    [
      "jihanki-sfx-coin-drop",
      "media/sound/jihanki-sfx/additional/coin_drop.opus",
    ],
    [
      "jihanki-sfx-obtain-ticket",
      "media/sound/jihanki-sfx/additional/obtain_ticket.opus",
    ],
    [
      "jihanki-sfx-pickup-close",
      "media/sound/jihanki-sfx/additional/pickup_close.opus",
    ],
    [
      "jihanki-sfx-take-off",
      "media/sound/jihanki-sfx/additional/take_off.opus",
    ],
  ];
  for (const [id, file] of eliSoundGroups) {
    const record = archive.find((item) => item.id === id);
    if (!record) report("Missing new sound catalogue record: " + id);
    else if (record.file !== file)
      report("Incorrect sound catalogue path: " + id + " -> " + record.file);
    if (!existsSync(path.join(root, file)))
      report("Missing source sound asset: " + file);
  }
  const legacyShikiRecordIds = ["sound-08", "sound-09"];
  for (const id of legacyShikiRecordIds) {
    if (!archive.some((record) => record.id === id)) {
      report(
        "Legacy Shiki field recording was lost from the runtime archive: " + id,
      );
    }
  }
  const festivalEventId = "event-2026-08-15-nagahama-furusato-festival";
  const festivalRecords = archive.filter(
    (item) =>
      item.metadata?.eventId === festivalEventId &&
      item.type === "audio" &&
      item.metadata?.role === "event-voice",
  );
  if (festivalRecords.length !== 3)
    report(
      "Nagahama Furusato Festival must retain its three individual voice recordings.",
    );
  if (
    festivalRecords.some(
      (item) => item.group !== "Nagahama Furusato Festival / 15 August 2026",
    )
  ) {
    report(
      "Nagahama voice recordings must remain grouped under the dated event collection.",
    );
  }
  const festivalPhotos = archive.filter(
    (item) =>
      item.metadata?.eventId === festivalEventId &&
      item.type === "image" &&
      item.category === "photo",
  );
  const expectedFestivalPhotoIds = ["photo-180"];
  const actualFestivalPhotoIds = festivalPhotos.map((item) => item.id).sort();
  if (
    JSON.stringify(actualFestivalPhotoIds) !==
    JSON.stringify(expectedFestivalPhotoIds)
  ) {
    report(
      "Nagahama event documentation must reference photo-180 only; photo-179 is dated 2 August.",
    );
  }
  const festivalPhoto = festivalPhotos.find((item) => item.id === "photo-180");
  if (
    !festivalPhoto?.file?.endsWith("2.8.26.16.44.jpg") ||
    festivalPhoto.date !== "2026-08-15" ||
    festivalPhoto.metadata?.locations?.length !== 1 ||
    festivalPhoto.metadata.locations[0] !== "Nagahama" ||
    !(festivalPhoto.metadata?.related || []).includes(festivalEventId) ||
    (festivalPhoto.metadata?.related || []).includes("photo-179")
  ) {
    report(
      "Nagahama festival photograph photo-180 must retain its confirmed 15 August date and canonical locality without the 2 August photo-179 link.",
    );
  }
  const separateHanabiPhoto = archive.find((item) => item.id === "photo-179");
  if (
    separateHanabiPhoto?.date !== "2026-08-02T16:38" ||
    separateHanabiPhoto?.metadata?.eventId === festivalEventId ||
    !(separateHanabiPhoto?.metadata?.related || []).includes("daily-2026-08-02")
  ) {
    report(
      "photo-179 must remain a separate 2 August 2026 capture linked to the 2 August daily chapter.",
    );
  }
  const captureTimestampPattern =
    /(?:^|\/)(\d{1,2})\.(\d{1,2})\.(\d{2})\.(\d{2})\.(\d{2})(?:-\d+)?\.[^.]+$/;
  archive.forEach((record) => {
    const match = String(record.file || "").match(captureTimestampPattern);
    if (!match) return;
    const [, day, month, shortYear, hour, minute] = match;
    const expected =
      "20" +
      shortYear +
      "-" +
      String(month).padStart(2, "0") +
      "-" +
      String(day).padStart(2, "0") +
      "T" +
      String(hour).padStart(2, "0") +
      ":" +
      String(minute).padStart(2, "0");
    const festivalEvent = context.window.JIHANKI_EVENT_DATA?.events?.find(
      (event) => event.id === festivalEventId,
    );
    const dateConflict = festivalEvent?.sourceDateConflict;
    const approvedConflict =
      record.id === "photo-180" &&
      festivalEvent?.sourceIds?.includes(record.id) &&
      dateConflict?.recordId === record.id &&
      dateConflict?.sourceFilenameTimestamp === expected &&
      dateConflict?.catalogueDate === record.date &&
      dateConflict?.dateSemantics === "event-association" &&
      dateConflict?.status === "reviewed" &&
      dateConflict?.evidenceDocumentId === "photo-identification-evidence";
    if (record.date !== expected && !approvedConflict) {
      report(
        "Timestamped photo date must match its source filename or carry a narrowly scoped reviewed conflict: " +
          record.id +
          " -> " +
          expected,
      );
    }
  });
  const relationAudit = context.window.JIHANKI_RELATIONSHIPS?.validate?.();
  if (relationAudit?.unresolvedSources?.length) {
    report(
      "Relationship source IDs not found: " +
        relationAudit.unresolvedSources.join(", "),
    );
  }
  if (relationAudit?.unresolvedTargets?.length) {
    relationAudit.unresolvedTargets.forEach(({ from, to, source }) => {
      report("Unresolved " + source + " relationship: " + from + " -> " + to);
    });
  }
  for (const [field, label] of [
    ["duplicateEdges", "Duplicate curated relationship"],
    ["selfLinks", "Self-referencing curated relationship"],
    ["duplicateMetadataEdges", "Duplicate metadata relationship"],
    ["selfMetadataLinks", "Self-referencing metadata relationship"],
    ["duplicatePlaceEdges", "Duplicate geographic relationship"],
  ]) {
    (relationAudit?.[field] || []).forEach((edge) =>
      report(label + ": " + edge.from + " -> " + edge.to),
    );
  }
} catch (error) {
  report("Archive initialisation failed: " + (error?.stack || error));
}

const documentManifestText = read("data/documents/index.json");
const documentSearchIndexManifestText = read(
  "data/documents/search-index/index.json",
);
const documentEventIndexText = read("data/events/index.json");
const structuredDocumentIds = new Set();
if (
  documentManifestText &&
  documentSearchIndexManifestText &&
  documentEventIndexText
) {
  try {
    const manifest = JSON.parse(documentManifestText);
    const searchManifest = JSON.parse(documentSearchIndexManifestText);
    const eventIndex = JSON.parse(documentEventIndexText);
    const documentSearchIndex = {
      schemaVersion: searchManifest.schemaVersion,
      documents: [],
    };
    const expectedPublicCount = manifest.documents.filter(
      (entry) => entry.visibility !== "internal",
    ).length;
    const documentShardKeys = [];
    const documentShardPaths = new Set();
    const termShardKeys = new Set();
    if (
      manifest.schemaVersion !== 2 ||
      !Array.isArray(manifest.documents) ||
      searchManifest.schemaVersion !== 1 ||
      searchManifest.strategy !==
        "alphabetical-document-shards-with-ngram-shard-bitmasks" ||
      !Array.isArray(searchManifest.documentShards) ||
      !Array.isArray(searchManifest.termShards) ||
      searchManifest.documentCount !== expectedPublicCount ||
      searchManifest.termShardCount !== searchManifest.termShards.length ||
      eventIndex.schemaVersion !== 1 ||
      !Array.isArray(eventIndex.events)
    ) {
      report(
        "Modular document, sharded search or event index has an invalid schema.",
      );
    }
    for (const descriptor of searchManifest.documentShards || []) {
      if (
        !descriptor ||
        !/^(?:[a-z]|0-9|other)$/.test(descriptor.key) ||
        descriptor.path !==
          "documents/search-index/documents/" + descriptor.key + ".json" ||
        !Number.isInteger(descriptor.count) ||
        descriptor.count < 1 ||
        documentShardPaths.has(descriptor.path)
      ) {
        report("Invalid or duplicate document search shard descriptor.");
        continue;
      }
      documentShardKeys.push(descriptor.key);
      documentShardPaths.add(descriptor.path);
      try {
        const shard = JSON.parse(read("data/" + descriptor.path));
        if (
          shard.schemaVersion !== 1 ||
          shard.prefix !== descriptor.key ||
          !Array.isArray(shard.documents) ||
          shard.documents.length !== descriptor.count
        ) {
          report("Invalid document search shard: " + descriptor.key);
        } else {
          documentSearchIndex.documents.push(...shard.documents);
        }
      } catch (error) {
        report(
          "Could not read document search shard " +
            descriptor.key +
            ": " +
            error.message,
        );
      }
    }
    if (documentShardKeys.length !== searchManifest.documentShards.length)
      report("Document search shard manifest contains invalid descriptors.");
    if (documentSearchIndex.documents.length !== expectedPublicCount)
      report("Document search shards do not cover every public document.");
    const validShardMask = 2 ** documentShardKeys.length - 1;
    const seenSearchGrams = new Set();
    for (const descriptor of searchManifest.termShards || []) {
      if (
        !descriptor ||
        !/^(?:[a-z]|0-9|other)$/.test(descriptor.key) ||
        descriptor.path !==
          "documents/search-index/terms/" + descriptor.key + ".json" ||
        !Number.isInteger(descriptor.count) ||
        descriptor.count < 1 ||
        termShardKeys.has(descriptor.key)
      ) {
        report("Invalid or duplicate term search shard descriptor.");
        continue;
      }
      termShardKeys.add(descriptor.key);
      try {
        const shard = JSON.parse(read("data/" + descriptor.path));
        if (
          shard.schemaVersion !== 1 ||
          shard.prefix !== descriptor.key ||
          !Array.isArray(shard.grams) ||
          shard.grams.length !== descriptor.count
        ) {
          report("Invalid term search shard: " + descriptor.key);
          continue;
        }
        for (const posting of shard.grams) {
          const first =
            [
              ...String(posting?.gram || "")
                .normalize("NFC")
                .toLocaleLowerCase(),
            ][0] || "";
          const expectedKey = /^[a-z]$/.test(first)
            ? first
            : /^[0-9]$/.test(first)
              ? "0-9"
              : "other";
          if (
            !posting ||
            typeof posting.gram !== "string" ||
            expectedKey !== descriptor.key ||
            !Number.isSafeInteger(posting.mask) ||
            posting.mask <= 0 ||
            posting.mask > validShardMask ||
            seenSearchGrams.has(posting.gram)
          ) {
            report(
              "Invalid or duplicate n-gram shard bitmask: " +
                String(posting?.gram),
            );
          } else seenSearchGrams.add(posting.gram);
        }
      } catch (error) {
        report(
          "Could not read term search shard " +
            descriptor.key +
            ": " +
            error.message,
        );
      }
    }

    if (manifest.schemaVersion === 2 && Array.isArray(manifest.documents)) {
      context.window.JIHANKI_DOCUMENTS = {
        ids: () => manifest.documents.map((entry) => entry.id),
        entries: () =>
          manifest.documents.filter((entry) => entry.visibility !== "internal"),
      };
      const evidenceAudit =
        context.window.JIHANKI_RELATIONSHIPS?.validateEvidenceReferences?.();
      for (const [field, label] of [
        ["unresolvedEventRecords", "Canonical event archive record is missing"],
        ["unresolvedEventSources", "Event source archive record is missing"],
        [
          "unresolvedEventExclusions",
          "Excluded event archive record is missing",
        ],
        ["unresolvedEventPlaces", "Event place reference is unresolved"],
        ["unresolvedEventDocuments", "Event source document is unresolved"],
        ["unresolvedEventDailyChapters", "Event daily chapter is unresolved"],
        ["unresolvedRouteSources", "Route source archive record is missing"],
        ["unresolvedRouteDocuments", "Route source document is unresolved"],
        ["unresolvedRoutePlaces", "Route place reference is unresolved"],
        [
          "unresolvedPlaceEvidenceDocuments",
          "Place evidence document is unresolved",
        ],
        [
          "unresolvedPlaceEvidenceRecords",
          "Place evidence archive record is missing",
        ],
      ]) {
        (evidenceAudit?.[field] || []).forEach((reference) =>
          report(label + ": " + JSON.stringify(reference)),
        );
      }
    }
    const editorialFields = new Set([
      "sourceDocuments",
      "sourceProvenance",
      "companionAccountProvenance",
      "claims",
      "citations",
    ]);
    const manifestIds = new Set();
    const bodyPaths = new Set();
    const editorialPaths = new Set();
    const payload = {
      schemaVersion: 1,
      documents: manifest.documents
        .map((entry) => {
          if (
            !entry ||
            typeof entry.id !== "string" ||
            !entry.id.trim() ||
            manifestIds.has(entry.id)
          ) {
            report(
              "Invalid or duplicate modular document manifest ID: " +
                String(entry?.id),
            );
            return null;
          }
          manifestIds.add(entry.id);
          if (
            typeof entry.path !== "string" ||
            !(
              entry.path.startsWith("events/") ||
              entry.path.startsWith("documents/")
            ) ||
            entry.path.split("/").includes("..") ||
            bodyPaths.has(entry.path)
          ) {
            report(
              "Invalid or duplicate modular document body path: " +
                entry.id +
                " -> " +
                entry.path,
            );
            return null;
          }
          bodyPaths.add(entry.path);
          let body;
          try {
            body = JSON.parse(read("data/" + entry.path));
          } catch (error) {
            report(
              "Invalid modular document body: " +
                entry.id +
                " / " +
                error.message,
            );
            return null;
          }
          if (body.id !== entry.id)
            report("Manifest/body ID mismatch: " + entry.id + " -> " + body.id);
          const document = { ...body };
          if (entry.editorialPath) {
            if (
              typeof entry.editorialPath !== "string" ||
              !entry.editorialPath.startsWith("editorial/documents/") ||
              entry.editorialPath.split("/").includes("..") ||
              editorialPaths.has(entry.editorialPath)
            ) {
              report(
                "Invalid or duplicate editorial sidecar path: " +
                  entry.id +
                  " -> " +
                  entry.editorialPath,
              );
            } else {
              editorialPaths.add(entry.editorialPath);
              try {
                const sidecar = JSON.parse(read("data/" + entry.editorialPath));
                if (sidecar.documentId !== entry.id)
                  report("Editorial sidecar ID mismatch: " + entry.id);
                Object.keys(sidecar)
                  .filter(
                    (key) => key !== "documentId" && !editorialFields.has(key),
                  )
                  .forEach((key) =>
                    report(
                      "Unexpected editorial sidecar field: " +
                        entry.id +
                        " / " +
                        key,
                    ),
                  );
                editorialFields.forEach((field) => {
                  if (Object.prototype.hasOwnProperty.call(sidecar, field))
                    document[field] = sidecar[field];
                });
              } catch (error) {
                report(
                  "Invalid editorial sidecar: " +
                    entry.id +
                    " / " +
                    error.message,
                );
              }
            }
          }
          return document;
        })
        .filter(Boolean),
    };
    const publicIds = new Set(
      manifest.documents
        .filter((entry) => entry.visibility !== "internal")
        .map((entry) => entry.id),
    );
    const searchIds = new Set();
    documentSearchIndex.documents.forEach((entry) => {
      if (
        !entry ||
        !publicIds.has(entry.id) ||
        searchIds.has(entry.id) ||
        !Array.isArray(entry.terms) ||
        entry.terms.some((term) => typeof term !== "string")
      ) {
        report(
          "Invalid or duplicate public search entry: " + String(entry?.id),
        );
      } else searchIds.add(entry.id);
    });
    for (const id of publicIds)
      if (!searchIds.has(id))
        report("Public document missing from search index: " + id);
    for (const entry of manifest.documents) {
      if (entry.visibility === "internal" && searchIds.has(entry.id))
        report(
          "Internal document leaked into public search index: " + entry.id,
        );
    }
    const expectedEventIds = manifest.documents
      .filter(
        (entry) =>
          entry.path.startsWith("events/") && entry.visibility !== "internal",
      )
      .map((entry) => entry.id)
      .sort();
    const actualEventIds = eventIndex.events.map((entry) => entry.id).sort();
    if (JSON.stringify(expectedEventIds) !== JSON.stringify(actualEventIds))
      report("Dated event index does not match the modular manifest.");
    if (payload.schemaVersion !== 1 || !Array.isArray(payload.documents)) {
      report(
        "Structured documents must use schemaVersion 1 and contain a documents array.",
      );
    } else {
      payload.documents.forEach((document) => {
        if (
          !document ||
          typeof document.id !== "string" ||
          !document.id.trim()
        ) {
          report("Structured document is missing a stable ID.");
          return;
        }
        if (structuredDocumentIds.has(document.id))
          report("Duplicate structured document ID: " + document.id);
        structuredDocumentIds.add(document.id);
        if (!String(document.title || "").trim())
          report("Structured document " + document.id + " is missing a title.");
        if (!Array.isArray(document.sections))
          report(
            "Structured document " +
              document.id +
              " must have a sections array.",
          );
        for (const field of ["recordIds", "entityIds"]) {
          const values = Array.isArray(document[field]) ? document[field] : [];
          const seenValues = new Set();
          values.forEach((value) => {
            if (seenValues.has(value))
              report(
                "Duplicate " +
                  field +
                  " value in " +
                  document.id +
                  ": " +
                  value,
              );
            seenValues.add(value);
          });
        }
        const sectionIds = new Set();
        (document.sections || []).forEach((section) => {
          if (sectionIds.has(section.id))
            report(
              "Duplicate section ID in " + document.id + ": " + section.id,
            );
          sectionIds.add(section.id);
        });
        (document.claims || []).forEach((claim) => {
          const seenRecordIds = new Set();
          (claim.recordIds || []).forEach((recordId) => {
            if (seenRecordIds.has(recordId))
              report(
                "Duplicate claim record ID in " +
                  document.id +
                  " / " +
                  claim.id +
                  ": " +
                  recordId,
              );
            seenRecordIds.add(recordId);
          });
        });
        if (
          document.sourceDocuments !== undefined &&
          !Array.isArray(document.sourceDocuments)
        ) {
          report(
            "Structured document " +
              document.id +
              " sourceDocuments must be an array.",
          );
        }
        (document.sourceDocuments || []).forEach((source) => {
          if (
            !source ||
            typeof source.path !== "string" ||
            !/^[a-f0-9]{40}$/i.test(source.gitBlobSha || "")
          ) {
            report(
              "Structured document " +
                document.id +
                " has invalid source provenance.",
            );
          }
        });
        const citationIds = new Set(
          (document.citations || []).map((citation) => citation.id),
        );
        const claimIds = new Set(
          (document.claims || []).map((claim) => claim.id),
        );
        (document.citations || []).forEach((citation) => {
          try {
            const url = new URL(citation.url);
            if (!["http:", "https:"].includes(url.protocol))
              report(
                "Unsafe citation URL in " + document.id + ": " + citation.url,
              );
          } catch (_) {
            report(
              "Invalid citation URL in " + document.id + ": " + citation.url,
            );
          }
          if (!citation.id || !String(citation.title || "").trim())
            report("Citation in " + document.id + " needs an ID and title.");
          (citation.supports || []).forEach((id) => {
            if (!claimIds.has(id))
              report(
                "Citation points to an unknown claim: " +
                  document.id +
                  " -> " +
                  id,
              );
          });
        });
        (document.claims || []).forEach((claim) => {
          if (!claim.id || !String(claim.statement || "").trim())
            report("Claim in " + document.id + " needs an ID and statement.");
          (claim.citationIds || []).forEach((id) => {
            if (!citationIds.has(id))
              report(
                "Claim points to an unknown citation: " +
                  document.id +
                  " -> " +
                  id,
              );
          });
        });
        const visitBlocks = (blocks) =>
          (blocks || []).forEach((block) => {
            if (
              !block ||
              typeof block !== "object" ||
              typeof block.type !== "string"
            ) {
              report(
                "Invalid content block in structured document " + document.id,
              );
              return;
            }
            if (
              (block.type === "image" || block.type === "audio") &&
              typeof block.src === "string" &&
              !/^https?:\/\//i.test(block.src)
            ) {
              const resolved = path.resolve(root, block.src);
              if (
                !resolved.startsWith(root + path.sep) ||
                !existsSync(resolved)
              ) {
                report(
                  "Structured document media path does not resolve: " +
                    document.id +
                    " -> " +
                    block.src,
                );
              }
            }
            if (
              block.type === "list" &&
              (!Array.isArray(block.items) ||
                block.items.some((item) => typeof item !== "string"))
            ) {
              report("Structured document list is invalid: " + document.id);
            }
            if (
              block.type === "include-fragment" &&
              !Object.prototype.hasOwnProperty.call(
                document.sharedFragments || {},
                block.fragmentId,
              )
            ) {
              report(
                "Missing shared fragment: " +
                  document.id +
                  " -> " +
                  block.fragmentId,
              );
            }
          });
        (document.sections || []).forEach((section) => {
          if (
            !section ||
            typeof section.id !== "string" ||
            !Array.isArray(section.blocks)
          ) {
            report("Invalid section in structured document " + document.id);
            return;
          }
          visitBlocks(section.blocks);
        });
        Object.values(document.sharedFragments || {}).forEach(visitBlocks);
      });
      const aokigaharaDossier = payload.documents.find(
        (document) => document.id === "aokigahara-pentalogy",
      );
      if (
        !aokigaharaDossier?.sourceDocuments?.some(
          (source) =>
            source.path === "info.md" &&
            source.gitBlobSha === "9f4a1e25fe015f03fcfd76118066d2fef2e65f0e",
        )
      ) {
        report(
          "The original info.md path and exact Git blob SHA must remain in aokigahara-pentalogy provenance.",
        );
      }
      const projectStatement = (aokigaharaDossier?.sections || []).find(
        (section) => section.id === "project-statement",
      );
      const projectStatementText = (projectStatement?.blocks || [])
        .map((block) => block.text || "")
        .join("\\n");
      if (aokigaharaDossier?.title !== "FUJI SONIC PI — AOKIGAHARA PENTALOGY") {
        report("Aokigahara dossier must use the public album title.");
      }
      if (!projectStatementText.includes("We left a recorder in the forest")) {
        report(
          "Aokigahara project statement must retain the field-recording origin in a shared first-person account.",
        );
      }
      const musicFlow = (aokigaharaDossier?.sections || []).find(
        (section) => section.id === "system-flow",
      );
      const musicFlowText = (musicFlow?.blocks || [])
        .map((block) => block.text || "")
        .join("\\n");
      if (
        musicFlow?.title !== "HOW THE MUSIC UNFOLDS" ||
        /INITIAL CONDITIONS|INDEPENDENT PROCESSES|PROBABILISTIC EVENTS|STATE ACCUMULATION/i.test(
          musicFlowText,
        )
      ) {
        report(
          "Aokigahara's old SYSTEM FLOW ladder must remain replaced by the human-readable explanation.",
        );
      }
      const mountainRemembers = (context.window.JIHANKI_ARCHIVE || []).find(
        (record) => record.id === "mountain-remembers-mv",
      );
      const mountainDescription = String(mountainRemembers?.description || "");
      if (
        ![
          "Mount Fuji",
          "Fuji Five Lakes",
          "Aokigahara",
          "Lake Saiko",
          "field recordings",
        ].every((term) => mountainDescription.includes(term))
      ) {
        report(
          "The Mountain Remembers archive description must retain its journey locations and field-recording context.",
        );
      }
      const dynaDiary = payload.documents.find(
        (document) => document.id === "dynakyris-japan-corroborations",
      );
      if (
        !dynaDiary?.notes?.some((note) =>
          note.toLowerCase().includes("not verbatim quotations"),
        )
      ) {
        report(
          "DYNAKYRIS diary summaries must remain explicitly labelled as non-verbatim summaries.",
        );
      }
      const dynaArchiveRecord = (context.window.JIHANKI_ARCHIVE || []).find(
        (record) => record.id === "dynakyris-japan-corroborations",
      );
      const dynaSource = dynaDiary?.sourceDocuments?.find(
        (source) =>
          source.path ===
            "documents/notes/dynakyris-japan-corroborations-2026-11-27.md" &&
          source.gitBlobSha === "c27283599fd4aa31428d0158482c228ac44a2b47",
      );
      if (!dynaSource)
        report(
          "DYNAKYRIS diary source path and exact original Git blob SHA must remain in provenance.",
        );
      if (dynaArchiveRecord?.documentId !== "dynakyris-japan-corroborations")
        report(
          "DYNAKYRIS archive record must point to its stable structured documentId.",
        );
      if (
        dynaDiary?.sections?.length !== 2 ||
        dynaDiary?.sections?.some((section) => section.id === "overview")
      ) {
        report(
          "DYNAKYRIS diary should keep only its two separate dated sections; the repeated overview section must be removed.",
        );
      }
      const dynaBodyText = [
        ...(dynaDiary?.notes || []),
        ...(dynaDiary?.sections || []).flatMap((section) =>
          (section.blocks || []).map((block) => block.text || ""),
        ),
      ].join(" ");
      const dynaDisclaimerCount = (
        dynaBodyText.match(/not verbatim quotations/gi) || []
      ).length;
      if (dynaDisclaimerCount !== 1)
        report(
          "DYNAKYRIS non-verbatim-summary disclaimer must appear exactly once.",
        );
      if (
        /\bphoto-\d+\b/i.test(
          (dynaDiary?.sections || [])
            .flatMap((section) =>
              (section.blocks || []).map((block) => block.text || ""),
            )
            .join(" "),
        )
      ) {
        report(
          "DYNAKYRIS diary prose must not contain plain-text photo IDs; use archive relationships.",
        );
      }
      if (!dynaDiary?.recordIds?.includes("photo-22"))
        report(
          "DYNAKYRIS diary document must retain the typed photo-22 relationship in recordIds.",
        );
      const dynaGraphIds = new Set(
        (
          context.window.JIHANKI_RELATIONSHIPS?.links(dynaArchiveRecord) || []
        ).map((link) => link.id),
      );
      if (!dynaGraphIds.has("photo-22"))
        report("DYNAKYRIS diary is missing its curated photo-22 relationship.");
      const repeatedLongText = new Map();
      payload.documents.forEach((document) =>
        (document.sections || []).forEach((section) =>
          (section.blocks || []).forEach((block) => {
            if (
              !["paragraph", "quote"].includes(block.type) ||
              typeof block.text !== "string"
            )
              return;
            const normalized = block.text
              .replace(/\s+/g, " ")
              .trim()
              .toLowerCase();
            if (normalized.length < 120) return;
            const references = repeatedLongText.get(normalized) || [];
            references.push(document.id + "/" + section.id);
            repeatedLongText.set(normalized, references);
          }),
        ),
      );
      repeatedLongText.forEach((references, text) => {
        const documents = new Set(
          references.map((reference) => reference.split("/")[0]),
        );
        if (documents.size > 1) {
          report(
            "Repeated long paragraph/quote across documents: " +
              references.join(", "),
          );
        }
      });
      const runtimeArchiveIds = new Set(
        (context.window.JIHANKI_ARCHIVE || []).map((record) => record.id),
      );
      payload.documents.forEach((document) => {
        (document.eventDocumentIds || []).forEach((eventDocumentId) => {
          if (!structuredDocumentIds.has(eventDocumentId)) {
            report(
              "Journey references a missing canonical event document: " +
                document.id +
                " -> " +
                eventDocumentId,
            );
          }
        });
        (document.recordIds || []).forEach((recordId) => {
          if (!runtimeArchiveIds.has(recordId)) {
            report(
              "Structured document references a missing archive record: " +
                document.id +
                " -> " +
                recordId,
            );
          }
        });
      });
      (context.window.JIHANKI_ARCHIVE || []).forEach((record) => {
        if (
          record.documentId &&
          !structuredDocumentIds.has(record.documentId)
        ) {
          report(
            "Archive record references a missing structured document: " +
              record.id +
              " -> " +
              record.documentId,
          );
        }
      });
      const expectedDocumentMappings = [
        ["daily-2026-07-20", "daily-2026-07-20"],
        ["daily-2026-07-21", "daily-2026-07-21"],
        ["daily-2026-07-22", "daily-2026-07-22"],
        ["daily-2026-07-23", "daily-2026-07-23"],
        ["daily-2026-07-24", "daily-2026-07-24"],
        ["daily-2026-07-25", "daily-2026-07-25"],
        ["daily-2026-07-26", "daily-2026-07-26"],
        ["daily-2026-07-27", "daily-2026-07-27"],
        ["daily-2026-07-28", "daily-2026-07-28"],
        ["daily-2026-07-29", "daily-2026-07-29"],
        ["daily-2026-07-31", "daily-2026-07-31"],
        ["daily-2026-08-01", "daily-2026-08-01"],
        ["daily-2026-08-02", "daily-2026-08-02"],
        ["daily-2026-08-03", "daily-2026-08-03"],
        ["daily-2026-08-18", "daily-2026-08-18"],
        ["daily-2026-08-road-trip", "daily-2026-08-road-trip"],
        ["first-jihanki-note", "first-jihanki-note"],
        ["dynakyris-japan-corroborations", "dynakyris-japan-corroborations"],
        [
          "event-2026-08-15-nagahama-furusato-festival",
          "event-2026-08-15-nagahama-furusato-festival",
        ],
        ["takismana-fujisan", "takismana-fujisan"],
        ["takismana-katori", "takismana-katori"],
        ["jihanki-statement", "aokigahara-pentalogy"],
      ];
      const archiveById = new Map(
        (context.window.JIHANKI_ARCHIVE || []).map((record) => [
          record.id,
          record,
        ]),
      );
      const museumAliases = [
        "Kawaguchiko Automobile Museum",
        "FUJI Retromobile Museum",
        "FUJI Retromobile Museum & Air Museum HIKO KAN",
        "Air Museum HIKO KAN",
        "HIKO KAN",
        "Hiko Kan",
        "河口湖自動車博物館・飛行館",
      ];
      const japanTripPlaces =
        context.window.JIHANKI_GEOGRAPHY?.locations(
          archiveById.get("japan-trip-2026"),
        ) || [];
      const canonicalMuseum = "Kawaguchiko Motor and Aviation Museum";
      if (
        japanTripPlaces.filter((place) => place === canonicalMuseum).length !==
        1
      ) {
        report(
          "Japan-trip geography must contain one canonical Kawaguchiko Motor and Aviation Museum entry.",
        );
      }
      museumAliases.forEach((alias) => {
        if (japanTripPlaces.includes(alias))
          report("Museum alias remains a separate geography place: " + alias);
        if (
          context.window.JIHANKI_GEOGRAPHY?.description(alias) !==
          context.window.JIHANKI_GEOGRAPHY?.description(canonicalMuseum)
        ) {
          report(
            "Museum alias does not resolve to the canonical place description: " +
              alias,
          );
        }
      });
      const placeAliases = [
        ["Fuji Dragon Tower", "Fujisan Dragon Tower"],
        ["Fujinokuni Tagonoura Minato Park", "Tagonoura Minato Park"],
        ["Dreamtonics Headquarters", "Akihabara"],
        ["Denden Town", "Nipponbashi"],
        ["Katori Shrine", "Katori Jingu"],
        ["Mount Koyodai", "Koyodai"],
        ["Ueno Castle", "Ueno Castle (Iga-Ueno)"],
        ["万物創造房", "Banbutsu Sōzō-bō"],
      ];
      placeAliases.forEach(([alias, canonical]) => {
        if (japanTripPlaces.includes(alias))
          report("Place alias remains a separate map location: " + alias);
        if (!japanTripPlaces.includes(canonical))
          report(
            "Place alias did not resolve to its canonical map location: " +
              alias +
              " -> " +
              canonical,
          );
      });
      const requiredMapPlaces = [
        "Shizuoka",
        "Kawaguchiko Motor and Aviation Museum",
        "Kawaguchiko Museum of Art",
        "Lake Motosuko",
        "Harajuku",
        "Takeshita-dori",
        "Shibuya",
        "Nipponbashi",
        "Fujisan Dragon Tower",
        "Tagonoura Minato Park",
        "Katori Jingu",
        "Ueno Castle (Iga-Ueno)",
        "Koyodai",
        "Banbutsu Sōzō-bō",
        "Akihabara",
        "Kinkaku-ji",
        "Japan Kanji Museum & Library",
      ];
      const mapPositions = context.window.JIHANKI_MAP?.positions || {};
      const geographyPlaces =
        context.window.JIHANKI_GEOGRAPHY?.places?.() || [];
      geographyPlaces.forEach((place) => {
        const nonPointReason = String(place.nonPointReason || "").trim();
        if (!mapPositions[place.name] && !nonPointReason) {
          report(
            "Named geography location has no map coordinate or explicit non-point rationale: " +
              place.name,
          );
        }
      });
      const mapHtml = context.window.JIHANKI_MAP?.render("geography") || "";
      requiredMapPlaces.forEach((place) => {
        if (!japanTripPlaces.includes(place))
          report(
            "Japan-trip geography is missing canonical map place: " + place,
          );
        if (!mapPositions[place])
          report("Map coordinate is missing for named place: " + place);
        const mapLabel = place.replaceAll("&", "&amp;");
        if (
          !mapHtml.includes(
            'aria-label="Open ' + mapLabel + ' archive location"',
          )
        ) {
          report(
            "Map does not render a visible, labelled pin for place: " + place,
          );
        }
      });
      if (!mapHtml.includes("静岡県"))
        report(
          "Shizuoka's Japanese prefecture label is missing from the rendered map.",
        );
      const saikoneonLocationRecords = Array.from(archiveById.values()).filter(
        (record) =>
          context.window.JIHANKI_GEOGRAPHY?.locations(record).includes(
            "SAIKONEON",
          ),
      );
      if (saikoneonLocationRecords.length) {
        report(
          "SAIKONEON is a project/persona reference, not a geographic location; remove it from location metadata for: " +
            saikoneonLocationRecords.map((record) => record.id).join(", "),
        );
      }

      const kadoyaDoc = payload.documents.find(
        (document) => document.id === "kadoya-shoten-miura",
      );
      const connectedSection = kadoyaDoc?.sections?.find((section) =>
        /connected archive records/i.test(section.title),
      );
      const connectedRefs = new Set();
      const collectConnectedRefs = (value) => {
        if (typeof value === "string") {
          const matches = value.match(/\b(?:photo|dance)-\d+\b/g) || [];
          matches.forEach((id) => connectedRefs.add(id));
        } else if (Array.isArray(value)) {
          value.forEach(collectConnectedRefs);
        } else if (value && typeof value === "object") {
          Object.values(value).forEach(collectConnectedRefs);
        }
      };
      collectConnectedRefs(connectedSection?.blocks || []);
      const kadoyaRecord = archiveById.get("person-miura-masashige");
      const kadoyaLinks = new Set(
        (context.window.JIHANKI_RELATIONSHIPS?.links(kadoyaRecord) || []).map(
          (link) => link.id,
        ),
      );
      ["photo-183", "photo-29", "dance-2"].forEach((id) => {
        if (!connectedRefs.has(id))
          report("Kadoya connected-record list is missing " + id + ".");
        if (!(kadoyaDoc?.recordIds || []).includes(id))
          report("Kadoya document recordIds is missing " + id + ".");
        if (!kadoyaLinks.has(id))
          report("Kadoya relationship graph is missing " + id + ".");
      });
      const prosePhotoFilenames = payload.documents.flatMap((document) =>
        (document.sections || []).flatMap((section) =>
          (section.blocks || [])
            .filter(
              (block) =>
                block.type === "paragraph" &&
                /(?:addition_[1-9]\s*\(\d+\)\.(?:jpg|jpeg|png)|taki_photos\s*\(\d+\)\.(?:jpg|jpeg|png))/i.test(
                  String(block.text || ""),
                ),
            )
            .map((block) => document.id + "/" + section.id + ": " + block.text),
        ),
      );
      if (prosePhotoFilenames.length) {
        report(
          "Raw photo filenames remain as paragraph labels instead of rendered images: " +
            prosePhotoFilenames.join(" | "),
        );
      }
      const ropewayA = archiveById.get("photo-188");
      const ropewayB = archiveById.get("photo-187");
      const ropewayAIds = new Set(
        (context.window.JIHANKI_RELATIONSHIPS?.links(ropewayA) || []).map(
          (link) => link.id,
        ),
      );
      const ropewayBIds = new Set(
        (context.window.JIHANKI_RELATIONSHIPS?.links(ropewayB) || []).map(
          (link) => link.id,
        ),
      );
      if (!ropewayAIds.has("photo-187") || !ropewayBIds.has("photo-188")) {
        report(
          "The photo-187 / photo-188 ropeway pair must remain linked in both directions.",
        );
      }
      const curatedPhotoPairs = [
        ["photo-14", "photo-137"],
        ["photo-29", "photo-183"],
        ["photo-130", "photo-128"],
        ["photo-173", "photo-127"],
        ["photo-182", "photo-181"],
        ["photo-184", "photo-128"],
        ["photo-184", "photo-130"],
        ["photo-188", "photo-187"],
        ["photo-206", "photo-251"],
        ["photo-248", "photo-169"],
        ["photo-251", "photo-206"],
      ];
      curatedPhotoPairs.forEach(([sourceId, targetId]) => {
        const source = archiveById.get(sourceId);
        const target = archiveById.get(targetId);
        const linkedIds = new Set(
          (context.window.JIHANKI_RELATIONSHIPS?.links(source) || []).map(
            (link) => link.id,
          ),
        );
        if (!linkedIds.has(targetId))
          report(
            "Missing curated photo relationship: " +
              sourceId +
              " -> " +
              targetId,
          );
        if (
          !target ||
          !(target.category === "photo" || target.type === "image") ||
          !(target.image || target.file)
        ) {
          report(
            "Curated photo relationship has no image target: " +
              sourceId +
              " -> " +
              targetId,
          );
        }
      });

      const machineSource = read("js/machine.js");
      const discoverySource = read("js/discovery.js");
      if (
        !machineSource.includes('class="relation-media"') ||
        !discoverySource.includes('class="relation-media"')
      ) {
        report(
          "Related archive records must render image thumbnails in both the record panel and Memory Archaeology.",
        );
      }

      const migratedSourcePaths = new Set([
        "documents/notes/daily/2026-07-20.md",
        "documents/notes/daily/2026-07-21.md",
        "documents/notes/daily/2026-07-22.md",
        "documents/notes/daily/2026-07-23.md",
        "documents/notes/daily/2026-07-24.md",
        "documents/notes/daily/2026-07-25.md",
        "documents/notes/daily/2026-07-26.md",
        "documents/notes/daily/2026-07-27.md",
        "documents/notes/daily/2026-07-28.md",
        "documents/notes/daily/2026-07-29.md",
        "documents/notes/daily/2026-07-31.md",
        "documents/notes/daily/2026-08-01.md",
        "documents/notes/daily/2026-08-02.md",
        "documents/notes/daily/2026-08-03.md",
        "documents/notes/daily/2026-08-18.md",
        "documents/notes/daily/2026-08-road-trip.md",
        "documents/notes/first-jihanki.md",
        "documents/notes/events/2026-08-15-nagahama-furusato-festival.md",
        "documents/notes/takismana-fujisan.md",
        "documents/notes/takismana-katori.md",
        "info.md",
      ]);
      expectedDocumentMappings.forEach(([recordId, documentId]) => {
        const record = archiveById.get(recordId);
        if (!record)
          report("Missing migrated archive catalogue record: " + recordId);
        else {
          if (record.documentId !== documentId)
            report(
              "Migrated record has incorrect documentId: " +
                recordId +
                " -> " +
                (record.documentId || "(missing)"),
            );
          if (record.file && migratedSourcePaths.has(record.file))
            report(
              "Migrated catalogue record still depends on Markdown: " +
                recordId +
                " -> " +
                record.file,
            );
        }
      });
      if (structuredDocumentIds.has("daily-2026-07-30"))
        report("A standalone 30 July chapter must not be invented.");
      for (let day = 4; day <= 17; day++) {
        const date = "2026-08-" + String(day).padStart(2, "0");
        if (structuredDocumentIds.has("daily-" + date))
          report(
            "An unsupported standalone August chapter was created: " + date,
          );
      }
      const documentContext = vm.createContext({
        window: {},
        URL,
        location: { href: "https://jihanki.invalid/" },
        fetch: async (resource) => {
          const relative = String(resource).replace(/^\.\//, "");
          const target = path.resolve(root, relative);
          if (!target.startsWith(root + path.sep) || !existsSync(target))
            return { ok: false, status: 404, json: async () => null };
          return {
            ok: true,
            json: async () => JSON.parse(readFileSync(target, "utf8")),
          };
        },
        console: {
          error: (...args) =>
            report("Structured document runtime: " + args.join(" ")),
        },
      });
      try {
        vm.runInContext(read("js/shared/regex.js"), documentContext, {
          filename: "js/shared/regex.js",
        });
        vm.runInContext(read("js/shared/text.js"), documentContext, {
          filename: "js/shared/text.js",
        });
        vm.runInContext(read("js/archive-documents.js"), documentContext, {
          filename: "js/archive-documents.js",
        });
        const loaded = await documentContext.window.JIHANKI_DOCUMENTS_READY;
        if (!loaded)
          report(
            "Structured document runtime failed to load modular document indexes.",
          );
        const festivalEventId = "event-2026-08-15-nagahama-furusato-festival";
        const festivalDocumentForLinks = payload.documents.find(
          (document) => document.id === festivalEventId,
        );
        if (!festivalDocumentForLinks) {
          report("Nagahama festival structured event document is missing.");
        } else {
          for (const id of [
            festivalEventId,
            "photo-180",
            "nagahama-vox-song_1",
            "nagahama-vox-song_2",
            "nagahama-vox-story",
          ]) {
            if (!(festivalDocumentForLinks.recordIds || []).includes(id)) {
              report(
                "Nagahama event document recordIds must include its exact event material: " +
                  id,
              );
            }
          }
        }
        await documentContext.window.JIHANKI_DOCUMENTS?.prepareQuery?.(
          "nagahama furusato festival",
        );
        const festivalSearchText =
          documentContext.window.JIHANKI_DOCUMENTS?.searchText?.(
            festivalEventId,
          ) || "";
        if (
          !["nagahama", "furusato", "festival"].every((term) =>
            festivalSearchText.includes(term),
          ) ||
          festivalSearchText.includes("photo-179")
        ) {
          report(
            "Nagahama event material must remain discoverable through the structured document full-text index.",
          );
        }

        const searchText = documentContext.window.JIHANKI_DOCUMENTS?.searchText;
        const renderDocument = documentContext.window.JIHANKI_DOCUMENTS?.render;
        if (documentContext.window.JIHANKI_DOCUMENTS?.get?.("archive-rotation"))
          report(
            "Retired archive concept should not be exposed as a live document.",
          );
        const searchChecks = [
          ["fuji-six-yokai", "pos eugene"],
          ["aokigahara-pentalogy", "kagura machine"],
          ["kadoya-shoten-miura", "三浦正重"],
          ["japan-trip-2026", "ryugu cave"],
          ["japan-trip-2026", "lake saiko"],
          ["japan-trip-2026", "kanji museum"],
          ["japan-trip-2026", "katori shrine"],
          ["japan-trip-2026", "nagahama furusato festival"],
          ["japan-trip-2026", "dragon tower"],
          ["japan-trip-2026", "kawaguchiko"],
          ["japan-trip-2026", "kawaguchiko museum of art"],
          ["japan-trip-2026", "ukiyo-e"],
          ["japan-trip-2026", "banbutsu"],
          ["japan-trip-2026", "teto-related items"],
          ["japan-trip-2026", "re-recorded as"],
          ["japan-trip-2026", "akatsuki"],
          ["japan-trip-2026", "spider / ガラス蜘蛛"],
          ["japan-trip-2026", "recorded in japan"],
          ["japan-trip-2026", "fuji dragon tower"],
          ["japan-trip-2026", "tagonoura minato park"],
          ["japan-trip-2026", "denden town"],
          ["japan-trip-2026", "nipponbashi"],
          ["japan-trip-2026", "harajuku"],
          ["japan-trip-2026", "takeshita-dori"],
          ["japan-trip-2026", "tokyu hands"],
          ["japan-trip-2026", "dreamtonics"],
          ["japan-trip-2026", "lake motosuko"],
          ["japan-trip-2026", "genko-an"],
          ["japan-trip-2026", "osaka castle"],
          ["japan-trip-2026", "ueno castle"],
          ["japan-trip-2026", "万物創造房"],
          ["japan-trip-2026", "nintendo ds"],
          ["japan-trip-2026", "kawaguchiko motor and aviation museum"],
          ["japan-trip-2026", "河口湖自動車博物館"],
          ["japan-trip-2026", "河口湖自動車博物館・飛行館"],
          ["japan-trip-2026", "fuji retromobile museum"],
          ["japan-trip-2026", "kawaguchiko motor and aviation museum"],
          ["japan-trip-2026", "hiko kan"],
          ["japan-trip-2026", "unable to photograph them"],
          ["daily-2026-07-20", "sheremetyevo airport"],
          ["daily-2026-07-21", "tokyo toilet incident"],
          ["daily-2026-07-22", "higanbana"],
          ["daily-2026-07-23", "ppfdtrpyaydscyjq9"],
          ["daily-2026-07-24", "six great yōkai of mount fuji"],
          ["daily-2026-07-25", "uno-misaki tunnel"],
          ["daily-2026-07-26", "タキスマナ"],
          ["daily-2026-07-27", "甲斐の国"],
          ["daily-2026-07-28", "gakupo"],
          ["daily-2026-07-29", "route previously recommended by koba-san"],
          ["daily-2026-07-31", "gakupo birthday"],
          ["daily-2026-08-01", "entering fuji"],
          ["daily-2026-08-02", "hanabi"],
          ["daily-2026-08-03", "satyam no. 7"],
          ["daily-2026-08-18", "last dance on the boards"],
          ["daily-2026-08-road-trip", "genko-an"],
          ["first-jihanki-note", "interface and metaphor"],
          ["dynakyris-japan-corroborations", "not verbatim quotations"],
          ["dynakyris-japan-corroborations", "daigasso! band brothers dx"],
          [
            "dynakyris-japan-corroborations",
            "personal connection with banbutsu-san",
          ],
          ["dynakyris-japan-corroborations", "landscapes becoming characters"],
          ["dynakyris-japan-corroborations", "engraving-like treatment"],
          [
            "event-2026-08-15-nagahama-furusato-festival",
            "fireworks opened above the lake",
          ],
          ["takismana-fujisan", "personality of her own"],
          ["takismana-katori", "respawn right here"],
          ["aokigahara-pentalogy", "timbral_character"],
          ["aokigahara-pentalogy", "network of child patches"],
          ["aokigahara-pentalogy", "strong but absent"],
        ];
        for (const [id, phrase] of searchChecks) {
          await documentContext.window.JIHANKI_DOCUMENTS?.prepareQuery?.(
            phrase,
          );
          const indexedText = searchText?.(id) || "";
          const terms = (
            phrase.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []
          ).filter((term) => term.length > 1);
          if (!terms.every((term) => indexedText.includes(term)))
            report(
              "Full-text search did not index " + phrase + " in " + id + ".",
            );
          const loadedDocument =
            await documentContext.window.JIHANKI_DOCUMENTS?.load?.(id);
          if (!loadedDocument || !renderDocument?.(id))
            report("Structured reader returned empty content for " + id + ".");
        }
        const kadoyaManifestEntry = manifest.documents.find(
          (entry) => entry.id === "kadoya-shoten-miura",
        );
        const kadoyaEditorial = kadoyaManifestEntry?.editorialPath
          ? JSON.parse(read("data/" + kadoyaManifestEntry.editorialPath))
          : null;
        if (
          !kadoyaEditorial?.citations?.some(
            (citation) =>
              citation.url === "https://fujisan.ne.jp/sightseeing/1860/",
          )
        )
          report(
            "Kadoya source citation was not retained in its editorial sidecar.",
          );
        if (
          searchText?.("kadoya-shoten-miura").includes(
            "fujisan.ne.jp/sightseeing/1860",
          )
        )
          report("Editorial citation URL leaked into visitor search terms.");
        if (
          !renderDocument?.("kadoya-shoten-miura").includes(
            "Original testimony",
          )
        ) {
          report("The structured reader did not render original testimony.");
        }
        const documentPhotoBlocks = [
          ["kadoya-shoten-miura", "overview", "photo-183"],
          ["kadoya-shoten-miura", "overview", "photo-29"],
          [
            "daily-2026-07-24",
            "addition-5-photographic-cross-references",
            "photo-224",
          ],
          [
            "daily-2026-07-24",
            "addition-5-photographic-cross-references",
            "photo-244",
          ],
          [
            "daily-2026-07-24",
            "addition-5-photographic-cross-references",
            "photo-204",
          ],
          [
            "daily-2026-08-03",
            "koba-san-drives-us-to-satyam-1-the-former-kamikuishiki-com",
            "photo-173",
          ],
          [
            "daily-2026-08-03",
            "koba-san-drives-us-to-satyam-1-the-former-kamikuishiki-com",
            "photo-127",
          ],
          [
            "daily-2026-08-road-trip",
            "kyoto-a-hotel-a-friend-and-a-nintendo-ds",
            "photo-22",
          ],
          [
            "daily-2026-08-road-trip",
            "castle-visits-osaka-castle-and-ueno-castle",
            "photo-167",
          ],
          [
            "daily-2026-08-road-trip",
            "castle-visits-osaka-castle-and-ueno-castle",
            "photo-172",
          ],
          [
            "photo-identification-evidence",
            "nagahama-furusato-event-evidence",
            "photo-179",
          ],
          [
            "photo-identification-evidence",
            "nagahama-furusato-event-evidence",
            "photo-180",
          ],
        ];
        const unlinkedPhotoReferences = (
          context.window.JIHANKI_ARCHIVE || []
        ).filter((record) =>
          /addition_\d+\s*\(\s*\d+\s*\)(?:\.jpe?g)?/i.test(
            String(record.description || ""),
          ),
        );
        if (unlinkedPhotoReferences.length) {
          report(
            "Archive descriptions still expose raw photo-folder references: " +
              unlinkedPhotoReferences.map((record) => record.id).join(" | "),
          );
        }
        documentPhotoBlocks.forEach(([documentId, sectionId, recordId]) => {
          const document = payload.documents.find(
            (entry) => entry.id === documentId,
          );
          const section = document?.sections?.find(
            (entry) => entry.id === sectionId,
          );
          const record = archiveById.get(recordId);
          const imageBlock = (section?.blocks || [])
            .flatMap((block) => {
              if (block.type === "image") return [block];
              if (block.type === "gallery" && Array.isArray(block.items))
                return block.items;
              return [];
            })
            .find(
              (image) =>
                image?.src === record?.file && String(image.alt || "").trim(),
            );
          if (
            !record ||
            !(record.category === "photo" || record.type === "image") ||
            !record.file
          ) {
            report(
              "Document photograph reference has no canonical image record: " +
                documentId +
                " -> " +
                recordId,
            );
            return;
          }
          if (!(document?.recordIds || []).includes(recordId)) {
            report(
              "Document is missing its photo record relationship: " +
                documentId +
                " -> " +
                recordId,
            );
          }
          if (!imageBlock)
            report(
              "Document does not render the canonical photograph: " +
                documentId +
                " -> " +
                recordId,
            );
          const documentEntry = manifest.documents.find(
            (entry) => entry.id === documentId,
          );
          if (documentEntry?.visibility === "internal") {
            if (!imageBlock?.caption)
              report(
                "Internal evidence image is missing its preserved caption: " +
                  documentId +
                  " -> " +
                  recordId,
              );
            return;
          }
          const rendered = renderDocument?.(documentId) || "";
          const renderedSources = [
            ...rendered.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi),
          ].map((match) => {
            try {
              return decodeURIComponent(
                new URL(match[1], "https://jihanki.invalid/").pathname.replace(
                  /^\//,
                  "",
                ),
              );
            } catch (_) {
              return "";
            }
          });
          if (!renderedSources.includes(record.file)) {
            report(
              "Structured document reader omitted image element for " +
                documentId +
                " -> " +
                recordId,
            );
          }
          if (
            imageBlock?.caption &&
            !rendered.includes("markdown-image-caption")
          ) {
            report(
              "Photograph caption did not render for " +
                documentId +
                " -> " +
                recordId,
            );
          }
        });

        const dynaHtml =
          renderDocument?.("dynakyris-japan-corroborations") || "";
        if (!dynaHtml)
          report("The DYNAKYRIS structured reader returned empty content.");
        if (dynaHtml.includes("photo-22"))
          report(
            "The DYNAKYRIS reader still contains a prose photo-22 ID instead of a relationship card.",
          );
        if (!(dynaHtml.match(/not verbatim quotations/gi) || []).length) {
          report(
            "The DYNAKYRIS rendered reader must retain its non-verbatim-summary disclaimer.",
          );
        }
        [
          "Daigasso! Band Brothers DX",
          "black Nintendo DS Lite",
          "personal connection with Banbutsu-san",
          "memory rather than a travelogue",
          "landscapes becoming characters",
          "DYNAKYRIS appears in Katakana",
          "frame-by-frame Photoshop animation",
          "engraving-like treatment",
        ].forEach((phrase) => {
          if (!dynaHtml.toLowerCase().includes(phrase.toLowerCase())) {
            report(
              "The DYNAKYRIS structured reader lost migrated source detail: " +
                phrase,
            );
          }
        });

        const katoriHtml = renderDocument?.("takismana-katori") || "";
        [
          "Tokyo Bus Company overview",
          "Japan Heritage",
          "Togoku Suigo — visiting the three shrines",
        ].forEach((label) => {
          if (!katoriHtml.includes(">" + label + "</a>")) {
            report("Katori source link has no readable anchor label: " + label);
          }
        });
        if (
          /<a[^>]*>https?:\/\//i.test(katoriHtml) ||
          katoriHtml.includes("[https://")
        ) {
          report("Katori account still displays raw URLs as link labels.");
        }

        const tripHtml = renderDocument?.("japan-trip-2026") || "";
        [
          "archive-document-paragraph--visited",
          "archive-document-paragraph--observation",
          "archive-document-paragraph--planned",
          "archive-document-paragraph--completed",
          "archive-document-paragraph--recorded",
          "archive-block-meta",
          "archive-block-date",
          'archive-block-date">around 19 August 2026</span>',
        ].forEach((fragment) => {
          if (!tripHtml.includes(fragment))
            report("Field-note metadata is not visibly formatted: " + fragment);
        });
        if (
          /\[(?:visited|subjective_observation|planned|recorded|completed)/i.test(
            tripHtml,
          )
        ) {
          report(
            "Raw field-note status/date markers remain visible in the structured reader.",
          );
        }
        const tripArchiveRecord = archiveById.get("japan-trip-2026");
        const tripDocument = payload.documents.find(
          (document) => document.id === "japan-trip-2026",
        );
        ["voice-iirai", "voice-spider"].forEach((id) => {
          if (!tripDocument?.recordIds?.includes(id))
            report(
              "Japan trip document is missing voicebank record link: " + id,
            );
          if (!tripArchiveRecord?.metadata?.related?.includes(id))
            report(
              "Japan trip archive record is missing voicebank relation: " + id,
            );
          if (
            !(
              context.window.JIHANKI_RELATIONSHIPS?.links(tripArchiveRecord) ||
              []
            ).some((link) => link.id === id)
          ) {
            report(
              "Japan trip relationship graph is missing voicebank link: " + id,
            );
          }
        });
        const soundRelationshipChecks = [
          {
            source: "aokigahara-pentalogy",
            targets: [
              "eli-texture-aoki-bird-1",
              "eli-texture-aoki-birds-and-crickets",
              "eli-texture-aoki-birds-and-crow",
              "eli-texture-aoki-birds-and-people",
              "eli-texture-aoki-birds-dialogue",
              "eli-texture-aoki-birds-intensive",
              "eli-texture-aoki-cricket",
              "eli-texture-aoki-long-japanese-cricket",
              "eli-texture-aoki-rain",
              "eli-texture-aoki-wind",
            ],
            document: "aokigahara-pentalogy",
            documentTargets: [
              "eli-texture-aoki-bird-1",
              "eli-texture-aoki-birds-and-crickets",
              "eli-texture-aoki-birds-and-crow",
              "eli-texture-aoki-birds-and-people",
              "eli-texture-aoki-birds-dialogue",
              "eli-texture-aoki-birds-intensive",
              "eli-texture-aoki-cricket",
              "eli-texture-aoki-long-japanese-cricket",
              "eli-texture-aoki-rain",
              "eli-texture-aoki-wind",
            ],
          },
          {
            source: "daily-2026-07-24",
            targets: [
              "eli-texture-aoki-bird-1",
              "eli-texture-aoki-birds-and-crickets",
              "eli-texture-aoki-birds-and-crow",
              "eli-texture-aoki-birds-and-people",
              "eli-texture-aoki-birds-dialogue",
              "eli-texture-aoki-birds-intensive",
              "eli-texture-aoki-cricket",
              "eli-texture-aoki-long-japanese-cricket",
              "eli-texture-aoki-rain",
              "eli-texture-aoki-wind",
            ],
            document: "daily-2026-07-24",
            documentTargets: [
              "eli-texture-aoki-bird-1",
              "eli-texture-aoki-birds-and-crickets",
              "eli-texture-aoki-birds-intensive",
              "eli-texture-aoki-cricket",
              "eli-texture-aoki-long-japanese-cricket",
            ],
          },
          {
            source: "daily-2026-07-25",
            targets: [
              "eli-fx-car-voice",
              "eli-fx-uno-misaki-clap-1",
              "eli-fx-uno-misaki-clap-2",
              "eli-fx-uno-misaki-clap-3",
              "eli-fx-uno-misaki-clap-4",
              "eli-fx-uno-misaki-coins",
              "eli-fx-uno-misaki-motobell",
              "eli-fx-uno-misaki-motobell-long",
              "eli-fx-uno-misaki-step-1",
              "eli-fx-uno-misaki-step-2",
            ],
            document: "daily-2026-07-25",
            documentTargets: [
              "eli-fx-car-voice",
              "eli-fx-garagara-and-voice",
              "eli-fx-open-can",
              "eli-fx-uno-misaki-clap-1",
              "eli-fx-uno-misaki-clap-2",
              "eli-fx-uno-misaki-clap-3",
              "eli-fx-uno-misaki-clap-4",
              "eli-fx-uno-misaki-coins",
              "eli-fx-uno-misaki-motobell",
              "eli-fx-uno-misaki-motobell-long",
              "eli-fx-uno-misaki-step-1",
              "eli-fx-uno-misaki-step-2",
            ],
          },
          {
            source: "tunnel",
            targets: [
              "eli-fx-car-voice",
              "eli-fx-uno-misaki-clap-1",
              "eli-fx-uno-misaki-clap-2",
              "eli-fx-uno-misaki-clap-3",
              "eli-fx-uno-misaki-clap-4",
              "eli-fx-uno-misaki-coins",
              "eli-fx-uno-misaki-motobell",
              "eli-fx-uno-misaki-motobell-long",
              "eli-fx-uno-misaki-step-1",
              "eli-fx-uno-misaki-step-2",
            ],
          },
          {
            source: "event-2026-08-15-nagahama-furusato-festival",
            targets: [
              "photo-180",
              "nagahama-vox-song_1",
              "nagahama-vox-song_2",
              "nagahama-vox-story",
            ],
            document: "event-2026-08-15-nagahama-furusato-festival",
          },
        ];
        for (const check of soundRelationshipChecks) {
          const sourceRecord = archiveById.get(check.source);
          const connected = new Set(
            (
              context.window.JIHANKI_RELATIONSHIPS?.links(sourceRecord) || []
            ).map((link) => link.id),
          );
          for (const targetId of check.targets) {
            if (!connected.has(targetId))
              report(
                "Sound archive relationship is missing: " +
                  check.source +
                  " -> " +
                  targetId,
              );
          }
          if (check.document) {
            const document = payload.documents.find(
              (entry) => entry.id === check.document,
            );
            for (const targetId of check.documentTargets || check.targets) {
              if (!(document?.recordIds || []).includes(targetId)) {
                report(
                  "Structured document recordIds are missing sound material: " +
                    check.document +
                    " -> " +
                    targetId,
                );
              }
            }
          }
        }
        const soundLocationChecks = [
          ...[
            ["eli-texture-aoki-bird-1", "Aokigahara"],
            ["eli-texture-aoki-birds-and-crickets", "Aokigahara"],
            ["eli-texture-aoki-birds-intensive", "Aokigahara"],
            ["eli-texture-aoki-cricket", "Aokigahara"],
            [
              "eli-texture-aoki-birds-and-crow",
              "Lake Saiko–Kawaguchiko shrine route",
            ],
            [
              "eli-texture-aoki-birds-and-people",
              "Lake Saiko–Kawaguchiko shrine route",
            ],
            [
              "eli-texture-aoki-birds-dialogue",
              "Lake Saiko–Kawaguchiko shrine route",
            ],
            ["eli-texture-aoki-rain", "Lake Saiko"],
          ],
          ...[
            ["eli-fx-car-voice", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-clap-1", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-clap-2", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-clap-3", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-clap-4", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-coins", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-motobell", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-motobell-long", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-step-1", "Uno-Misaki Tunnel"],
            ["eli-fx-uno-misaki-step-2", "Uno-Misaki Tunnel"],
          ],
          ["eli-fx-garagara-and-voice", "Kawaguchiko"],
          ...[
            ["nagahama-vox-song_1", "Nagahama"],
            ["nagahama-vox-song_2", "Nagahama"],
            ["nagahama-vox-story", "Nagahama"],
            ["photo-179", "Lake Saiko"],
            ["photo-180", "Nagahama"],
          ],
        ];
        for (const [recordId, expectedPlace] of soundLocationChecks) {
          const record = archiveById.get(recordId);
          const places =
            context.window.JIHANKI_GEOGRAPHY?.locations(record) || [];
          if (!places.includes(expectedPlace))
            report(
              "Sound record is missing its verified location: " +
                recordId +
                " -> " +
                expectedPlace,
            );
        }

        const eventId = "event-2026-08-15-nagahama-furusato-festival";
        const eventSources = (context.window.JIHANKI_ARCHIVE || []).filter(
          (item) =>
            item?.type === "audio" &&
            item?.category === "sound" &&
            item?.metadata?.eventId === eventId,
        );
        const acousticField = read("js/soundscape.js");
        if (!eventSources.length) {
          report(
            "Nagahama event source records must remain in the canonical sound archive.",
          );
        }
        if (
          !acousticField.includes(
            "window.JIHANKI_ARCHIVE_CATALOGUE?.all?.()",
          ) ||
          !acousticField.includes('"audio" === t?.type') ||
          !acousticField.includes('"sound" === t.category') ||
          acousticField.includes("eventCollectionMarkup")
        ) {
          report(
            "Event recordings must remain browsable in the unified Acoustic Field catalogue, not a separate player.",
          );
        }
        for (const phrase of [
          "Akatsuki",
          "SPIDER / ガラス蜘蛛",
          "recorded in Japan",
        ]) {
          await documentContext.window.JIHANKI_DOCUMENTS?.prepareQuery?.(
            phrase,
          );
          const tripSearch = searchText?.("japan-trip-2026") || "";
          const terms = phrase
            .toLowerCase()
            .split(/\s+/u)
            .filter((term) => term.length > 1);
          if (!terms.every((term) => tripSearch.includes(term)))
            report(
              "Japan voicebank recording detail is missing from full-text search: " +
                phrase,
            );
        }
        const archiveCss = read("css/archive-system.css");
        [
          ".archive-block-meta",
          ".archive-block-status",
          ".archive-block-date",
          ".archive-document-paragraph--planned",
        ].forEach((selector) => {
          if (!archiveCss.includes(selector))
            report(
              "Archive field-note status design rule is missing: " + selector,
            );
        });
      } catch (error) {
        report(
          "Structured document reader/search test failed: " +
            (error?.stack || error),
        );
      }
    }
  } catch (error) {
    report("Structured archive documents are invalid JSON: " + error.message);
  }
}

const manifestText = read("data/media-manifest.json");
if (manifestText) {
  try {
    const manifest = JSON.parse(manifestText);
    validateMediaManifest(root, manifest).forEach(report);
    const manifestPaths = new Set(
      Array.isArray(manifest.files)
        ? manifest.files
            .map((entry) => entry?.path)
            .filter((value) => typeof value === "string")
        : [],
    );
    for (const record of context.window.JIHANKI_ARCHIVE || []) {
      for (const field of ["file", "image"]) {
        const target = record[field];
        if (
          typeof target === "string" &&
          target.startsWith("media/") &&
          !manifestPaths.has(target)
        ) {
          report(
            "Archive media reference is absent from manifest: " +
              record.id +
              " -> " +
              target,
          );
        }
      }
    }
  } catch (error) {
    report("Media manifest is invalid JSON: " + error.message);
  }
}

const index = read("index.html");
const htmlIds = [...index.matchAll(/\bid=["']([^"']+)["']/g)].map(
  (match) => match[1],
);
const seenHtmlIds = new Set();
htmlIds.forEach((id) => {
  if (seenHtmlIds.has(id)) report("Duplicate HTML id in index.html: " + id);
  seenHtmlIds.add(id);
});

const scriptPaths = [...index.matchAll(/<script\s+src=["']([^"']+)["']/g)].map(
  (match) => match[1],
);
scriptPaths.forEach((script) => {
  if (!existsSync(path.resolve(root, script)))
    report("Missing runtime script: " + script);
});
if (!existsSync(path.join(root, "sw.js")))
  report("Missing service worker: sw.js");

for (const [page, prefix] of [
  ["index.html", "site"],
  ["projects/aokigahara/index.html", "AOKIGAHARA"],
]) {
  const html = read(page);
  if (page === "projects/aokigahara/index.html") {
    if (
      !html.includes("HOW THE MUSIC RUNS") ||
      !html.includes("We left a recorder in the forest")
    ) {
      report(
        "AOKIGAHARA page must retain its revised project heading and shared first-person field-recording origin.",
      );
    }
    if (
      /INITIAL CONDITIONS|INDEPENDENT PROCESSES|PROBABILISTIC EVENTS|STATE ACCUMULATION/.test(
        html,
      )
    ) {
      report(
        "AOKIGAHARA page must not restore the old SYSTEM FLOW text ladder.",
      );
    }
  }
  for (const match of html.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
    const target = match[1];
    if (/^(https?:|data:)/i.test(target)) continue;
    const resolved = path.resolve(root, path.dirname(page), target);
    if (!resolved.startsWith(root + path.sep) || !existsSync(resolved)) {
      report(prefix + " page has a missing image: " + target);
    }
  }
}

const markdownReport = validateMarkdownRepository(root);
markdownReport.issues.forEach(report);

if (issues.length) {
  console.error("JIHANKI integrity check failed:");
  issues.forEach((issue) => console.error(" - " + issue));
  process.exitCode = 1;
} else {
  console.log("JIHANKI integrity check passed.");
  console.log(
    "Validated " +
      (context.window.JIHANKI_ARCHIVE?.length || 0) +
      " runtime archive records, relationships, local paths, exact media manifest coverage, Markdown relative links and anchors, HTML IDs and script references.",
  );
}
