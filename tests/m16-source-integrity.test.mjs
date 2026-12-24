import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

async function loadCanonicalArchive() {
  const context = vm.createContext({
    window: { JIHANKI_ARCHIVE_GROUPS: {} },
  });
  for (const path of [
    "data/archive/collections/photos.js",
    "data/archive/collections/notes.js",
    "data/archive/collections/sound.js",
    "data/archive/collections/videos.js",
  ]) {
    vm.runInContext(await read(path), context, { filename: path });
  }
  return JSON.parse(JSON.stringify(context.window.JIHANKI_ARCHIVE_GROUPS));
}

async function loadRecordLinks() {
  const context = vm.createContext({
    window: { JIHANKI_RELATIONSHIP_DATA: {} },
  });
  const path = "data/relationships/record-links.js";
  vm.runInContext(await read(path), context, { filename: path });
  return JSON.parse(
    JSON.stringify(context.window.JIHANKI_RELATIONSHIP_DATA.recordLinks),
  );
}

test("M16 Memory Weave uses five existing canonical records and only its two authored connections", async () => {
  const world = JSON.parse(await read("data/game/world.json"));
  const groups = await loadCanonicalArchive();
  const records = Object.values(groups).flat();
  const byId = new Map(records.map((record) => [record.id, record]));
  const scene = world.scenes.find((entry) => entry.id === "memory-weave");

  assert.ok(
    scene,
    "the existing Memory Weave scene must remain in the cabinet world",
  );
  assert.deepEqual(scene.archiveRecordIds, [
    "photo-251",
    "photo-206",
    "daily-2026-07-25",
    "sound-12",
    "tunnel",
  ]);
  assert.equal(new Set(scene.archiveRecordIds).size, 5);
  for (const id of scene.archiveRecordIds) {
    assert.ok(byId.has(id), id + " must resolve to a canonical archive record");
    assert.ok(
      world.archiveRecordIds.includes(id),
      id + " must be part of the game's canonical archive allow-list",
    );
  }

  const connectionIds = scene.archiveConnectionIds;
  assert.deepEqual(connectionIds, [
    "uno-misaki-two-views",
    "uno-misaki-field-to-work",
  ]);
  assert.deepEqual(
    scene.spots
      .filter((spot) => spot.action === "connect")
      .map((spot) => spot.connectionId),
    connectionIds,
  );
  for (const id of connectionIds) {
    const connection = world.archiveConnections.find(
      (entry) => entry.id === id,
    );
    assert.ok(
      connection,
      id + " must have one authored documentary/interpretive definition",
    );
    assert.ok(
      connection.endpointRecordIds.every((endpoint) =>
        scene.archiveRecordIds.includes(endpoint),
      ),
      id +
        " may connect only records exposed in the existing five-source cluster",
    );
    assert.ok(
      connection.endpointRecordIds.every((endpoint) => byId.has(endpoint)),
      id + " endpoints must resolve to canonical archive records",
    );
  }
});

test("M16 tunnel relationship keeps the 25 July interior and 3 August portal captures distinct", async () => {
  const world = JSON.parse(await read("data/game/world.json"));
  const groups = await loadCanonicalArchive();
  const byId = new Map(
    Object.values(groups)
      .flat()
      .map((record) => [record.id, record]),
  );
  const links = await loadRecordLinks();

  const interior = byId.get("photo-206");
  const portal = byId.get("photo-251");
  assert.ok(
    interior && portal,
    "both tunnel photographs must resolve in the canonical photo catalogue",
  );
  assert.equal(interior.date, "2026-07-25T19:41");
  assert.equal(portal.date, "2026-08-03T20:15");
  assert.ok(interior.metadata.locations.includes("Uno-Misaki Tunnel"));
  assert.ok(portal.metadata.locations.includes("Uno-Misaki Tunnel"));

  const interiorLink = links["photo-206"].find(
    (entry) => entry.id === "photo-251",
  );
  const portalLink = links["photo-251"].find(
    (entry) => entry.id === "photo-206",
  );
  assert.equal(interiorLink.kind, "same-tunnel-location-different-date");
  assert.equal(portalLink.kind, "same-tunnel-location-different-date");
  assert.match(interiorLink.label, /25 JULY INTERIOR; 3 AUGUST PORTAL/);
  assert.match(portalLink.label, /INTERIOR CAPTURED 25 JULY/);

  const connection = world.archiveConnections.find(
    (entry) => entry.id === "uno-misaki-two-views",
  );
  assert.deepEqual(connection.endpointRecordIds, ["photo-251", "photo-206"]);
  assert.match(connection.relationKind, /different dates/i);
  assert.match(connection.discoveryText, /25 July 2026 at 19:41/);
  assert.match(connection.discoveryText, /3 August 2026 at 20:15/);
  assert.match(connection.discoveryText, /two separate dates/i);
  assert.doesNotMatch(connection.discoveryText, /same 25 July 2026 visit/i);
  assert.doesNotMatch(
    connection.discoveryText,
    /same documented tunnel visit/i,
  );

  const weave = world.scenes.find((entry) => entry.id === "memory-weave");
  assert.match(
    weave.description,
    /25 July and the named portal on 3 August 2026/,
  );
  assert.doesNotMatch(weave.description, /one documented visit/i);
  const connectSpot = weave.spots.find(
    (spot) => spot.connectionId === connection.id,
  );
  assert.match(connectSpot.response, /two dated captures/i);
});

test("M16 field-work connection preserves the audio/video limitation and does not invent sound dates", async () => {
  const world = JSON.parse(await read("data/game/world.json"));
  const groups = await loadCanonicalArchive();
  const byId = new Map(
    Object.values(groups)
      .flat()
      .map((record) => [record.id, record]),
  );
  const diary = byId.get("daily-2026-07-25");
  const bell = byId.get("sound-12");
  const work = byId.get("tunnel");
  const connection = world.archiveConnections.find(
    (entry) => entry.id === "uno-misaki-field-to-work",
  );

  assert.ok(
    diary && bell && work,
    "diary, field sound and audiovisual work must all be canonical records",
  );
  assert.equal(diary.date, "2026-07-25");
  assert.equal(bell.date, "2026");
  assert.equal(work.date, "2026");
  assert.match(bell.description, /bicycle bell/i);
  assert.match(bell.description, /rung during the tunnel visit/i);
  assert.match(work.description, /fictional recording device/i);
  assert.deepEqual(connection.endpointRecordIds, [
    "daily-2026-07-25",
    "sound-12",
    "tunnel",
  ]);
  assert.match(
    connection.discoveryText,
    /does not prove that the bicycle bell is audible in the finished video/i,
  );
});
