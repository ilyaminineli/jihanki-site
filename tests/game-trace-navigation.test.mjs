import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { CABINET_GAME_ACTIONS } from "../js/game/action-map.mjs";

const world = JSON.parse(
  await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
);

test("the fixed round bank preserves the eight approved contextual verbs", () => {
  assert.deepEqual(
    CABINET_GAME_ACTIONS.map(({ id, label }) => [id, label]),
    [
      ["inspect", "INSPECT"],
      ["follow", "FOLLOW"],
      ["listen", "LISTEN"],
      ["compare", "COMPARE"],
      ["locate", "LOCATE"],
      ["preserve", "PRESERVE"],
      ["context", "CONTEXT"],
      ["return", "RETURN"],
    ],
  );
});

test("the authored world retains its three existing scenes and machine return actions", () => {
  assert.deepEqual(world.scenes.map((scene) => scene.id), [
    "cabinet-yard",
    "machine-interior",
    "memory-weave",
  ]);
  assert.ok(world.scenes.find((scene) => scene.id === "cabinet-yard").spots.some((spot) => spot.id === "service-seam"));
  assert.ok(world.scenes.find((scene) => scene.id === "machine-interior").spots.some((spot) => spot.id === "channel-return"));
  assert.ok(world.scenes.find((scene) => scene.id === "memory-weave").spots.some((spot) => spot.id === "return-from-memory-weave"));
});

test("the upper cabinet remains eight archive-category selectors, not a scene-action rail", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const host = await readFile(new URL("../js/game/cabinet-host.mjs", import.meta.url), "utf8");
  assert.deepEqual(
    [...html.matchAll(/data-category="([^"]+)"/g)].map((match) => match[1]),
    ["video", "photo", "utau", "text", "music", "sound", "text-index", "performance"],
  );
  assert.doesNotMatch(host, /resolveCabinetTraceActions|resolveCabinetTraceLabel|resolveCabinetTraceSymbol/);
  assert.doesNotMatch(host, /data-game-hotspot.*B[1-8]/);
  assert.match(host, /title: "RETURN TO YOUR TRACE"/, "the category view keeps its contextual return action");
  assert.doesNotMatch(host, /c &&\s*c\.addEventListener\(\s*"click"/);
});
