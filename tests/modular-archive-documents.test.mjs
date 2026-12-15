import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (relative) =>
  JSON.parse(readFileSync(path.join(root, relative), "utf8"));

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
    "data/documents/search-index.json",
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
