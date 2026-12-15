!(function (e) {
  "use strict";
  const t = Object.freeze([
      "scene-visited",
      "hotspot-inspected",
      "spot-inspected",
      "object-collected",
      "object-used",
      "action-performed",
      "sound-heard",
      "archive-record-viewed",
      "flag-set",
    ]),
    o = (e, t) => Array.isArray(e) && e.includes(t);
  function s(e, t) {
    if (!e || "object" != typeof e || !t) return !1;
    switch (e.type) {
      case "scene-visited":
        return o(t.visitedSceneIds, e.sceneId);
      case "hotspot-inspected":
      case "spot-inspected":
        return o(t.inspectedHotspotIds, e.hotspotId || e.spotId);
      case "object-collected":
        return o(t.inventoryObjectIds, e.objectId);
      case "object-used":
        return (
          Array.isArray(t.usedObjectTargets) &&
          t.usedObjectTargets.some(
            (t) => t.objectId === e.objectId && t.targetId === e.targetId,
          )
        );
      case "action-performed":
        return o(t.performedActionIds, e.actionId || e.hotspotId);
      case "sound-heard":
        return o(t.heardHotspotIds, e.hotspotId || e.spotId);
      case "archive-record-viewed":
        return o(t.viewedArchiveRecordIds, e.recordId || e.archiveRecordId);
      case "flag-set": {
        const o = e.flag || e.flagId;
        return (
          !(!o || !t.flags) &&
          (Object.prototype.hasOwnProperty.call(e, "value")
            ? t.flags[o] === e.value
            : !0 === t.flags[o])
        );
      }
      default:
        return !1;
    }
  }
  e.JIHANKI_GAME_CONDITIONS = Object.freeze({
    TYPES: t,
    evaluateCondition: s,
    evaluateConditions: function (e, t) {
      return null == e || (!!Array.isArray(e) && e.every((e) => s(e, t)));
    },
    validateCondition: function (e, o, s) {
      const r = [],
        c = s || "condition";
      if (!e || "object" != typeof e || Array.isArray(e))
        return [c + " must be an object"];
      if (!t.includes(e.type)) return [c + ".type is unsupported"];
      const d = (t, s, d) => {
        const a = e[t];
        "string" == typeof a && a.trim()
          ? s &&
            o &&
            !s.has(a) &&
            r.push(c + "." + t + " references an unknown " + d)
          : r.push(c + "." + t + " is required");
      };
      switch (e.type) {
        case "scene-visited":
          d("sceneId", o?.sceneIds, "scene");
          break;
        case "hotspot-inspected":
        case "spot-inspected":
        case "sound-heard":
          e.hotspotId
            ? d("hotspotId", o?.hotspotIds, "hotspot")
            : d("spotId", o?.hotspotIds, "hotspot");
          break;
        case "object-collected":
          d("objectId", o?.objectIds, "object");
          break;
        case "object-used":
          (d("objectId", o?.objectIds, "object"),
            d("targetId", o?.hotspotIds, "target hotspot"));
          break;
        case "action-performed":
          e.actionId
            ? d("actionId", o?.actionIds, "action")
            : d("hotspotId", o?.actionIds, "action");
          break;
        case "archive-record-viewed":
          e.recordId
            ? d("recordId", null, "archive record")
            : d("archiveRecordId", null, "archive record");
          break;
        case "flag-set":
          (("string" == typeof e.flag && e.flag.trim()) ||
            ("string" == typeof e.flagId && e.flagId.trim()) ||
            r.push(c + ".flag or .flagId is required"),
            Object.prototype.hasOwnProperty.call(e, "value") &&
              "boolean" != typeof e.value &&
              r.push(c + ".value must be boolean when supplied"));
      }
      return r;
    },
  });
})("undefined" != typeof window ? window : globalThis);
