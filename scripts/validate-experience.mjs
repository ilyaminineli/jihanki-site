#!/usr/bin/env node
/* Validate the finite M14 affordance profiles against the production archive and relationship graph. */
import { readFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => readFile(path.join(root, relative), "utf8");
const errors = [];
const context = vm.createContext({ console });
context.window = context;

const collectionScripts = [
  "js/shared/regex.js",
  "js/shared/text.js",
  "data/archive/collections/videos.js",
  "data/archive/collections/photos.js",
  "data/archive/collections/utau.js",
  "data/archive/collections/music.js",
  "data/archive/collections/sound.js",
  "data/archive/collections/field-recordings.js",
  "data/archive/collections/notes.js",
  "data/archive/collections/texts.js",
  "data/archive/collections/performances.js",
  "data/archive.js",
  "data/relationships/record-links.js",
  "data/relationships/place-links.js",
  "data/relationships/trails.js",
  "data/relationships/events.js",
  "js/relationships.js",
  "js/geography.js",
  "js/temporal.js",
  "data/experience/profiles.js",
  "js/experience-runtime.js",
];

try {
  for (const relative of collectionScripts) {
    vm.runInContext(await read(relative), context, { filename: relative });
  }
} catch (error) {
  console.error(
    "Experience validation could not load its runtime inputs:",
    error.message,
  );
  process.exit(1);
}

context.JIHANKI_ATLAS = {
  views: () => [
    { id: "territory" },
    { id: "constellations" },
    { id: "chronicle" },
    { id: "trajectories" },
  ],
};

const archive = context.JIHANKI_ARCHIVE || [];
const knownRecordIds = new Set(archive.map((record) => record.id));
const experience = context.JIHANKI_EXPERIENCE;
const profiles = context.JIHANKI_EXPERIENCE_PROFILES;
const machineState = {
  currentView: "idle",
  maintenanceActive: false,
  purchasePending: false,
  transaction: { status: "idle" },
};
context.JIHANKI_MACHINE = {
  getState: () => machineState,
  // This static validator cannot open a browser artifact window. Model the
  // machine-owned admission contract for a reviewed canonical source record,
  // while still requiring its real typed relationship edges to exist.
  canOpenAtlasFromRecord(view, recordId) {
    const record =
      context.JIHANKI_ARCHIVE_CATALOGUE?.get?.(recordId) ||
      context.JIHANKI_ARCHIVE?.find((item) => item.id === recordId) ||
      null;
    const hasLinks =
      record &&
      (context.JIHANKI_RELATIONSHIPS?.links?.(record) || []).length > 0;
    const allowed = (context.JIHANKI_ATLAS?.views?.() || []).some(
      (entry) => entry.id === view,
    );
    return record && allowed && (view !== "constellations" || hasLinks)
      ? { available: true, reason: null }
      : {
          available: false,
          reason: !record
            ? "source-record-not-found"
            : !hasLinks
              ? "no-source-relationships"
              : "unsupported-atlas-view",
        };
  },
};

if (!experience || typeof experience.validateProfiles !== "function") {
  console.error("The M14 experience runtime did not register.");
  process.exit(1);
}
errors.push(...experience.validateProfiles(profiles, knownRecordIds));

let schema;
let world;
try {
  [schema, world] = await Promise.all([
    read("schemas/experience-profiles.schema.json").then(JSON.parse),
    read("data/game/world.json").then(JSON.parse),
  ]);
} catch (error) {
  console.error(
    "Experience schema or current world could not be read:",
    error.message,
  );
  process.exit(1);
}

const schemaHandlers = schema?.$defs?.affordance?.properties?.handlerId?.enum;
const schemaPreconditions =
  schema?.$defs?.affordance?.properties?.preconditions?.items?.enum;
const runtimeHandlers = experience.handlerIds;
const runtimePreconditions = experience.preconditionIds;
if (
  !Array.isArray(schemaHandlers) ||
  JSON.stringify([...schemaHandlers].sort()) !==
    JSON.stringify([...runtimeHandlers].sort())
) {
  errors.push(
    "experience schema handler IDs do not match the runtime registry",
  );
}
if (
  !Array.isArray(schemaPreconditions) ||
  JSON.stringify([...schemaPreconditions].sort()) !==
    JSON.stringify([...runtimePreconditions].sort())
) {
  errors.push(
    "experience schema preconditions do not match the runtime registry",
  );
}

const worldRecordIds = new Set(world.archiveRecordIds || []);
for (const profile of profiles?.profiles || []) {
  const recordId = profile?.entity?.id;
  if (profile?.entity?.kind !== "record" || !worldRecordIds.has(recordId)) {
    errors.push(
      "pilot profile " +
        String(profile?.id) +
        " must reference an existing record in the current reviewed game slice",
    );
    continue;
  }
  const resolved = experience.resolveAffordances(recordId);
  if (!resolved.length || resolved.some((entry) => !entry.available)) {
    errors.push(
      "pilot profile " +
        profile.id +
        " has an affordance whose source relationship or machine precondition is unavailable",
    );
  }
}

if (errors.length) {
  console.error("Experience validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

const affordanceCount = (profiles.profiles || []).reduce(
  (total, profile) => total + (profile.affordances || []).length,
  0,
);
console.log(
  "Experience profiles validated: " +
    profiles.profiles.length +
    " profiles, " +
    affordanceCount +
    " affordances, " +
    runtimeHandlers.length +
    " registered handler(s).",
);
