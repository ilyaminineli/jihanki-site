import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const profileSource = await readFile(
  new URL("../data/experience/profiles.js", import.meta.url),
  "utf8",
);
const [runtimeSource, sharedRegexSource, sharedTextSource] = await Promise.all([
  readFile(new URL("../js/experience-runtime.js", import.meta.url), "utf8"),
  readFile(new URL("../js/shared/regex.js", import.meta.url), "utf8"),
  readFile(new URL("../js/shared/text.js", import.meta.url), "utf8"),
]);

function fixture({
  hasRelationships = true,
  currentView = "idle",
  sourceRecordOpen = true,
} = {}) {
  const records = [
    {
      id: "photo-251",
      title: "Uno-Misaki Tunnel / Portal",
      date: "2026-08-03T20:15",
      metadata: { locations: ["Uno-Misaki Tunnel", "Yamanashi"] },
    },
    {
      id: "photo-206",
      title: "Uno-Misaki Tunnel / Interior",
      date: "2026-07-25T19:41",
      metadata: { locations: ["Uno-Misaki Tunnel", "Yamanashi"] },
    },
    { id: "daily-2026-07-25", title: "Water / Uno-Misaki" },
    { id: "sound-12", title: "Bicycle bell" },
    { id: "tunnel", title: "TUNNEL" },
  ];
  const calls = [];
  const events = [];
  let relationshipAvailable = hasRelationships;
  let sourceIsOpen = sourceRecordOpen;
  const window = {
    JIHANKI_EXPERIENCE_PROFILES: null,
    JIHANKI_ARCHIVE_CATALOGUE: {
      get(id) {
        return records.find((record) => record.id === id) || null;
      },
    },
    JIHANKI_RELATIONSHIPS: {
      links(record) {
        return relationshipAvailable && record?.id ? [{ id: "photo-251" }] : [];
      },
    },
    JIHANKI_GEOGRAPHY: {
      locations(record) {
        return record?.metadata?.locations || [];
      },
      places() {
        return [{ name: "Uno-Misaki Tunnel" }, { name: "Yamanashi" }];
      },
    },
    JIHANKI_TEMPORAL: {
      parseDate(value) {
        return typeof value === "string" &&
          /^\d{4}(?:-\d{2}(?:-\d{2}(?:T\d{2}:\d{2})?)?)?$/.test(value)
          ? {
              raw: value,
              precision:
                value.length === 4
                  ? "year"
                  : value.length === 7
                    ? "month"
                    : value.length === 10
                      ? "day"
                      : "minute",
            }
          : null;
      },
    },
    JIHANKI_MACHINE: {
      getState() {
        return {
          currentView,
          maintenanceActive: false,
          purchasePending: false,
          transaction: { status: "idle" },
        };
      },
      canOpenAtlasFromRecord(view, recordId) {
        if (
          !sourceIsOpen ||
          !records.some((record) => record.id === recordId)
        ) {
          return { available: false, reason: "source-record-not-open" };
        }
        if (!["constellations", "territory", "chronicle"].includes(view)) {
          return { available: false, reason: "unsupported-atlas-view" };
        }
        return { available: true, reason: null };
      },
      openAtlasFromRecord(...args) {
        calls.push(args);
        return { accepted: true, reason: null };
      },
    },
    JIHANKI_EVENTS: {
      record(type, detail) {
        events.push({ type, detail });
      },
    },
  };
  const context = vm.createContext({ window, console });
  vm.runInContext(sharedRegexSource, context, {
    filename: "js/shared/regex.js",
  });
  vm.runInContext(sharedTextSource, context, { filename: "js/shared/text.js" });
  vm.runInContext(profileSource, context, { filename: "profiles.js" });
  vm.runInContext(runtimeSource, context, {
    filename: "experience-runtime.js",
  });
  return {
    api: window.JIHANKI_EXPERIENCE,
    window,
    records,
    calls,
    events,
    setRelationships(value) {
      relationshipAvailable = value;
    },
    setSourceRecordOpen(value) {
      sourceIsOpen = value;
    },
  };
}

test("the pilot attaches one reusable contextual handler to the five existing Memory Weave sources", () => {
  const { api, window } = fixture();
  const profiles = window.JIHANKI_EXPERIENCE_PROFILES.profiles;
  assert.equal(profiles.length, 5);
  assert.deepEqual(
    Array.from(profiles, (profile) => profile.entity.id).sort(),
    ["daily-2026-07-25", "photo-206", "photo-251", "sound-12", "tunnel"].sort(),
  );
  assert.deepEqual(Array.from(api.handlerIds).sort(), [
    "machine.open-record-atlas-view",
    "machine.open-record-connections",
  ]);
  assert.ok(
    profiles.every(
      (profile) =>
        profile.affordances[0].handlerId === "machine.open-record-connections",
    ),
  );
  assert.equal(
    profiles.find((profile) => profile.entity.id === "photo-251").affordances
      .length,
    3,
  );
  assert.equal(
    profiles.find((profile) => profile.entity.id === "photo-206").affordances
      .length,
    3,
  );
  assert.ok(
    profiles
      .filter(
        (profile) => !["photo-251", "photo-206"].includes(profile.entity.id),
      )
      .every((profile) => profile.affordances.length === 1),
  );
  assert.equal(
    api.validateProfiles(
      window.JIHANKI_EXPERIENCE_PROFILES,
      new Set(Array.from(profiles, (profile) => profile.entity.id)),
    ).length,
    0,
  );
});

test("verified place and catalogue-date affordances use only the finite Atlas views", () => {
  const { api, calls, window } = fixture();
  const portal = window.JIHANKI_EXPERIENCE_PROFILES.profiles.find(
    (profile) => profile.entity.id === "photo-251",
  );
  const place = portal.affordances.find(
    (affordance) => affordance.id === "open-place-in-atlas",
  );
  const chronicle = portal.affordances.find(
    (affordance) => affordance.id === "open-date-in-chronicle",
  );
  assert.equal(place.view, "territory");
  assert.equal(chronicle.view, "chronicle");
  assert.ok(
    api.resolveAffordances("photo-251").every((entry) => entry.available),
  );
  assert.equal(api.execute(portal.id, place.id, "photo-251").accepted, true);
  assert.equal(
    api.execute(portal.id, chronicle.id, "photo-251").accepted,
    true,
  );
  assert.deepEqual(JSON.parse(JSON.stringify(calls.slice(-2))), [
    [
      "territory",
      {
        recordId: "photo-251",
        focusRecordId: "photo-251",
        place: "Uno-Misaki Tunnel",
      },
      "photo-251",
    ],
    [
      "chronicle",
      { recordId: "photo-251", focusRecordId: "photo-251" },
      "photo-251",
    ],
  ]);

  const invalid = structuredClone(portal);
  invalid.affordances.find((entry) => entry.id === "open-place-in-atlas").view =
    "map";
  assert.ok(
    api
      .validateProfiles(
        { schemaVersion: 1, profiles: [invalid] },
        new Set(["photo-251"]),
      )
      .some((error) => error.includes("view must be territory or chronicle")),
  );
});

test("place and date preconditions reject missing and unindexed source memberships", () => {
  const { api, records, window } = fixture();
  records[0].metadata.locations = [];
  records[0].date = "unknown";
  let resolved = api.resolveAffordances("photo-251");
  assert.equal(
    resolved.find((entry) => entry.id === "open-place-in-atlas").reason,
    "no-reviewed-place-membership",
  );
  assert.equal(
    resolved.find((entry) => entry.id === "open-date-in-chronicle").reason,
    "no-parseable-catalogue-date",
  );

  records[0].metadata.locations = ["Unreviewed / Not Indexed"];
  window.JIHANKI_GEOGRAPHY.places = () => [];
  resolved = api.resolveAffordances("photo-251");
  assert.equal(
    resolved.find((entry) => entry.id === "open-place-in-atlas").reason,
    "no-reviewed-place-membership",
  );
});

test("profile validation rejects unknown records, handlers, preconditions and duplicate identities", () => {
  const { api, window } = fixture();
  const valid = window.JIHANKI_EXPERIENCE_PROFILES;
  const bad = {
    schemaVersion: 1,
    profiles: [
      {
        id: "broken-profile",
        entity: { kind: "record", id: "missing-record" },
        affordances: [
          {
            ...valid.profiles[0].affordances[0],
            handlerId: "machine.run-arbitrary-code",
            preconditions: ["evaluate-user-expression"],
          },
        ],
      },
      {
        id: "broken-profile",
        entity: { kind: "record", id: "photo-251" },
        affordances: [valid.profiles[0].affordances[0]],
      },
    ],
  };
  const errors = api.validateProfiles(
    bad,
    new Set([
      "photo-251",
      "photo-206",
      "daily-2026-07-25",
      "sound-12",
      "tunnel",
    ]),
  );
  assert.ok(errors.some((error) => error.includes("missing archive record")));
  assert.ok(
    errors.some((error) => error.includes("handlerId is not registered")),
  );
  assert.ok(errors.some((error) => error.includes("unknown precondition")));
  assert.ok(errors.some((error) => error.includes(".id is duplicated")));
});

test("affordance resolution exposes an explicit unavailable state when its relationship precondition fails", () => {
  const { api } = fixture({ hasRelationships: false });
  const [affordance] = api.resolveAffordances("photo-251");
  assert.equal(affordance.available, false);
  assert.equal(affordance.reason, "no-source-relationships");
  assert.ok(affordance.unavailableText.length > 0);
  const html = api.renderForRecord("photo-251");
  assert.match(html, /disabled/);
  assert.match(html, /Source connections are unavailable/);
});

test("game mode permits a contextual action only while its exact canonical source record is open", () => {
  const { api, setSourceRecordOpen } = fixture({
    currentView: "game",
    sourceRecordOpen: false,
  });
  const [closed] = api.resolveAffordances("photo-251");
  assert.equal(closed.available, false);
  assert.equal(closed.reason, "source-record-not-open");

  setSourceRecordOpen(true);
  const [open] = api.resolveAffordances("photo-251");
  assert.equal(open.available, true);
});

test("rendering emits a compact accessible action and escapes authored text", () => {
  const { api, window } = fixture();
  const profiles = window.JIHANKI_EXPERIENCE_PROFILES;
  profiles.profiles[0].affordances[0].label = '<img src=x onerror="alert(1)">';
  const html = api.renderForRecord("photo-251");
  assert.match(html, /aria-label="Contextual archive actions"/);
  assert.match(html, /aria-describedby=/);
  assert.match(html, /&lt;img src=x onerror=/);
  assert.doesNotMatch(html, /<img src=x onerror=/);
});

test("execution rechecks entity identity and preconditions before dispatching the registered machine handler", () => {
  const { api, calls, events } = fixture();
  const result = api.execute(
    "memory-weave-photo-251",
    "open-source-connections",
    "photo-251",
  );
  assert.equal(result.accepted, true);
  assert.equal(result.reason, null);
  assert.deepEqual(JSON.parse(JSON.stringify(calls)), [
    [
      "constellations",
      { recordId: "photo-251", focusRecordId: "photo-251" },
      "photo-251",
    ],
  ]);
  assert.equal(events.length, 1);
  assert.equal(events[0].type, "experience-affordance-used");
  assert.equal(events[0].detail.persistence, "none");

  const mismatch = api.execute(
    "memory-weave-photo-251",
    "open-source-connections",
    "photo-206",
  );
  assert.equal(mismatch.accepted, false);
  assert.equal(mismatch.reason, "profile-entity-mismatch");
  assert.equal(calls.length, 1);
});

test("execution rechecks preconditions immediately before dispatch", () => {
  const { api, calls, setRelationships } = fixture();
  const before = api.resolveAffordances("photo-251");
  assert.equal(before[0].available, true);
  setRelationships(false);
  const after = api.execute(
    "memory-weave-photo-251",
    "open-source-connections",
    "photo-251",
  );
  assert.equal(after.accepted, false);
  assert.equal(after.reason, "no-source-relationships");
  assert.equal(calls.length, 0);
});

test("records without profiles receive no injected contextual controls", () => {
  const { api } = fixture();
  assert.equal(api.renderForRecord("photo-999"), "");
  assert.equal(api.resolveAffordances("photo-999").length, 0);
});
