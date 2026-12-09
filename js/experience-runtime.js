/* Finite contextual affordance registry. Profiles reference canonical IDs; they never embed code. */
(function (root) {
  "use strict";

  const HANDLERS = Object.freeze({
    "machine.open-record-connections": Object.freeze({
      persistence: "none",
      returnContext: "source-record",
      execute({ record }) {
        const machine = root.JIHANKI_MACHINE;
        if (typeof machine?.openAtlasFromRecord !== "function") {
          return { accepted: false, reason: "machine-handler-unavailable" };
        }
        return machine.openAtlasFromRecord(
          "constellations",
          { recordId: record.id, focusRecordId: record.id },
          record.id,
        );
      },
    }),
    "machine.open-record-atlas-view": Object.freeze({
      persistence: "none",
      returnContext: "source-record",
      execute({ record, affordance }) {
        const view = affordance?.view;
        if (view !== "territory" && view !== "chronicle") {
          return { accepted: false, reason: "unsupported-atlas-view" };
        }
        const machine = root.JIHANKI_MACHINE;
        if (typeof machine?.openAtlasFromRecord !== "function") {
          return { accepted: false, reason: "machine-handler-unavailable" };
        }
        const state = { recordId: record.id, focusRecordId: record.id };
        if (view === "territory") {
          const place = reviewedPlaceForRecord(record);
          if (!place) {
            return { accepted: false, reason: "no-reviewed-place-membership" };
          }
          state.place = place;
        }
        return machine.openAtlasFromRecord(view, state, record.id);
      },
    }),
  });

  function reviewedPlaceForRecord(record) {
    const geography = root.JIHANKI_GEOGRAPHY;
    const locations = geography?.locations?.(record) || [];
    const indexedNames = new Set(
      (geography?.places?.() || [])
        .map((place) => String(place?.name || "").trim())
        .filter(Boolean),
    );
    return (
      locations
        .map((place) => String(place || "").trim())
        .find((place) => place && indexedNames.has(place)) || null
    );
  }

  const PRECONDITIONS = Object.freeze({
    "record-has-relationships"({ record }) {
      const links = root.JIHANKI_RELATIONSHIPS?.links?.(record) || [];
      return links.length
        ? { available: true }
        : {
            available: false,
            reason: "no-source-relationships",
          };
    },
    "record-has-place"({ record }) {
      return reviewedPlaceForRecord(record)
        ? { available: true }
        : { available: false, reason: "no-reviewed-place-membership" };
    },
    "record-has-date"({ record }) {
      const parsed = root.JIHANKI_TEMPORAL?.parseDate?.(record?.date);
      return parsed
        ? { available: true }
        : { available: false, reason: "no-parseable-catalogue-date" };
    },
    "archive-view-available"({ record, affordance }) {
      const machine = root.JIHANKI_MACHINE;
      const view = affordance?.view || "constellations";
      const availability = machine?.canOpenAtlasFromRecord?.(view, record?.id);
      return availability?.available
        ? { available: true }
        : {
            available: false,
            reason: availability?.reason || "archive-view-unavailable",
          };
    },
  });

  const PROFILE_KEYS = new Set(["id", "entity", "affordances"]);
  const ENTITY_KEYS = new Set(["kind", "id"]);
  const AFFORDANCE_KEYS = new Set([
    "id",
    "label",
    "description",
    "handlerId",
    "preconditions",
    "unavailableText",
    "persistence",
    "returnContext",
    "view",
  ]);

  const escapeHTML = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[character],
    );

  function allProfiles(value = root.JIHANKI_EXPERIENCE_PROFILES) {
    return value && Array.isArray(value.profiles) ? value.profiles : [];
  }

  function findRecord(id) {
    return (
      root.JIHANKI_ARCHIVE_CATALOGUE?.get?.(id) ||
      (root.JIHANKI_ARCHIVE || []).find(
        (record) => String(record.id) === String(id),
      ) ||
      null
    );
  }

  function validateProfiles(value, knownRecordIds) {
    const errors = [];
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return ["experience profiles must be an object"];
    }
    if (value.schemaVersion !== 1) {
      errors.push("experience profiles schemaVersion must be 1");
    }
    if (!Array.isArray(value.profiles)) {
      errors.push("experience profiles must contain a profiles array");
      return errors;
    }

    const profileIds = new Set();
    const entityIds = new Set();
    value.profiles.forEach((profile, profileIndex) => {
      const path = "profiles[" + profileIndex + "]";
      if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
        errors.push(path + " must be an object");
        return;
      }
      for (const key of Object.keys(profile)) {
        if (!PROFILE_KEYS.has(key))
          errors.push(path + " has unsupported field " + key);
      }
      if (
        typeof profile.id !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(profile.id)
      ) {
        errors.push(path + ".id is invalid");
      } else if (profileIds.has(profile.id)) {
        errors.push(path + ".id is duplicated");
      } else {
        profileIds.add(profile.id);
      }

      const entity = profile.entity;
      if (!entity || typeof entity !== "object" || Array.isArray(entity)) {
        errors.push(path + ".entity must be a typed reference");
      } else {
        for (const key of Object.keys(entity)) {
          if (!ENTITY_KEYS.has(key))
            errors.push(path + ".entity has unsupported field " + key);
        }
        if (
          entity.kind !== "record" ||
          typeof entity.id !== "string" ||
          !entity.id.trim()
        ) {
          errors.push(path + ".entity must reference a canonical record ID");
        } else {
          if (entityIds.has(entity.id))
            errors.push(path + ".entity has more than one profile");
          entityIds.add(entity.id);
          if (knownRecordIds && !knownRecordIds.has(entity.id)) {
            errors.push(
              path + " references missing archive record " + entity.id,
            );
          }
        }
      }

      if (
        !Array.isArray(profile.affordances) ||
        profile.affordances.length < 1 ||
        profile.affordances.length > 8
      ) {
        errors.push(path + ".affordances must contain between 1 and 8 entries");
        return;
      }
      const affordanceIds = new Set();
      profile.affordances.forEach((affordance, affordanceIndex) => {
        const affordancePath = path + ".affordances[" + affordanceIndex + "]";
        if (
          !affordance ||
          typeof affordance !== "object" ||
          Array.isArray(affordance)
        ) {
          errors.push(affordancePath + " must be an object");
          return;
        }
        for (const key of Object.keys(affordance)) {
          if (!AFFORDANCE_KEYS.has(key))
            errors.push(affordancePath + " has unsupported field " + key);
        }
        if (
          typeof affordance.id !== "string" ||
          !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(affordance.id)
        ) {
          errors.push(affordancePath + ".id is invalid");
        } else if (affordanceIds.has(affordance.id)) {
          errors.push(affordancePath + ".id is duplicated in its profile");
        } else {
          affordanceIds.add(affordance.id);
        }
        for (const field of ["label", "description", "unavailableText"]) {
          if (
            typeof affordance[field] !== "string" ||
            !affordance[field].trim()
          ) {
            errors.push(affordancePath + "." + field + " is required");
          }
        }
        const handler = HANDLERS[affordance.handlerId];
        if (!handler) {
          errors.push(affordancePath + ".handlerId is not registered");
        } else {
          if (affordance.persistence !== handler.persistence) {
            errors.push(
              affordancePath + ".persistence does not match its handler",
            );
          }
          if (affordance.returnContext !== handler.returnContext) {
            errors.push(
              affordancePath + ".returnContext does not match its handler",
            );
          }
        }
        if (affordance.handlerId === "machine.open-record-atlas-view") {
          if (
            affordance.view !== "territory" &&
            affordance.view !== "chronicle"
          )
            errors.push(
              affordancePath +
                ".view must be territory or chronicle for the Atlas-view handler",
            );
        } else if (affordance.view != null) {
          errors.push(
            affordancePath +
              ".view is only supported by the Atlas-view handler",
          );
        }
        if (!Array.isArray(affordance.preconditions)) {
          errors.push(affordancePath + ".preconditions must be an array");
        } else {
          const seen = new Set();
          for (const precondition of affordance.preconditions) {
            if (!PRECONDITIONS[precondition]) {
              errors.push(
                affordancePath +
                  " has unknown precondition " +
                  String(precondition),
              );
            }
            if (seen.has(precondition)) {
              errors.push(
                affordancePath +
                  " repeats precondition " +
                  String(precondition),
              );
            }
            seen.add(precondition);
          }
        }
      });
    });
    return errors;
  }

  function profilesForRecord(recordId) {
    return allProfiles().filter(
      (profile) =>
        profile?.entity?.kind === "record" &&
        String(profile.entity.id) === String(recordId),
    );
  }

  function resolveAffordances(recordId) {
    const record = findRecord(recordId);
    if (!record) return [];
    return profilesForRecord(recordId).flatMap((profile) =>
      (profile.affordances || []).map((affordance) => {
        const blocked = (affordance.preconditions || [])
          .map((id) =>
            PRECONDITIONS[id]
              ? PRECONDITIONS[id]({ record, affordance })
              : { available: false, reason: "unknown-precondition" },
          )
          .find((result) => !result.available);
        return {
          profileId: profile.id,
          entityId: record.id,
          id: affordance.id,
          label: affordance.label,
          description: affordance.description,
          handlerId: affordance.handlerId,
          view: affordance.view || null,
          unavailableText: affordance.unavailableText,
          available: !blocked,
          reason: blocked?.reason || null,
        };
      }),
    );
  }

  function renderForRecord(recordId) {
    const resolved = resolveAffordances(recordId);
    if (!resolved.length) return "";
    const rows = resolved
      .map((affordance) => {
        const descriptionId =
          "experience-description-" +
          escapeHTML(affordance.profileId) +
          "-" +
          escapeHTML(affordance.id);
        return (
          '<button type="button" class="archive-experience-action" data-experience-action data-experience-profile="' +
          escapeHTML(affordance.profileId) +
          '" data-experience-affordance="' +
          escapeHTML(affordance.id) +
          '" data-experience-record="' +
          escapeHTML(affordance.entityId) +
          '" data-experience-unavailable-reason="' +
          escapeHTML(affordance.reason || "") +
          '" aria-describedby="' +
          descriptionId +
          '"' +
          (affordance.available ? "" : " disabled") +
          '><span class="archive-experience-action-label">' +
          escapeHTML(affordance.label) +
          '</span><small id="' +
          descriptionId +
          '" class="archive-experience-action-description">' +
          escapeHTML(
            affordance.available
              ? affordance.description
              : affordance.unavailableText,
          ) +
          "</small></button>"
        );
      })
      .join("");
    return (
      '<section class="archive-experience-actions" aria-label="Contextual archive actions">' +
      '<span class="archive-experience-actions__eyebrow">CONTEXTUAL ACTION</span>' +
      '<div class="archive-experience-actions__list">' +
      rows +
      "</div></section>"
    );
  }

  function execute(profileId, affordanceId, recordId) {
    const profile = allProfiles().find((entry) => entry.id === profileId);
    if (!profile || profile.entity?.kind !== "record") {
      return { accepted: false, reason: "profile-not-found" };
    }
    if (String(profile.entity.id) !== String(recordId)) {
      return { accepted: false, reason: "profile-entity-mismatch" };
    }
    const affordance = (profile.affordances || []).find(
      (entry) => entry.id === affordanceId,
    );
    if (!affordance) {
      return { accepted: false, reason: "affordance-not-found" };
    }
    const record = findRecord(recordId);
    if (!record) {
      return { accepted: false, reason: "record-not-found" };
    }
    const resolved = resolveAffordances(recordId).find(
      (entry) => entry.profileId === profileId && entry.id === affordanceId,
    );
    if (!resolved?.available) {
      return {
        accepted: false,
        reason: resolved?.reason || "precondition-not-met",
        message: affordance.unavailableText,
      };
    }
    const handler = HANDLERS[affordance.handlerId];
    if (!handler) {
      return { accepted: false, reason: "handler-not-registered" };
    }
    const result = handler.execute({ record, profile, affordance });
    if (!result?.accepted)
      return result || { accepted: false, reason: "handler-rejected" };
    root.JIHANKI_EVENTS?.record?.("experience-affordance-used", {
      profileId,
      affordanceId,
      entityKind: "record",
      entityId: record.id,
      handlerId: affordance.handlerId,
      persistence: affordance.persistence,
      view: affordance.view || null,
    });
    return { accepted: true, reason: null };
  }

  root.JIHANKI_EXPERIENCE = Object.freeze({
    schemaVersion: 1,
    handlerIds: Object.freeze(Object.keys(HANDLERS).sort()),
    preconditionIds: Object.freeze(Object.keys(PRECONDITIONS).sort()),
    validateProfiles,
    profilesForRecord,
    resolveAffordances,
    renderForRecord,
    execute,
  });
})(window);
