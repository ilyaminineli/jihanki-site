import { readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import {
  validateWorld,
  TRUTH_LAYERS,
  SPOT_ACTIONS,
  CONDITION_TYPES,
} from "../js/game/core.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const json = async (path) =>
  JSON.parse(await readFile(resolve(root, path), "utf8"));
const errors = [];
let world, schema, archiveSource;
try {
  [world, schema, archiveSource] = await Promise.all([
    json("data/game/world.json"),
    json("data/game/schemas.json"),
    readFile(resolve(root, "data/archive.js"), "utf8"),
  ]);
} catch (error) {
  console.error("Game validation could not load its inputs:", error.message);
  process.exit(1);
}

const archiveIds = [
  ...archiveSource.matchAll(/(?:["']id["']|\bid)\s*:\s*["']([^"']+)["']/g),
].map((match) => match[1]);
const knownIds = new Set(archiveIds);
const archiveRecords = [...knownIds].map((id) => ({ id }));
errors.push(...validateWorld(world, archiveRecords));

if (
  (world.scenes || []).some((scene) =>
    (scene.spots || []).some((spot) => spot.action === "wait"),
  )
) {
  errors.push("game scenes must not expose the inert WAIT action");
}

if (
  schema?.$schema !== "https://json-schema.org/draft/2020-12/schema" ||
  !schema?.$defs
) {
  errors.push("data/game/schemas.json must use JSON Schema draft 2020-12");
}
if (schema?.properties?.schemaVersion?.const !== 1)
  errors.push("the world schema must require schemaVersion 1");
const enums = [
  ["truthLayer", schema?.$defs?.truthLayer?.enum, TRUTH_LAYERS],
  ["spot action", schema?.$defs?.spot?.properties?.action?.enum, SPOT_ACTIONS],
  [
    "condition type",
    schema?.$defs?.condition?.properties?.type?.enum,
    CONDITION_TYPES,
  ],
];
for (const [name, actual, expected] of enums) {
  if (JSON.stringify(actual) !== JSON.stringify(expected))
    errors.push("schema vocabulary mismatch: " + name);
}
for (const id of world.archiveRecordIds || []) {
  if (!knownIds.has(id))
    errors.push(
      "world.archiveRecordIds references missing archive record: " + id,
    );
}
for (const path of [
  world.audio?.ambient,
  "assets/jihanki_main.png",
  "media/photo/photos_from_japan/August/9/9.8.26.20.29.png",
]) {
  if (!path) continue;
  try {
    await access(resolve(root, path));
  } catch (_) {
    errors.push("referenced local asset does not exist: " + path);
  }
}
if (world.startingSceneId !== "cabinet-forecourt")
  errors.push("the vertical slice must begin at cabinet-forecourt");
if (
  world.scenes.find((scene) => scene.id === "machine-interior")?.truthLayer !==
  "fictional"
)
  errors.push("machine-interior must be explicitly fictional");
const threeMarks = world.quests?.find(
  (quest) => quest.id === "quest-three-marks",
);
const requiredThreeMarksConditions = [
  (condition) =>
    condition.type === "object-collected" &&
    condition.objectId === "obj-carbon-slip",
  (condition) =>
    condition.type === "spot-inspected" && condition.spotId === "relay-plate",
  (condition) =>
    condition.type === "sound-heard" && condition.spotId === "return-pipe",
  (condition) =>
    condition.type === "flag-set" && condition.flag === "carbon-slip-seated",
  (condition) =>
    condition.type === "flag-set" && condition.flag === "cooling-relay-on",
];
if (
  !threeMarks ||
  threeMarks.completionConditions?.length !==
    requiredThreeMarksConditions.length ||
  !requiredThreeMarksConditions.every((matches) =>
    threeMarks.completionConditions.some(matches),
  )
) {
  errors.push(
    "The Three Marks investigation must require pickup, relay inspection, the written pipe clue, seated slip and an active cooling relay.",
  );
}

if (errors.length) {
  console.error("JIHANKI game validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
console.log("JIHANKI game validation passed.");
console.log(
  "Scenes: " +
    world.scenes.length +
    "; objects: " +
    world.objects.length +
    "; quests: " +
    world.quests.length,
);
console.log(
  "Canonical archive references: " + (world.archiveRecordIds || []).join(", "),
);
