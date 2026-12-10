import test from "node:test";
import assert from "node:assert/strict";
import {
  analyzeResourceRequestSegments,
  compareViewportImageRequests,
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
