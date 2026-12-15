import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

async function loadArchiveRoutes() {
  const window = {
    JIHANKI_ARCHIVE_GROUPS: {},
    JIHANKI_RELATIONSHIP_DATA: {},
  };
  const context = vm.createContext({ window });

  for (const path of ["js/shared/regex.js", "js/shared/text.js"]) {
    vm.runInContext(await read(path), context, { filename: path });
  }

  for (const path of [
    "data/archive/collections/photos.js",
    "data/archive/collections/notes.js",
    "data/archive/collections/sound.js",
    "data/archive/collections/videos.js",
  ]) {
    vm.runInContext(await read(path), context, { filename: path });
  }
  window.JIHANKI_ARCHIVE = Object.values(window.JIHANKI_ARCHIVE_GROUPS).flat();

  for (const path of [
    "data/relationships/record-links.js",
    "data/relationships/place-links.js",
    "data/relationships/trails.js",
  ]) {
    vm.runInContext(await read(path), context, { filename: path });
  }

  for (const path of [
    "js/geography.js",
    "js/relationships.js",
    "js/discovery.js",
    "js/temporal.js",
    "js/map.js",
    "js/atlas.js",
  ]) {
    vm.runInContext(await read(path), context, { filename: path });
  }

  return window;
}

test("M16 archive sources remain reachable through category, search, relationship, geography and chronology routes", async () => {
  const window = await loadArchiveRoutes();
  const canonical = window.JIHANKI_ARCHIVE.find(
    (record) => record.id === "photo-251",
  );
  assert.ok(canonical, "the named portal remains in the canonical archive");

  // The ordinary PHOTO catalogue path remains independent from the optional game.
  const photoCategory = window.JIHANKI_ARCHIVE.filter(
    (record) => record.category === "photo",
  );
  assert.ok(
    photoCategory.some((record) => record.id === "photo-251"),
    "the canonical portal remains reachable from the PHOTO category",
  );

  // Search is an independent archive entry, not a game prerequisite.
  const searchResults = window.JIHANKI_DISCOVERY.search("Uno-Misaki Tunnel");
  assert.ok(searchResults.some((record) => record.id === "photo-251"));
  assert.ok(searchResults.some((record) => record.id === "photo-206"));
  const searchMarkup =
    window.JIHANKI_DISCOVERY.renderSearchResults("Uno-Misaki Tunnel");
  assert.match(searchMarkup, /data-search-open="photo-251"/);

  // Constellations uses the existing typed record graph and retains the dated relation.
  const constellation = window.JIHANKI_ATLAS.render("constellations", {
    recordId: "photo-251",
  });
  assert.match(constellation, /Uno-Misaki Tunnel — named portal/);
  assert.match(constellation, /data-atlas-open-record="photo-206"/);
  assert.match(constellation, /same-tunnel-location-different-date/i);
  assert.match(constellation, /INTERIOR CAPTURED 25 JULY/i);
  assert.match(constellation, /2026-08-03T20:15/);

  // Territory is a place index over the same records, not a fabricated travel route.
  const territory = window.JIHANKI_ATLAS.render("territory", {
    place: "Uno-Misaki Tunnel",
    focusRecordId: "photo-251",
  });
  assert.match(territory, /Uno-Misaki Tunnel/);
  assert.match(territory, /RECORDS INDEXED TO THIS PLACE/);
  assert.match(territory, /Uno-Misaki Tunnel — named portal/);
  assert.match(territory, /data-atlas-open-record="photo-206"/);

  // Chronicle preserves the exact catalogue capture dates and their precision.
  const chronicle = window.JIHANKI_ATLAS.render("chronicle", {
    focusRecordId: "photo-251",
  });
  assert.ok(chronicle.includes("ACTIVE TRACE / CANONICAL RECORD"));
  assert.match(chronicle, /data-temporal-date="2026-07-25T19:41"/);
  assert.match(chronicle, /data-temporal-date="2026-08-03T20:15"/);
  assert.match(chronicle, /2026-07-25T19:41/);
  assert.match(chronicle, /2026-08-03T20:15/);

  // None of these routes loads or invokes the optional game engine.
  assert.equal(window.JIHANKI_GAME_ENGINE, undefined);
});
