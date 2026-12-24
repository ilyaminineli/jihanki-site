import test from "node:test";
import assert from "node:assert/strict";
import {
  analyzeResourceRequestSegments,
  compareViewportImageRequests,
  summarizeDurationSamples,
  summarizeModuleOperationSamples,
} from "../scripts/performance-diagnostics.mjs";

const image = (url, options = {}) => ({
  url,
  initiatorType: "img",
  encodedBytes: 1200,
  decodedBytes: 2400,
  transferBytes: 1200,
  ...options,
});

test("groups exact URLs and distinguishes repeated requests within/across document reloads", () => {
  const result = analyzeResourceRequestSegments([
    {
      segmentId: "initial-home",
      label: "initial-cabinet-home",
      documentIndex: 0,
      documentPath: "/",
      entries: [
        image("https://jihanki.test/media/photo-01.webp"),
        image("https://jihanki.test/media/photo-01.webp", {
          encodedBytes: 1200,
          decodedBytes: 2400,
          transferBytes: 0,
        }),
      ],
    },
    {
      segmentId: "archive-record",
      label: "archive-record-related-media",
      documentIndex: 0,
      documentPath: "/",
      entries: [image("https://jihanki.test/media/photo-01.webp")],
    },
    {
      segmentId: "reload-tail",
      label: "document-reload-tail",
      documentIndex: 1,
      documentPath: "/",
      entries: [image("https://jihanki.test/media/photo-01.webp")],
    },
  ]);

  assert.equal(result.totalResourceRequests, 4);
  assert.equal(result.uniqueImageUrlCount, 1);
  assert.equal(result.totalImageRequests, 4);
  const [entry] = result.imageUrls;
  assert.equal(entry.requestCount, 4);
  assert.equal(entry.repeatedWithinDocumentCount, 2);
  assert.equal(entry.repeatedAcrossDocuments, true);
  assert.deepEqual(entry.documentIndices, [0, 1]);
  assert.equal(entry.segments.length, 3);
  assert.equal(entry.zeroTransferWithBodyCount, 1);
});

test("preserves query strings as distinct URLs and reports same-path candidates", () => {
  const result = analyzeResourceRequestSegments([
    {
      segmentId: "desktop",
      documentIndex: 0,
      entries: [
        image("https://jihanki.test/media/photo-02.jpg?w=640"),
        image("https://jihanki.test/media/photo-02.jpg?w=1280"),
      ],
    },
  ]);

  assert.equal(result.uniqueImageUrlCount, 2);
  assert.equal(result.samePathImageUrlVariants.length, 1);
  assert.equal(
    result.samePathImageUrlVariants[0].pathname,
    "/media/photo-02.jpg",
  );
});

test("compares viewport image URL sets without claiming the cause of differences", () => {
  const desktop = analyzeResourceRequestSegments([
    {
      segmentId: "desktop-home",
      documentIndex: 0,
      entries: [
        image("https://jihanki.test/media/shared.webp"),
        image("https://jihanki.test/media/desktop.jpg"),
        image("https://jihanki.test/media/crop.jpg?size=large"),
      ],
    },
  ]);
  const mobile = analyzeResourceRequestSegments([
    {
      segmentId: "mobile-home",
      documentIndex: 0,
      entries: [
        image("https://jihanki.test/media/shared.webp"),
        image("https://jihanki.test/media/mobile.jpg"),
        image("https://jihanki.test/media/crop.jpg?size=small"),
      ],
    },
  ]);
  const comparison = compareViewportImageRequests(desktop, mobile);

  assert.equal(comparison.sharedExactImageUrlCount, 1);
  assert.deepEqual(comparison.desktopOnlyUrls, [
    "https://jihanki.test/media/crop.jpg?size=large",
    "https://jihanki.test/media/desktop.jpg",
  ]);
  assert.deepEqual(comparison.mobileOnlyUrls, [
    "https://jihanki.test/media/crop.jpg?size=small",
    "https://jihanki.test/media/mobile.jpg",
  ]);
  assert.equal(comparison.samePathDifferences.length, 1);
  assert.match(comparison.interpretation, /not proof/i);
});

test("ignores malformed URLs and treats empty inputs as valid", () => {
  const result = analyzeResourceRequestSegments([
    {
      segmentId: "one",
      entries: [{ url: "not a URL" }, image("https://jihanki.test/a.png")],
    },
  ]);
  assert.equal(result.totalResourceRequests, 1);
  assert.equal(result.uniqueImageUrlCount, 1);
  assert.deepEqual(compareViewportImageRequests({}, {}).sharedUrls, []);
});

test("summarises operation durations with nearest-rank p50 and p95", () => {
  assert.deepEqual(summarizeDurationSamples([10, 40, 20, 30, 50]), {
    sampleCount: 5,
    minMs: 10,
    p50Ms: 30,
    p95Ms: 50,
    maxMs: 50,
  });
  assert.deepEqual(summarizeDurationSamples([NaN, -1, "not-a-number"]), {
    sampleCount: 0,
    minMs: null,
    p50Ms: null,
    p95Ms: null,
    maxMs: null,
  });
});

test("keeps module operation distributions isolated by owner and operation", () => {
  const result = summarizeModuleOperationSamples([
    {
      owner: "machine",
      operation: "archive-open",
      wallDurationMs: 20,
      callbackDelta: {
        machine: { "event-listener": { count: 2, totalMs: 3 } },
      },
      longTaskDelta: { count: 1, durationMs: 54 },
      frameSample: { intervalsMs: [16, 17], lateFrameCount: 0 },
    },
    {
      owner: "machine",
      operation: "archive-open",
      wallDurationMs: 40,
      callbackDelta: {
        machine: { "event-listener": { count: 1, totalMs: 2 } },
      },
      longTaskDelta: { count: 0, durationMs: 0 },
      frameSample: { intervalsMs: [16], lateFrameCount: 0 },
    },
    {
      owner: "soundscape",
      operation: "view-switch",
      wallDurationMs: 12,
    },
  ]);
  assert.equal(result.length, 2);
  assert.deepEqual(result[0], {
    owner: "machine",
    operation: "archive-open",
    wallTime: { sampleCount: 2, minMs: 20, p50Ms: 20, p95Ms: 40, maxMs: 40 },
    longTaskCount: 1,
    longTaskDurationMs: 54,
    callbackByOwner: {
      machine: {
        eventListener: { count: 3, totalMs: 5 },
        mutationObserver: { count: 0, totalMs: 0 },
        timer: { count: 0, totalMs: 0 },
      },
    },
    frameInterval: {
      sampleCount: 3,
      minMs: 16,
      p50Ms: 16,
      p95Ms: 17,
      maxMs: 17,
    },
    lateFrameCount: 0,
  });
  assert.equal(result[1].owner, "soundscape");
});
