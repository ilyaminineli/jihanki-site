import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (relative) =>
  JSON.parse(readFileSync(path.join(root, relative), "utf8"));

function createRuntime({ failures = {} } = {}) {
  const requested = [];
  const errors = [];
  const remainingFailures = new Map(Object.entries(failures));
  const context = vm.createContext({
    window: {},
    URL,
    location: { href: "https://jihanki.invalid/" },
    fetch: async (resource) => {
      const relative = String(resource).replace(/^\.\//, "");
      requested.push(relative);
      const remaining = Number(remainingFailures.get(relative) || 0);
      if (remaining > 0) {
        remainingFailures.set(relative, remaining - 1);
        return { ok: false, status: 503, json: async () => null };
      }
      const target = path.resolve(root, relative);
      if (!target.startsWith(root + path.sep) || !existsSync(target))
        return { ok: false, status: 404, json: async () => null };
      return {
        ok: true,
        json: async () => JSON.parse(readFileSync(target, "utf8")),
      };
    },
    console: { error: (...args) => errors.push(args.join(" ")) },
  });
  for (const relativePath of ["js/shared/regex.js", "js/shared/text.js"]) {
    vm.runInContext(
      readFileSync(path.join(root, relativePath), "utf8"),
      context,
      { filename: relativePath },
    );
  }
  const source = readFileSync(
    path.join(root, "js/archive-documents.js"),
    "utf8",
  );
  vm.runInContext(source, context, { filename: "js/archive-documents.js" });
  return {
    api: context.window.JIHANKI_DOCUMENTS,
    ready: context.window.JIHANKI_DOCUMENTS_READY,
    requested,
    errors,
    context,
  };
}

test("document boot fetches indexes only and leaves every body unloaded", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  assert.deepEqual(runtime.requested, [
    "data/documents/index.json",
    "data/documents/search-index/index.json",
  ]);
  assert.equal(runtime.api.isLoaded("daily-2026-07-25"), false);
  assert.equal(
    runtime.api.ids().length,
    readJson("data/documents/index.json").documents.length,
  );
});

test("opening one public document fetches only its body and caches repeat loads", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  const entry = runtime.api
    .entries()
    .find((item) => item.id === "daily-2026-07-25");
  assert.ok(entry);
  const before = runtime.requested.length;
  const document = await runtime.api.load(entry.id);
  assert.equal(document.id, entry.id);
  assert.deepEqual(runtime.requested.slice(before), ["data/" + entry.path]);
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
  const editorial = readJson(path.join("data", entry.editorialPath));
  assert.ok(
    editorial.citations.some(
      (item) => item.url === "https://fujisan.ne.jp/sightseeing/1860/",
    ),
  );
  assert.equal(await runtime.api.prepareQuery("fujisan"), true);
  assert.notEqual(runtime.api.searchText(id), "");
  assert.equal(
    runtime.api.searchText(id).includes("fujisan.ne.jp/sightseeing/1860"),
    false,
  );
  await runtime.api.load(id);
  const html = runtime.api.render(id);
  assert.equal(html.includes("Sources and citations"), false);
  assert.equal(html.includes("Evidence and editorial status"), false);
  assert.equal(html.includes("Original testimony"), true);
});

test("resolved M11 references render as canonical lists and the corrected photo-224 image", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);

  const kadoya = await runtime.api.load("kadoya-shoten-miura");
  assert.ok(kadoya);
  const kadoyaHtml = runtime.api.render(kadoya.id);
  for (const id of ["photo-183", "photo-29", "dance-2"])
    assert.ok(kadoyaHtml.includes(id), "Kadoya list retains " + id);
  assert.ok((kadoyaHtml.match(/<li>/g) || []).length >= 3);

  const journey = await runtime.api.load("japan-trip-2026");
  assert.ok(journey);
  const journeyHtml = runtime.api.render(journey.id);
  assert.ok(journeyHtml.includes("Thresholds and transitions."));
  assert.ok(journeyHtml.includes("The feeling of navigating a game."));

  const day = await runtime.api.load("daily-2026-07-24");
  assert.ok(day?.recordIds.includes("photo-224"));
  const dayHtml = runtime.api.render(day.id);
  assert.ok(
    dayHtml.includes("media/photo/photos_from_japan/July/28/28.7.26.08.09.jpg"),
  );
  assert.ok(dayHtml.includes("Bamiyan sign"));
  assert.equal(
    dayHtml.includes("media/photo/photos_from_japan/July/24/28.7.26.08.09.jpg"),
    false,
    "the stale July 24 path must not return",
  );
  assert.ok(dayHtml.includes('<img class="markdown-image"'));
});

test("Nagahama phrase is publicly searchable and lantern event references stay typed", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);

  const results = await runtime.api.search("fireworks opened above the lake");
  assert.ok(
    results.some(
      (entry) => entry.id === "event-2026-08-15-nagahama-furusato-festival",
    ),
    "all public query terms should resolve the Nagahama event",
  );

  const eventContext = vm.createContext({ window: {} });
  vm.runInContext(
    readFileSync(path.join(root, "data/relationships/events.js"), "utf8"),
    eventContext,
    { filename: "data/relationships/events.js" },
  );
  const event = eventContext.window.JIHANKI_EVENT_DATA.events.find(
    (entry) => entry.id === "event-2026-08-16-mt-fuji-lantern-floating",
  );
  assert.ok(event);
  assert.equal(event.archiveRecordId, null);
  assert.ok(event.documentIds.includes(event.id));
  assert.ok(event.documentIds.includes("japan-trip-2026"));

  const eventDocument = readJson(
    "data/events/2026/08/16-event-2026-08-16-mt-fuji-lantern-floating/document.json",
  );
  assert.deepEqual(eventDocument.recordIds, [
    "photo-24",
    "photo-25",
    "photo-26",
    "photo-27",
    "photo-28",
  ]);
  assert.equal(eventDocument.recordIds.includes(event.id), false);
});

test("internal review documents are not loadable or searchable through the visitor API", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  const id = "julia-photo-review-entry-127";
  assert.equal(await runtime.api.load(id), null);
  assert.equal(runtime.api.searchText(id), "");
  assert.equal(runtime.api.isLoaded(id), false);
});

test("alphabetical document shards reproduce the exact former monolithic index", async () => {
  const { buildIndexes } = await import("../scripts/build-document-index.mjs");
  const generated = await buildIndexes(path.join(root, "data"));
  const legacyText = JSON.stringify(generated.searchIndex, null, 2);
  const gitBlobSha = createHash("sha1")
    .update("blob " + Buffer.byteLength(legacyText) + "\0")
    .update(legacyText)
    .digest("hex");
  assert.equal(
    gitBlobSha,
    "554236c25a8f2ec828a079e3857b9c4733a30437",
    "the rebuilt flat index must match the exact pre-migration Git blob",
  );

  const flattened = Object.values(generated.searchShards.documentShards)
    .flatMap((shard) => shard.documents)
    .sort((left, right) => left.id.localeCompare(right.id));
  assert.deepEqual(flattened, generated.searchIndex.documents);
  assert.equal(
    generated.searchShards.manifest.documentCount,
    generated.searchIndex.documents.length,
  );
  const termShardEntries = Object.values(
    generated.searchShards.termShards,
  ).flatMap((shard) => shard.grams);
  assert.ok(
    termShardEntries.every(
      (posting) =>
        Number.isSafeInteger(posting.mask) &&
        posting.mask > 0 &&
        !Object.hasOwn(posting, "documentIds") &&
        !Object.hasOwn(posting, "documentShards"),
    ),
    "n-gram postings should reference alphabetic shards, not repeat document IDs",
  );
  const termPostingBytes = Object.entries(
    generated.searchShards.termShards,
  ).reduce(
    (total, [key, shard]) =>
      total +
      Buffer.byteLength(
        JSON.stringify({ schemaVersion: 1, prefix: key, grams: shard.grams }) +
          "\n",
      ),
    0,
  );
  assert.ok(
    termPostingBytes < 160_000,
    "bitmask n-gram postings must stay below 160 KB; got " + termPostingBytes,
  );
  assert.equal(
    flattened.some((entry) => entry.id.startsWith("julia-photo-review-entry-")),
    false,
    "internal review documents must never enter public shards",
  );
});

test("sharded search results exactly match brute-force substring search from the flat projection", async () => {
  const { buildIndexes } = await import("../scripts/build-document-index.mjs");
  const flat = (await buildIndexes(path.join(root, "data"))).searchIndex
    .documents;
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);

  for (const query of [
    "fuji",
    "fuj",
    "青木ヶ原",
    "富士山",
    "自販機",
    "tunnel",
    "Nagahama festival",
    "Ilya",
    "sound machine",
  ]) {
    const tokens = query
      .toLocaleLowerCase()
      .trim()
      .split(/\s+/u)
      .filter((term) => term.length > 1);
    const expected = flat
      .filter((entry) =>
        tokens.every((term) =>
          entry.terms.some((candidate) => candidate.includes(term)),
        ),
      )
      .map((entry) => {
        const manifestEntry = readJson(
          "data/documents/index.json",
        ).documents.find((item) => item.id === entry.id);
        return {
          id: entry.id,
          title: manifestEntry?.title || entry.id,
          date: manifestEntry?.date || null,
          documentType: manifestEntry?.documentType || null,
        };
      })
      .sort(
        (left, right) =>
          String(right.date || "").localeCompare(String(left.date || "")) ||
          left.id.localeCompare(right.id),
      )
      .slice(0, 30);
    const actual = JSON.parse(JSON.stringify(await runtime.api.search(query)));
    assert.deepEqual(actual, expected, "search parity for: " + query);
  }
});

test("Japanese and Unicode substring search preserve the previous term matching", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);

  const japanese = await runtime.api.search("青木ヶ原");
  assert.ok(japanese.some((entry) => entry.id === "aokigahara-pentalogy"));

  const cjkSubstring = await runtime.api.search("富士山");
  assert.ok(cjkSubstring.some((entry) => entry.id === "aokigahara-pentalogy"));

  const latinCaseInsensitive = await runtime.api.search("FUJI");
  assert.ok(
    latinCaseInsensitive.some((entry) => entry.id === "aokigahara-pentalogy"),
  );

  const internal = await runtime.api.search("julia");
  assert.equal(
    internal.some((entry) => entry.id.startsWith("julia-photo-review-entry-")),
    false,
  );
});

test("query shard requests are cached and failed shard fetches can be retried", async () => {
  const failedPath = "data/documents/search-index/terms/f.json";
  const runtime = createRuntime({ failures: { [failedPath]: 2 } });
  assert.equal(await runtime.ready, true);

  assert.equal(await runtime.api.prepareQuery("fuji"), false);
  assert.equal(await runtime.api.prepareQuery("fuji"), true);
  const retries = runtime.requested.filter(
    (path) => path === failedPath,
  ).length;
  assert.equal(
    retries,
    3,
    "two transient failures should be retried on the next query",
  );

  const before = runtime.requested.length;
  assert.equal(await runtime.api.prepareQuery("fuji"), true);
  assert.equal(
    runtime.requested.length,
    before,
    "successful shards remain cached",
  );
});
