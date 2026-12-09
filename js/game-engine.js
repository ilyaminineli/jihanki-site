/* Public JIHANKI game engine API. No DOM rendering or audio playback lives here. */
(function (root) {
  "use strict";
  const stateApi = root.JIHANKI_GAME_STATE;
  const conditionApi = root.JIHANKI_GAME_CONDITIONS;
  const saveApi = root.JIHANKI_GAME_SAVE;
  if (!stateApi || !conditionApi || !saveApi) {
    throw new Error(
      "Load game-conditions.js, game-state.js and game-save.js before game-engine.js.",
    );
  }

  const ACTIONS = Object.freeze([
    "inspect",
    "enter",
    "listen",
    "operate",
    "collect",
    "use",
    "compare",
    "archive-record",
    "connect",
    "action",
  ]);
  const CABINET_ACTIONS = Object.freeze([
    "inspect",
    "follow",
    "listen",
    "compare",
    "return",
  ]);
  const TRUTH_LAYERS = stateApi.TRUTH_LAYERS;

  const text = (value) => (typeof value === "string" ? value.trim() : "");
  const sceneHotspots = (scene) =>
    Array.isArray(scene.hotspots)
      ? scene.hotspots
      : Array.isArray(scene.spots)
        ? scene.spots
        : [];
  const targetSceneId = (exit) =>
    typeof exit === "string"
      ? exit
      : exit?.sceneId || exit?.targetSceneId || exit?.to || "";
  const conditionList = (value) =>
    value == null ? [] : Array.isArray(value) ? value : [value];

  function questStages(quest) {
    if (Array.isArray(quest.stages)) return quest.stages;
    if (Array.isArray(quest.orderedStages)) return quest.orderedStages;
    if (Array.isArray(quest.completionConditions)) {
      return [
        {
          id: "completion",
          title: quest.title || "Completion",
          conditions: quest.completionConditions,
          notebookText: "",
        },
      ];
    }
    return [];
  }

  function validateDefinition(worldInput, objectsInput, questsInput) {
    const errors = [];
    if (
      !worldInput ||
      typeof worldInput !== "object" ||
      Array.isArray(worldInput)
    )
      return ["world must be an object"];

    const world = worldInput;
    const objects = Array.isArray(objectsInput)
      ? objectsInput
      : Array.isArray(world.objects)
        ? world.objects
        : [];
    const quests = Array.isArray(questsInput)
      ? questsInput
      : Array.isArray(world.quests)
        ? world.quests
        : [];
    const scenes = Array.isArray(world.scenes) ? world.scenes : [];
    const startId = world.startingSceneId || world.startSceneId || "";

    if (!text(world.id)) errors.push("world.id is required");
    if (!scenes.length) errors.push("world.scenes must be a non-empty array");
    if (!text(startId)) errors.push("world.startingSceneId is required");
    if (!Array.isArray(objects)) errors.push("objects must be an array");
    if (!Array.isArray(quests)) errors.push("quests must be an array");
    if (
      world.archiveRecordIds != null &&
      (!Array.isArray(world.archiveRecordIds) ||
        world.archiveRecordIds.some(
          (id) => typeof id !== "string" || !id.trim(),
        ))
    ) {
      errors.push("world.archiveRecordIds must contain stable archive IDs");
    }
    const archiveConnections = Array.isArray(world.archiveConnections)
      ? world.archiveConnections
      : [];
    const archiveConnectionIds = new Set();
    const canonicalArchiveIds = new Set(world.archiveRecordIds || []);
    if (
      world.entryArchiveRecordId != null &&
      (!text(world.entryArchiveRecordId) ||
        !canonicalArchiveIds.has(world.entryArchiveRecordId))
    ) {
      errors.push(
        "world.entryArchiveRecordId must reference world.archiveRecordIds",
      );
    }
    for (const [connectionIndex, connection] of archiveConnections.entries()) {
      const connectionPath =
        "world.archiveConnections[" + connectionIndex + "]";
      if (
        !connection ||
        typeof connection !== "object" ||
        Array.isArray(connection)
      ) {
        errors.push(connectionPath + " must be an object");
        continue;
      }
      if (!text(connection.id)) errors.push(connectionPath + ".id is required");
      else if (archiveConnectionIds.has(connection.id))
        errors.push(connectionPath + ".id is duplicated");
      else archiveConnectionIds.add(connection.id);
      if (
        !Array.isArray(connection.endpointRecordIds) ||
        connection.endpointRecordIds.length < 2
      )
        errors.push(
          connectionPath +
            ".endpointRecordIds must contain at least two record IDs",
        );
      else {
        if (
          new Set(connection.endpointRecordIds).size !==
          connection.endpointRecordIds.length
        )
          errors.push(connectionPath + ".endpointRecordIds must be unique");
        if (
          connection.endpointRecordIds.some(
            (id) => !canonicalArchiveIds.has(id),
          )
        )
          errors.push(
            connectionPath +
              ".endpointRecordIds must reference world.archiveRecordIds",
          );
      }
      if (!TRUTH_LAYERS.includes(connection.truthLayer))
        errors.push(connectionPath + ".truthLayer is invalid");
      if (!text(connection.discoveryText))
        errors.push(connectionPath + ".discoveryText is required");
    }

    const mechanisms = world.mechanisms == null ? [] : world.mechanisms;
    if (!Array.isArray(mechanisms))
      errors.push("world.mechanisms must be an array when supplied");
    const mechanismIds = new Set();
    const mechanismsById = new Map();
    const mechanismFlagOwners = new Map();
    const mechanismInputs = new Map();
    for (const [mechanismIndex, mechanism] of (Array.isArray(mechanisms)
      ? mechanisms
      : []
    ).entries()) {
      const mechanismPath = "world.mechanisms[" + mechanismIndex + "]";
      if (
        !mechanism ||
        typeof mechanism !== "object" ||
        Array.isArray(mechanism)
      ) {
        errors.push(mechanismPath + " must be an object");
        continue;
      }
      if (!text(mechanism.id)) errors.push(mechanismPath + ".id is required");
      else if (mechanismIds.has(mechanism.id))
        errors.push(mechanismPath + ".id is duplicated");
      else {
        mechanismIds.add(mechanism.id);
        mechanismsById.set(mechanism.id, mechanism);
      }
      if (!text(mechanism.title))
        errors.push(mechanismPath + ".title is required");
      if (!TRUTH_LAYERS.includes(mechanism.truthLayer))
        errors.push(mechanismPath + ".truthLayer is invalid");
      const dimensions = Array.isArray(mechanism.dimensions)
        ? mechanism.dimensions
        : [];
      if (dimensions.length < 1 || dimensions.length > 6)
        errors.push(
          mechanismPath + ".dimensions must contain between 1 and 6 entries",
        );
      const dimensionIds = new Set();
      const flagIds = new Set();
      for (const [dimensionIndex, dimension] of dimensions.entries()) {
        const dimensionPath =
          mechanismPath + ".dimensions[" + dimensionIndex + "]";
        if (
          !dimension ||
          typeof dimension !== "object" ||
          Array.isArray(dimension)
        ) {
          errors.push(dimensionPath + " must be an object");
          continue;
        }
        if (!text(dimension.id)) errors.push(dimensionPath + ".id is required");
        else if (dimensionIds.has(dimension.id))
          errors.push(dimensionPath + ".id is duplicated");
        else dimensionIds.add(dimension.id);
        if (!text(dimension.flagId))
          errors.push(dimensionPath + ".flagId is required");
        else if (flagIds.has(dimension.flagId))
          errors.push(dimensionPath + ".flagId is duplicated");
        else {
          flagIds.add(dimension.flagId);
          const owner = mechanismFlagOwners.get(dimension.flagId);
          if (owner)
            errors.push(
              dimensionPath + ".flagId is already owned by mechanism " + owner,
            );
          else mechanismFlagOwners.set(dimension.flagId, mechanism.id);
        }
        if (typeof dimension.initialValue !== "boolean")
          errors.push(dimensionPath + ".initialValue must be boolean");
        const contextLabels = [
          dimension.contextLabel,
          dimension.onLabel,
          dimension.offLabel,
        ];
        if (contextLabels.some((value) => value != null)) {
          if (!contextLabels.every((value) => text(value)))
            errors.push(
              dimensionPath +
                ".contextLabel, onLabel and offLabel must be supplied together",
            );
          if (dimension.contextLabel && dimension.contextLabel.length > 24)
            errors.push(
              dimensionPath + ".contextLabel must be 24 characters or fewer",
            );
          if (dimension.onLabel && dimension.onLabel.length > 32)
            errors.push(
              dimensionPath + ".onLabel must be 32 characters or fewer",
            );
          if (dimension.offLabel && dimension.offLabel.length > 32)
            errors.push(
              dimensionPath + ".offLabel must be 32 characters or fewer",
            );
        }
      }
      const states = Array.isArray(mechanism.states) ? mechanism.states : [];
      const stateIds = new Set();
      const stateSignatures = new Set();
      for (const [stateIndex, state] of states.entries()) {
        const statePath = mechanismPath + ".states[" + stateIndex + "]";
        if (!state || typeof state !== "object" || Array.isArray(state)) {
          errors.push(statePath + " must be an object");
          continue;
        }
        if (!text(state.id)) errors.push(statePath + ".id is required");
        else if (stateIds.has(state.id))
          errors.push(statePath + ".id is duplicated");
        else stateIds.add(state.id);
        if (!text(state.label)) errors.push(statePath + ".label is required");
        const when = state.when;
        if (!when || typeof when !== "object" || Array.isArray(when)) {
          errors.push(
            statePath + ".when must be an object of dimension booleans",
          );
          continue;
        }
        const keys = Object.keys(when);
        if (
          keys.length !== dimensionIds.size ||
          keys.some((key) => !dimensionIds.has(key))
        )
          errors.push(
            statePath +
              ".when must define every mechanism dimension exactly once",
          );
        if (keys.some((key) => typeof when[key] !== "boolean"))
          errors.push(statePath + ".when values must be boolean");
        const signature = [...dimensionIds]
          .sort()
          .map((id) => id + ":" + String(when[id]))
          .join("|");
        if (stateSignatures.has(signature))
          errors.push(statePath + ".when duplicates another state");
        else stateSignatures.add(signature);
      }
      if (
        dimensions.length > 0 &&
        dimensions.every(
          (dimension) =>
            text(dimension.id) && typeof dimension.initialValue === "boolean",
        ) &&
        !states.some((state) =>
          dimensions.every(
            (dimension) =>
              state?.when?.[dimension.id] === dimension.initialValue,
          ),
        )
      ) {
        errors.push(
          mechanismPath +
            ".states must include the declared initial dimension values",
        );
      }
      if (states.length !== Math.pow(2, dimensions.length))
        errors.push(
          mechanismPath +
            ".states must exhaust every boolean dimension combination",
        );
      const inputs = Array.isArray(mechanism.inputs) ? mechanism.inputs : [];
      if (inputs.length < 1)
        errors.push(mechanismPath + ".inputs must contain at least one input");
      const inputIds = new Set();
      for (const [inputIndex, input] of inputs.entries()) {
        const inputPath = mechanismPath + ".inputs[" + inputIndex + "]";
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          errors.push(inputPath + " must be an object");
          continue;
        }
        if (!text(input.id)) errors.push(inputPath + ".id is required");
        else if (inputIds.has(input.id))
          errors.push(inputPath + ".id is duplicated");
        else inputIds.add(input.id);
        if (!text(input.hotspotId))
          errors.push(inputPath + ".hotspotId is required");
        else if (mechanismInputs.has(input.hotspotId))
          errors.push(
            inputPath +
              ".hotspotId is assigned to more than one mechanism input",
          );
        else mechanismInputs.set(input.hotspotId, { mechanism, input });
        if (!dimensionIds.has(input.dimensionId))
          errors.push(
            inputPath + ".dimensionId references an unknown dimension",
          );
        if (input.operation !== "toggle")
          errors.push(
            inputPath + ".operation must be the supported toggle operation",
          );
      }
    }

    const sceneIds = new Set();
    const objectIds = new Set();
    const questIds = new Set();
    const hotspotIds = new Set();
    const actionIds = new Set();
    const allHotspots = new Map();

    for (const [index, scene] of scenes.entries()) {
      const path = "world.scenes[" + index + "]";
      const cabinetActionIds = new Set();
      const traceOrders = new Set();
      if (!scene || typeof scene !== "object" || Array.isArray(scene)) {
        errors.push(path + " must be an object");
        continue;
      }
      if (!text(scene.id)) errors.push(path + ".id is required");
      else if (sceneIds.has(scene.id)) errors.push(path + ".id is duplicated");
      else sceneIds.add(scene.id);
      if (!text(scene.title)) errors.push(path + ".title is required");
      if (
        scene.actionModel != null &&
        scene.actionModel !== "ordered-archive-connections"
      )
        errors.push(path + ".actionModel is unsupported");
      if (
        scene.archiveConnectionIds != null &&
        (!Array.isArray(scene.archiveConnectionIds) ||
          scene.archiveConnectionIds.some(
            (id) => typeof id !== "string" || !id.trim(),
          ) ||
          new Set(scene.archiveConnectionIds).size !==
            scene.archiveConnectionIds.length)
      )
        errors.push(
          path + ".archiveConnectionIds must contain unique connection IDs",
        );
      if (
        scene.actionModel === "ordered-archive-connections" &&
        (!Array.isArray(scene.archiveConnectionIds) ||
          scene.archiveConnectionIds.length === 0)
      )
        errors.push(
          path + ".actionModel requires a non-empty archiveConnectionIds list",
        );
      if (!TRUTH_LAYERS.includes(scene.truthLayer))
        errors.push(path + ".truthLayer is invalid");
      if (scene.exits != null && !Array.isArray(scene.exits))
        errors.push(path + ".exits must be an array");
      if (
        scene.archiveRecordIds != null &&
        (!Array.isArray(scene.archiveRecordIds) ||
          scene.archiveRecordIds.some(
            (id) => typeof id !== "string" || !id.trim(),
          ))
      ) {
        errors.push(path + ".archiveRecordIds must contain stable archive IDs");
      }

      for (const [hotspotIndex, hotspot] of sceneHotspots(scene).entries()) {
        const spotPath = path + ".hotspots[" + hotspotIndex + "]";
        if (!hotspot || typeof hotspot !== "object" || Array.isArray(hotspot)) {
          errors.push(spotPath + " must be an object");
          continue;
        }
        if (!text(hotspot.id)) errors.push(spotPath + ".id is required");
        else if (hotspotIds.has(hotspot.id))
          errors.push(spotPath + ".id must be globally unique");
        else {
          hotspotIds.add(hotspot.id);
          allHotspots.set(hotspot.id, { hotspot, scene });
        }
        const actionId = text(hotspot.actionId) || text(hotspot.id);
        if (!actionId) errors.push(spotPath + ".actionId is required");
        else if (actionIds.has(actionId))
          errors.push(spotPath + ".actionId must be globally unique");
        else actionIds.add(actionId);
        if (hotspot.cabinetAction != null) {
          if (!CABINET_ACTIONS.includes(hotspot.cabinetAction))
            errors.push(spotPath + ".cabinetAction is unsupported");
          else if (cabinetActionIds.has(hotspot.cabinetAction))
            errors.push(spotPath + ".cabinetAction is duplicated in the scene");
          else cabinetActionIds.add(hotspot.cabinetAction);
        }
        if (hotspot.traceOrder != null) {
          if (
            !Number.isInteger(hotspot.traceOrder) ||
            hotspot.traceOrder < 0 ||
            hotspot.traceOrder > 99
          )
            errors.push(
              spotPath + ".traceOrder must be an integer from 0 to 99",
            );
          else if (traceOrders.has(hotspot.traceOrder))
            errors.push(spotPath + ".traceOrder is duplicated in the scene");
          else traceOrders.add(hotspot.traceOrder);
        }
        const action = hotspot.action || hotspot.type || "inspect";
        if (!ACTIONS.includes(action))
          errors.push(spotPath + ".action is unsupported");
        if (action === "enter" && !text(hotspot.targetSceneId))
          errors.push(spotPath + ".targetSceneId is required");
        if (action === "collect" && !text(hotspot.objectId))
          errors.push(spotPath + ".objectId is required");
        if (action === "connect" && !text(hotspot.connectionId))
          errors.push(spotPath + ".connectionId is required");
        if (
          action === "connect" &&
          !(world.archiveConnections || []).some(
            (item) => item.id === hotspot.connectionId,
          )
        )
          errors.push(
            spotPath + ".connectionId references an unknown archive connection",
          );
        if (
          action === "archive-record" &&
          !text(hotspot.archiveRecordId || hotspot.recordId)
        ) {
          errors.push(spotPath + ".archiveRecordId is required");
        }
        if (
          action === "use" &&
          !text(hotspot.requiredObjectId || hotspot.objectId)
        ) {
          errors.push(spotPath + ".requiredObjectId is required");
        }
      }
    }

    for (const [hotspotId, entry] of mechanismInputs) {
      const target = allHotspots.get(hotspotId);
      const inputPath =
        "world.mechanisms[" +
        entry.mechanism.id +
        "].inputs[" +
        entry.input.id +
        "]";
      if (!target) {
        errors.push(inputPath + ".hotspotId references an unknown hotspot");
        continue;
      }
      const hotspot = target.hotspot;
      if ((hotspot.action || hotspot.type || "inspect") !== "operate")
        errors.push(inputPath + ".hotspotId must reference an operate hotspot");
      if (
        hotspot.mechanismId !== entry.mechanism.id ||
        hotspot.mechanismInputId !== entry.input.id
      )
        errors.push(
          inputPath +
            " and hotspot mechanism references must match in both directions",
        );
      const dimension = entry.mechanism.dimensions?.find(
        (item) => item.id === entry.input.dimensionId,
      );
      if (dimension && hotspot.flagId !== dimension.flagId)
        errors.push(
          inputPath +
            " flagId must match its dimension flagId for legacy host presentation",
        );
    }
    for (const { hotspot } of allHotspots.values()) {
      if (hotspot.mechanismId || hotspot.mechanismInputId) {
        const entry = mechanismInputs.get(hotspot.id);
        if (
          !entry ||
          entry.mechanism.id !== hotspot.mechanismId ||
          entry.input.id !== hotspot.mechanismInputId
        )
          errors.push(
            "hotspot " +
              hotspot.id +
              " has an unknown or mismatched mechanism input",
          );
      }
    }

    for (const scene of scenes) {
      if (scene.actionModel !== "ordered-archive-connections") continue;
      const scenePath = "world.scenes[" + scene.id + "]";
      const sceneConnectionIds = new Set(scene.archiveConnectionIds || []);
      const sceneConnections = [];
      for (const connectionId of sceneConnectionIds) {
        const connection = archiveConnections.find(
          (item) => item.id === connectionId,
        );
        if (!connection) {
          errors.push(
            scenePath +
              ".archiveConnectionIds references unknown connection " +
              connectionId,
          );
          continue;
        }
        sceneConnections.push(connection);
      }
      const spots = sceneHotspots(scene);
      for (const connection of sceneConnections) {
        for (const recordId of connection.endpointRecordIds || []) {
          if (
            !spots.some(
              (spot) =>
                (spot.action || spot.type) === "archive-record" &&
                String(spot.archiveRecordId || spot.recordId || "") ===
                  String(recordId),
            )
          ) {
            errors.push(
              scenePath +
                " is missing an archive-record hotspot for " +
                recordId,
            );
          }
        }
        if (
          !spots.some(
            (spot) =>
              (spot.action || spot.type) === "connect" &&
              spot.connectionId === connection.id,
          )
        ) {
          errors.push(
            scenePath + " is missing a connect hotspot for " + connection.id,
          );
        }
      }
    }

    if (!sceneIds.has(startId))
      errors.push("world.startingSceneId must reference a defined scene");

    for (const [index, object] of objects.entries()) {
      const path = "objects[" + index + "]";
      if (!object || typeof object !== "object" || Array.isArray(object)) {
        errors.push(path + " must be an object");
        continue;
      }
      if (!text(object.id)) errors.push(path + ".id is required");
      else if (objectIds.has(object.id))
        errors.push(path + ".id is duplicated");
      else objectIds.add(object.id);
      if (!text(object.name)) errors.push(path + ".name is required");
      if (!text(object.description))
        errors.push(path + ".description is required");
      if (!TRUTH_LAYERS.includes(object.truthLayer))
        errors.push(path + ".truthLayer is invalid");
      if (!Array.isArray(object.sourceRecordIds))
        errors.push(path + ".sourceRecordIds must be an array");
      if (!text(object.inspectionText || object.inspectText))
        errors.push(path + ".inspectionText or .inspectText is required");
      if (typeof object.persistent !== "boolean")
        errors.push(path + ".persistent must be boolean");
      if (object.useTargets != null && !Array.isArray(object.useTargets))
        errors.push(path + ".useTargets must be an array");
      if (
        object.availableSceneIds != null &&
        (!Array.isArray(object.availableSceneIds) ||
          object.availableSceneIds.some((id) => !sceneIds.has(id)))
      ) {
        errors.push(path + ".availableSceneIds contains an unknown scene");
      }
    }

    for (const [index, quest] of quests.entries()) {
      const path = "quests[" + index + "]";
      if (!quest || typeof quest !== "object" || Array.isArray(quest)) {
        errors.push(path + " must be an object");
        continue;
      }
      if (!text(quest.id)) errors.push(path + ".id is required");
      else if (questIds.has(quest.id)) errors.push(path + ".id is duplicated");
      else questIds.add(quest.id);
      if (!text(quest.title)) errors.push(path + ".title is required");
      if (!TRUTH_LAYERS.includes(quest.truthLayer))
        errors.push(path + ".truthLayer is invalid");
      if (
        quest.status != null &&
        !["optional", "required", "approved", "draft", "retired"].includes(
          quest.status,
        )
      ) {
        errors.push(path + ".status is unsupported");
      }
      if (
        quest.completionActionId &&
        !actionIds.has(quest.completionActionId) &&
        !hotspotIds.has(quest.completionActionId)
      ) {
        errors.push(path + ".completionActionId references an unknown action");
      }
    }

    const refs = { sceneIds, objectIds, questIds, hotspotIds, actionIds };
    for (const [index, scene] of scenes.entries()) {
      const path = "world.scenes[" + index + "]";
      for (const exit of Array.isArray(scene.exits) ? scene.exits : []) {
        if (!sceneIds.has(targetSceneId(exit)))
          errors.push(path + ".exits contains an unknown scene");
        for (const [conditionIndex, condition] of conditionList(
          exit?.conditions,
        ).entries()) {
          errors.push(
            ...conditionApi.validateCondition(
              condition,
              refs,
              path + ".exits.conditions[" + conditionIndex + "]",
            ),
          );
        }
      }
      for (const [hotspotIndex, hotspot] of sceneHotspots(scene).entries()) {
        const path2 = path + ".hotspots[" + hotspotIndex + "]";
        const action = hotspot.action || hotspot.type || "inspect";
        if (action === "enter" && !sceneIds.has(hotspot.targetSceneId))
          errors.push(path2 + ".targetSceneId references an unknown scene");
        if (action === "collect" && !objectIds.has(hotspot.objectId))
          errors.push(path2 + ".objectId references an unknown object");
        if (action === "compare" && !questIds.has(hotspot.questId))
          errors.push(path2 + ".questId references an unknown quest");
        if (
          action === "use" &&
          !objectIds.has(hotspot.requiredObjectId || hotspot.objectId)
        ) {
          errors.push(path2 + ".requiredObjectId references an unknown object");
        }
      }
    }

    for (const [index, object] of objects.entries()) {
      for (const targetId of Array.isArray(object.useTargets)
        ? object.useTargets
        : []) {
        if (!hotspotIds.has(targetId))
          errors.push(
            "objects[" +
              index +
              "].useTargets references an unknown hotspot: " +
              targetId,
          );
      }
    }

    for (const [index, quest] of quests.entries()) {
      const path = "quests[" + index + "]";
      const stages = questStages(quest);
      if (!stages.length)
        errors.push(path + ".stages must contain at least one ordered stage");
      const stageIds = new Set();
      for (const [stageIndex, stage] of stages.entries()) {
        const stagePath = path + ".stages[" + stageIndex + "]";
        if (!stage || typeof stage !== "object" || Array.isArray(stage)) {
          errors.push(stagePath + " must be an object");
          continue;
        }
        if (!text(stage.id)) errors.push(stagePath + ".id is required");
        else if (stageIds.has(stage.id))
          errors.push(stagePath + ".id is duplicated");
        else stageIds.add(stage.id);
        const conditions = conditionList(stage.conditions);
        if (!conditions.length)
          errors.push(stagePath + ".conditions must be a non-empty array");
        for (const [conditionIndex, condition] of conditions.entries()) {
          errors.push(
            ...conditionApi.validateCondition(
              condition,
              refs,
              stagePath + ".conditions[" + conditionIndex + "]",
            ),
          );
        }
      }
      for (const [conditionIndex, condition] of conditionList(
        quest.startConditions,
      ).entries()) {
        errors.push(
          ...conditionApi.validateCondition(
            condition,
            refs,
            path + ".startConditions[" + conditionIndex + "]",
          ),
        );
      }
      if (quest.solutionConditions != null) {
        if (
          !Array.isArray(quest.solutionConditions) ||
          quest.solutionConditions.length === 0
        ) {
          errors.push(path + ".solutionConditions must be a non-empty array");
        } else {
          for (const [
            conditionIndex,
            condition,
          ] of quest.solutionConditions.entries()) {
            errors.push(
              ...conditionApi.validateCondition(
                condition,
                refs,
                path + ".solutionConditions[" + conditionIndex + "]",
              ),
            );
          }
        }
      }
      if (
        quest.solutionFailureText != null &&
        typeof quest.solutionFailureText !== "string"
      ) {
        errors.push(path + ".solutionFailureText must be a string");
      }
      for (const [rewardIndex, reward] of (Array.isArray(quest.rewards)
        ? quest.rewards
        : []
      ).entries()) {
        const rewardPath = path + ".rewards[" + rewardIndex + "]";
        if (reward?.type === "add-object" || reward?.type === "grant-object") {
          if (!objectIds.has(reward.objectId))
            errors.push(rewardPath + " references an unknown object");
        } else if (reward?.type === "set-flag") {
          if (!text(reward.flag || reward.flagId))
            errors.push(rewardPath + ".flag is required");
          if (reward.value != null && typeof reward.value !== "boolean")
            errors.push(rewardPath + ".value must be boolean");
        } else if (reward?.type === "notebook-entry") {
          if (!text(reward.text)) errors.push(rewardPath + ".text is required");
        } else {
          errors.push(rewardPath + ".type is unsupported");
        }
      }
    }

    if (errors.length) return errors;
    const normalizedWorld = Object.assign({}, world, {
      id: String(world.id),
      startingSceneId: startId,
      scenes: scenes.map((scene) =>
        Object.assign({}, scene, {
          hotspots: sceneHotspots(scene),
          exits: Array.isArray(scene.exits) ? scene.exits : [],
        }),
      ),
    });
    return { world: normalizedWorld, objects, quests, refs, allHotspots };
  }

  function create(configuration) {
    const config = configuration || {};
    const checked = validateDefinition(
      config.world,
      config.objects,
      config.quests,
    );
    if (Array.isArray(checked)) {
      const error = new Error(
        "Invalid JIHANKI game definition: " + checked.join("; "),
      );
      error.name = "GameEngineConfigurationError";
      error.errors = checked;
      throw error;
    }

    const definition = checked;
    const worldId = definition.world.id;
    const now =
      typeof config.now === "function"
        ? config.now
        : () => new Date().toISOString();
    let storage = config.storage || null;
    let storageAvailable = true;
    if (!storage) {
      try {
        storage = root.localStorage;
      } catch (_) {
        storage = null;
      }
    }
    if (
      !storage ||
      typeof storage.getItem !== "function" ||
      typeof storage.setItem !== "function" ||
      typeof storage.removeItem !== "function"
    ) {
      storage = saveApi.createMemoryStorage();
      storageAvailable = false;
    }

    let loaded = saveApi.load(storage, definition, now());
    let loadSource = loaded.source || "new";
    let loadRecovered = Boolean(loaded.recovered);
    let loadWarning = loaded.warning || null;
    if (loaded.warning === "storage-unavailable") {
      storage = saveApi.createMemoryStorage();
      storageAvailable = false;
      loaded = saveApi.load(storage, definition, now());
      // The in-memory retry is a new empty session, but the reason the
      // persistent session was unavailable must remain visible to the host.
      loadSource = loaded.source || "new";
      loadRecovered = Boolean(loaded.recovered);
      loadWarning = "storage-unavailable";
    }
    let state = loaded.state;
    // Version-1 saves created before archive threads omit this optional field.
    if (!Array.isArray(state.confirmedArchiveConnectionIds))
      state.confirmedArchiveConnectionIds = [];
    let readOnly = Boolean(loaded.readOnly);
    let preservedFutureSave = null;
    if (readOnly) {
      try {
        preservedFutureSave = storage.getItem(saveApi.RECOVERY_KEY);
      } catch (_) {}
    } else if (loaded.migrated) {
      const migrated = saveApi.save(storage, state, definition, now());
      if (!migrated.ok) {
        storageAvailable = false;
        loadWarning = migrated.reason || "storage-unavailable";
      }
    }
    const listeners = new Set();

    function mechanismSnapshot(mechanism, targetState) {
      const values = {};
      for (const dimension of mechanism.dimensions || []) {
        values[dimension.id] = Object.prototype.hasOwnProperty.call(
          targetState.flags || {},
          dimension.flagId,
        )
          ? Boolean(targetState.flags[dimension.flagId])
          : dimension.initialValue;
      }
      const resolved = (mechanism.states || []).find((candidate) =>
        Object.entries(candidate.when || {}).every(
          ([dimensionId, value]) => values[dimensionId] === value,
        ),
      );
      return {
        id: mechanism.id,
        title: mechanism.title,
        truthLayer: mechanism.truthLayer,
        values,
        stateId: resolved?.id || null,
        label: resolved?.label || "UNRESOLVED MECHANISM STATE",
      };
    }

    function mechanismSnapshots(targetState) {
      return (definition.world.mechanisms || []).map((mechanism) =>
        mechanismSnapshot(mechanism, targetState),
      );
    }

    function makeSnapshot() {
      const snapshot = stateApi.clone(state);
      snapshot.mechanisms = mechanismSnapshots(state);
      const current =
        definition.world.scenes.find(
          (scene) => scene.id === state.currentSceneId,
        ) || null;
      snapshot.currentScene = current ? stateApi.clone(current) : null;
      snapshot.machineDisplay = {
        hostApplication: "jihanki",
        surface: "crt",
        mode: "game",
        sceneId: current?.id || null,
        title: current?.title || "",
        subtitle: current?.subtitle || current?.layer || "",
        description: current?.description || "",
        layer: current?.layer || null,
        truthLayer: current?.truthLayer || null,
        hotspots: current ? stateApi.clone(sceneHotspots(current)) : [],
        returnToStartAvailable: Boolean(
          current && current.id !== definition.world.startingSceneId,
        ),
      };
      snapshot.inventory = state.inventoryObjectIds
        .map((id) => {
          const object = definition.objects.find((item) => item.id === id);
          return object ? stateApi.clone(object) : null;
        })
        .filter(Boolean);
      snapshot.quests = definition.quests.map((quest) => {
        const progress = state.questProgress[quest.id];
        return {
          id: quest.id,
          title: quest.title,
          status:
            quest.optional === true || quest.visibility === "discoverable"
              ? "optional"
              : quest.status || "optional",
          progress: stateApi.clone(progress),
          totalStages: questStages(quest).length,
          completedStages: progress?.completedStageIds?.length || 0,
        };
      });
      snapshot.persistence = {
        available: storageAvailable,
        readOnly,
        loadedFrom: loadSource,
        recovered: loadRecovered,
        loadWarning,
      };
      return snapshot;
    }

    function notify(event) {
      const snapshot = makeSnapshot();
      for (const listener of [...listeners]) {
        try {
          listener(stateApi.clone(snapshot), stateApi.clone(event));
        } catch (_) {
          /* Subscribers cannot interrupt game state. */
        }
      }
    }

    function pushEvent(targetState, type, detail, events) {
      stateApi.appendEvent(targetState, type, detail, now());
      events.push({ type, detail: stateApi.clone(detail || {}) });
    }

    function addNote(targetState, data, events) {
      const note = stateApi.appendNotebook(targetState, data, now());
      if (note)
        events.push({
          type: "notebook-entry",
          detail: { entryId: note.id, kind: note.kind },
        });
      return note;
    }

    function completionActionId(quest) {
      if (text(quest.completionActionId)) return quest.completionActionId;
      if (
        typeof quest.completionAction === "string" &&
        text(quest.completionAction)
      )
        return quest.completionAction;
      for (const scene of definition.world.scenes) {
        const compare = sceneHotspots(scene).find(
          (hotspot) =>
            (hotspot.action || hotspot.type) === "compare" &&
            hotspot.questId === quest.id,
        );
        if (compare) return compare.actionId || compare.id;
      }
      return null;
    }

    function completeQuest(quest, progress, targetState, events) {
      progress.status = "complete";
      progress.completedAt = now();
      if (!progress.rewardGranted) {
        applyRewards(quest, targetState, events);
        progress.rewardGranted = true;
      }
      if (quest.completionText)
        addNote(
          targetState,
          {
            text: quest.completionText,
            truthLayer: quest.truthLayer,
            kind: "discovery",
            sourceRecordIds: quest.sourceRecordIds || [],
          },
          events,
        );
      pushEvent(targetState, "quest-completed", { questId: quest.id }, events);
    }

    function applyRewards(quest, targetState, events) {
      for (const reward of Array.isArray(quest.rewards) ? quest.rewards : []) {
        if (reward.type === "add-object" || reward.type === "grant-object") {
          if (!targetState.inventoryObjectIds.includes(reward.objectId)) {
            targetState.inventoryObjectIds.push(reward.objectId);
            pushEvent(
              targetState,
              "object-collected",
              { objectId: reward.objectId, source: "quest-reward" },
              events,
            );
          }
        } else if (reward.type === "set-flag") {
          const flag = reward.flag || reward.flagId;
          targetState.flags[flag] = reward.value !== false;
          pushEvent(
            targetState,
            "flag-set",
            { flag, value: targetState.flags[flag] },
            events,
          );
        } else if (reward.type === "notebook-entry") {
          addNote(
            targetState,
            {
              text: reward.text,
              truthLayer: reward.truthLayer || quest.truthLayer,
              kind: reward.kind || "discovery",
              sourceRecordIds:
                reward.sourceRecordIds || quest.sourceRecordIds || [],
            },
            events,
          );
        }
      }
    }

    function refreshQuests(targetState, events) {
      for (const quest of definition.quests) {
        const progress = targetState.questProgress[quest.id] || {
          status: "locked",
          completedStageIds: [],
          rewardGranted: false,
          completedAt: null,
        };
        targetState.questProgress[quest.id] = progress;
        if (progress.status === "complete") continue;
        if (
          !conditionApi.evaluateConditions(
            conditionList(quest.startConditions),
            targetState,
          )
        ) {
          progress.status = "locked";
          continue;
        }
        progress.status = "active";
        const stages = questStages(quest);
        while (progress.completedStageIds.length < stages.length) {
          const stage = stages[progress.completedStageIds.length];
          if (
            !conditionApi.evaluateConditions(
              conditionList(stage.conditions),
              targetState,
            )
          )
            break;
          progress.completedStageIds.push(stage.id);
          pushEvent(
            targetState,
            "quest-stage-completed",
            { questId: quest.id, stageId: stage.id },
            events,
          );
          const feedback =
            stage.notebookText ||
            stage.discoveryText ||
            (typeof stage.feedback === "string"
              ? stage.feedback
              : stage.feedback?.text);
          if (feedback)
            addNote(
              targetState,
              {
                text: feedback,
                truthLayer: stage.truthLayer || quest.truthLayer,
                kind: "discovery",
                sourceRecordIds:
                  stage.sourceRecordIds || quest.sourceRecordIds || [],
              },
              events,
            );
        }
        if (progress.completedStageIds.length === stages.length) {
          if (completionActionId(quest)) progress.status = "ready";
          else completeQuest(quest, progress, targetState, events);
        }
      }
    }

    function persist(targetState) {
      if (readOnly || !storageAvailable) {
        return {
          ok: false,
          reason: readOnly ? "save-from-newer-version" : "storage-unavailable",
        };
      }
      const written = saveApi.save(storage, targetState, definition, now());
      if (!written.ok) storageAvailable = false;
      else targetState.savedAt = written.envelope.exportedAt;
      return written;
    }

    function failure(reason) {
      return { accepted: false, reason, snapshot: makeSnapshot() };
    }

    function commit(type, detail, mutate) {
      if (readOnly) return failure("save-from-newer-version-read-only");
      const next = stateApi.clone(state);
      const events = [];
      const outcome = mutate(next, events);
      if (!outcome || outcome.accepted === false)
        return failure(outcome?.reason || "action-rejected");
      pushEvent(next, type, detail || {}, events);
      refreshQuests(next, events);
      state = next;
      const persistence = persist(state);
      notify({ type, detail: detail || {}, events });
      return {
        accepted: true,
        reason: null,
        snapshot: makeSnapshot(),
        result: outcome.result || null,
        persistence: persistence.ok ? "saved" : persistence.reason,
      };
    }

    function getCurrentScene() {
      return (
        definition.world.scenes.find(
          (scene) => scene.id === state.currentSceneId,
        ) || null
      );
    }

    function enterScene(sceneId) {
      const current = getCurrentScene();
      const exit = (current?.exits || []).find(
        (entry) => targetSceneId(entry) === sceneId,
      );
      if (!current || !exit) return failure("scene-is-not-a-current-exit");
      if (
        !conditionApi.evaluateConditions(
          conditionList(typeof exit === "object" ? exit.conditions : null),
          state,
        )
      ) {
        return failure("exit-conditions-not-met");
      }
      const destination = definition.world.scenes.find(
        (scene) => scene.id === sceneId,
      );
      if (!destination) return failure("unknown-scene");
      return commit("scene-entered", { sceneId }, (next, events) => {
        next.currentSceneId = sceneId;
        if (!next.visitedSceneIds.includes(sceneId))
          next.visitedSceneIds.push(sceneId);
        if (destination.entryNotebookText)
          addNote(
            next,
            {
              text: destination.entryNotebookText,
              truthLayer: destination.truthLayer,
              kind: "encounter",
              sourceRecordIds: destination.archiveRecordIds || [],
            },
            events,
          );
        return { accepted: true };
      });
    }

    function returnToStart() {
      const startSceneId = definition.world.startingSceneId;
      if (state.currentSceneId === startSceneId) {
        return {
          accepted: true,
          reason: null,
          snapshot: makeSnapshot(),
          result: { alreadyAtStart: true, sceneId: startSceneId },
        };
      }
      return commit("machine-home", { sceneId: startSceneId }, (next) => {
        next.currentSceneId = startSceneId;
        if (!next.visitedSceneIds.includes(startSceneId))
          next.visitedSceneIds.push(startSceneId);
        return { accepted: true, result: { sceneId: startSceneId } };
      });
    }

    function inspect(hotspotId, internalActionId) {
      const current = getCurrentScene();
      const hotspot =
        current && sceneHotspots(current).find((item) => item.id === hotspotId);
      if (!hotspot) return failure("hotspot-not-in-current-scene");
      return commit("hotspot-inspected", { hotspotId }, (next, events) => {
        if (!next.inspectedHotspotIds.includes(hotspotId))
          next.inspectedHotspotIds.push(hotspotId);
        if (
          internalActionId &&
          !next.performedActionIds.includes(internalActionId)
        )
          next.performedActionIds.push(internalActionId);
        const recordId = hotspot.archiveRecordId || hotspot.recordId;
        if (recordId && !next.viewedArchiveRecordIds.includes(recordId)) {
          next.viewedArchiveRecordIds.push(recordId);
          pushEvent(next, "archive-record-viewed", { recordId }, events);
        }
        const noteText = hotspot.notebookText || hotspot.discoveryText;
        if (noteText)
          addNote(
            next,
            {
              text: noteText,
              truthLayer: hotspot.truthLayer || current.truthLayer,
              kind: "observation",
              sourceRecordIds: hotspot.sourceRecordIds || [],
            },
            events,
          );
        return {
          accepted: true,
          result: { response: hotspot.response || hotspot.description || "" },
        };
      });
    }

    function isAvailableInScene(object, scene) {
      if (!scene) return false;
      if (Array.isArray(object.availableSceneIds))
        return object.availableSceneIds.includes(scene.id);
      if (object.sceneId) return object.sceneId === scene.id;
      return sceneHotspots(scene).some(
        (hotspot) =>
          (hotspot.action || hotspot.type) === "collect" &&
          hotspot.objectId === object.id,
      );
    }

    function collectObject(objectId, internalActionId) {
      const object = definition.objects.find((item) => item.id === objectId);
      if (!object) return failure("unknown-object");
      if (!isAvailableInScene(object, getCurrentScene()))
        return failure("object-not-available-in-current-scene");
      if (state.inventoryObjectIds.includes(objectId)) {
        return {
          accepted: true,
          reason: null,
          snapshot: makeSnapshot(),
          result: { alreadyCollected: true },
        };
      }
      return commit("object-collected", { objectId }, (next) => {
        next.inventoryObjectIds.push(objectId);
        if (
          internalActionId &&
          !next.performedActionIds.includes(internalActionId)
        )
          next.performedActionIds.push(internalActionId);
        return { accepted: true, result: { objectId } };
      });
    }

    function useObject(objectId, targetId, internalActionId) {
      const object = definition.objects.find((item) => item.id === objectId);
      if (!object) return failure("unknown-object");
      if (!state.inventoryObjectIds.includes(objectId))
        return failure("object-not-in-inventory");
      const current = getCurrentScene();
      const hotspot =
        current && sceneHotspots(current).find((item) => item.id === targetId);
      if (!hotspot) return failure("target-not-in-current-scene");
      const targetAllowed =
        (Array.isArray(object.useTargets) &&
          object.useTargets.includes(targetId)) ||
        hotspot.requiredObjectId === objectId ||
        hotspot.objectId === objectId;
      if (!targetAllowed) return failure("object-cannot-be-used-on-target");
      if (
        state.usedObjectTargets.some(
          (entry) => entry.objectId === objectId && entry.targetId === targetId,
        )
      ) {
        return {
          accepted: true,
          reason: null,
          snapshot: makeSnapshot(),
          result: { alreadyUsed: true },
        };
      }
      return commit("object-used", { objectId, targetId }, (next) => {
        next.usedObjectTargets.push({ objectId, targetId });
        if (
          internalActionId &&
          !next.performedActionIds.includes(internalActionId)
        )
          next.performedActionIds.push(internalActionId);
        if (hotspot.flagOnUse)
          next.flags[hotspot.flagOnUse] = hotspot.flagValue !== false;
        return {
          accepted: true,
          result: { objectId, targetId, response: hotspot.response || "" },
        };
      });
    }

    function viewArchiveRecord(recordId) {
      const id = text(recordId);
      if (!id || !(definition.world.archiveRecordIds || []).includes(id))
        return failure("unknown-archive-record");
      if (state.viewedArchiveRecordIds.includes(id)) {
        return {
          accepted: true,
          reason: null,
          snapshot: makeSnapshot(),
          result: { recordId: id, alreadyViewed: true },
        };
      }
      return commit(
        "archive-record-viewed",
        { recordId: id, source: "archive-viewer" },
        (next) => {
          if (!next.viewedArchiveRecordIds.includes(id))
            next.viewedArchiveRecordIds.push(id);
          return { accepted: true, result: { recordId: id } };
        },
      );
    }

    function connectArchiveRecords(connectionId) {
      const id = text(connectionId);
      const connection = (definition.world.archiveConnections || []).find(
        (item) => item.id === id,
      );
      if (!connection) return failure("unknown-archive-connection");
      if (state.confirmedArchiveConnectionIds.includes(id)) {
        return {
          accepted: true,
          reason: null,
          snapshot: makeSnapshot(),
          result: {
            connectionId: id,
            alreadyConnected: true,
            response: connection.response || connection.title,
          },
        };
      }
      const endpoints = connection.endpointRecordIds || [];
      const missing = endpoints.filter(
        (recordId) => !state.viewedArchiveRecordIds.includes(recordId),
      );
      if (missing.length) return failure("connection-evidence-not-reviewed");
      return commit(
        "archive-connection-confirmed",
        {
          connectionId: id,
          endpointRecordIds: endpoints,
          relationKind: connection.relationKind || "",
        },
        (next, events) => {
          if (!Array.isArray(next.confirmedArchiveConnectionIds))
            next.confirmedArchiveConnectionIds = [];
          if (!next.confirmedArchiveConnectionIds.includes(id))
            next.confirmedArchiveConnectionIds.push(id);
          addNote(
            next,
            {
              text: connection.discoveryText,
              truthLayer: connection.truthLayer || "interpretive",
              kind: "connection-discovery",
              sourceRecordIds: endpoints,
            },
            events,
          );
          return {
            accepted: true,
            result: {
              connectionId: id,
              endpointRecordIds: endpoints,
              response: connection.response || connection.title,
            },
          };
        },
      );
    }

    function performAction(actionId) {
      const current = getCurrentScene();
      const hotspot =
        current &&
        sceneHotspots(current).find(
          (item) =>
            item.id === actionId || (item.actionId || item.id) === actionId,
        );
      if (!hotspot) return failure("action-not-in-current-scene");
      const action = hotspot.action || hotspot.type || "inspect";
      const canonicalActionId = hotspot.actionId || hotspot.id;

      if (action === "enter") return enterScene(hotspot.targetSceneId);
      if (action === "inspect") return inspect(hotspot.id, canonicalActionId);
      if (action === "collect")
        return collectObject(hotspot.objectId, canonicalActionId);
      if (action === "use")
        return useObject(
          hotspot.requiredObjectId || hotspot.objectId,
          hotspot.id,
          canonicalActionId,
        );

      if (action === "compare") {
        const quest = definition.quests.find(
          (item) => item.id === hotspot.questId,
        );
        if (!quest) return failure("unknown-quest");
        const progress = state.questProgress[quest.id];
        if (progress?.status === "complete") {
          return {
            accepted: true,
            reason: null,
            snapshot: makeSnapshot(),
            result: { alreadyCompleted: true },
          };
        }
        const completionConditions = conditionList(quest.completionConditions);
        if (
          progress?.status !== "ready" ||
          !conditionApi.evaluateConditions(completionConditions, state)
        ) {
          return failure("quest-conditions-not-met");
        }
        const solutionConditions = conditionList(quest.solutionConditions);
        if (
          solutionConditions.length &&
          !conditionApi.evaluateConditions(solutionConditions, state)
        ) {
          return {
            accepted: true,
            reason: null,
            snapshot: makeSnapshot(),
            result: {
              questId: quest.id,
              comparison: "misaligned",
              response:
                text(quest.solutionFailureText) ||
                "The current configuration does not align. Change the mechanism and compare again.",
            },
          };
        }
        return commit(
          "quest-comparison-confirmed",
          { questId: quest.id, actionId: canonicalActionId },
          (next, events) => {
            const nextProgress = next.questProgress[quest.id];
            if (
              !nextProgress ||
              nextProgress.status !== "ready" ||
              !conditionApi.evaluateConditions(completionConditions, next) ||
              (solutionConditions.length &&
                !conditionApi.evaluateConditions(solutionConditions, next))
            ) {
              return { accepted: false, reason: "quest-conditions-not-met" };
            }
            nextProgress.completedStageIds = questStages(quest).map(
              (stage) => stage.id,
            );
            if (!next.performedActionIds.includes(canonicalActionId))
              next.performedActionIds.push(canonicalActionId);
            completeQuest(quest, nextProgress, next, events);
            return { accepted: true, result: { questId: quest.id } };
          },
        );
      }

      if (action === "connect")
        return connectArchiveRecords(hotspot.connectionId);

      if (action === "archive-record") {
        const recordId = hotspot.archiveRecordId || hotspot.recordId;
        return commit(
          "archive-record-viewed",
          { recordId, hotspotId: hotspot.id },
          (next) => {
            if (!next.viewedArchiveRecordIds.includes(recordId))
              next.viewedArchiveRecordIds.push(recordId);
            if (!next.performedActionIds.includes(canonicalActionId))
              next.performedActionIds.push(canonicalActionId);
            return { accepted: true, result: { recordId } };
          },
        );
      }

      if (action === "listen") {
        return commit("sound-heard", { hotspotId: hotspot.id }, (next) => {
          if (!next.heardHotspotIds.includes(hotspot.id))
            next.heardHotspotIds.push(hotspot.id);
          if (!next.performedActionIds.includes(canonicalActionId))
            next.performedActionIds.push(canonicalActionId);
          return {
            accepted: true,
            result: { response: hotspot.response || hotspot.description || "" },
          };
        });
      }

      if (
        action === "operate" &&
        (hotspot.mechanismId || hotspot.mechanismInputId)
      ) {
        const mechanism = (definition.world.mechanisms || []).find(
          (item) => item.id === hotspot.mechanismId,
        );
        const input = mechanism?.inputs?.find(
          (item) =>
            item.id === hotspot.mechanismInputId &&
            item.hotspotId === hotspot.id,
        );
        const dimension = mechanism?.dimensions?.find(
          (item) => item.id === input?.dimensionId,
        );
        if (!mechanism || !input || !dimension)
          return failure("mechanism-input-unavailable");
        const before = mechanismSnapshot(mechanism, state);
        const value = !before.values[dimension.id];
        const nextValues = { ...before.values, [dimension.id]: value };
        const after = mechanism.states.find((candidate) =>
          Object.entries(candidate.when || {}).every(
            ([dimensionId, expected]) => nextValues[dimensionId] === expected,
          ),
        );
        if (!before.stateId || !after)
          return failure("mechanism-state-unresolved");
        return commit(
          "machine-operated",
          {
            hotspotId: hotspot.id,
            mechanismId: mechanism.id,
            inputId: input.id,
            dimensionId: dimension.id,
            fromStateId: before.stateId,
            toStateId: after.id,
            value,
          },
          (next, events) => {
            next.flags[dimension.flagId] = value;
            if (!next.performedActionIds.includes(canonicalActionId))
              next.performedActionIds.push(canonicalActionId);
            pushEvent(
              next,
              "machine-mechanism-transition",
              {
                mechanismId: mechanism.id,
                inputId: input.id,
                dimensionId: dimension.id,
                fromStateId: before.stateId,
                toStateId: after.id,
                value,
              },
              events,
            );
            return {
              accepted: true,
              result: {
                mechanismId: mechanism.id,
                inputId: input.id,
                dimensionId: dimension.id,
                fromStateId: before.stateId,
                stateId: after.id,
                stateLabel: after.label,
                value,
                response: value
                  ? hotspot.onText || hotspot.response || ""
                  : hotspot.offText || hotspot.response || "",
                flagId: dimension.flagId,
              },
            };
          },
        );
      }

      if (action === "operate") {
        return commit("machine-operated", { hotspotId: hotspot.id }, (next) => {
          if (hotspot.flagId) {
            const value = Object.prototype.hasOwnProperty.call(
              hotspot,
              "flagValue",
            )
              ? Boolean(hotspot.flagValue)
              : !Boolean(next.flags[hotspot.flagId]);
            next.flags[hotspot.flagId] = value;
          }
          if (!next.performedActionIds.includes(canonicalActionId))
            next.performedActionIds.push(canonicalActionId);
          return {
            accepted: true,
            result: {
              response: hotspot.response || "",
              flagId: hotspot.flagId || null,
            },
          };
        });
      }

      return commit(
        "action-performed",
        {
          actionId: canonicalActionId,
          hotspotId: hotspot.id,
        },
        (next) => {
          if (!next.performedActionIds.includes(canonicalActionId))
            next.performedActionIds.push(canonicalActionId);
          return {
            accepted: true,
            result: { response: hotspot.response || hotspot.description || "" },
          };
        },
      );
    }

    function recordImpression(value) {
      const clean = text(value);
      if (!clean) return failure("empty-impression");
      if (clean.length > stateApi.NOTE_TEXT_LIMIT)
        return failure("impression-too-long");
      return commit("impression-recorded", {}, (next, events) => {
        const note = addNote(
          next,
          {
            text: clean,
            kind: "visitor-impression",
            truthLayer: "interpretive",
            sourceRecordIds: [],
          },
          events,
        );
        if (!note)
          return { accepted: false, reason: "impression-not-recorded" };
        return {
          accepted: true,
          result: {
            entryId: note.id,
            message: "Field impression recorded in this browser.",
          },
        };
      });
    }

    function save() {
      if (readOnly) return failure("save-from-newer-version-read-only");
      const written = persist(state);
      if (!written.ok) return failure(written.reason || "storage-unavailable");
      notify({
        type: "save-written",
        detail: {},
        events: [{ type: "save-written", detail: { savedAt: state.savedAt } }],
      });
      return { accepted: true, reason: null, snapshot: makeSnapshot() };
    }

    function exportSave() {
      if (preservedFutureSave) {
        const parsed = JSON.parse(preservedFutureSave);
        return typeof parsed.raw === "string"
          ? parsed.raw
          : preservedFutureSave;
      }
      return saveApi.exportSave(state, worldId, now(), definition);
    }

    function importSave(data) {
      if (readOnly) return failure("save-from-newer-version-read-only");
      const imported = saveApi.importSave(data, storage, definition, now());
      if (!imported.ok)
        return failure(imported.reason || "save-import-rejected");
      state = imported.state;
      if (!Array.isArray(state.confirmedArchiveConnectionIds))
        state.confirmedArchiveConnectionIds = [];
      notify({
        type: "save-imported",
        detail: {},
        events: [{ type: "save-imported", detail: {} }],
      });
      return {
        accepted: true,
        reason: null,
        snapshot: makeSnapshot(),
        result: { migrated: Boolean(imported.migrated) },
      };
    }

    function reset() {
      const cleared = saveApi.reset(storage);
      if (!cleared.ok) return failure(cleared.reason);
      state = stateApi.createInitialState(definition, now());
      readOnly = false;
      preservedFutureSave = null;
      notify({
        type: "game-reset",
        detail: {},
        events: [{ type: "game-reset", detail: {} }],
      });
      return { accepted: true, reason: null, snapshot: makeSnapshot() };
    }

    function subscribe(listener) {
      if (typeof listener !== "function")
        throw new TypeError("subscribe(listener) requires a function");
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    function getSnapshot() {
      return makeSnapshot();
    }

    return Object.freeze({
      getSnapshot,
      subscribe,
      enterScene,
      returnToStart,
      inspect: (hotspotId) => inspect(hotspotId, null),
      collect: (objectId) => collectObject(objectId, null),
      useObject: (objectId, targetId) => useObject(objectId, targetId, null),
      performAction,
      viewArchiveRecord,
      connectArchiveRecords,
      recordImpression,
      save,
      exportSave,
      importSave,
      reset,
    });
  }

  root.JIHANKI_GAME_ENGINE = Object.freeze({
    API_VERSION: 1,
    create,
    validateDefinition,
  });
})(typeof window !== "undefined" ? window : globalThis);
