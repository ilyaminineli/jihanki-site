!(function (root) {
  "use strict";

  const canonicalTypes = Object.freeze([
    "scene-visited",
    "hotspot-inspected",
    "object-collected",
    "object-used",
    "action-performed",
    "clue-acknowledged",
    "archive-record-viewed",
    "flag-set",
  ]);
  const deprecatedTypes = Object.freeze(["spot-inspected", "sound-heard"]);
  const types = Object.freeze([...canonicalTypes, ...deprecatedTypes]);
  const includes = (values, value) =>
    Array.isArray(values) && values.includes(value);

  function evaluateCondition(condition, state) {
    if (!condition || typeof condition !== "object" || !state) return false;

    switch (condition.type) {
      case "scene-visited":
        return includes(state.visitedSceneIds, condition.sceneId);
      case "hotspot-inspected":
        return includes(state.inspectedHotspotIds, condition.hotspotId);
      case "spot-inspected":
        return includes(
          state.inspectedHotspotIds,
          condition.spotId || condition.hotspotId,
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
      case "clue-acknowledged":
      case "sound-heard":
        // heardHotspotIds is retained as the v1 persisted field. The action
        // acknowledges a written/visual clue; it does not assert audible hearing.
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
        return (
          Boolean(flag) &&
          Boolean(state.flags) &&
          (Object.prototype.hasOwnProperty.call(condition, "value")
            ? state.flags[flag] === condition.value
            : state.flags[flag] === true)
        );
      }
      default:
        return false;
    }
  }

  function validateCondition(condition, refs, path) {
    const errors = [];
    const label = path || "condition";
    if (
      !condition ||
      typeof condition !== "object" ||
      Array.isArray(condition)
    ) {
      return [label + " must be an object"];
    }
    if (!types.includes(condition.type)) {
      return [label + ".type is unsupported"];
    }

    const requireReference = (field, knownIds, entity) => {
      const value = condition[field];
      if (typeof value !== "string" || !value.trim()) {
        errors.push(label + "." + field + " is required");
      } else if (knownIds && refs && !knownIds.has(value)) {
        errors.push(
          label + "." + field + " references an unknown " + entity,
        );
      }
    };

    switch (condition.type) {
      case "scene-visited":
        requireReference("sceneId", refs?.sceneIds, "scene");
        break;
      case "hotspot-inspected":
        requireReference("hotspotId", refs?.hotspotIds, "hotspot");
        break;
      case "spot-inspected":
        if (condition.spotId) {
          requireReference("spotId", refs?.hotspotIds, "hotspot");
        } else {
          requireReference("hotspotId", refs?.hotspotIds, "hotspot");
        }
        break;
      case "clue-acknowledged":
        requireReference("hotspotId", refs?.hotspotIds, "hotspot");
        break;
      case "sound-heard":
        if (condition.hotspotId) {
          requireReference("hotspotId", refs?.hotspotIds, "hotspot");
        } else {
          requireReference("spotId", refs?.hotspotIds, "hotspot");
        }
        break;
      case "object-collected":
        requireReference("objectId", refs?.objectIds, "object");
        break;
      case "object-used":
        requireReference("objectId", refs?.objectIds, "object");
        requireReference("targetId", refs?.hotspotIds, "target hotspot");
        break;
      case "action-performed":
        if (condition.actionId) {
          requireReference("actionId", refs?.actionIds, "action");
        } else {
          requireReference("hotspotId", refs?.actionIds, "action");
        }
        break;
      case "archive-record-viewed":
        if (condition.recordId) {
          requireReference("recordId", null, "archive record");
        } else {
          requireReference("archiveRecordId", null, "archive record");
        }
        break;
      case "flag-set":
        if (
          !(
            (typeof condition.flag === "string" && condition.flag.trim()) ||
            (typeof condition.flagId === "string" && condition.flagId.trim())
          )
        ) {
          errors.push(label + ".flag or .flagId is required");
        }
        if (
          Object.prototype.hasOwnProperty.call(condition, "value") &&
          typeof condition.value !== "boolean"
        ) {
          errors.push(label + ".value must be boolean when supplied");
        }
        break;
    }

    return errors;
  }

  root.JIHANKI_GAME_CONDITIONS = Object.freeze({
    TYPES: types,
    CANONICAL_TYPES: canonicalTypes,
    DEPRECATED_TYPES: deprecatedTypes,
    evaluateCondition,
    evaluateConditions(conditions, state) {
      return (
        conditions == null ||
        (Array.isArray(conditions) &&
          conditions.every((condition) => evaluateCondition(condition, state)))
      );
    },
    validateCondition,
  });
})(typeof window !== "undefined" ? window : globalThis);
