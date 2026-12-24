import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const [source, sharedRegexSource, sharedTextSource] = await Promise.all([
  readFile(new URL("../js/temporal.js", import.meta.url), "utf8"),
  readFile(new URL("../js/shared/regex.js", import.meta.url), "utf8"),
  readFile(new URL("../js/shared/text.js", import.meta.url), "utf8"),
]);

function loadTemporal(records) {
  const window = { JIHANKI_ARCHIVE: records };
  const context = vm.createContext({ window });
  vm.runInContext(sharedRegexSource, context, {
    filename: "js/shared/regex.js",
  });
  vm.runInContext(sharedTextSource, context, { filename: "js/shared/text.js" });
  vm.runInContext(source, context, { filename: "js/temporal.js" });
  return window.JIHANKI_TEMPORAL;
}

const fixture = [
  {
    id: "older-day",
    title: "Earlier dated recording",
    date: "2026-05-02",
    type: "audio",
    category: "sound",
    file: "media/sound/earlier.opus",
  },
  {
    id: "newer-day",
    title: "Later dated photograph",
    date: "2026-08-02",
    type: "image",
    category: "photo",
    file: "media/photo/later.jpg",
  },
  {
    id: "month-only",
    title: "Month precision record",
    date: "2026-08",
    type: "audio",
    category: "sound",
    file: "media/sound/month.opus",
  },
  {
    id: "year-only-b",
    title: "Year-only B",
    date: "2026",
    type: "audio",
    category: "sound",
    file: "media/sound/year-b.opus",
  },
  {
    id: "year-only-a",
    title: "Year-only A",
    date: "2026",
    type: "audio",
    category: "sound",
    file: "media/sound/year-a.opus",
  },
  {
    id: "no-date",
    title: "Date not supplied",
    type: "document",
    category: "text",
  },
];

test("chronology sorts month/day precision newest-first and separates year-only/undated records", () => {
  const temporal = loadTemporal(fixture);
  const html = temporal.render();

  const latest = html.indexOf('data-temporal-date="2026-08-02"');
  const month = html.indexOf('data-temporal-date="2026-08"');
  const older = html.indexOf('data-temporal-date="2026-05-02"');
  const yearOnly = html.indexOf("Year only");
  const undated = html.indexOf("<span>Date not recorded</span>");

  assert.ok(latest >= 0 && month > latest && older > month);
  assert.ok(yearOnly > older);
  assert.ok(undated > yearOnly);
  assert.match(
    html,
    /Year-only entries are separated because their order within a year is unknown/,
  );
  assert.match(html, /Year-only A/);
  assert.match(html, /Year-only B/);
  assert.doesNotMatch(
    html,
    /Selected now|Local time|temporal-gap|No dated records for this year/,
  );
});

test("records without image assets render as text rows rather than invented thumbnail tiles", () => {
  const html = loadTemporal(fixture).render();

  assert.match(html, /temporal-record--text/);
  assert.match(html, /temporal-record--image/);
  assert.doesNotMatch(html, /temporal-record-placeholder|>JHK</);
  assert.doesNotMatch(html, /temporal-echo/);
});

test("Chronicle exposes only the random-record action and explains year-only records", () => {
  const html = loadTemporal(fixture).render();

  assert.equal((html.match(/data-temporal-random/g) || []).length, 1);
  assert.match(
    html,
    /class="temporal-actions" role="group" aria-label="Chronicle actions"/,
  );
  assert.equal(
    (html.match(/class="temporal-precision-note"/g) || []).length,
    1,
  );
  assert.equal(
    (html.match(/Year-only entries are separated/g) || []).length,
    1,
  );
  assert.doesNotMatch(
    html,
    /data-temporal-map|data-temporal-scroll|Jump to dates|>Map<|temporal-lead-grid|temporal-summary|temporal-locality|temporal-now|temporal-timeline-heading|temporal-year-stamp|Open year|records with year only|records without a usable date/,
  );
});

test("year-only precision note appears once across multiple year groups", () => {
  const records = fixture.concat([
    {
      id: "year-only-older",
      title: "Earlier year-only record",
      date: "2025",
      type: "document",
      category: "text",
    },
  ]);
  const html = loadTemporal(records).render();

  assert.equal(
    (html.match(/class="temporal-precision-note"/g) || []).length,
    1,
  );
  assert.equal((html.match(/temporal-year-only/g) || []).length, 2);
  assert.equal((html.match(/order within a year is unknown/g) || []).length, 1);
});

test("chronology statistics report date precision without inventing dates", () => {
  const stats = loadTemporal(fixture).stats();
  assert.equal(stats.total, 6);
  assert.equal(stats.day, 2);
  assert.equal(stats.month, 1);
  assert.equal(stats.year, 2);
  assert.equal(stats.undated, 1);
  assert.equal(stats.images, 1);
  assert.deepEqual(Array.from(stats.years), [2026]);
});

test("date parsing rejects impossible calendar dates and retains partial precision", () => {
  const temporal = loadTemporal(fixture);
  assert.equal(temporal.parseDate("2026-02-30"), null);
  assert.equal(temporal.parseDate("2026-13-10"), null);
  assert.equal(temporal.parseDate("2026-08").precision, "month");
  assert.equal(temporal.parseDate("2026").precision, "year");
});

test("minute-precision photo dates render capture times and sort newest-first within a day", () => {
  const timed = [
    {
      id: "earlier-capture",
      title: "Earlier capture",
      date: "2026-08-02T14:05",
      type: "image",
      category: "photo",
      file: "media/photo/earlier.jpg",
    },
    {
      id: "later-capture",
      title: "Later capture",
      date: "2026-08-02T16:38",
      type: "image",
      category: "photo",
      file: "media/photo/later.jpg",
    },
    {
      id: "day-only-capture",
      title: "Day precision only",
      date: "2026-08-02",
      type: "image",
      category: "photo",
      file: "media/photo/day-only.jpg",
    },
  ];
  const temporal = loadTemporal(timed);
  const html = temporal.render();
  const later = html.indexOf('data-temporal-date="2026-08-02T16:38"');
  const earlier = html.indexOf('data-temporal-date="2026-08-02T14:05"');
  const dayOnly = html.indexOf('data-temporal-date="2026-08-02"');

  assert.ok(later >= 0 && earlier > later && dayOnly > earlier);
  assert.match(html, /2 Aug 2026, 16:38/);
  assert.match(html, /2 Aug 2026, 14:05/);
  assert.equal(temporal.stats().minute, 2);
  assert.equal(temporal.stats().day, 1);
  assert.equal(temporal.parseDate("2026-08-02T16:38").precision, "minute");
  assert.equal(temporal.parseDate("2026-08-02T24:00"), null);
  assert.equal(temporal.parseDate("2026-08-02T16:60"), null);
});

test("timeline entries provide explicit record drill-down controls", () => {
  const html = loadTemporal(fixture).render();
  assert.match(html, /data-temporal-open="newer-day"/);
  assert.match(html, /aria-label="Open Later dated photograph/);
});
