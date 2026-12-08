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

test("internal review documents are not loadable or searchable through the visitor API", async () => {
  const runtime = createRuntime();
  assert.equal(await runtime.ready, true);
  const id = "julia-photo-review-entry-127";
  assert.equal(await runtime.api.load(id), null);
  assert.equal(runtime.api.searchText(id), "");
  assert.equal(runtime.api.isLoaded(id), false);
});
