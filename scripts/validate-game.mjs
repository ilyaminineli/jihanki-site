import { readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const json = async (path) =>
  JSON.parse(await readFile(resolve(root, path), "utf8"));
const errors = [];
let world, schema;

try {
  [world, schema] = await Promise.all([
    json("data/game/world.json"),
    json("data/game/schemas.json"),
  ]);
} catch (error) {
  console.error("Game validation could not load its inputs:", error.message);
  process.exit(1);
}

// Load exactly the classic global engine stack used by index.html. This keeps
// repository validation aligned with the runtime mounted by cabinet-host.mjs.
const runtime = vm.createContext({ console });
runtime.window = runtime;
const productionScripts = [
  "js/game-conditions.js",
  "js/game-state.js",
  "js/game-save.js",
  "js/game-engine.js",
];
try {
  for (const path of productionScripts) {
    const source = await readFile(resolve(root, path), "utf8");
    vm.runInContext(source, runtime, { filename: path });
  }
} catch (error) {
  console.error("Production game runtime could not be loaded:", error.message);
  process.exit(1);
}

const engineApi = runtime.JIHANKI_GAME_ENGINE;
const stateApi = runtime.JIHANKI_GAME_STATE;
const conditionApi = runtime.JIHANKI_GAME_CONDITIONS;
if (
  engineApi?.API_VERSION !== 1 ||
  typeof engineApi?.validateDefinition !== "function" ||
  !Array.isArray(stateApi?.TRUTH_LAYERS) ||
  !Array.isArray(conditionApi?.TYPES) ||
  !Array.isArray(conditionApi?.CANONICAL_TYPES) ||
  !Array.isArray(conditionApi?.DEPRECATED_TYPES)
) {
  console.error("The production cabinet game engine API is unavailable.");
  process.exit(1);
}

const definition = engineApi.validateDefinition(
  world,
  world.objects,
  world.quests,
);
if (Array.isArray(definition)) errors.push(...definition);

// The engine validates stable game references against the definition. This
// separate check proves those IDs also resolve to real canonical archive rows.
const archiveContext = vm.createContext({ window: {} });
vm.runInContext(
  await readFile(resolve(root, "data/archive/collections/videos.js"), "utf8"),
  archiveContext,
  { filename: "data/archive/collections/videos.js" },
);
vm.runInContext(
  await readFile(resolve(root, "data/archive/collections/photos.js"), "utf8"),
  archiveContext,
  { filename: "data/archive/collections/photos.js" },
);
vm.runInContext(
  await readFile(resolve(root, "data/archive/collections/utau.js"), "utf8"),
  archiveContext,
  { filename: "data/archive/collections/utau.js" },
);
vm.runInContext(
  await readFile(resolve(root, "data/archive/collections/music.js"), "utf8"),
  archiveContext,
  { filename: "data/archive/collections/music.js" },
);
vm.runInContext(
  await readFile(resolve(root, "data/archive/collections/sound.js"), "utf8"),
  archiveContext,
  { filename: "data/archive/collections/sound.js" },
);
vm.runInContext(
  await readFile(
    resolve(root, "data/archive/collections/field-recordings.js"),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/field-recordings.js" },
);
vm.runInContext(
  await readFile(resolve(root, "data/archive/collections/notes.js"), "utf8"),
  archiveContext,
  { filename: "data/archive/collections/notes.js" },
);
vm.runInContext(
  await readFile(resolve(root, "data/archive/collections/texts.js"), "utf8"),
  archiveContext,
  { filename: "data/archive/collections/texts.js" },
);
vm.runInContext(
  await readFile(
    resolve(root, "data/archive/collections/performances.js"),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/performances.js" },
);
vm.runInContext(
  await readFile(resolve(root, "data/archive.js"), "utf8"),
  archiveContext,
  { filename: "data/archive.js" },
);
const knownIds = new Set(
  (archiveContext.window.JIHANKI_ARCHIVE || []).map((record) => record.id),
);
for (const id of world.archiveRecordIds || []) {
  if (!knownIds.has(id)) {
    errors.push(
      "world.archiveRecordIds references missing archive record: " + id,
    );
  }
}
for (const connection of world.archiveConnections || []) {
  for (const id of connection.endpointRecordIds || []) {
    if (!knownIds.has(id)) {
      errors.push(
        "archive connection " +
          connection.id +
          " references missing archive record: " +
          id,
      );
    }
  }
}
for (const scene of world.scenes || []) {
  for (const id of scene.archiveRecordIds || []) {
    if (!knownIds.has(id))
      errors.push(
        "scene " + scene.id + " references missing archive record: " + id,
      );
  }
  for (const spot of scene.spots || scene.hotspots || []) {
    const id = spot.archiveRecordId || spot.recordId;
    if (id && !knownIds.has(id)) {
      errors.push(
        "hotspot " + spot.id + " references missing archive record: " + id,
      );
    }
  }
}
for (const group of [...(world.objects || []), ...(world.quests || [])]) {
  for (const id of group.sourceRecordIds || []) {
    if (!knownIds.has(id)) {
      errors.push(
        group.id + " references missing source archive record: " + id,
      );
    }
  }
}

// Schema enums describe the data vocabulary that can be authored. The active
// engine is authoritative for whether used actions/conditions can execute;
// schema validation ensures those authored values are representable.
if (
  schema?.$schema !== "https://json-schema.org/draft/2020-12/schema" ||
  !schema?.$defs
) {
  errors.push("data/game/schemas.json must use JSON Schema draft 2020-12");
}
if (schema?.properties?.schemaVersion?.const !== 1)
  errors.push("the world schema must require schemaVersion 1");
if (
  JSON.stringify(schema?.$defs?.truthLayer?.enum) !==
  JSON.stringify(stateApi.TRUTH_LAYERS)
) {
  errors.push("schema vocabulary mismatch: truthLayer");
}
const actionEnum = schema?.$defs?.spot?.properties?.action?.enum;
if (!Array.isArray(actionEnum))
  errors.push("schema vocabulary is missing the spot action enum");
const usedActions = new Set(
  (world.scenes || []).flatMap((scene) =>
    (scene.spots || scene.hotspots || []).map((spot) => spot.action),
  ),
);
for (const action of usedActions) {
  if (!actionEnum?.includes(action))
    errors.push("schema spot action enum is missing used action: " + action);
}
const conditionEnum = schema?.$defs?.condition?.properties?.type?.enum;
if (!Array.isArray(conditionEnum)) {
  errors.push("schema vocabulary is missing the condition type enum");
} else {
  for (const type of conditionApi.TYPES) {
    if (!conditionEnum.includes(type))
      errors.push("schema condition enum is missing runtime type: " + type);
  }
  for (const type of conditionEnum) {
    if (!conditionApi.TYPES.includes(type))
      errors.push(
        "schema condition enum has unsupported runtime type: " + type,
      );
  }
}

function collectConditionTypes(value, target = new Set()) {
  if (Array.isArray(value)) {
    for (const item of value) collectConditionTypes(item, target);
  } else if (value && typeof value === "object") {
    if (typeof value.type === "string") target.add(value.type);
  }
  return target;
}
const authoredConditions = [];
for (const quest of world.quests || []) {
  authoredConditions.push(
    quest.startConditions,
    quest.completionConditions,
    quest.solutionConditions,
  );
}
for (const scene of world.scenes || []) {
  for (const exit of scene.exits || [])
    authoredConditions.push(exit?.conditions);
  for (const spot of scene.spots || scene.hotspots || [])
    authoredConditions.push(spot.conditions);
}
const authoredConditionTypes = collectConditionTypes(authoredConditions);
for (const type of authoredConditionTypes) {
  if (!conditionEnum?.includes(type))
    errors.push("schema condition enum is missing used type: " + type);
  if (conditionApi.DEPRECATED_TYPES.includes(type))
    errors.push("authored conditions must not use deprecated alias: " + type);
}

if (
  (world.scenes || []).some((scene) =>
    (scene.spots || scene.hotspots || []).some(
      (spot) => spot.action === "wait",
    ),
  )
) {
  errors.push("game scenes must not expose the inert WAIT action");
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
if (world.startingSceneId !== "cabinet-yard")
  errors.push("the vertical slice must begin at cabinet-yard");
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
    condition.type === "hotspot-inspected" &&
    condition.hotspotId === "relay-plate",
  (condition) =>
    condition.type === "listen-selected" &&
    condition.hotspotId === "return-pipe",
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

const threeMarksMechanism = world.mechanisms?.find(
  (mechanism) => mechanism.id === "return-channel-three-marks",
);
if (
  !threeMarksMechanism ||
  threeMarksMechanism.dimensions?.length !== 2 ||
  threeMarksMechanism.states?.length !== 4 ||
  threeMarksMechanism.inputs?.length !== 2
) {
  errors.push(
    "Three Marks must declare two mechanism dimensions, four exhaustive states and two inputs.",
  );
}
const relayHotspot = world.scenes
  ?.flatMap((scene) => scene.spots || scene.hotspots || [])
  .find((hotspot) => hotspot.id === "cooling-switch");
const cycleHotspot = world.scenes
  ?.flatMap((scene) => scene.spots || scene.hotspots || [])
  .find((hotspot) => hotspot.id === "pulse-cycle-selector");
if (
  relayHotspot?.mechanismId !== "return-channel-three-marks" ||
  relayHotspot?.mechanismInputId !== "cooling-relay-toggle" ||
  cycleHotspot?.mechanismId !== "return-channel-three-marks" ||
  cycleHotspot?.mechanismInputId !== "pulse-cycle-toggle"
) {
  errors.push(
    "Three Marks physical controls must reference their declared mechanism inputs.",
  );
}

if (errors.length) {
  console.error("JIHANKI game validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
console.log(
  "JIHANKI game validation passed using production cabinet engine API v" +
    engineApi.API_VERSION +
    ".",
);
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
