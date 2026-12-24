const IMAGE_EXTENSION = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)(?:$|[?#])/i;

function finiteNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function normalizeRequestUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    url.hash = "";
    return url.href;
  } catch {
    return null;
  }
}

function imageRequest(entry, url) {
  const initiator = String(entry.initiatorType || "").toLowerCase();
  return (
    initiator === "img" || initiator === "image" || IMAGE_EXTENSION.test(url)
  );
}

function sortStrings(values) {
  return [...values].sort((a, b) => a.localeCompare(b));
}

/**
 * Summarise elapsed-time samples using nearest-rank percentiles. Accepts
 * numbers or objects with a durationMs property; invalid samples are ignored.
 */
export function summarizeDurationSamples(samples = []) {
  const values = samples
    .map((sample) =>
      typeof sample === "number" ? sample : Number(sample?.durationMs),
    )
    .filter((value) => Number.isFinite(value) && value >= 0)
    .sort((a, b) => a - b);
  const percentile = (fraction) =>
    values.length
      ? values[Math.max(0, Math.ceil(values.length * fraction) - 1)]
      : null;
  return {
    sampleCount: values.length,
    minMs: values.length ? values[0] : null,
    p50Ms: percentile(0.5),
    p95Ms: percentile(0.95),
    maxMs: values.length ? values[values.length - 1] : null,
  };
}

/**
 * Group measured browser operations without mixing owners or operation names.
 * Wall time includes the awaited UI-state condition; callback deltas are a
 * separate synchronous JavaScript attribution signal.
 */
export function summarizeModuleOperationSamples(samples = []) {
  const groups = new Map();
  for (const sample of samples) {
    const owner = String(sample?.owner || "unknown");
    const operation = String(sample?.operation || "unnamed");
    const key = owner + "|" + operation;
    const group = groups.get(key) || {
      owner,
      operation,
      wallDurations: [],
      longTaskCount: 0,
      longTaskDurationMs: 0,
      callbackByOwner: {},
      frameIntervals: [],
      lateFrameCount: 0,
    };
    if (Number.isFinite(Number(sample?.wallDurationMs))) {
      group.wallDurations.push(Number(sample.wallDurationMs));
    }
    group.longTaskCount += Number(sample?.longTaskDelta?.count || 0);
    group.longTaskDurationMs += Number(sample?.longTaskDelta?.durationMs || 0);
    for (const [callbackOwner, metrics] of Object.entries(
      sample?.callbackDelta || {},
    )) {
      const ownerTotals = (group.callbackByOwner[callbackOwner] ||= {
        eventListener: { count: 0, totalMs: 0 },
        mutationObserver: { count: 0, totalMs: 0 },
        timer: { count: 0, totalMs: 0 },
      });
      for (const [kind, metric] of Object.entries(metrics || {})) {
        const key =
          kind === "event-listener"
            ? "eventListener"
            : kind === "mutation-observer"
              ? "mutationObserver"
              : "timer";
        ownerTotals[key].count += Number(metric?.count || 0);
        ownerTotals[key].totalMs += Number(metric?.totalMs || 0);
      }
    }
    for (const interval of sample?.frameSample?.intervalsMs || []) {
      if (Number.isFinite(Number(interval)))
        group.frameIntervals.push(Number(interval));
    }
    group.lateFrameCount += Number(sample?.frameSample?.lateFrameCount || 0);
    groups.set(key, group);
  }
  return [...groups.values()]
    .map((group) => ({
      owner: group.owner,
      operation: group.operation,
      wallTime: summarizeDurationSamples(group.wallDurations),
      longTaskCount: group.longTaskCount,
      longTaskDurationMs: Math.round(group.longTaskDurationMs * 100) / 100,
      callbackByOwner: Object.fromEntries(
        Object.entries(group.callbackByOwner).map(([owner, metrics]) => [
          owner,
          Object.fromEntries(
            Object.entries(metrics).map(([kind, values]) => [
              kind,
              {
                count: values.count,
                totalMs: Math.round(values.totalMs * 100) / 100,
              },
            ]),
          ),
        ]),
      ),
      frameInterval: summarizeDurationSamples(group.frameIntervals),
      lateFrameCount: group.lateFrameCount,
    }))
    .sort(
      (a, b) =>
        a.owner.localeCompare(b.owner) ||
        a.operation.localeCompare(b.operation),
    );
}

/**
 * Aggregate exact resource URLs while retaining the page checkpoint and
 * document-reload boundaries that produced each Resource Timing entry.
 *
 * A zero transferSize paired with a non-zero encodedBodySize is deliberately
 * reported as an observation, not classified as a cache hit: service workers,
 * browser caches and timing restrictions can produce similar measurements.
 */
export function analyzeResourceRequestSegments(segments = []) {
  const resources = new Map();
  const segmentSummaries = [];

  for (const [segmentPosition, segment] of segments.entries()) {
    const segmentId = String(
      segment.segmentId || "segment-" + (segmentPosition + 1),
    );
    const label = String(segment.label || segmentId);
    const documentIndex = Number.isFinite(Number(segment.documentIndex))
      ? Number(segment.documentIndex)
      : segmentPosition;
    const documentPath = segment.documentPath || null;
    const entries = Array.isArray(segment.entries) ? segment.entries : [];
    let imageRequestCount = 0;

    for (const rawEntry of entries) {
      const url = normalizeRequestUrl(rawEntry?.url);
      if (!url) continue;
      const parsed = new URL(url);
      const isImage = imageRequest(rawEntry || {}, url);
      if (isImage) imageRequestCount += 1;

      let bucket = resources.get(url);
      if (!bucket) {
        bucket = {
          url,
          pathname: parsed.pathname,
          search: parsed.search,
          isImage: false,
          requestCount: 0,
          encodedBytes: 0,
          decodedBytes: 0,
          transferBytes: 0,
          transferredRequestCount: 0,
          zeroTransferWithBodyCount: 0,
          initiatorTypes: new Set(),
          documents: new Map(),
          segments: new Map(),
        };
        resources.set(url, bucket);
      }

      bucket.isImage ||= isImage;
      bucket.requestCount += 1;
      const encodedBytes = finiteNumber(rawEntry.encodedBytes);
      const decodedBytes = finiteNumber(rawEntry.decodedBytes);
      const transferBytes = finiteNumber(rawEntry.transferBytes);
      bucket.encodedBytes += encodedBytes;
      bucket.decodedBytes += decodedBytes;
      bucket.transferBytes += transferBytes;
      if (transferBytes > 0) bucket.transferredRequestCount += 1;
      if (transferBytes === 0 && encodedBytes > 0) {
        bucket.zeroTransferWithBodyCount += 1;
      }

      const initiatorType = String(rawEntry.initiatorType || "other");
      bucket.initiatorTypes.add(initiatorType);
      const documentKey = String(documentIndex);
      let document = bucket.documents.get(documentKey);
      if (!document) {
        document = {
          documentIndex,
          documentPath,
          requestCount: 0,
          encodedBytes: 0,
          transferBytes: 0,
        };
        bucket.documents.set(documentKey, document);
      }
      document.requestCount += 1;
      document.encodedBytes += encodedBytes;
      document.transferBytes += transferBytes;

      let segmentSummary = bucket.segments.get(segmentId);
      if (!segmentSummary) {
        segmentSummary = {
          segmentId,
          label,
          documentIndex,
          documentPath,
          capturedAt: segment.capturedAt || null,
          requestCount: 0,
          encodedBytes: 0,
          transferBytes: 0,
        };
        bucket.segments.set(segmentId, segmentSummary);
      }
      segmentSummary.requestCount += 1;
      segmentSummary.encodedBytes += encodedBytes;
      segmentSummary.transferBytes += transferBytes;
    }

    segmentSummaries.push({
      segmentId,
      label,
      documentIndex,
      documentPath,
      capturedAt: segment.capturedAt || null,
      resourceCount: entries.length,
      validResourceCount: entries.filter((entry) =>
        normalizeRequestUrl(entry?.url),
      ).length,
      imageRequestCount,
    });
  }

  const allUrls = [...resources.values()]
    .map((bucket) => {
      const documents = [...bucket.documents.values()].sort(
        (a, b) => a.documentIndex - b.documentIndex,
      );
      const segmentDetails = [...bucket.segments.values()].sort(
        (a, b) =>
          a.documentIndex - b.documentIndex ||
          a.segmentId.localeCompare(b.segmentId),
      );
      const perDocumentRepeats = documents.reduce(
        (sum, document) => sum + Math.max(0, document.requestCount - 1),
        0,
      );
      return {
        url: bucket.url,
        pathname: bucket.pathname,
        search: bucket.search,
        isImage: bucket.isImage,
        requestCount: bucket.requestCount,
        encodedBytes: bucket.encodedBytes,
        decodedBytes: bucket.decodedBytes,
        transferBytes: bucket.transferBytes,
        transferredRequestCount: bucket.transferredRequestCount,
        zeroTransferWithBodyCount: bucket.zeroTransferWithBodyCount,
        initiatorTypes: sortStrings(bucket.initiatorTypes),
        documentIndices: documents.map((document) => document.documentIndex),
        repeatedWithinDocumentCount: perDocumentRepeats,
        repeatedAcrossDocuments: documents.length > 1,
        documents,
        segments: segmentDetails,
      };
    })
    .sort((a, b) => a.url.localeCompare(b.url));

  const imageUrls = allUrls.filter((item) => item.isImage);
  const repeatedUrls = allUrls.filter((item) => item.requestCount > 1);
  const byImagePath = new Map();
  for (const image of imageUrls) {
    const entries = byImagePath.get(image.pathname) || [];
    entries.push(image);
    byImagePath.set(image.pathname, entries);
  }
  const samePathImageUrlVariants = [...byImagePath.entries()]
    .filter(([, variants]) => variants.length > 1)
    .map(([pathname, variants]) => ({
      pathname,
      urls: variants.map((variant) => variant.url),
      requestCount: variants.reduce(
        (sum, variant) => sum + variant.requestCount,
        0,
      ),
      note: "Distinct exact URLs share a pathname; this may reflect query-based variants or separate request contexts.",
    }))
    .sort((a, b) => a.pathname.localeCompare(b.pathname));

  return {
    segmentCount: segmentSummaries.length,
    totalResourceRequests: allUrls.reduce(
      (sum, item) => sum + item.requestCount,
      0,
    ),
    totalUniqueResourceUrls: allUrls.length,
    totalImageRequests: imageUrls.reduce(
      (sum, item) => sum + item.requestCount,
      0,
    ),
    uniqueImageUrlCount: imageUrls.length,
    repeatedExactUrlCount: repeatedUrls.length,
    repeatedImageUrlCount: imageUrls.filter((item) => item.requestCount > 1)
      .length,
    resourceSegments: segmentSummaries,
    imageUrls,
    repeatedUrls,
    samePathImageUrlVariants,
    interpretation: {
      zeroTransferWithBody:
        "A request with zero transferSize and non-zero encodedBodySize is a cache/service-worker candidate, not a confirmed cache hit.",
      viewportDifferences:
        "Desktop/mobile URL differences may reflect responsive sources, lazy loading, conditional rendering or different navigation timing; inspect markup and cache evidence before assigning a cause.",
    },
  };
}

/**
 * Compare exact image request URLs between two viewport runs. A same-path
 * difference is a variant candidate only; this does not prove srcset selection.
 */
export function compareViewportImageRequests(desktop = {}, mobile = {}) {
  const desktopImages = Array.isArray(desktop.imageUrls)
    ? desktop.imageUrls
    : [];
  const mobileImages = Array.isArray(mobile.imageUrls) ? mobile.imageUrls : [];
  const desktopByUrl = new Map(desktopImages.map((item) => [item.url, item]));
  const mobileByUrl = new Map(mobileImages.map((item) => [item.url, item]));
  const desktopSet = new Set(desktopByUrl.keys());
  const mobileSet = new Set(mobileByUrl.keys());
  const sharedUrls = sortStrings(
    [...desktopSet].filter((url) => mobileSet.has(url)),
  );
  const desktopOnlyUrls = sortStrings(
    [...desktopSet].filter((url) => !mobileSet.has(url)),
  );
  const mobileOnlyUrls = sortStrings(
    [...mobileSet].filter((url) => !desktopSet.has(url)),
  );
  const byPath = new Map();
  for (const item of desktopImages) {
    const group = byPath.get(item.pathname) || {
      pathname: item.pathname,
      desktopUrls: new Set(),
      mobileUrls: new Set(),
    };
    group.desktopUrls.add(item.url);
    byPath.set(item.pathname, group);
  }
  for (const item of mobileImages) {
    const group = byPath.get(item.pathname) || {
      pathname: item.pathname,
      desktopUrls: new Set(),
      mobileUrls: new Set(),
    };
    group.mobileUrls.add(item.url);
    byPath.set(item.pathname, group);
  }
  const samePathDifferences = [...byPath.values()]
    .filter(
      (group) =>
        group.desktopUrls.size > 0 &&
        group.mobileUrls.size > 0 &&
        ([...group.desktopUrls].some((url) => !group.mobileUrls.has(url)) ||
          [...group.mobileUrls].some((url) => !group.desktopUrls.has(url))),
    )
    .map((group) => ({
      pathname: group.pathname,
      desktopUrls: sortStrings(group.desktopUrls),
      mobileUrls: sortStrings(group.mobileUrls),
    }))
    .sort((a, b) => a.pathname.localeCompare(b.pathname));

  return {
    desktop: {
      totalImageRequests: desktop.totalImageRequests || 0,
      uniqueImageUrlCount: desktopImages.length,
      repeatedImageUrlCount: desktop.repeatedImageUrlCount || 0,
    },
    mobile: {
      totalImageRequests: mobile.totalImageRequests || 0,
      uniqueImageUrlCount: mobileImages.length,
      repeatedImageUrlCount: mobile.repeatedImageUrlCount || 0,
    },
    sharedExactImageUrlCount: sharedUrls.length,
    desktopOnlyExactImageUrlCount: desktopOnlyUrls.length,
    mobileOnlyExactImageUrlCount: mobileOnlyUrls.length,
    sharedUrls,
    desktopOnlyUrls,
    mobileOnlyUrls,
    samePathDifferences,
    interpretation:
      "Viewport-only or same-path URL differences are candidates for responsive or conditional asset selection, but may also arise from lazy loading or route timing. They are not proof of duplicate downloads or responsive srcset behaviour.",
  };
}
