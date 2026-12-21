import test from "node:test";
import assert from "node:assert/strict";
import {
  buildDayEventIndex,
  getMappableRouteSegments,
  isFactualPlaceAssignment,
  resolvePlaceNames,
  validateM12Contract,
} from "../scripts/m12-schema.mjs";
import {
  makeInvalidM12Fixtures,
  makeValidM12Fixture,
} from "./fixtures/m12-contract-fixtures.mjs";

test("valid synthetic M12 world satisfies every target schema", () => {
  const fixture = makeValidM12Fixture();
  assert.deepEqual(validateM12Contract(fixture), []);
});

test("invalid synthetic fixtures are rejected by their expected validation codes", () => {
  for (const scenario of makeInvalidM12Fixtures()) {
    const issues = validateM12Contract(scenario.fixture);
    const codes = new Set(issues.map((issue) => issue.code));
    for (const expectedCode of scenario.expectedCodes) {
      assert.ok(
        codes.has(expectedCode),
        scenario.name +
          " did not report " +
          expectedCode +
          ": " +
          JSON.stringify(issues),
      );
    }
  }
});

test("date validation rejects impossible dates and supports actual month/year precision", () => {
  const fixture = makeValidM12Fixture();
  fixture.events.events[1].date.value = "2026-02-30";
  assert.ok(
    validateM12Contract(fixture).some(
      (issue) => issue.code === "M12_DATE_POINT_VALUE_INVALID",
    ),
  );

  const leapYear = makeValidM12Fixture();
  leapYear.events.events[1].date.value = "2028-02-29";
  assert.deepEqual(validateM12Contract(leapYear), []);

  const period = makeValidM12Fixture();
  period.routes.routes[0].date.value = "2026";
  period.routes.routes[0].date.precision = "year";
  assert.deepEqual(validateM12Contract(period), []);
});

test("inclusive day endpoints cover the entire final calendar day", () => {
  const fixture = makeValidM12Fixture();
  fixture.events.events[0].date = {
    kind: "interval",
    start: { value: "2026-08-15T22:30", precision: "minute" },
    end: { value: "2026-08-15", precision: "day" },
    endpoints: "inclusive",
    semantics: "event-occurrence",
    truthLayer: "documentary",
    status: "confirmed",
    evidence: [
      {
        source: { type: "document", id: "synthetic-event-alpha-document" },
        supports: ["same-day-span"],
        provenance: "Synthetic inclusive date-bound fixture.",
        limitations: ["No historical date is represented."],
      },
    ],
  };
  assert.deepEqual(validateM12Contract(fixture), []);
});

test("timezone-bearing interval endpoints are compared as instants, not naive wall-clock values", () => {
  const fixture = makeValidM12Fixture();
  fixture.events.events[0].date = {
    kind: "interval",
    start: { value: "2026-08-15T23:00+02:00", precision: "minute" },
    end: { value: "2026-08-15T21:30Z", precision: "minute" },
    endpoints: "inclusive",
    semantics: "event-occurrence",
    truthLayer: "documentary",
    status: "confirmed",
    evidence: [
      {
        source: { type: "document", id: "synthetic-event-alpha-document" },
        supports: ["timezone-aware-span"],
        provenance: "Synthetic timezone comparison fixture.",
        limitations: ["No historical date is represented."],
      },
    ],
  };
  assert.deepEqual(validateM12Contract(fixture), []);

  fixture.events.events[0].date.start.value = "2026-08-15T23:45+02:00";
  assert.ok(
    validateM12Contract(fixture).some(
      (issue) => issue.code === "M12_DATE_INTERVAL_REVERSED",
    ),
  );
});

test("intervals do not compare offset-aware and timezone-unspecified times as if equivalent", () => {
  const fixture = makeValidM12Fixture();
  fixture.events.events[0].date = {
    kind: "interval",
    start: { value: "2026-08-15T23:00+02:00", precision: "minute" },
    end: { value: "2026-08-15T21:30", precision: "minute" },
    endpoints: "inclusive",
    semantics: "event-occurrence",
    truthLayer: "documentary",
    status: "confirmed",
    evidence: [
      {
        source: { type: "document", id: "synthetic-event-alpha-document" },
        supports: ["timezone-unspecified-span"],
        provenance: "Synthetic timezone-preservation fixture.",
        limitations: ["No historical date is represented."],
      },
    ],
  };
  assert.ok(
    validateM12Contract(fixture).some(
      (issue) => issue.code === "M12_DATE_INTERVAL_TIMEZONE_MISMATCH",
    ),
  );
});

test("unknown dates cannot quietly carry fabricated values", () => {
  const fixture = makeValidM12Fixture();
  fixture.events.events[0].date = {
    kind: "unknown",
    value: "2026-08-15",
    reason: "Synthetic unresolved date",
    semantics: "event-occurrence",
    truthLayer: "uncertain",
    status: "unresolved",
  };
  assert.ok(
    validateM12Contract(fixture).some(
      (issue) => issue.code === "M12_DATE_UNKNOWN_HAS_VALUE",
    ),
  );
});

test("ambiguous place aliases return every match rather than selecting one", () => {
  const { places } = makeValidM12Fixture();
  assert.deepEqual(resolvePlaceNames(places.places, "Shared label").sort(), [
    "place-synthetic-city",
    "place-synthetic-other",
  ]);
  assert.deepEqual(resolvePlaceNames(places.places, "missing alias"), []);
});

test("only confirmed documentary assignments qualify for factual geography projections", () => {
  const { assignments } = makeValidM12Fixture();
  const rows = assignments.assignments;
  assert.equal(
    isFactualPlaceAssignment(
      rows.find((row) => row.id === "assignment-synthetic-photo-park"),
    ),
    true,
  );
  assert.equal(
    isFactualPlaceAssignment(
      rows.find((row) => row.id === "assignment-candidate-location"),
    ),
    false,
  );
  assert.equal(
    isFactualPlaceAssignment(
      rows.find((row) => row.id === "assignment-interpretive-location"),
    ),
    false,
  );
  assert.equal(
    isFactualPlaceAssignment({
      status: "confirmed",
      truthLayer: "recollection",
    }),
    false,
  );
});

test("target route schema rejects authored legacy mapLine values, including false", () => {
  const fixture = makeValidM12Fixture();
  fixture.routes.routes[0].mapLine = false;
  assert.ok(
    validateM12Contract(fixture).some(
      (issue) => issue.code === "M12_ROUTE_LEGACY_MAP_LINE_FORBIDDEN",
    ),
  );
});

test("sequence-only routes remain valid but never yield a map line", () => {
  const fixture = makeValidM12Fixture();
  assert.deepEqual(validateM12Contract(fixture), []);
  const sequence = fixture.routes.routes.find(
    (route) => route.id === "synthetic-sequence-route",
  );
  const measured = fixture.routes.routes.find(
    (route) => route.id === "synthetic-measured-route",
  );
  assert.deepEqual(getMappableRouteSegments(sequence), []);
  assert.equal(getMappableRouteSegments(measured).length, 1);
});

test("day-to-event lookup is a generated many-to-many projection", () => {
  const { events } = makeValidM12Fixture();
  assert.deepEqual(buildDayEventIndex(events.events), {
    "synthetic-day-2026-08-15": [
      "synthetic-event-alpha",
      "synthetic-event-beta",
    ],
    "synthetic-day-2026-08-16": ["synthetic-event-alpha"],
  });
});

test("validator does not mutate the supplied source fixture", () => {
  const fixture = makeValidM12Fixture();
  const before = structuredClone(fixture);
  validateM12Contract(fixture);
  assert.deepEqual(fixture, before);
});
