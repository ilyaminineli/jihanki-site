export const TRUTH_LAYERS = Object.freeze([
  "documentary",
  "interpretive",
  "fictional",
]);
export const SPOT_ACTIONS = Object.freeze([
  "inspect",
  "listen",
  "collect",
  "use",
  "compare",
  "operate",
  "archive-record",
  "connect",
  "enter",
]);
export const CONDITION_TYPES = Object.freeze([
  "scene-visited",
  "object-collected",
  "spot-inspected",
  "sound-heard",
  "archive-record-viewed",
  "flag-set",
]);
export const STATE_VERSION = 1;

const hasOwn = (value, key) =>
  Object.prototype.hasOwnProperty.call(value || {}, key);
const uniqueStrings = (values) =>
  Array.isArray(values) &&
  values.every((value) => typeof value === "string") &&
  new Set(values).size === values.length;
const asText = (value) => String(value ?? "").trim();

function indexById(items) {
  return new Map(
    (Array.isArray(items) ? items : []).map((item) => [item.id, item]),
  );
}

function validateCondition(condition, path, errors) {
  if (!condition || typeof condition !== "object" || Array.isArray(condition)) {
    errors.push(path + " must be an object");
    return;
  }
  if (!CONDITION_TYPES.includes(condition.type))
    errors.push(path + ".type is not supported");
  const field = {
    "scene-visited": "sceneId",
    "object-collected": "objectId",
    "spot-inspected": "spotId",
    "sound-heard": "spotId",
    "archive-record-viewed": "recordId",
    "flag-set": "flag",
  }[condition.type];
  if (field && !asText(condition[field]))
    errors.push(path + "." + field + " is required");
}

export function validateWorld(world, archiveRecords = []) {
  const errors = [];
  if (!world || typeof world !== "object" || Array.isArray(world))
    return ["world must be an object"];
  if (world.schemaVersion !== 1)
    errors.push("world.schemaVersion must equal 1");
  if (!asText(world.id)) errors.push("world.id is required");
  if (!asText(world.startingSceneId))
    errors.push("world.startingSceneId is required");
  if (!Array.isArray(world.scenes) || world.scenes.length < 2)
    errors.push("world.scenes must contain at least two scenes");
  if (!Array.isArray(world.objects))
    errors.push("world.objects must be an array");
  if (!Array.isArray(world.quests))
    errors.push("world.quests must be an array");

  const scenes = Array.isArray(world.scenes) ? world.scenes : [];
  const objects = Array.isArray(world.objects) ? world.objects : [];
  const quests = Array.isArray(world.quests) ? world.quests : [];
  const sceneIds = new Set();
  const objectIds = new Set();
  const questIds = new Set();
  const spotIds = new Set();
  const archiveIds = new Set(
    (Array.isArray(archiveRecords) ? archiveRecords : []).map((record) =>
      String(record?.id || ""),
    ),
  );
  if (
    !Array.isArray(world.archiveRecordIds) ||
    new Set(world.archiveRecordIds).size !== world.archiveRecordIds.length
  )
    errors.push("world.archiveRecordIds must be a unique array");
  const archiveConnectionIds = new Set();
  const archiveConnections = Array.isArray(world.archiveConnections)
    ? world.archiveConnections
    : [];
  for (const [index, connection] of archiveConnections.entries()) {
    const path = "world.archiveConnections[" + index + "]";
    if (
      !connection ||
      typeof connection !== "object" ||
      Array.isArray(connection)
    ) {
      errors.push(path + " must be an object");
      continue;
    }
    if (!asText(connection.id)) errors.push(path + ".id is required");
    else if (archiveConnectionIds.has(connection.id))
      errors.push(path + ".id is duplicated");
    else archiveConnectionIds.add(connection.id);
    if (
      !Array.isArray(connection.endpointRecordIds) ||
      connection.endpointRecordIds.length < 2
    )
      errors.push(
        path + ".endpointRecordIds must contain at least two records",
      );
    else {
      if (!uniqueStrings(connection.endpointRecordIds))
        errors.push(path + ".endpointRecordIds must contain unique record IDs");
      if (
        connection.endpointRecordIds.some(
          (id) => !(world.archiveRecordIds || []).includes(id),
        )
      )
        errors.push(
          path + ".endpointRecordIds must reference world.archiveRecordIds",
        );
      if (
        archiveIds.size &&
        connection.endpointRecordIds.some((id) => !archiveIds.has(id))
      )
        errors.push(
          path + ".endpointRecordIds contains an unknown canonical archive ID",
        );
    }
    if (!TRUTH_LAYERS.includes(connection.truthLayer))
      errors.push(path + ".truthLayer is invalid");
    if (!asText(connection.discoveryText))
      errors.push(path + ".discoveryText is required");
  }
  if (
    archiveIds.size &&
    (world.archiveRecordIds || []).some((id) => !archiveIds.has(id))
  )
    errors.push(
      "world.archiveRecordIds contains an unknown canonical archive ID",
    );

  for (const [index, scene] of scenes.entries()) {
    const path = "world.scenes[" + index + "]";
    if (!scene || typeof scene !== "object" || Array.isArray(scene)) {
      errors.push(path + " must be an object");
      continue;
    }
    if (!asText(scene.id)) errors.push(path + ".id is required");
    else if (sceneIds.has(scene.id))
      errors.push(path + ".id is duplicated: " + scene.id);
    else sceneIds.add(scene.id);
    if (!asText(scene.title)) errors.push(path + ".title is required");
    if (
      !["surface", "operation", "internal", "threshold"].includes(scene.layer)
    )
      errors.push(path + ".layer is invalid");
    if (!TRUTH_LAYERS.includes(scene.truthLayer))
      errors.push(path + ".truthLayer is invalid");
    if (!Array.isArray(scene.spots) || scene.spots.length === 0)
      errors.push(path + ".spots must be a non-empty array");
    if (!Array.isArray(scene.exits))
      errors.push(path + ".exits must be an array");
    for (const [spotIndex, spot] of (Array.isArray(scene.spots)
      ? scene.spots
      : []
    ).entries()) {
      const spotPath = path + ".spots[" + spotIndex + "]";
      if (!spot || typeof spot !== "object" || Array.isArray(spot)) {
        errors.push(spotPath + " must be an object");
        continue;
      }
      if (!asText(spot.id)) errors.push(spotPath + ".id is required");
      else if (spotIds.has(spot.id))
        errors.push(spotPath + ".id is duplicated: " + spot.id);
      else spotIds.add(spot.id);
      if (!asText(spot.label)) errors.push(spotPath + ".label is required");
      if (!SPOT_ACTIONS.includes(spot.action))
        errors.push(spotPath + ".action is not supported");
      const x = Number(spot.position?.x),
        y = Number(spot.position?.y);
      if (
        !Number.isFinite(x) ||
        x < 0 ||
        x > 100 ||
        !Number.isFinite(y) ||
        y < 0 ||
        y > 100
      ) {
        errors.push(
          spotPath + ".position must use x/y percentages from 0 to 100",
        );
      }
      if (spot.action === "enter" && !asText(spot.targetSceneId))
        errors.push(spotPath + ".targetSceneId is required");
      if (spot.action === "collect" && !asText(spot.objectId))
        errors.push(spotPath + ".objectId is required");
      if (spot.action === "compare" && !asText(spot.questId))
        errors.push(spotPath + ".questId is required");
      if (spot.action === "archive-record" && !asText(spot.archiveRecordId))
        errors.push(spotPath + ".archiveRecordId is required");
      if (spot.action === "use" && !asText(spot.requiredObjectId))
        errors.push(spotPath + ".requiredObjectId is required");
      if (spot.action === "operate" && !asText(spot.flagId))
        errors.push(spotPath + ".flagId is required");
      if (spot.action === "connect" && !asText(spot.connectionId))
        errors.push(spotPath + ".connectionId is required");
      if (
        spot.action === "connect" &&
        !archiveConnectionIds.has(spot.connectionId)
      )
        errors.push(
          spotPath + ".connectionId is not a known archive connection",
        );
    }
  }

  if (!sceneIds.has(world.startingSceneId))
    errors.push("world.startingSceneId does not identify a scene");
  for (const [index, scene] of scenes.entries()) {
    for (const exitId of Array.isArray(scene?.exits) ? scene.exits : []) {
      if (!sceneIds.has(exitId))
        errors.push(
          "world.scenes[" +
            index +
            "].exits contains an unknown scene: " +
            exitId,
        );
    }
    for (const [spotIndex, spot] of (Array.isArray(scene?.spots)
      ? scene.spots
      : []
    ).entries()) {
      const path = "world.scenes[" + index + "].spots[" + spotIndex + "]";
      if (spot?.action === "enter" && !sceneIds.has(spot.targetSceneId))
        errors.push(path + ".targetSceneId is not a known scene");
      if (
        spot?.action === "collect" &&
        !objects.some((item) => item?.id === spot.objectId)
      )
        errors.push(path + ".objectId is not a known object");
      if (
        spot?.action === "compare" &&
        !quests.some((item) => item?.id === spot.questId)
      )
        errors.push(path + ".questId is not a known quest");
      if (
        spot?.action === "archive-record" &&
        archiveIds.size &&
        !archiveIds.has(spot.archiveRecordId)
      )
        errors.push(
          path + ".archiveRecordId is absent from the canonical archive",
        );
      if (
        spot?.action === "use" &&
        !objects.some((item) => item?.id === spot.requiredObjectId)
      )
        errors.push(path + ".requiredObjectId is not a known object");
    }
  }

  for (const [index, object] of objects.entries()) {
    const path = "world.objects[" + index + "]";
    if (!object || typeof object !== "object" || Array.isArray(object)) {
      errors.push(path + " must be an object");
      continue;
    }
    if (!asText(object.id)) errors.push(path + ".id is required");
    else if (objectIds.has(object.id))
      errors.push(path + ".id is duplicated: " + object.id);
    else objectIds.add(object.id);
    if (!asText(object.name)) errors.push(path + ".name is required");
    if (!TRUTH_LAYERS.includes(object.truthLayer))
      errors.push(path + ".truthLayer is invalid");
    if (!asText(object.description))
      errors.push(path + ".description is required");
    if (!Array.isArray(object.sourceRecordIds))
      errors.push(path + ".sourceRecordIds must be an array");
    else if (
      archiveIds.size &&
      object.sourceRecordIds.some((id) => !archiveIds.has(id))
    )
      errors.push(path + ".sourceRecordIds contains an unknown archive ID");
  }

  for (const [index, quest] of quests.entries()) {
    const path = "world.quests[" + index + "]";
    if (!quest || typeof quest !== "object" || Array.isArray(quest)) {
      errors.push(path + " must be an object");
      continue;
    }
    if (!asText(quest.id)) errors.push(path + ".id is required");
    else if (questIds.has(quest.id))
      errors.push(path + ".id is duplicated: " + quest.id);
    else questIds.add(quest.id);
    if (!asText(quest.title)) errors.push(path + ".title is required");
    if (!TRUTH_LAYERS.includes(quest.truthLayer))
      errors.push(path + ".truthLayer is invalid");
    if (!Array.isArray(quest.startConditions) || !quest.startConditions.length)
      errors.push(path + ".startConditions must be a non-empty array");
    if (
      !Array.isArray(quest.completionConditions) ||
      quest.completionConditions.length < 2 ||
      quest.completionConditions.length > 8
    )
      errors.push(
        path +
          ".completionConditions must contain between two and eight conditions",
      );
    for (const [conditionIndex, condition] of (Array.isArray(
      quest.startConditions,
    )
      ? quest.startConditions
      : []
    ).entries()) {
      validateCondition(
        condition,
        path + ".startConditions[" + conditionIndex + "]",
        errors,
      );
    }
    for (const [conditionIndex, condition] of (Array.isArray(
      quest.completionConditions,
    )
      ? quest.completionConditions
      : []
    ).entries()) {
      validateCondition(
        condition,
        path + ".completionConditions[" + conditionIndex + "]",
        errors,
      );
    }
    if (!Array.isArray(quest.rewards))
      errors.push(path + ".rewards must be an array");
  }

  for (const [index, quest] of quests.entries()) {
    for (const [conditionIndex, condition] of (Array.isArray(
      quest?.startConditions,
    )
      ? quest.startConditions
      : []
    ).entries()) {
      const path =
        "world.quests[" + index + "].startConditions[" + conditionIndex + "]";
      if (
        condition?.type === "scene-visited" &&
        !sceneIds.has(condition.sceneId)
      )
        errors.push(path + ".sceneId is not a known scene");
      if (
        condition?.type === "object-collected" &&
        !objectIds.has(condition.objectId)
      )
        errors.push(path + ".objectId is not a known object");
    }
    for (const [conditionIndex, condition] of (Array.isArray(
      quest?.completionConditions,
    )
      ? quest.completionConditions
      : []
    ).entries()) {
      const path =
        "world.quests[" +
        index +
        "].completionConditions[" +
        conditionIndex +
        "]";
      if (
        condition?.type === "object-collected" &&
        !objectIds.has(condition.objectId)
      )
        errors.push(path + ".objectId is not a known object");
      if (
        condition?.type === "scene-visited" &&
        !sceneIds.has(condition.sceneId)
      )
        errors.push(path + ".sceneId is not a known scene");
      if (
        ["spot-inspected", "sound-heard"].includes(condition?.type) &&
        !spotIds.has(condition.spotId)
      )
        errors.push(path + ".spotId is not a known spot");
    }
    for (const [rewardIndex, reward] of (Array.isArray(quest?.rewards)
      ? quest.rewards
      : []
    ).entries()) {
      if (!["add-object", "set-flag"].includes(reward?.type))
        errors.push(
          "world.quests[" +
            index +
            "].rewards[" +
            rewardIndex +
            "] has an unsupported reward type",
        );
      if (reward?.type === "add-object" && !objectIds.has(reward.objectId))
        errors.push(
          "world.quests[" +
            index +
            "].rewards[" +
            rewardIndex +
            "] references an unknown object",
        );
      if (reward?.type === "set-flag" && !asText(reward.flag))
        errors.push(
          "world.quests[" +
            index +
            "].rewards[" +
            rewardIndex +
            "].flag is required",
        );
    }
  }
  return errors;
}

export function createInitialState(world) {
  const start = world.startingSceneId;
  const state = {
    schemaVersion: STATE_VERSION,
    savedAt: null,
    currentSceneId: start,
    visitedSceneIds: [start],
    inventoryObjectIds: [],
    inspectedObjectIds: [],
    inspectedSpotIds: [],
    heardSpotIds: [],
    usedSpotIds: [],
    waitedSpotIds: [],
    viewedArchiveRecordIds: [],
    flags: {},
    questStates: {},
    notebookEntries: [],
    settings: { reducedMotion: false },
    eventLog: [],
  };
  refreshQuestStates(state, world);
  return state;
}

function conditionMet(state, condition) {
  if (!condition || typeof condition !== "object") return false;
  switch (condition.type) {
    case "scene-visited":
      return state.visitedSceneIds.includes(condition.sceneId);
    case "object-collected":
      return state.inventoryObjectIds.includes(condition.objectId);
    case "spot-inspected":
      return state.inspectedSpotIds.includes(condition.spotId);
    case "sound-heard":
      return state.heardSpotIds.includes(condition.spotId);
    case "archive-record-viewed":
      return state.viewedArchiveRecordIds.includes(condition.recordId);
    case "flag-set":
      return Object.prototype.hasOwnProperty.call(condition, "value")
        ? state.flags[condition.flag] === condition.value
        : state.flags[condition.flag] === true;
    default:
      return false;
  }
}

export function conditionsMet(state, conditions) {
  return (
    Array.isArray(conditions) &&
    conditions.length > 0 &&
    conditions.every((condition) => conditionMet(state, condition))
  );
}

export function getQuestProgress(world, state, questId) {
  const quest = world.quests.find((item) => item.id === questId);
  if (!quest) return null;
  const completed = quest.completionConditions.filter((condition) =>
    conditionMet(state, condition),
  ).length;
  const storedStatus = state.questStates[questId]?.status || "locked";
  const status =
    storedStatus !== "complete" && conditionsMet(state, quest.startConditions)
      ? "active"
      : storedStatus;
  return {
    id: questId,
    title: quest.title,
    status,
    completed,
    total: quest.completionConditions.length,
    ready: completed === quest.completionConditions.length,
  };
}

function refreshQuestStates(state, world) {
  for (const quest of world.quests) {
    const current = state.questStates[quest.id] || {
      status: "locked",
      completedAt: null,
      rewardGranted: false,
    };
    if (
      current.status !== "complete" &&
      conditionsMet(state, quest.startConditions)
    )
      current.status = "active";
    state.questStates[quest.id] = current;
  }
}

function addEvent(state, type, detail, now) {
  state.eventLog.push({ type, detail: detail || {}, at: now });
  if (state.eventLog.length > 100)
    state.eventLog.splice(0, state.eventLog.length - 100);
}

function addNotebook(state, text, truthLayer, now, type = "observation") {
  const clean = asText(text).slice(0, 500);
  if (!clean) return;
  state.notebookEntries.push({
    id: "field-" + String(state.notebookEntries.length + 1).padStart(3, "0"),
    type,
    truthLayer,
    text: clean,
    createdAt: now,
  });
  if (state.notebookEntries.length > 100)
    state.notebookEntries.splice(0, state.notebookEntries.length - 100);
}

function visitScene(state, sceneId, world, now) {
  state.currentSceneId = sceneId;
  if (!state.visitedSceneIds.includes(sceneId))
    state.visitedSceneIds.push(sceneId);
  addEvent(state, "scene-entered", { sceneId }, now);
  const scene = world.scenes.find((item) => item.id === sceneId);
  addNotebook(
    state,
    "Entered " + (scene?.title || sceneId) + ".",
    "fictional",
    now,
    "encounter",
  );
  refreshQuestStates(state, world);
}

export function enterScene(
  stateInput,
  targetSceneId,
  world,
  now = new Date().toISOString(),
) {
  const state = structuredClone(stateInput);
  if (!world.scenes.some((scene) => scene.id === targetSceneId)) {
    return {
      state,
      accepted: false,
      message: "That passage has no mapped destination.",
    };
  }
  visitScene(state, targetSceneId, world, now);
  return {
    state,
    accepted: true,
    message:
      "Entered " +
      world.scenes.find((scene) => scene.id === targetSceneId).title +
      ".",
  };
}

export function returnToCabinet(
  stateInput,
  world,
  now = new Date().toISOString(),
) {
  return enterScene(stateInput, world.startingSceneId, world, now);
}

export function applySpotAction(
  stateInput,
  spotId,
  world,
  archiveRecords = [],
  now = new Date().toISOString(),
) {
  const state = structuredClone(stateInput);
  const scene = world.scenes.find((item) => item.id === state.currentSceneId);
  const spot = scene?.spots.find((item) => item.id === spotId);
  if (!spot)
    return {
      state,
      accepted: false,
      message: "That detail is not available here.",
    };

  if (spot.action === "enter") {
    return enterScene(state, spot.targetSceneId, world, now);
  }

  if (spot.action === "inspect") {
    if (!state.inspectedSpotIds.includes(spot.id))
      state.inspectedSpotIds.push(spot.id);
    addEvent(
      state,
      "spot-inspected",
      { sceneId: scene.id, spotId: spot.id },
      now,
    );
    refreshQuestStates(state, world);
    return {
      state,
      accepted: true,
      message: spot.response || "You take a closer look.",
    };
  }

  if (spot.action === "listen") {
    if (!state.heardSpotIds.includes(spot.id)) state.heardSpotIds.push(spot.id);
    addEvent(state, "sound-heard", { sceneId: scene.id, spotId: spot.id }, now);
    refreshQuestStates(state, world);
    return {
      state,
      accepted: true,
      message: spot.response || "You listen for a moment.",
    };
  }

  if (spot.action === "collect") {
    const object = world.objects.find((item) => item.id === spot.objectId);
    if (!object)
      return {
        state,
        accepted: false,
        message: "That object is unavailable.",
      };
    const alreadyHeld = state.inventoryObjectIds.includes(object.id);
    if (!alreadyHeld) state.inventoryObjectIds.push(object.id);
    addEvent(
      state,
      alreadyHeld ? "object-rechecked" : "object-collected",
      { objectId: object.id },
      now,
    );
    refreshQuestStates(state, world);
    return {
      state,
      accepted: true,
      message: alreadyHeld
        ? "You still have " + object.name + "."
        : "Collected: " + object.name + ". " + (spot.response || ""),
    };
  }

  if (spot.action === "archive-record") {
    const record = archiveRecords.find(
      (item) => String(item.id) === spot.archiveRecordId,
    );
    if (!record)
      return {
        state,
        accepted: false,
        message: "That archive record is unavailable.",
      };
    if (!state.viewedArchiveRecordIds.includes(record.id))
      state.viewedArchiveRecordIds.push(record.id);
    addEvent(state, "archive-record-viewed", { recordId: record.id }, now);
    return {
      state,
      accepted: true,
      message: "Opening " + (record.title || "archive record") + ".",
      effect: { archiveRecordId: record.id },
    };
  }

  if (spot.action === "use") {
    if (!state.inventoryObjectIds.includes(spot.requiredObjectId)) {
      return {
        state,
        accepted: false,
        message:
          spot.missingObjectText || "You do not have the required object.",
      };
    }
    if (!state.usedSpotIds.includes(spot.id)) state.usedSpotIds.push(spot.id);
    if (spot.flagOnUse) state.flags[spot.flagOnUse] = true;
    addEvent(
      state,
      "object-used",
      { objectId: spot.requiredObjectId, spotId: spot.id },
      now,
    );
    return {
      state,
      accepted: true,
      message: spot.response || "The object settles into place.",
    };
  }

  if (spot.action === "operate") {
    const current = state.flags[spot.flagId] === true;
    state.flags[spot.flagId] = !current;
    addEvent(
      state,
      "machine-operated",
      { spotId: spot.id, flag: spot.flagId, value: !current },
      now,
    );
    return {
      state,
      accepted: true,
      message: !current
        ? spot.onText || "The mechanism changes state."
        : spot.offText || "The mechanism returns to rest.",
    };
  }

  if (spot.action === "compare") {
    const quest = world.quests.find((item) => item.id === spot.questId);
    if (!quest)
      return {
        state,
        accepted: false,
        message: "The Three Marks comparison is unavailable.",
      };
    const questState = state.questStates[quest.id] || {
      status: "locked",
      completedAt: null,
      rewardGranted: false,
    };
    if (questState.status === "complete")
      return {
        state,
        accepted: true,
        message:
          "The pattern is already recorded. You can return whenever you like.",
      };
    const missing = quest.completionConditions.filter(
      (condition) => !conditionMet(state, condition),
    );
    if (missing.length) {
      const progress = getQuestProgress(world, state, quest.id);
      return {
        state,
        accepted: false,
        message:
          "The marks are not ready to compare yet (" +
          progress.completed +
          " of " +
          progress.total +
          "). " +
          (spot.incompleteText || "There is no need to hurry."),
      };
    }
    questState.status = "complete";
    questState.completedAt = now;
    questState.rewardGranted = true;
    state.questStates[quest.id] = questState;
    for (const reward of quest.rewards) {
      if (
        reward.type === "add-object" &&
        !state.inventoryObjectIds.includes(reward.objectId)
      )
        state.inventoryObjectIds.push(reward.objectId);
      if (reward.type === "set-flag") state.flags[reward.flag] = true;
    }
    addEvent(state, "quest-completed", { questId: quest.id }, now);
    addNotebook(
      state,
      quest.completionText,
      quest.truthLayer,
      now,
      "discovery",
    );
    refreshQuestStates(state, world);
    return {
      state,
      accepted: true,
      message: quest.completionText || "A pattern has been recorded.",
    };
  }

  return {
    state,
    accepted: false,
    message: "That action is unavailable here.",
  };
}

export function inspectInventoryObject(
  stateInput,
  objectId,
  world,
  now = new Date().toISOString(),
) {
  const state = structuredClone(stateInput);
  const object = world.objects.find((item) => item.id === objectId);
  if (!object || !state.inventoryObjectIds.includes(objectId)) {
    return {
      state,
      accepted: false,
      message: "That object is not in your inventory.",
    };
  }
  if (!state.inspectedObjectIds.includes(objectId))
    state.inspectedObjectIds.push(objectId);
  addEvent(state, "object-inspected", { objectId }, now);
  return { state, accepted: true, message: object.description, object };
}

export function recordImpression(
  stateInput,
  text,
  now = new Date().toISOString(),
) {
  const state = structuredClone(stateInput);
  const clean = asText(text);
  if (!clean)
    return {
      state,
      accepted: false,
      message: "Write a short observation first.",
    };
  if (clean.length > 500)
    return {
      state,
      accepted: false,
      message: "Keep the field note under 500 characters.",
    };
  addNotebook(state, clean, "interpretive", now, "visitor-impression");
  addEvent(state, "impression-recorded", {}, now);
  return {
    state,
    accepted: true,
    message: "Field impression recorded in this browser.",
  };
}

export function setGameSetting(stateInput, key, value) {
  const state = structuredClone(stateInput);
  if (key !== "reducedMotion" || typeof value !== "boolean") {
    return { state, accepted: false };
  }
  state.settings[key] = value;
  return { state, accepted: true };
}

export function validateState(state, world) {
  const errors = [];
  if (!state || typeof state !== "object" || Array.isArray(state))
    return ["save must be an object"];
  if (state.schemaVersion !== STATE_VERSION)
    errors.push("save.schemaVersion is unsupported");
  if (!world.scenes.some((scene) => scene.id === state.currentSceneId))
    errors.push("save.currentSceneId is not a known scene");
  const arrays = [
    "visitedSceneIds",
    "inventoryObjectIds",
    "inspectedObjectIds",
    "inspectedSpotIds",
    "heardSpotIds",
    "usedSpotIds",
    "waitedSpotIds",
    "viewedArchiveRecordIds",
    "notebookEntries",
    "eventLog",
  ];
  for (const key of arrays)
    if (!Array.isArray(state[key]))
      errors.push("save." + key + " must be an array");
  for (const key of [
    "visitedSceneIds",
    "inventoryObjectIds",
    "inspectedObjectIds",
    "inspectedSpotIds",
    "heardSpotIds",
    "usedSpotIds",
    "waitedSpotIds",
    "viewedArchiveRecordIds",
  ]) {
    if (Array.isArray(state[key]) && !uniqueStrings(state[key]))
      errors.push("save." + key + " must contain unique strings");
  }
  const sceneIds = new Set(world.scenes.map((scene) => scene.id));
  const archiveIds = new Set(world.archiveRecordIds || []);
  const objectIds = new Set(world.objects.map((object) => object.id));
  const spotIds = new Set(
    world.scenes.flatMap((scene) => scene.spots.map((spot) => spot.id)),
  );
  if (
    Array.isArray(state.visitedSceneIds) &&
    state.visitedSceneIds.some((id) => !sceneIds.has(id))
  )
    errors.push("save.visitedSceneIds contains an unknown scene");
  if (
    Array.isArray(state.visitedSceneIds) &&
    !state.visitedSceneIds.includes(state.currentSceneId)
  )
    errors.push("save.currentSceneId must also appear in visitedSceneIds");
  if (
    Array.isArray(state.inventoryObjectIds) &&
    state.inventoryObjectIds.some((id) => !objectIds.has(id))
  )
    errors.push("save.inventoryObjectIds contains an unknown object");
  if (
    Array.isArray(state.viewedArchiveRecordIds) &&
    state.viewedArchiveRecordIds.some((id) => !archiveIds.has(id))
  )
    errors.push(
      "save.viewedArchiveRecordIds contains an unknown archive record",
    );
  if (
    Array.isArray(state.inspectedObjectIds) &&
    state.inspectedObjectIds.some((id) => !objectIds.has(id))
  )
    errors.push("save.inspectedObjectIds contains an unknown object");
  for (const key of [
    "inspectedSpotIds",
    "heardSpotIds",
    "usedSpotIds",
    "waitedSpotIds",
  ]) {
    if (Array.isArray(state[key]) && state[key].some((id) => !spotIds.has(id)))
      errors.push("save." + key + " contains an unknown spot");
  }
  if (
    !state.flags ||
    typeof state.flags !== "object" ||
    Array.isArray(state.flags) ||
    Object.values(state.flags).some((value) => typeof value !== "boolean")
  )
    errors.push("save.flags must contain boolean values");
  if (
    !state.questStates ||
    typeof state.questStates !== "object" ||
    Array.isArray(state.questStates)
  )
    errors.push("save.questStates must be an object");
  else
    for (const [questId, questState] of Object.entries(state.questStates)) {
      if (
        !world.quests.some((quest) => quest.id === questId) ||
        !questState ||
        !["locked", "active", "complete"].includes(questState.status) ||
        typeof questState.rewardGranted !== "boolean" ||
        !(
          questState.completedAt === null ||
          typeof questState.completedAt === "string"
        )
      )
        errors.push(
          "save.questStates contains an invalid quest entry: " + questId,
        );
    }
  if (Array.isArray(state.notebookEntries)) {
    if (
      state.notebookEntries.length > 100 ||
      state.notebookEntries.some(
        (entry) =>
          !entry ||
          typeof entry !== "object" ||
          typeof entry.id !== "string" ||
          typeof entry.type !== "string" ||
          !TRUTH_LAYERS.includes(entry.truthLayer) ||
          typeof entry.text !== "string" ||
          entry.text.length > 500 ||
          typeof entry.createdAt !== "string",
      )
    )
      errors.push("save.notebookEntries contains an invalid field note");
  }
  if (
    Array.isArray(state.eventLog) &&
    (state.eventLog.length > 100 ||
      state.eventLog.some(
        (entry) =>
          !entry ||
          typeof entry.type !== "string" ||
          !entry.detail ||
          typeof entry.detail !== "object" ||
          typeof entry.at !== "string",
      ))
  )
    errors.push("save.eventLog contains an invalid entry");
  if (
    !state.settings ||
    typeof state.settings.reducedMotion !== "boolean" ||
    Object.prototype.hasOwnProperty.call(state.settings, "muted")
  )
    errors.push(
      "save.settings must contain only game-owned reducedMotion; mute is shared",
    );
  return errors;
}
