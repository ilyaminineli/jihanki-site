import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

export const moduleProfilerInitScript = String.raw`(() => {
        try {
          return callback.apply(this, callbackArgs);
        } finally {
          recordCallback(
            owner,
            "mutation-observer",
            "MutationObserver",
            performance.now() - started,
          );
        }
      };
      return Reflect.construct(target, [wrapped, ...args.slice(1)], newTarget);
    },
  });
}

for (const timerName of ["setTimeout", "setInterval"]) {
  const nativeTimer = window[timerName];
  window[timerName] = function (callback, ...args) {
    const owner = ownerFromStack(new Error().stack);
    if (!owner || typeof callback !== "function")
      return nativeTimer.call(this, callback, ...args);
    profile.registrations[owner].timers += 1;
    const wrapped = function (...callbackArgs) {
      const started = performance.now();
      try {
        return callback.apply(this, callbackArgs);
      } finally {
        recordCallback(
          owner,
          "timer",
          timerName,
          performance.now() - started,
        );
      }
    };
    return nativeTimer.call(this, wrapped, ...args);
  };
}

let frameSample = null;
window.__jihankiProfileStartFrameSample = () => {
  if (frameSample?.active) return;
  frameSample = { active: true, previous: null, intervalsMs: [] };
  const tick = (timestamp) => {
    if (!frameSample?.active) return;
    if (frameSample.previous !== null)
      frameSample.intervalsMs.push(timestamp - frameSample.previous);
    frameSample.previous = timestamp;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
window.__jihankiProfileStopFrameSample = () => {
  if (!frameSample) return null;
  frameSample.active = false;
  const intervalsMs = frameSample.intervalsMs.slice();
  const sorted = intervalsMs.slice().sort((a, b) => a - b);
  const p95Ms = sorted.length
    ? sorted[Math.max(0, Math.ceil(sorted.length * 0.95) - 1)]
    : null;
  const result = {
    frameCount: intervalsMs.length,
    p95IntervalMs:
      p95Ms === null ? null : Math.round(p95Ms * 100) / 100,
    lateFrameCount: intervalsMs.filter((value) => value > 25).length,
    intervalsMs,
  };
  frameSample = null;
  return result;
};

const callbackTotals = () => {
  const totals = {};
  for (const metric of profile.callbackMetrics.values()) {
    const owner = (totals[metric.owner] ||= {});
    const kind = (owner[metric.kind] ||= {
      count: 0,
      totalMs: 0,
      maxMs: 0,
    });
    kind.count += metric.count;
    kind.totalMs += metric.totalMs;
    kind.maxMs = Math.max(kind.maxMs, metric.maxMs);
  }
  return totals;
};
window.__jihankiModuleProfileSnapshot = () => {
  const tasks = Array.isArray(window.__jihankiPerformanceTasks)
    ? window.__jihankiPerformanceTasks
    : [];
  const soundRoot = document.querySelector(
    "#artifact .sound-installation, .sound-installation",
  );
  return {
    nowMs: performance.now(),
    callbackTotals: callbackTotals(),
    longTaskCount: tasks.length,
    longTaskDurationMs: tasks.reduce(
      (sum, task) => sum + Number(task.duration || 0),
      0,
    ),
    dom: {
      totalElements: document.getElementsByTagName("*").length,
      screenContentElements:
        document.querySelector("#screen-content")?.getElementsByTagName("*").length || 0,
      artifactContentElements:
        document.querySelector("#artifact-content")?.getElementsByTagName("*").length || 0,
    },
    heapUsedBytes: Number.isFinite(performance.memory?.usedJSHeapSize)
      ? performance.memory.usedJSHeapSize
      : null,
    activeMedia: {
      audioVideoElements: document.querySelectorAll("audio,video").length,
      playingElements: [...document.querySelectorAll("audio,video")].filter(
        (element) => !element.paused,
      ).length,
    },
    soundscapeState: soundRoot
      ? window.JIHANKI_SOUNDSCAPE?.getState?.(soundRoot) || null
      : null,
  };
};
window.__jihankiCollectModuleProfile = () => {
  const quantile = (values, fraction) => {
    const sorted = values.slice().sort((a, b) => a - b);
    return sorted.length
      ? sorted[Math.max(0, Math.ceil(sorted.length * fraction) - 1)]
      : null;
  };
  return {
    schemaVersion: profile.schemaVersion,
    attribution: "event/timer/MutationObserver callback registration stack",
    registrations: profile.registrations,
    callbacks: [...profile.callbackMetrics.values()].map((metric) => ({
      owner: metric.owner,
      kind: metric.kind,
      name: metric.name,
      count: metric.count,
      totalMs: Math.round(metric.totalMs * 100) / 100,
      maxMs: Math.round(metric.maxMs * 100) / 100,
      p50Ms:
        quantile(metric.samples, 0.5) === null
          ? null
          : Math.round(quantile(metric.samples, 0.5) * 100) / 100,
      p95Ms:
        quantile(metric.samples, 0.95) === null
          ? null
          : Math.round(quantile(metric.samples, 0.95) * 100) / 100,
    })),
  };
};

const performanceSessionKey = "__jihankiBrowserQaPerformanceSegments";
let documentIndex = 0;
try {
  performance.setResourceTimingBufferSize(2000);
  if (!sessionStorage.getItem(performanceSessionKey)) {
    sessionStorage.setItem(performanceSessionKey, "[]");
  }
  documentIndex = JSON.parse(
    sessionStorage.getItem(performanceSessionKey) || "[]",
  ).length;
} catch (_) {}
window.__jihankiDocumentIndex = documentIndex;
const tasks = [];
window.__jihankiPerformanceTasks = tasks;
window.__jihankiLongTaskObserverSupported = false;
try {
  const supported =
    typeof PerformanceObserver === "function" &&
    Array.isArray(PerformanceObserver.supportedEntryTypes) &&
    PerformanceObserver.supportedEntryTypes.includes("longtask");
  if (supported) {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        tasks.push({
          startTime: entry.startTime,
          duration: entry.duration,
        });
      });
    });
    observer.observe({ type: "longtask", buffered: true });
    window.__jihankiLongTaskObserver = observer;
    window.__jihankiLongTaskObserverSupported = true;
  }
} catch (_) {}

// Performance entries belong to one document. Preserve each document's
// post-checkpoint measurements in sessionStorage so reloads do not erase
// the interaction-session totals.
let flushed = false;
window.__jihankiFlushPerformanceSegment = () => {
  if (flushed) return;
  flushed = true;
  try {
    const observer = window.__jihankiLongTaskObserver;
    if (observer?.takeRecords) {
      observer.takeRecords().forEach((entry) => {
        tasks.push({
          startTime: entry.startTime,
          duration: entry.duration,
        });
      });
    }
    const round = (value) =>
      Number.isFinite(value) ? Math.round(value * 100) / 100 : null;
    const navigation = performance
      .getEntriesByType("navigation")
      .find((entry) => entry.entryType === "navigation");
    const resources = performance
      .getEntriesByType("resource")
      .filter((entry) => {
        try {
          return (
            new URL(entry.name, location.href).origin === location.origin
          );
        } catch (_) {
          return false;
        }
      });
    const byType = {};
    let encodedBytes = 0;
    let transferBytes = 0;
    const resourceEntries = resources.map((entry) => ({
      url: entry.name,
      initiatorType: entry.initiatorType || "other",
      encodedBytes: Number(entry.encodedBodySize || 0),
      decodedBytes: Number(entry.decodedBodySize || 0),
      transferBytes: Number(entry.transferSize || 0),
      durationMs: round(entry.duration),
    }));
    for (const entry of resources) {
      const type = String(entry.initiatorType || "other");
      byType[type] = (byType[type] || 0) + 1;
      encodedBytes += Number(entry.encodedBodySize || 0);
      transferBytes += Number(entry.transferSize || 0);
    }
    const largest = resources
      .slice()
      .sort(
        (a, b) =>
          Number(b.decodedBodySize || b.encodedBodySize || 0) -
          Number(a.decodedBodySize || a.encodedBodySize || 0),
      )
      .slice(0, 10)
      .map((entry) => ({
        path: (() => {
          try {
            return new URL(entry.name, location.href).pathname;
          } catch (_) {
            return entry.name;
          }
        })(),
        decodedBytes: Number(entry.decodedBodySize || 0),
        encodedBytes: Number(entry.encodedBodySize || 0),
        transferBytes: Number(entry.transferSize || 0),
        durationMs: round(entry.duration),
        initiatorType: entry.initiatorType || "other",
      }));
    const longTaskEntries = tasks.slice();
    const segment = {
      capturedAt: new Date().toISOString(),
      documentIndex: window.__jihankiDocumentIndex || 0,
      pagePath: location.pathname + location.search,
      navigation: navigation
        ? {
            domContentLoadedMs: round(navigation.domContentLoadedEventEnd),
            loadEventMs: round(navigation.loadEventEnd),
            transferBytes: Number(navigation.transferSize || 0),
          }
        : null,
})();`;

export async function measureModuleOperation(page, samples, owner, operation, action, metadata = {}) {
  const before = await page.evaluate(
    () => window.__jihankiModuleProfileSnapshot?.() || null,
  );
  const startedAt = await page.evaluate(() => {
    window.__jihankiProfileStartFrameSample?.();
    return performance.now();
  });
  let operationError = null;
  try {
    await action();
  } catch (error) {
    operationError = String(error?.message || error);
    throw error;
  } finally {
    const after = await page.evaluate(() => ({
      profile: window.__jihankiModuleProfileSnapshot?.() || null,
      frameSample: window.__jihankiProfileStopFrameSample?.() || null,
    }));
    const profileAfter = after.profile;
    const profileBefore = before || {};
    const callbackDelta = {};
    const beforeOwners = profileBefore.callbackTotals || {};
    const afterOwners = profileAfter?.callbackTotals || {};
    for (const ownerName of new Set([
      ...Object.keys(beforeOwners),
      ...Object.keys(afterOwners),
    ])) {
      const previous = beforeOwners[ownerName] || {};
      const current = afterOwners[ownerName] || {};
      const kinds = {};
      for (const kind of new Set([
        ...Object.keys(previous),
        ...Object.keys(current),
      ])) {
        const a = previous[kind] || {};
        const b = current[kind] || {};
        kinds[kind] = {
          count: Math.max(0, Number(b.count || 0) - Number(a.count || 0)),
          totalMs: Math.max(0, Number(b.totalMs || 0) - Number(a.totalMs || 0)),
          maxMs: Number(b.maxMs || 0),
        };
      }
      callbackDelta[ownerName] = kinds;
    }
    const round = (value) =>
      Number.isFinite(value) ? Math.round(value * 100) / 100 : null;
    samples.push({
      owner,
      operation,
      ...metadata,
      wallDurationMs: round((profileAfter?.nowMs || startedAt) - startedAt),
      callbackDelta,
      longTaskDelta: {
        count: Math.max(
          0,
          Number(profileAfter?.longTaskCount || 0) -
            Number(profileBefore.longTaskCount || 0),
        ),
        durationMs: round(
          Math.max(
            0,
            Number(profileAfter?.longTaskDurationMs || 0) -
              Number(profileBefore.longTaskDurationMs || 0),
          ),
        ),
      },
      dom: {
        before: profileBefore.dom || null,
        after: profileAfter?.dom || null,
      },
      heap: {
        beforeBytes: profileBefore.heapUsedBytes ?? null,
        afterBytes: profileAfter?.heapUsedBytes ?? null,
      },
      activeMedia: {
        before: profileBefore.activeMedia || null,
        after: profileAfter?.activeMedia || null,
      },
      soundscapeState: profileAfter?.soundscapeState || null,
      frameSample: after.frameSample,
      error: operationError,
    });
  }
}

export async function captureChromiumPerformanceTrace(page, label, action, outputDir = resolve(process.cwd(), "artifacts/browser-qa")) {
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("Tracing.start", {
      categories: [
        "devtools.timeline",
        "v8",
        "blink.user_timing",
        "disabled-by-default-devtools.timeline",
        "disabled-by-default-v8.cpu_profiler",
      ].join(","),
      transferMode: "ReturnAsStream",
    });
    const traceComplete = new Promise((resolveTrace) => {
      session.once("Tracing.tracingComplete", resolveTrace);
    });
    await action();
    await session.send("Tracing.end");
    const result = await traceComplete;
    const stream = result?.stream;
    if (!stream) throw new Error("Chromium did not return a trace stream.");
    const chunks = [];
    let eof = false;
    while (!eof) {
      const chunk = await session.send("IO.read", { handle: stream });
      if (chunk.base64Encoded) chunks.push(Buffer.from(chunk.data, "base64"));
      else chunks.push(chunk.data || "");
      eof = Boolean(chunk.eof);
    }
    await session.send("IO.close", { handle: stream });
    const traceFile = "trace-" + label + ".json";
    await writeFile(
      resolve(outputDir, traceFile),
      chunks.every((chunk) => typeof chunk === "string")
        ? chunks.join("")
        : Buffer.concat(
            chunks.map((chunk) =>
              typeof chunk === "string" ? Buffer.from(chunk) : chunk,
            ),
          ),
    );
    return { label, file: traceFile, captured: true };
  } catch (error) {
    try {
      await session.send("Tracing.end");
    } catch (_) {}
    return {
      label,
      captured: false,
      error: String(error?.message || error),
    };
  } finally {
    await session.detach().catch(() => {});
  }
}

