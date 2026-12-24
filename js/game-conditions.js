!(function (e) {
  "use strict";
  const t = Object.freeze([
      "scene-visited",
      "hotspot-inspected",
      "object-collected",
      "object-used",
      "action-performed",
      "listen-selected",
      "archive-record-viewed",
      "flag-set",
    ]),
    o = Object.freeze(["spot-inspected", "sound-heard"]),
    s = Object.freeze([...t, ...o]),
    r = (e, t) => Array.isArray(e) && e.includes(t);
  function c(e, t) {
    if (!e || "object" != typeof e || !t) return !1;
    switch (e.type) {
      case "scene-visited":
        return r(t.visitedSceneIds, e.sceneId);
      case "hotspot-inspected":
        return r(t.inspectedHotspotIds, e.hotspotId);
      case "spot-inspected":
        return r(t.inspectedHotspotIds, e.spotId || e.hotspotId);
      case "object-collected":
        return r(t.inventoryObjectIds, e.objectId);
      case "object-used":
        return (
          Array.isArray(t.usedObjectTargets) &&
          t.usedObjectTargets.some(
            (t) => t.objectId === e.objectId && t.targetId === e.targetId,
          )
        );
      case "action-performed":
        return r(t.performedActionIds, e.actionId || e.hotspotId);
      case "listen-selected":
      case "sound-heard":
        return r(t.heardHotspotIds, e.hotspotId || e.spotId);
      case "archive-record-viewed":
        return r(t.viewedArchiveRecordIds, e.recordId || e.archiveRecordId);
      case "flag-set": {
        const o = e.flag || e.flagId;
        return (
          Boolean(o) &&
          Boolean(t.flags) &&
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
    TYPES: s,
    CANONICAL_TYPES: t,
    DEPRECATED_TYPES: o,
    evaluateCondition: c,
    evaluateConditions: (e, t) =>
      null == e || (Array.isArray(e) && e.every((e) => c(e, t))),
    validateCondition: function (e, t, o) {
      const r = [],
        c = o || "condition";
      if (!e || "object" != typeof e || Array.isArray(e))
        return [c + " must be an object"];
      if (!s.includes(e.type)) return [c + ".type is unsupported"];
      const d = (o, s, d) => {
        const a = e[o];
        "string" == typeof a && a.trim()
          ? s &&
            t &&
            !s.has(a) &&
            r.push(c + "." + o + " references an unknown " + d)
          : r.push(c + "." + o + " is required");
      };
      switch (e.type) {
        case "scene-visited":
          d("sceneId", t?.sceneIds, "scene");
          break;
        case "hotspot-inspected":
        case "listen-selected":
          d("hotspotId", t?.hotspotIds, "hotspot");
          break;
        case "spot-inspected":
          e.spotId
            ? d("spotId", t?.hotspotIds, "hotspot")
            : d("hotspotId", t?.hotspotIds, "hotspot");
          break;
        case "sound-heard":
          e.hotspotId
            ? d("hotspotId", t?.hotspotIds, "hotspot")
            : d("spotId", t?.hotspotIds, "hotspot");
          break;
        case "object-collected":
          d("objectId", t?.objectIds, "object");
          break;
        case "object-used":
          (d("objectId", t?.objectIds, "object"),
            d("targetId", t?.hotspotIds, "target hotspot"));
          break;
        case "action-performed":
          e.actionId
            ? d("actionId", t?.actionIds, "action")
            : d("hotspotId", t?.actionIds, "action");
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
