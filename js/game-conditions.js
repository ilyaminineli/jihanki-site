/* Deterministic, data-authored JIHANKI game condition evaluation. */
(function (root) {
  "use strict";
  const TYPES = Object.freeze([
    "scene-visited",
    "hotspot-inspected",
    "spot-inspected",
    "object-collected",
    "object-used",
    "action-performed",
    "sound-heard",
    "archive-record-viewed",
    "flag-set",
  ]);
  const includes = (list, value) => Array.isArray(list) && list.includes(value);

  function evaluateCondition(condition, state) {
    if (!condition || typeof condition !== "object" || !state) return false;
    switch (condition.type) {
      case "scene-visited":
        return includes(state.visitedSceneIds, condition.sceneId);
      case "hotspot-inspected":
      case "spot-inspected":
        return includes(
          state.inspectedHotspotIds,
          condition.hotspotId || condition.spotId,
        );
      case "object-collected":
        return includes(state.inventoryObjectIds, condition.objectId);
      case "object-used":
        return (
          Array.isArray(state.usedObjectTargets) &&
          state.usedObjectTargets.some(
            (entry) =>
              entry.objectId === condition.objectId &&
              entry.targetId === condition.targetId,
          )
        );
      case "action-performed":
        return includes(
          state.performedActionIds,
          condition.actionId || condition.hotspotId,
        );
      case "sound-heard":
        return includes(
          state.heardHotspotIds,
          condition.hotspotId || condition.spotId,
        );
      case "archive-record-viewed":
        return includes(
          state.viewedArchiveRecordIds,
          condition.recordId || condition.archiveRecordId,
        );
      case "flag-set": {
        const flag = condition.flag || condition.flagId;
        if (!flag || !state.flags) return false;
        return Object.prototype.hasOwnProperty.call(condition, "value")
          ? state.flags[flag] === condition.value
          : state.flags[flag] === true;
      }
      default:
        return false;
    }
  }

  function evaluateConditions(conditions, state) {
    if (conditions == null) return true;
    if (!Array.isArray(conditions)) return false;
    return conditions.every((condition) => evaluateCondition(condition, state));
  }

  function validateCondition(condition, refs, path) {
    const errors = [];
    const prefix = path || "condition";
    if (!condition || typeof condition !== "object" || Array.isArray(condition))
      return [prefix + " must be an object"];
    if (!TYPES.includes(condition.type))
      return [prefix + ".type is unsupported"];
    const required = (field, collection, label) => {
      const value = condition[field];
      if (typeof value !== "string" || !value.trim())
        errors.push(prefix + "." + field + " is required");
      else if (collection && refs && !collection.has(value))
        errors.push(prefix + "." + field + " references an unknown " + label);
    };
    switch (condition.type) {
      case "scene-visited":
        required("sceneId", refs?.sceneIds, "scene");
        break;
      case "hotspot-inspected":
      case "spot-inspected":
      case "sound-heard":
        if (condition.hotspotId)
          required("hotspotId", refs?.hotspotIds, "hotspot");
        else required("spotId", refs?.hotspotIds, "hotspot");
        break;
      case "object-collected":
        required("objectId", refs?.objectIds, "object");
        break;
      case "object-used":
        required("objectId", refs?.objectIds, "object");
        required("targetId", refs?.hotspotIds, "target hotspot");
        break;
      case "action-performed":
        if (condition.actionId) required("actionId", refs?.actionIds, "action");
        else required("hotspotId", refs?.actionIds, "action");
        break;
      case "archive-record-viewed":
        if (condition.recordId) required("recordId", null, "archive record");
        else required("archiveRecordId", null, "archive record");
        break;
      case "flag-set":
        if (
          !(typeof condition.flag === "string" && condition.flag.trim()) &&
          !(typeof condition.flagId === "string" && condition.flagId.trim())
        ) {
          errors.push(prefix + ".flag or .flagId is required");
        }
        if (
          Object.prototype.hasOwnProperty.call(condition, "value") &&
          typeof condition.value !== "boolean"
        ) {
          errors.push(prefix + ".value must be boolean when supplied");
        }
        break;
    }
    return errors;
  }

  root.JIHANKI_GAME_CONDITIONS = Object.freeze({
    TYPES,
    evaluateCondition,
    evaluateConditions,
    validateCondition,
  });
})(typeof window !== "undefined" ? window : globalThis);
