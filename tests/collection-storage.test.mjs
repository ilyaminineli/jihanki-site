import test from "node:test";
import assert from "node:assert/strict";
import {
  createBrowserHarness,
  createMemoryStorage,
} from "./helpers/browser-harness.mjs";

const archiveRecord = {
  id: "photo-127",
  title: "Satyam 1 — former Kamikuishiki compound ridge",
  date: "2026",
  type: "image",
  category: "photo",
  author: "taki",
  file: "media/photo/photos_from_japan/taki_photos (47).png",
  metadata: { locations: ["Satyam 1"], related: ["photo-173"] },
};

async function collectionFor(localStorage = createMemoryStorage()) {
  const harness = createBrowserHarness({
    localStorage,
    window: {
      JIHANKI_EVENTS: { record() {} },
      JIHANKI_ARCHIVE: [archiveRecord],
    },
  });
  await harness.load("js/collection.js");
  return { api: harness.window.JIHANKI_COLLECTION, localStorage };
}

test("collection and collectible survive a fresh module instance in the same browser storage", async () => {
  const storage = createMemoryStorage();
  const first = await collectionFor(storage);

  const added = first.api.add(archiveRecord, { code: "JHK-TEST-001" });
  assert.equal(added.id, "photo-127");
  assert.equal(added.purchaseCount, 1);
  assert.equal(first.api.count(), 1);
  assert.equal(first.api.objects().length, 1);
  assert.equal(first.api.objects()[0].archiveId, "photo-127");
  assert.equal(storage.snapshot()["jihanki.collection.v1"] !== undefined, true);
  assert.equal(
    storage.snapshot()["jihanki.collectibles.v1"] !== undefined,
    true,
  );

  const reloaded = await collectionFor(storage);
  assert.equal(reloaded.api.count(), 1);
  assert.equal(reloaded.api.all()[0].id, "photo-127");
  assert.equal(reloaded.api.objects().length, 1);
  assert.equal(reloaded.api.objects()[0].receiptCode, "JHK-TEST-001");
});

test("repeated acquisition updates one archive entry but keeps distinct receipt objects", async () => {
  const { api } = await collectionFor();

  api.add(archiveRecord, { code: "JHK-TEST-010" });
  const updated = api.add(archiveRecord, { code: "JHK-TEST-011" });

  assert.equal(api.all().length, 1);
  assert.equal(updated.purchaseCount, 2);
  assert.equal(updated.receiptCodes.length, 2);
  assert.equal(api.objects().length, 2);
  assert.equal(api.objects()[0].archiveId, "photo-127");
  assert.equal(api.objects()[1].archiveId, "photo-127");
});

test("field impressions use stable IDs and repeated awards are idempotent", async () => {
  const { api } = await collectionFor();
  const definition = {
    id: "forecourt-observation",
    title: "A forecourt observation",
    kind: "memory-trace",
    sourceIds: ["photo-127", "photo-173", "photo-127"],
    stamp: "MEMORY TRACE",
    inscription: "A visitor-authored observation.",
  };

  const first = api.addFieldPass(definition);
  const second = api.addFieldPass(definition);

  assert.equal(first.created, true);
  assert.equal(second.created, false);
  assert.equal(first.object.id, second.object.id);
  assert.equal(first.object.kind, "memory-trace");
  assert.equal(first.object.sourceIds.length, 2);
  assert.equal(api.objects().length, 1);

  assert.throws(() =>
    api.addFieldPass({ id: "ab", title: "Invalid", sourceIds: ["photo-127"] }),
  );
  assert.throws(() =>
    api.addFieldPass({ id: "missing-source", title: "Invalid", sourceIds: [] }),
  );
});

test("malformed collection imports fail before altering saved records", async () => {
  const { api } = await collectionFor();
  api.add(archiveRecord, { code: "JHK-TEST-020" });

  assert.throws(
    () =>
      api.importPayload({
        format: "JIHANKI-COLLECTION",
        version: 2,
        records: [{ id: "missing-title" }],
      }),
    /stable ID and title/,
  );

  assert.equal(api.count(), 1);
  assert.equal(api.all()[0].id, "photo-127");
  assert.equal(api.objects().length, 1);
});

test("storage denial falls back to in-memory collection without throwing", async () => {
  const blockedStorage = {
    getItem() {
      throw new Error("private browsing");
    },
    setItem() {
      throw new Error("private browsing");
    },
    removeItem() {
      throw new Error("private browsing");
    },
  };
  const { api } = await collectionFor(blockedStorage);

  assert.doesNotThrow(() => api.add(archiveRecord, { code: "JHK-TEST-030" }));
  assert.equal(api.storageAvailable(), false);
  assert.equal(api.contains("photo-127"), true);
  assert.equal(api.objects().length, 1);
});

test("clear removes both saved records and collectible objects", async () => {
  const { api, localStorage } = await collectionFor();
  api.add(archiveRecord, { code: "JHK-TEST-040" });

  assert.equal(api.clear(), true);
  assert.equal(api.count(), 0);
  assert.equal(api.objects().length, 0);
  assert.equal(localStorage.snapshot()["jihanki.collection.v1"], undefined);
  assert.equal(localStorage.snapshot()["jihanki.collectibles.v1"], undefined);
});
