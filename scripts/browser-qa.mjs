#!/usr/bin/env node
/**
 * Real Chromium QA for JIHANKI.
 * Desktop/mobile screenshots, keyboard checks, internal-link checks and axe-core.
 */
import { chromium } from "playwright";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  analyzeResourceRequestSegments,
  compareViewportImageRequests,
  summarizeModuleOperationSamples,
} from "./performance-diagnostics.mjs";

const require = createRequire(import.meta.url);
const axeSource = await readFile(
  require.resolve("axe-core/axe.min.js"),
  "utf8",
);
const baseUrl = process.env.JIHANKI_BASE_URL || "http://localhost:4173/";
const outputDir = resolve(process.cwd(), "artifacts/browser-qa");
await mkdir(outputDir, { recursive: true });

const report = {
  baseUrl,
  testedAt: new Date().toISOString(),
  browser: "Chromium / Playwright",
  viewports: [],
  modulePerformance: null,
  errors: [],
  warnings: [],
  transactionAcceptance: [],
  maintenanceAcceptance: [],
  cabinetHostPanelReturnProbe: [],
};
const fail = (message) => report.errors.push(message);
const warn = (message) => report.warnings.push(message);

async function capturePerformanceCheckpoint(page, label, owner = null) {
  return page.evaluate(
    ({ checkpointLabel, checkpointOwner }) => {
      const resourceEntries = performance
        .getEntriesByType("resource")
        .filter((entry) => {
          try {
            return (
              new URL(entry.name, location.href).origin === location.origin
            );
          } catch (_) {
            return false;
          }
        })
        .map((entry) => ({
          url: entry.name,
          initiatorType: entry.initiatorType || "other",
          encodedBytes: Number(entry.encodedBodySize || 0),
          decodedBytes: Number(entry.decodedBodySize || 0),
          transferBytes: Number(entry.transferSize || 0),
          durationMs: Number.isFinite(entry.duration) ? entry.duration : 0,
        }));
      const imageElements = [...document.images].map((image) => {
        const rect = image.getBoundingClientRect();
        const artifact = image.closest("#artifact");
        const screenContent = image.closest("#screen-content");
        return {
          url: image.currentSrc || image.src,
          alt: image.alt || "",
          className: String(image.className || ""),
          loading: image.loading || "auto",
          complete: Boolean(image.complete),
          naturalWidth: Number(image.naturalWidth || 0),
          naturalHeight: Number(image.naturalHeight || 0),
          top: Math.round(rect.top),
          bottom: Math.round(rect.bottom),
          withinViewport: rect.bottom >= 0 && rect.top <= window.innerHeight,
          recordId:
            image.closest("[data-temporal-open]")?.dataset.temporalOpen || null,
          temporalYearOpen:
            image.closest("details.temporal-year")?.open ?? null,
          rendered: rect.width > 0 && rect.height > 0,
          container: artifact
            ? "artifact"
            : screenContent
              ? "screen-content"
              : "document",
        };
      });
      const checkpoint = {
        label: checkpointLabel,
        owner: checkpointOwner || null,
        documentIndex: Number.isFinite(window.__jihankiDocumentIndex)
          ? window.__jihankiDocumentIndex
          : 0,
        documentPath: location.pathname + location.search,
        capturedAt: new Date().toISOString(),
        resourceEntries,
        imageElements,
      };
      // Each named checkpoint owns a disjoint resource-timing interval.
      performance.clearResourceTimings();
      return checkpoint;
    },
    { checkpointLabel: label, checkpointOwner: owner },
  );
}

async function measureModuleOperation(
  page,
  samples,
  owner,
  operation,
  action,
  metadata = {},
) {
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

async function installSoundscapeLayerAddProbe(page, recordId) {
  return page.evaluate((targetId) => {
    const root = document.querySelector("#artifact .sound-installation");
    const stage = root?.querySelector("[data-sound-stage]");
    const record = window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(targetId);
    if (!root || !stage || !record?.file)
      throw new Error(
        "Soundscape layer-add probe could not resolve its root or archive record.",
      );
    const now = () => performance.now();
    const probe = {
      active: true,
      recordId: targetId,
      startedAt: null,
      lookupStartAt: null,
      lookupEndAt: null,
      lookupCount: 0,
      audioCreatedAt: null,
      sourceAssignedAt: null,
      audioAppendedAt: null,
      processorStartedAt: null,
      processorFinishedAt: null,
      stateCreatedAt: null,
      domInsertedAt: null,
      layoutReadAt: null,
      visibleAt: null,
      rafRequestedAt: null,
      rafCallbackAt: null,
      rafCallbackTimestamp: null,
      geometryReadStartedAt: null,
      geometryReadFinishedAt: null,
      geometryRead: null,
      nextRafRequestedAt: null,
      nextRafCallbackAt: null,
      nextRafCallbackTimestamp: null,
      metadataReadyAt: null,
      mediaErrorAt: null,
      audio: null,
      restore: [],
      observer: null,
    };
    const originalMapGet = Map.prototype.get;
    Map.prototype.get = function (key) {
      const startedAt = now(),
        value = originalMapGet.call(this, key),
        finishedAt = now();
      if (probe.active && key === targetId && value === record) {
        probe.lookupCount += 1;
        if (probe.lookupStartAt === null) {
          probe.lookupStartAt = startedAt;
          probe.lookupEndAt = finishedAt;
        }
      }
      return value;
    };
    probe.restore.push(() => {
      Map.prototype.get = originalMapGet;
    });
    const expectedSourceUrl = new URL(record.file, location.href).href;
    const createdAudioElements = new Map();
    const documentPrototype = Document.prototype;
    const originalCreateElement = documentPrototype.createElement;
    documentPrototype.createElement = function (name, ...args) {
      const element = originalCreateElement.call(this, name, ...args);
      if (
        probe.active &&
        probe.startedAt !== null &&
        String(name).toLowerCase() === "audio"
      ) {
        const candidate = {
          createdAt: now(),
          metadataReadyAt: null,
          mediaErrorAt: null,
        };
        createdAudioElements.set(element, candidate);
        element.addEventListener(
          "loadedmetadata",
          () => {
            candidate.metadataReadyAt ??= now();
            if (probe.audio === element)
              probe.metadataReadyAt ??= candidate.metadataReadyAt;
          },
          { once: true },
        );
        element.addEventListener(
          "error",
          () => {
            candidate.mediaErrorAt ??= now();
            if (probe.audio === element)
              probe.mediaErrorAt ??= candidate.mediaErrorAt;
          },
          { once: true },
        );
      }
      return element;
    };
    probe.restore.push(() => {
      documentPrototype.createElement = originalCreateElement;
    });
    let srcOwner = window.HTMLMediaElement?.prototype || null;
    while (srcOwner && !Object.getOwnPropertyDescriptor(srcOwner, "src"))
      srcOwner = Object.getPrototypeOf(srcOwner);
    const srcDescriptor = srcOwner
      ? Object.getOwnPropertyDescriptor(srcOwner, "src")
      : null;
    if (srcDescriptor?.set) {
      Object.defineProperty(srcOwner, "src", {
        ...srcDescriptor,
        set(value) {
          const result = srcDescriptor.set.call(this, value);
          const candidate = createdAudioElements.get(this);
          let assignedSourceUrl = null;
          try {
            assignedSourceUrl = new URL(String(value), location.href).href;
          } catch (_) {}
          if (
            probe.active &&
            candidate &&
            assignedSourceUrl === expectedSourceUrl
          ) {
            probe.audio = this;
            probe.audioCreatedAt = candidate.createdAt;
            probe.sourceAssignedAt = now();
            probe.metadataReadyAt = candidate.metadataReadyAt;
            probe.mediaErrorAt = candidate.mediaErrorAt;
          }
          return result;
        },
      });
      probe.restore.push(() =>
        Object.defineProperty(srcOwner, "src", srcDescriptor),
      );
    }
    const elementPrototype = Element.prototype,
      originalAppend = elementPrototype.append;
    if (typeof originalAppend === "function") {
      elementPrototype.append = function (...nodes) {
        const result = originalAppend.apply(this, nodes);
        if (
          probe.active &&
          this === root.querySelector("[data-sound-audio-bank]") &&
          nodes.includes(probe.audio)
        )
          probe.audioAppendedAt = now();
        return result;
      };
      probe.restore.push(() => {
        elementPrototype.append = originalAppend;
      });
    }
    const audioApi = window.JIHANKI_AUDIO,
      originalProcessorFactory = audioApi?.createSoundLabLayer;
    if (typeof originalProcessorFactory === "function") {
      audioApi.createSoundLabLayer = function (...args) {
        if (probe.active && args[0] === probe.audio)
          probe.processorStartedAt = now();
        const result = originalProcessorFactory.apply(this, args);
        if (probe.active && args[0] === probe.audio)
          probe.processorFinishedAt = now();
        return result;
      };
      probe.restore.push(() => {
        audioApi.createSoundLabLayer = originalProcessorFactory;
      });
    }
    const events = window.JIHANKI_EVENTS,
      originalRecord = events?.record;
    if (typeof originalRecord === "function") {
      events.record = function (type, ...args) {
        if (probe.active && type === "sound-layer-added")
          probe.stateCreatedAt = now();
        return originalRecord.call(this, type, ...args);
      };
      probe.restore.push(() => {
        events.record = originalRecord;
      });
    }
    const clickCapture = (event) => {
      if (!probe.active || probe.startedAt !== null) return;
      if (event.target?.closest?.("[data-sound-add-layer]"))
        probe.startedAt = now();
    };
    document.addEventListener("click", clickCapture, true);
    probe.restore.push(() =>
      document.removeEventListener("click", clickCapture, true),
    );
    probe.observer = new MutationObserver(() => {
      if (!probe.active || probe.domInsertedAt !== null) return;
      const row = [...stage.querySelectorAll("[data-sound-layer-row]")].find(
        (item) => item.getAttribute("data-sound-layer-row") === targetId,
      );
      if (!row) return;
      probe.domInsertedAt = now();
      probe.rafRequestedAt = now();
      performance.mark("jihanki-soundscape-layer-add-dom-inserted");
      performance.mark("jihanki-soundscape-layer-add-raf-requested");
      requestAnimationFrame((rafTimestamp) => {
        probe.rafCallbackAt = now();
        probe.rafCallbackTimestamp = Number.isFinite(rafTimestamp)
          ? rafTimestamp
          : null;
        performance.mark("jihanki-soundscape-layer-add-raf-callback");
        const currentRow = [
          ...stage.querySelectorAll("[data-sound-layer-row]"),
        ].find(
          (item) => item.getAttribute("data-sound-layer-row") === targetId,
        );
        probe.geometryReadStartedAt = now();
        const rect = currentRow?.getBoundingClientRect() || null;
        probe.geometryReadFinishedAt = now();
        probe.geometryRead = rect
          ? { width: rect.width, height: rect.height }
          : null;
        probe.layoutReadAt = probe.geometryReadFinishedAt;
        performance.mark("jihanki-soundscape-layer-add-geometry-read-start");
        performance.mark("jihanki-soundscape-layer-add-geometry-read-end");
        probe.nextRafRequestedAt = now();
        requestAnimationFrame((nextRafTimestamp) => {
          probe.nextRafCallbackAt = now();
          probe.nextRafCallbackTimestamp = Number.isFinite(nextRafTimestamp)
            ? nextRafTimestamp
            : null;
          performance.mark("jihanki-soundscape-layer-add-next-raf-callback");
        });
      });
    });
    probe.observer.observe(stage, { childList: true, subtree: true });
    window.__jihankiSoundscapeLayerAddProbe = probe;
    return {
      installed: true,
      recordId: targetId,
      sourceUrl: new URL(record.file, location.href).href,
      instrumentation: {
        catalogueMapLookup: true,
        audioElementCreation: true,
        mediaSourceAssignment: Boolean(srcDescriptor?.set),
        audioBankInsertion: typeof originalAppend === "function",
        audioProcessorSetup: typeof originalProcessorFactory === "function",
        layerStateEvent: typeof originalRecord === "function",
        domMutationObserver: true,
      },
    };
  }, recordId);
}

async function finishSoundscapeLayerAddProbe(page) {
  return page.evaluate(async () => {
    const probe = window.__jihankiSoundscapeLayerAddProbe;
    if (!probe)
      return { captured: false, error: "Layer-add probe was not installed." };
    const audio = probe.audio;
    let mediaReadiness =
      audio?.readyState >= 1
        ? "ready-before-wait"
        : probe.mediaErrorAt !== null
          ? "error"
          : "pending";
    if (audio && mediaReadiness === "pending") {
      mediaReadiness = await Promise.race([
        new Promise((resolve) => {
          audio.addEventListener(
            "loadedmetadata",
            () => resolve("loadedmetadata"),
            { once: true },
          );
          audio.addEventListener("error", () => resolve("error"), {
            once: true,
          });
        }),
        new Promise((resolve) => setTimeout(() => resolve("timeout"), 8000)),
      ]);
    }
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    const round = (value) =>
      Number.isFinite(value) ? Math.round(value * 100) / 100 : null;
    const elapsed = (start, end) =>
      Number.isFinite(start) && Number.isFinite(end)
        ? round(end - start)
        : null;
    const mediaUrl = audio ? audio.currentSrc || audio.src || "" : "";
    const absoluteUrl = mediaUrl ? new URL(mediaUrl, location.href).href : "";
    const resource = absoluteUrl
      ? performance.getEntriesByName(absoluteUrl, "resource").at(-1) || null
      : null;
    const result = {
      recordId: probe.recordId,
      mediaReadiness,
      lookupCount: probe.lookupCount,
      phaseMs: {
        clickToSourceLookup: elapsed(probe.startedAt, probe.lookupStartAt),
        sourceLookup: elapsed(probe.lookupStartAt, probe.lookupEndAt),
        lookupToAudioCreation: elapsed(probe.lookupEndAt, probe.audioCreatedAt),
        audioElementToSourceAssignment: elapsed(
          probe.audioCreatedAt,
          probe.sourceAssignedAt,
        ),
        sourceAssignmentToAudioBankInsertion: elapsed(
          probe.sourceAssignedAt,
          probe.audioAppendedAt,
        ),
        audioProcessorSetup: elapsed(
          probe.processorStartedAt,
          probe.processorFinishedAt,
        ),
        audioBankInsertionToLayerState: elapsed(
          probe.audioAppendedAt,
          probe.stateCreatedAt,
        ),
        layerStateToDomInsertion: elapsed(
          probe.stateCreatedAt,
          probe.domInsertedAt,
        ),
        domInsertionToLayoutRead: elapsed(
          probe.domInsertedAt,
          probe.layoutReadAt,
        ),
        clickToVisibleState: elapsed(probe.startedAt, probe.visibleAt),
        audioBankInsertionToMetadata: elapsed(
          probe.audioAppendedAt,
          probe.metadataReadyAt,
        ),
        clickToMetadata: elapsed(probe.startedAt, probe.metadataReadyAt),
      },
      frameBoundaryMs: {
        mutationToRafCallback: elapsed(
          probe.domInsertedAt,
          probe.rafCallbackAt,
        ),
        rafCallbackToGeometryRead: elapsed(
          probe.rafCallbackAt,
          probe.geometryReadStartedAt,
        ),
        synchronousGeometryRead: elapsed(
          probe.geometryReadStartedAt,
          probe.geometryReadFinishedAt,
        ),
        geometryReadToNextRaf: elapsed(
          probe.geometryReadFinishedAt,
          probe.nextRafCallbackAt,
        ),
        mutationToNextRaf: elapsed(
          probe.domInsertedAt,
          probe.nextRafCallbackAt,
        ),
      },
      frameBoundaryMarks: {
        domInsertedAt: round(probe.domInsertedAt),
        rafRequestedAt: round(probe.rafRequestedAt),
        rafCallbackAt: round(probe.rafCallbackAt),
        rafCallbackTimestamp: round(probe.rafCallbackTimestamp),
        geometryReadStartedAt: round(probe.geometryReadStartedAt),
        geometryReadFinishedAt: round(probe.geometryReadFinishedAt),
        geometryRead: probe.geometryRead,
        nextRafRequestedAt: round(probe.nextRafRequestedAt),
        nextRafCallbackAt: round(probe.nextRafCallbackAt),
        nextRafCallbackTimestamp: round(probe.nextRafCallbackTimestamp),
      },
      marks: {
        startedAt: round(probe.startedAt),
        sourceLookupStartedAt: round(probe.lookupStartAt),
        sourceLookupFinishedAt: round(probe.lookupEndAt),
        audioCreatedAt: round(probe.audioCreatedAt),
        sourceAssignedAt: round(probe.sourceAssignedAt),
        audioAppendedAt: round(probe.audioAppendedAt),
        processorStartedAt: round(probe.processorStartedAt),
        processorFinishedAt: round(probe.processorFinishedAt),
        layerStateCreatedAt: round(probe.stateCreatedAt),
        domInsertedAt: round(probe.domInsertedAt),
        layoutReadAt: round(probe.layoutReadAt),
        visibleAt: round(probe.visibleAt),
        metadataReadyAt: round(probe.metadataReadyAt),
        mediaErrorAt: round(probe.mediaErrorAt),
      },
      mediaResource: resource
        ? {
            initiatorType: resource.initiatorType || null,
            durationMs: round(resource.duration),
            transferSize: Number(resource.transferSize || 0),
            encodedBodySize: Number(resource.encodedBodySize || 0),
            decodedBodySize: Number(resource.decodedBodySize || 0),
            workerStartMs: round(resource.workerStart),
            fetchStartMs: round(resource.fetchStart),
            requestStartMs: round(resource.requestStart),
            responseStartMs: round(resource.responseStart),
            responseEndMs: round(resource.responseEnd),
            nextHopProtocol: resource.nextHopProtocol || null,
            responseStatus: Number(resource.responseStatus || 0),
            deliveryType: resource.deliveryType || null,
          }
        : null,
      timestampOrderValid:
        Number.isFinite(probe.startedAt) &&
        Number.isFinite(probe.lookupStartAt) &&
        Number.isFinite(probe.lookupEndAt) &&
        Number.isFinite(probe.audioCreatedAt) &&
        Number.isFinite(probe.sourceAssignedAt) &&
        Number.isFinite(probe.audioAppendedAt) &&
        probe.startedAt <= probe.lookupStartAt &&
        probe.lookupStartAt <= probe.lookupEndAt &&
        probe.lookupEndAt <= probe.audioCreatedAt &&
        probe.audioCreatedAt <= probe.sourceAssignedAt &&
        probe.sourceAssignedAt <= probe.audioAppendedAt,
      mediaErrorCode: audio?.error?.code || null,
    };
    probe.active = false;
    probe.observer?.disconnect();
    for (const restore of probe.restore.slice().reverse()) {
      try {
        restore();
      } catch (_) {}
    }
    delete window.__jihankiSoundscapeLayerAddProbe;
    return { captured: true, ...result };
  });
}

async function warmSoundscapeMediaCache(page, sourceUrl) {
  return page.evaluate(async (url) => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.src = new URL(url, location.href).href;
    audio.load();
    const readiness = await Promise.race([
      new Promise((resolve) => {
        audio.addEventListener(
          "loadedmetadata",
          () => resolve("loadedmetadata"),
          { once: true },
        );
        audio.addEventListener("error", () => resolve("error"), { once: true });
      }),
      new Promise((resolve) => setTimeout(() => resolve("timeout"), 8000)),
    ]);
    const result = {
      readiness,
      readyState: audio.readyState,
      errorCode: audio.error?.code || null,
    };
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    return result;
  }, sourceUrl);
}
async function inspectSoundscapeServiceWorkerCache(
  page,
  sourceUrl,
  clearEntry = false,
) {
  return page.evaluate(
    async ({ url, shouldClear }) => {
      const supported = "serviceWorker" in navigator && "caches" in window;
      if (!supported)
        return { supported: false, controlled: false, entryPresent: false };
      const registrations = await navigator.serviceWorker
        .getRegistrations()
        .catch(() => []);
      const registration =
        registrations.find((item) => location.href.startsWith(item.scope)) ||
        registrations[0] ||
        null;
      const cacheNamesBefore = await caches.keys();
      const shellName =
        cacheNamesBefore.find((name) => name.startsWith("jihanki-shell-")) ||
        null;
      const existingRuntime =
        cacheNamesBefore
          .filter((name) => name.startsWith("jihanki-runtime-"))
          .sort()
          .at(-1) || null;
      const version = shellName
        ? shellName.slice("jihanki-shell-".length)
        : null;
      const runtimeCacheName =
        existingRuntime || (version ? "jihanki-runtime-" + version : null);
      if (!runtimeCacheName)
        return {
          supported,
          controlled: Boolean(navigator.serviceWorker.controller),
          controllerScriptURL:
            navigator.serviceWorker.controller?.scriptURL || null,
          activeWorkerState: registration?.active?.state || null,
          registrationScope: registration?.scope || null,
          cacheNames: cacheNamesBefore,
          runtimeCacheName: null,
          entryPresent: false,
          cacheUnavailable: true,
        };
      const cache = await caches.open(runtimeCacheName);
      const describe = async (response) =>
        response
          ? {
              present: true,
              status: response.status,
              type: response.type,
              contentLength: Number(
                response.headers.get("content-length") || 0,
              ),
              cacheSizeHeader:
                response.headers.get("x-jihanki-cache-size") || null,
              contentType: response.headers.get("content-type") || null,
              cacheControl: response.headers.get("cache-control") || null,
              url: response.url || null,
            }
          : { present: false };
      const before = await cache.match(url);
      const deleted = shouldClear ? await cache.delete(url) : false;
      const after = await cache.match(url);
      return {
        supported,
        controlled: Boolean(navigator.serviceWorker.controller),
        controllerScriptURL:
          navigator.serviceWorker.controller?.scriptURL || null,
        activeWorkerState: registration?.active?.state || null,
        waitingWorkerState: registration?.waiting?.state || null,
        installingWorkerState: registration?.installing?.state || null,
        registrationScope: registration?.scope || null,
        cacheNames: await caches.keys(),
        runtimeCacheName,
        entryBefore: await describe(before),
        deleted,
        entryAfter: await describe(after),
        entryPresent: Boolean(after),
        cacheUnavailable: false,
      };
    },
    { url: sourceUrl, shouldClear: clearEntry },
  );
}

async function primeSoundscapeServiceWorkerCache(page, sourceUrl) {
  return page.evaluate(async (url) => {
    try {
      const response = await fetch(url, { method: "GET" });
      const body = await response.arrayBuffer();
      return {
        ok: response.ok,
        status: response.status,
        type: response.type,
        bytesRead: body.byteLength,
        contentLength: Number(response.headers.get("content-length") || 0),
        cacheSizeHeader: response.headers.get("x-jihanki-cache-size") || null,
        contentType: response.headers.get("content-type") || null,
        cacheControl: response.headers.get("cache-control") || null,
      };
    } catch (error) {
      return { ok: false, error: String(error?.message || error) };
    }
  }, sourceUrl);
}

async function clearSoundscapePreviewSource(page, sourceUrl) {
  return page.evaluate((url) => {
    const preview = document.querySelector(
      "#artifact .sound-installation [data-sound-preview]",
    );
    if (!preview) return { found: false, cleared: false };
    let current = "";
    try {
      current = new URL(preview.currentSrc || preview.src || "", location.href)
        .href;
    } catch (_) {}
    if (current !== url)
      return { found: true, cleared: false, currentUrl: current || null };
    preview.pause();
    preview.removeAttribute("src");
    delete preview.dataset.recordId;
    preview.load();
    return { found: true, cleared: true, currentUrl: current };
  }, sourceUrl);
}

function createSoundscapeNetworkCapture(session, sourceUrl) {
  let active = null;
  const normalize = (value) => {
    try {
      return new URL(value).href;
    } catch (_) {
      return String(value || "");
    }
  };
  const header = (headers, name) => {
    const entry = Object.entries(headers || {}).find(
      ([key]) => key.toLowerCase() === name.toLowerCase(),
    );
    return entry ? String(entry[1]) : null;
  };
  session.on("Network.requestWillBeSent", (event) => {
    if (!active || normalize(event.request?.url) !== sourceUrl) return;
    const requestHeaders = event.request?.headers || {};
    const record = {
      requestId: event.requestId,
      method: event.request?.method || null,
      url: event.request?.url || null,
      initiatorType: event.initiator?.type || null,
      hasRange: Boolean(header(requestHeaders, "range")),
      range: header(requestHeaders, "range"),
      requestCacheControl: header(requestHeaders, "cache-control"),
      requestHeaders: {
        accept: header(requestHeaders, "accept"),
        secFetchDest: header(requestHeaders, "sec-fetch-dest"),
      },
      servedFromCacheEvent: false,
      response: null,
      responseExtraInfo: null,
      loadingFinished: null,
      loadingFailed: null,
    };
    active.requests.push(record);
    active.byRequestId.set(event.requestId, record);
  });
  session.on("Network.responseReceived", (event) => {
    const record = active?.byRequestId.get(event.requestId);
    if (!record) return;
    const response = event.response || {};
    const headers = response.headers || {};
    record.response = {
      status: response.status,
      statusText: response.statusText || null,
      mimeType: response.mimeType || null,
      protocol: response.protocol || null,
      fromServiceWorker: Boolean(response.fromServiceWorker),
      fromDiskCache: Boolean(response.fromDiskCache),
      fromPrefetchCache: Boolean(response.fromPrefetchCache),
      serviceWorkerResponseSource: response.serviceWorkerResponseSource || null,
      serviceWorkerRouterInfo: response.serviceWorkerRouterInfo || null,
      contentLength: header(headers, "content-length"),
      cacheSizeHeader: header(headers, "x-jihanki-cache-size"),
      contentType: header(headers, "content-type"),
      cacheControl: header(headers, "cache-control"),
      acceptRanges: header(headers, "accept-ranges"),
      contentRange: header(headers, "content-range"),
    };
  });
  session.on("Network.responseReceivedExtraInfo", (event) => {
    const record = active?.byRequestId.get(event.requestId);
    if (!record) return;
    const headers = event.headers || {};
    record.responseExtraInfo = {
      statusCode: event.statusCode || null,
      cacheSizeHeader: header(headers, "x-jihanki-cache-size"),
      contentLength: header(headers, "content-length"),
      contentRange: header(headers, "content-range"),
    };
  });
  session.on("Network.requestServedFromCache", (event) => {
    const record = active?.byRequestId.get(event.requestId);
    if (record) record.servedFromCacheEvent = true;
  });
  session.on("Network.loadingFinished", (event) => {
    const record = active?.byRequestId.get(event.requestId);
    if (record)
      record.loadingFinished = {
        encodedDataLength: Number(event.encodedDataLength || 0),
        timestamp: event.timestamp || null,
      };
  });
  session.on("Network.loadingFailed", (event) => {
    const record = active?.byRequestId.get(event.requestId);
    if (record)
      record.loadingFailed = {
        errorText: event.errorText || null,
        canceled: Boolean(event.canceled),
      };
  });
  return {
    begin(label) {
      active = { label, requests: [], byRequestId: new Map() };
    },
    finish() {
      if (!active) return { label: null, requests: [] };
      const result = { label: active.label, requests: active.requests };
      active = null;
      return result;
    },
  };
}

function classifySoundscapeMediaRequest(
  networkCapture,
  serviceWorkerControlled,
) {
  const requests = networkCapture?.requests || [];
  if (!requests.length) return "no-matching-network-request-observed";
  const request = requests.at(-1);
  if (request.hasRange) return "range-request-bypasses-service-worker";
  if (!serviceWorkerControlled) return "service-worker-not-controlling-page";
  if (request.response?.fromServiceWorker && request.response.cacheSizeHeader)
    return "jihanki-runtime-cache-response";
  if (request.response?.fromServiceWorker)
    return "service-worker-network-fallback-or-cache-miss";
  if (request.response?.fromDiskCache || request.servedFromCacheEvent)
    return "browser-http-cache-response";
  return "network-response-without-service-worker-interception";
}
async function captureChromiumPerformanceTrace(page, label, action) {
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("Tracing.start", {
      categories: [
        "devtools.timeline",
        "v8",
        "blink.user_timing",
        "disabled-by-default-devtools.timeline",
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

async function scanAxe(page, label) {
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return {
      violations: result.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        helpUrl: violation.helpUrl,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          failureSummary: node.failureSummary,
        })),
      })),
      passes: result.passes.length,
      incomplete: result.incomplete.map((item) => ({
        id: item.id,
        impact: item.impact,
        help: item.help,
        helpUrl: item.helpUrl,
        nodes: item.nodes.map((node) => ({
          target: node.target,
          html: node.html,
          failureSummary: node.failureSummary,
          any: (node.any || []).map((check) => ({
            id: check.id,
            impact: check.impact,
            message: check.message,
            data: check.data,
            relatedNodes: (check.relatedNodes || []).map((related) => ({
              target: related.target,
              html: related.html,
            })),
          })),
          all: (node.all || []).map((check) => ({
            id: check.id,
            impact: check.impact,
            message: check.message,
            data: check.data,
          })),
          none: (node.none || []).map((check) => ({
            id: check.id,
            impact: check.impact,
            message: check.message,
            data: check.data,
          })),
        })),
      })),
    };
  });
  const fileName = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  await writeFile(
    resolve(outputDir, "axe-" + fileName + ".json"),
    JSON.stringify(result, null, 2) + "\n",
  );
  for (const violation of result.violations) {
    const message =
      label +
      ": axe " +
      violation.impact +
      " — " +
      violation.id +
      " (" +
      violation.nodes.length +
      " nodes)";
    if (["critical", "serious"].includes(violation.impact)) fail(message);
    else warn(message);
  }
  return {
    violations: result.violations.length,
    critical: result.violations.filter((item) => item.impact === "critical")
      .length,
    serious: result.violations.filter((item) => item.impact === "serious")
      .length,
    passes: result.passes.length,
    incomplete: result.incomplete.length,
  };
}

async function inspectOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    viewportWidth: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    documentHeight: document.documentElement.scrollHeight,
    horizontalOverflow: document.documentElement.scrollWidth - innerWidth,
  }));
  if (metrics.horizontalOverflow > 2) {
    fail(
      label +
        ": horizontal page overflow is " +
        metrics.horizontalOverflow +
        "px at " +
        metrics.viewportWidth +
        "px viewport width.",
    );
  }
  return metrics;
}

async function installButtonCueAudit(page) {
  await page.evaluate(() => {
    window.__jihankiButtonCueCount = 0;
    window.__jihankiButtonSfxCallCount = 0;
    const originalPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (...args) {
      const source = String(this.currentSrc || this.src || "");
      if (source.includes("button-sound.opus"))
        window.__jihankiButtonCueCount += 1;
      return originalPlay.apply(this, args);
    };
    const originalSfx = window.JIHANKI_AUDIO?.sfx;
    if (typeof originalSfx === "function") {
      Object.defineProperty(window.JIHANKI_AUDIO, "sfx", {
        configurable: true,
        writable: true,
        value: function (name, ...args) {
          if (name === "button") window.__jihankiButtonSfxCallCount += 1;
          return originalSfx.call(this, name, ...args);
        },
      });
    }
  });
}

async function validateLocalAnchors(page, label) {
  const hrefs = await page
    .locator("a[href]")
    .evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")).filter(Boolean),
    );
  const origin = new URL(page.url()).origin;
  const checked = new Set();
  for (const href of hrefs) {
    if (/^(?:mailto:|tel:|javascript:|data:)/i.test(href)) continue;
    const url = new URL(href, page.url());
    if (url.origin !== origin) continue;
    if (url.hash && url.pathname === new URL(page.url()).pathname) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (
        id &&
        !(await page.evaluate(
          (targetId) => Boolean(document.getElementById(targetId)),
          id,
        ))
      ) {
        fail(label + ": broken in-page anchor " + href);
      }
    }
    url.hash = "";
    const key = url.toString();
    if (checked.has(key)) continue;
    checked.add(key);
    const response = await page.request.get(key);
    if (response.status() >= 400)
      fail(
        label + ": internal link returned " + response.status() + " — " + href,
      );
  }
  return { anchors: hrefs.length, localTargetsChecked: checked.size };
}

async function runViewport(browser, spec) {
  const context = await browser.newContext({
    viewport: { width: spec.width, height: spec.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(spec.mobile),
    hasTouch: Boolean(spec.mobile),
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const performanceCheckpoints = [];
  const moduleOperationSamples = [];
  const layerAddAttributionSamples = [];
  let layerAddServiceWorkerCacheAudit = null;
  let frameBoundaryTraceProbe = null;
  const renderApiSamples = [];
  const moduleTraceCaptures = [];
  let soundPlaybackAudit = {
    attempted: false,
    started: false,
    error: "Sound Lab profiling not reached.",
  };
  const quietModeAcceptance = {
    enabledViaHomeControl: false,
    mutedBeforeGameEntry: false,
    memoryWeaveMuted: false,
    memoryWeaveReloadMuted: false,
    threeMarksMuted: false,
    mutePreferenceSurvivedReload: false,
    gameButtonSfxSuppressed: false,
  };
  const assertQuietMode = async (label) => {
    const state = await page.evaluate(() => {
      const audio = window.JIHANKI_AUDIO?.getState?.();
      return {
        muted: window.JIHANKI_AUDIO?.isMuted?.() === true,
        preference: localStorage.getItem("jihanki.audio.muted.v1"),
        ambientPlaying: audio?.ambientPlaying ?? null,
        foregroundCount: audio?.foregroundCount ?? null,
      };
    });
    if (
      !state.muted ||
      state.preference !== "1" ||
      state.foregroundCount !== 0
    )
      fail(
        spec.name +
          ": " + label + " left the integrated slice outside global quiet mode. " +
          JSON.stringify(state),
      );
    return state;
  };
  const activate = async (locator) => {
    if (spec.mobile) await locator.tap({ timeout: 10000 });
    else await locator.click({ timeout: 10000 });
  };
  const pageErrors = [];
  const failedLocalRequests = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const value = message.text();
    if (
      !/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(value) &&
      value !== "Failed to load resource: net::ERR_FAILED"
    )
      pageErrors.push(value);
  });
  page.on("requestfailed", (request) => {
    // The HOME control intentionally stops the one-shot button sound when the
    // cabinet changes state. Chromium reports that cancellation as ERR_ABORTED;
    // it is not a missing asset or an application loading failure.
    if (
      request.resourceType() === "media" &&
      request.failure()?.errorText === "net::ERR_ABORTED"
    )
      return;
    if (new URL(request.url()).origin === new URL(baseUrl).origin) {
      failedLocalRequests.push(
        request.url() + " — " + (request.failure()?.errorText || "failed"),
      );
    }
  });
  page.on("response", (response) => {
    if (
      new URL(response.url()).origin === new URL(baseUrl).origin &&
      response.status() >= 400
    ) {
      failedLocalRequests.push(response.status() + " " + response.url());
    }
  });
  await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
  await page.route("https://fonts.gstatic.com/**", (route) => route.abort());

  await context.addInitScript(() => {
    // QA-only attribution for the three refactoring owners. This wrapper is
    // installed before application scripts and is absent from public sessions.
    const profileOwners = [
      "machine",
      "cabinet-host",
      "soundscape",
      "atlas",
      "temporal",
    ];
    const profile = {
      schemaVersion: 1,
      registrations: Object.fromEntries(
        profileOwners.map((owner) => [
          owner,
          { eventListeners: 0, mutationObservers: 0, timers: 0 },
        ]),
      ),
      callbackMetrics: new Map(),
    };
    const ownerFromStack = (stack) => {
      const value = String(stack || "");
      if (value.includes("cabinet-host.mjs")) return "cabinet-host";
      if (value.includes("soundscape.js")) return "soundscape";
      if (value.includes("atlas.js")) return "atlas";
      if (value.includes("temporal.js")) return "temporal";
      if (value.includes("machine.js")) return "machine";
      return null;
    };
    const recordCallback = (owner, kind, name, duration) => {
      if (!owner || !profile.registrations[owner]) return;
      const key = owner + "|" + kind + "|" + name;
      let metric = profile.callbackMetrics.get(key);
      if (!metric) {
        metric = {
          owner,
          kind,
          name,
          count: 0,
          totalMs: 0,
          maxMs: 0,
          samples: [],
        };
        profile.callbackMetrics.set(key, metric);
      }
      metric.count += 1;
      metric.totalMs += duration;
      metric.maxMs = Math.max(metric.maxMs, duration);
      if (metric.samples.length < 20000) metric.samples.push(duration);
    };
    const nativeAddEventListener = EventTarget.prototype.addEventListener;
    const nativeRemoveEventListener = EventTarget.prototype.removeEventListener;
    const listenerWrappers = new WeakMap();
    const listenerWrapperFor = (target, type, listener, capture, create) => {
      let targetMap = listenerWrappers.get(target);
      if (!targetMap && create) {
        targetMap = new Map();
        listenerWrappers.set(target, targetMap);
      }
      if (!targetMap) return null;
      const key = String(type) + "|" + (capture ? "1" : "0");
      let listeners = targetMap.get(key);
      if (!listeners && create) {
        listeners = new WeakMap();
        targetMap.set(key, listeners);
      }
      if (!listeners) return null;
      let wrapped = listeners.get(listener);
      if (!wrapped && create) {
        const owner = ownerFromStack(new Error().stack);
        if (!owner) return null;
        wrapped = function (...args) {
          const started = performance.now();
          try {
            return typeof listener === "function"
              ? listener.apply(this, args)
              : listener.handleEvent.apply(listener, args);
          } finally {
            recordCallback(
              owner,
              "event-listener",
              String(type),
              performance.now() - started,
            );
          }
        };
        listeners.set(listener, wrapped);
      }
      return wrapped || null;
    };
    EventTarget.prototype.addEventListener = function (
      type,
      listener,
      options,
    ) {
      if (!listener)
        return nativeAddEventListener.call(this, type, listener, options);
      const capture =
        typeof options === "boolean" ? options : Boolean(options?.capture);
      const owner = ownerFromStack(new Error().stack);
      if (!owner)
        return nativeAddEventListener.call(this, type, listener, options);
      profile.registrations[owner].eventListeners += 1;
      const wrapped =
        listenerWrapperFor(this, type, listener, capture, true) || listener;
      return nativeAddEventListener.call(this, type, wrapped, options);
    };
    EventTarget.prototype.removeEventListener = function (
      type,
      listener,
      options,
    ) {
      if (!listener)
        return nativeRemoveEventListener.call(this, type, listener, options);
      const capture =
        typeof options === "boolean" ? options : Boolean(options?.capture);
      const wrapped =
        listenerWrapperFor(this, type, listener, capture, false) || listener;
      return nativeRemoveEventListener.call(this, type, wrapped, options);
    };

    const NativeMutationObserver = window.MutationObserver;
    if (NativeMutationObserver) {
      window.MutationObserver = new Proxy(NativeMutationObserver, {
        construct(target, args, newTarget) {
          const owner = ownerFromStack(new Error().stack);
          const callback = args[0];
          if (!owner || typeof callback !== "function")
            return Reflect.construct(target, args, newTarget);
          profile.registrations[owner].mutationObservers += 1;
          const wrapped = function (...callbackArgs) {
            const started = performance.now();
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
          return Reflect.construct(
            target,
            [wrapped, ...args.slice(1)],
            newTarget,
          );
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
        p95IntervalMs: p95Ms === null ? null : Math.round(p95Ms * 100) / 100,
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
            document.querySelector("#screen-content")?.getElementsByTagName("*")
              .length || 0,
          artifactContentElements:
            document
              .querySelector("#artifact-content")
              ?.getElementsByTagName("*").length || 0,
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
          sameOriginResources: {
            count: resources.length,
            encodedBytes,
            transferBytes,
            byInitiatorType: byType,
            largest,
            resourceEntries,
          },
          longTasks: {
            supported: Boolean(window.__jihankiLongTaskObserverSupported),
            count: longTaskEntries.length,
            totalDurationMs: round(
              longTaskEntries.reduce((sum, entry) => sum + entry.duration, 0),
            ),
            maxDurationMs: round(
              longTaskEntries.reduce(
                (max, entry) => Math.max(max, entry.duration),
                0,
              ),
            ),
            longest: longTaskEntries
              .slice()
              .sort((a, b) => b.duration - a.duration)
              .slice(0, 8)
              .map((entry) => ({
                startTimeMs: round(entry.startTime),
                durationMs: round(entry.duration),
              })),
          },
        };
        const segments = JSON.parse(
          sessionStorage.getItem(performanceSessionKey) || "[]",
        );
        segments.push(segment);
        sessionStorage.setItem(performanceSessionKey, JSON.stringify(segments));
      } catch (_) {
        // Diagnostics must never interrupt the cabinet or its navigation.
      }
    };
    window.addEventListener(
      "pagehide",
      () => window.__jihankiFlushPerformanceSegment?.(),
      { once: true },
    );
  });

  await page.goto(new URL("/", baseUrl).toString(), {
    waitUntil: "domcontentloaded",
  });
  await page
    .locator("#machine-image")
    .waitFor({ state: "visible", timeout: 15000 });
  await page.waitForFunction(
    () => Boolean(window.JIHANKI_MACHINE && window.JIHANKI_ARCHIVE?.length),
    null,
    { timeout: 15000 },
  );
  await installButtonCueAudit(page);
  await page.waitForTimeout(300);

  const homepage = await page.evaluate(() => {
    const image = document.getElementById("machine-image");
    const box = (element) => {
      const rect = element?.getBoundingClientRect();
      return rect
        ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
        : null;
    };
    return {
      title: document.title,
      imageLoaded: Boolean(image?.complete && image.naturalWidth > 0),
      archiveRecords: window.JIHANKI_ARCHIVE?.length || 0,
      machineState: window.JIHANKI_MACHINE?.getState?.() || null,
      cabinet: box(document.getElementById("jihanki")),
      screen: box(document.getElementById("screen")),
    };
  });
  if (!homepage.imageLoaded)
    fail(spec.name + ": cabinet artwork did not load.");
  if (!homepage.archiveRecords)
    fail(spec.name + ": archive data did not initialise.");
  if (!homepage.machineState)
    fail(spec.name + ": machine controller did not initialise.");

  // Capture the cabinet's initial usable state before archive/game route
  // checks fetch additional media. This is a checkpoint, not a cold-paint metric:
  // it follows DOMContentLoaded, cabinet image load, archive initialisation and
  // the short visual-settling wait above.
  const initialPerformanceAudit = await page.evaluate(() => {
    const round = (value) =>
      Number.isFinite(value) ? Math.round(value * 100) / 100 : null;
    const navigation = performance
      .getEntriesByType("navigation")
      .find((entry) => entry.entryType === "navigation");
    const sameOrigin = performance
      .getEntriesByType("resource")
      .filter((entry) => {
        try {
          return new URL(entry.name, location.href).origin === location.origin;
        } catch (_) {
          return false;
        }
      });
    const byType = {};
    let encodedBytes = 0;
    let transferBytes = 0;
    const resourceEntries = sameOrigin.map((entry) => ({
      url: entry.name,
      initiatorType: entry.initiatorType || "other",
      encodedBytes: Number(entry.encodedBodySize || 0),
      decodedBytes: Number(entry.decodedBodySize || 0),
      transferBytes: Number(entry.transferSize || 0),
      durationMs: round(entry.duration),
    }));
    for (const entry of sameOrigin) {
      const type = String(entry.initiatorType || "other");
      byType[type] = (byType[type] || 0) + 1;
      encodedBytes += Number(entry.encodedBodySize || 0);
      transferBytes += Number(entry.transferSize || 0);
    }
    const longTasks = Array.isArray(window.__jihankiPerformanceTasks)
      ? window.__jihankiPerformanceTasks.slice()
      : [];
    const largestResources = sameOrigin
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
    return {
      checkpoint: "initial-cabinet-home",
      capturedAtMs: round(performance.now()),
      documentIndex: Number.isFinite(window.__jihankiDocumentIndex)
        ? window.__jihankiDocumentIndex
        : 0,
      documentPath: location.pathname + location.search,
      resourceEntries,
      navigation: navigation
        ? {
            domInteractiveMs: round(navigation.domInteractive),
            domContentLoadedMs: round(navigation.domContentLoadedEventEnd),
            loadEventMs: round(navigation.loadEventEnd),
            responseEndMs: round(navigation.responseEnd),
            transferBytes: Number(navigation.transferSize || 0),
          }
        : null,
      sameOriginResources: {
        count: sameOrigin.length,
        encodedBytes,
        transferBytes,
        byInitiatorType: byType,
        largest: largestResources,
      },
      longTasks: {
        supported: Boolean(window.__jihankiLongTaskObserverSupported),
        count: longTasks.length,
        totalDurationMs: round(
          longTasks.reduce((sum, entry) => sum + entry.duration, 0),
        ),
        maxDurationMs: round(
          longTasks.reduce((max, entry) => Math.max(max, entry.duration), 0),
        ),
      },
    };
  });
  // Start a second resource-timing window for the scripted exploration session.
  // Keep the navigation entry and long-task observer; only clear their samples.
  await page.evaluate(() => {
    performance.clearResourceTimings();
    if (Array.isArray(window.__jihankiPerformanceTasks)) {
      window.__jihankiPerformanceTasks.length = 0;
    }
  });

  const homeActionAudit = await page.evaluate(() => {
    const row = document.querySelector("#screen-content .home-actions");
    const collection = row?.querySelector('[data-home-action="collection"]');
    const search = row?.querySelector('[data-home-action="search"]');
    const sound = row?.querySelector(".home-audio");
    const rect = (element) => {
      const box = element?.getBoundingClientRect();
      const style = element ? getComputedStyle(element) : null;
      return box
        ? {
            width: Math.round(box.width * 10) / 10,
            height: Math.round(box.height * 10) / 10,
            computedWidth: style?.width || null,
            computedHeight: style?.height || null,
            minWidth: style?.minWidth || null,
            minHeight: style?.minHeight || null,
            boxSizing: style?.boxSizing || null,
            transform: style?.transform || null,
          }
        : null;
    };
    return {
      row: rect(row),
      collection: rect(collection),
      search: rect(search),
      sound: rect(sound),
    };
  });
  if (
    !homeActionAudit.collection ||
    !homeActionAudit.search ||
    !homeActionAudit.sound
  )
    fail(spec.name + ": HOME is missing one of its three secondary controls.");
  else {
    if (
      Math.abs(
        homeActionAudit.collection.height - homeActionAudit.search.height,
      ) > 1
    )
      fail(
        spec.name +
          ": Collection and Search do not share a consistent button height.",
      );
    if (
      Math.abs(homeActionAudit.sound.width - homeActionAudit.sound.height) > 1
    )
      fail(
        spec.name +
          ": the home sound pictogram is not square: " +
          JSON.stringify(homeActionAudit.sound),
      );
    if (
      homeActionAudit.sound.height >
      Math.max(
        homeActionAudit.collection.height,
        homeActionAudit.search.height,
      ) +
        1
    )
      fail(
        spec.name +
          ": the compact sound pictogram is larger than the adjacent home actions.",
      );
  }

  const cabinetMetrics = await inspectOverflow(page, spec.name + " cabinet");
  const cabinetLinks = await validateLocalAnchors(page, spec.name + " cabinet");
  const cabinetAxe = await scanAxe(page, spec.name + " cabinet home");
  await page.keyboard.press("Tab");
  const keyboardFocus = await page.evaluate(() => ({
    tag: document.activeElement?.tagName || "",
    id: document.activeElement?.id || "",
    visible: Boolean(document.activeElement?.getClientRects().length),
    focusVisible: Boolean(document.activeElement?.matches(":focus-visible")),
  }));
  if (!keyboardFocus.visible)
    fail(spec.name + ": first keyboard focus target is not visible.");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-cabinet-home.png"),
    fullPage: true,
    animations: "disabled",
  });

  let musicPlaybackAudit = {
    tested: false,
    reason: "music archive playback check not reached",
  };
  await activate(page.locator("#music"));
  await page.waitForFunction(
    () => window.JIHANKI_MACHINE?.getState?.().activeCategory === "music",
    null,
    { timeout: 5000 },
  );
  const musicTrack = page.locator(
    '.archive-item[data-archive-id="aokigahara-01-fujisan"]',
  );
  await musicTrack.waitFor({ state: "visible", timeout: 10000 });
  await activate(musicTrack);
  await page.locator(".media-record-player--audio").waitFor({
    state: "attached",
    timeout: 10000,
  });
  const musicPanelAmbient = await page.evaluate(() => ({
    targetVolume: window.JIHANKI_AUDIO?.getState?.().targetVolume ?? null,
    muted: window.JIHANKI_AUDIO?.isMuted?.() ?? true,
    foregroundCount: window.JIHANKI_AUDIO?.getState?.().foregroundCount ?? -1,
  }));
  if (
    musicPanelAmbient.targetVolume !== 0 ||
    musicPanelAmbient.muted ||
    musicPanelAmbient.foregroundCount !== 0
  ) {
    fail(
      spec.name +
        ": the MUSIC player panel did not suppress machine ambience before track playback.",
    );
  }
  await activate(page.locator("[data-media-play]"));
  await page.waitForFunction(
    () => {
      const player = document.querySelector(".media-record-player--audio");
      const audioState = window.JIHANKI_AUDIO?.getState?.();
      return (
        player &&
        !player.paused &&
        audioState?.foregroundCount === 1 &&
        audioState.targetVolume === 0
      );
    },
    null,
    { timeout: 10000 },
  );
  await page.waitForFunction(
    () => {
      const player = document.querySelector(".media-record-player--audio");
      return player && player.currentTime > 0.1;
    },
    null,
    { timeout: 10000 },
  );
  const musicBeforeMute = await page.evaluate(() => {
    const player = document.querySelector(".media-record-player--audio");
    const state = window.JIHANKI_AUDIO?.getState?.();
    return {
      playing: Boolean(player && !player.paused),
      currentTime: player?.currentTime || 0,
      foregroundCount: state?.foregroundCount || 0,
      ambientTarget: state?.targetVolume ?? null,
      activeOwners: state?.activeOwners || [],
    };
  });
  if (
    !musicBeforeMute.playing ||
    musicBeforeMute.currentTime <= 0.1 ||
    musicBeforeMute.foregroundCount !== 1 ||
    musicBeforeMute.ambientTarget !== 0
  ) {
    fail(spec.name + ": MUSIC player did not take foreground audio ownership.");
  }
  await page.evaluate(() => window.JIHANKI_AUDIO.toggleMute(true));
  await page.waitForFunction(
    () => {
      const player = document.querySelector(".media-record-player--audio");
      return (
        player?.paused && player.muted && window.JIHANKI_AUDIO?.isMuted?.()
      );
    },
    null,
    { timeout: 5000 },
  );
  await page.evaluate(() => window.JIHANKI_AUDIO.toggleMute(false));
  const musicAfterUnmute = await page.evaluate(() => {
    const player = document.querySelector(".media-record-player--audio");
    const state = window.JIHANKI_AUDIO?.getState?.();
    return {
      paused: player?.paused ?? false,
      muted: player?.muted ?? false,
      globalMuted: window.JIHANKI_AUDIO?.isMuted?.() ?? true,
      foregroundCount: state?.foregroundCount ?? -1,
    };
  });
  if (
    !musicAfterUnmute.paused ||
    musicAfterUnmute.muted ||
    musicAfterUnmute.globalMuted ||
    musicAfterUnmute.foregroundCount !== 0
  ) {
    fail(
      spec.name +
        ": global unmute restarted or retained the interrupted MUSIC session.",
    );
  }
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () =>
      !document.getElementById("artifact")?.classList.contains("open") &&
      window.JIHANKI_AUDIO?.getState?.().foregroundCount === 0 &&
      window.JIHANKI_AUDIO?.getState?.().targetVolume > 0,
    null,
    { timeout: 5000 },
  );
  musicPlaybackAudit = {
    tested: true,
    foregroundAudioAdvanced: musicBeforeMute.currentTime,
    ambientSuppressedOnPlayerOpen: musicPanelAmbient.targetVolume === 0,
    ambientSuppressedWhilePlaying: musicBeforeMute.ambientTarget === 0,
    activeOwner: musicBeforeMute.activeOwners.join(","),
    globalMutePausedPlayer: musicAfterUnmute.paused,
    unmuteDidNotRestart: musicAfterUnmute.paused,
    foregroundReleasedOnClose: true,
  };

  let artifactWidthAudit = {
    tested: false,
    reason: "mobile uses the adaptive artifact surface",
  };
  let wideRelationAudit = {
    tested: false,
    reason: "desktop relation-card geometry is measured separately",
  };
  let mapFitAudit = [];
  let atlasAudioAudit = {
    tested: false,
    reason: "Atlas audio checks not reached",
  };

  if (!spec.mobile) {
    await activate(page.locator("#sound"));
    await page.waitForFunction(
      () => window.JIHANKI_MACHINE?.getState?.().activeCategory === "sound",
      null,
      { timeout: 5000 },
    );
    await page
      .locator(".sound-field-layout")
      .waitFor({ state: "visible", timeout: 10000 });
    const firstSoundRecord = page
      .locator(".sound-record-strip [data-sound-record]")
      .first();
    await firstSoundRecord.waitFor({ state: "visible", timeout: 10000 });
    await activate(firstSoundRecord);
    const surface = await page.evaluate(() => {
      const element = document.querySelector("#artifact .artifact-window");
      const rect = element?.getBoundingClientRect();
      return {
        width: Math.round(rect?.width || 0),
        viewportWidth: innerWidth,
        widthTogglePresent: Boolean(
          document.getElementById("artifact-width-toggle"),
        ),
        wideModifierPresent: Boolean(
          element?.classList.contains("artifact-window--wide"),
        ),
      };
    });
    if (surface.widthTogglePresent || surface.wideModifierPresent)
      fail(
        spec.name +
          ": retired artifact-width UI or modifier remains in the rendered page.",
      );
    if (surface.width < Math.min(900, surface.viewportWidth - 64))
      fail(
        spec.name +
          ": default desktop artifact window is unexpectedly narrow: " +
          JSON.stringify(surface),
      );
    artifactWidthAudit = {
      tested: true,
      mode: "default-responsive",
      ...surface,
    };
    await activate(page.locator("#artifact-close"));
    await page.waitForFunction(
      () => !document.getElementById("artifact")?.classList.contains("open"),
      null,
      { timeout: 5000 },
    );
  }

  // Exercise Acoustic Field as a first-class mobile and desktop cabinet surface.
  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "soundscape",
    "field-initial-render",
    async () => {
      await activate(page.locator("#sound"));
      await page.waitForFunction(
        () => window.JIHANKI_MACHINE?.getState?.().activeCategory === "sound",
        null,
        { timeout: 5000 },
      );
      await page.locator(".sound-field-layout").waitFor({
        state: "visible",
        timeout: 10000,
      });
    },
  );
  const acousticFieldAmbient = await page.evaluate(() => ({
    targetVolume: window.JIHANKI_AUDIO?.getState?.().targetVolume ?? null,
    muted: window.JIHANKI_AUDIO?.isMuted?.() ?? true,
  }));
  if (
    acousticFieldAmbient.targetVolume !== 0 ||
    acousticFieldAmbient.muted
  ) {
    fail(spec.name + ": Acoustic Field did not suppress the JIHANKI ambient loop.");
  }
  for (let repetition = 2; repetition <= 5; repetition += 1) {
    await activate(page.locator("#artifact-close"));
    await page.waitForFunction(
      () => !document.getElementById("artifact")?.classList.contains("open"),
      null,
      { timeout: 5000 },
    );
    await page.waitForFunction(
      () => window.JIHANKI_AUDIO?.getState?.().targetVolume > 0,
      null,
      { timeout: 5000 },
    );
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "soundscape",
      "field-initial-render",
      async () => {
        await activate(page.locator("#sound"));
        await page.waitForFunction(
          () => window.JIHANKI_MACHINE?.getState?.().activeCategory === "sound",
          null,
          { timeout: 5000 },
        );
        await page.locator(".sound-field-layout").waitFor({
          state: "visible",
          timeout: 10000,
        });
      },
      { repetition },
    );
  }
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "soundscape:field-initial-render-five-cycles",
      "soundscape",
    ),
  );

  const fieldAudit = await page.evaluate(() => {
    const visible = (element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    const field = document.querySelector(".sound-field-layout");
    const selectors = [
      ".sound-lab-nav button",
      ".sound-place-entry",
      ".sound-field-node",
      ".sound-record-entry",
      ".sound-related-record",
      ".sound-detail-actions button",
    ];
    const targets = selectors.flatMap((selector) =>
      [...document.querySelectorAll(selector)]
        .filter(visible)
        .map((element) => ({
          selector,
          width: Math.round(element.getBoundingClientRect().width),
          height: Math.round(element.getBoundingClientRect().height),
        })),
    );
    return {
      columns: getComputedStyle(field).gridTemplateColumns.split(" ").length,
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
      targets,
      nodesNamed: [...document.querySelectorAll(".sound-field-node")].every(
        (button) => Boolean(button.getAttribute("aria-label")),
      ),
      recordStates: [...document.querySelectorAll(".sound-record-entry")].every(
        (button) => button.hasAttribute("aria-pressed"),
      ),
      placeStates: [...document.querySelectorAll(".sound-place-entry")].every(
        (button) => button.hasAttribute("aria-pressed"),
      ),
    };
  });
  if (fieldAudit.documentWidth > fieldAudit.viewportWidth + 2)
    fail(spec.name + ": Acoustic Field causes horizontal page overflow.");
  if (spec.mobile && fieldAudit.columns !== 1)
    fail(spec.name + ": FIELD panels do not collapse to one readable column.");
  if (!spec.mobile && fieldAudit.columns < 2)
    fail(
      spec.name +
        ": desktop FIELD does not use its available multi-column layout.",
    );
  if (
    !fieldAudit.nodesNamed ||
    !fieldAudit.recordStates ||
    !fieldAudit.placeStates
  )
    fail(
      spec.name +
        ": FIELD navigation is missing accessible names or selected states.",
    );
  if (
    spec.mobile &&
    fieldAudit.targets.some((target) => target.height < 44 || target.width < 44)
  ) {
    const undersized = fieldAudit.targets.filter(
      (target) => target.height < 44 || target.width < 44,
    );
    fail(
      spec.name +
        ": FIELD has touch targets below 44px — " +
        JSON.stringify(undersized.slice(0, 8)),
    );
  }
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-sound-field.png"),
    fullPage: false,
    animations: "disabled",
  });

  const allPlacesFilter = page.locator(
    '.sound-place-entry[data-sound-place="__all__"]',
  );
  const initialPlaceFilter = page
    .locator('.sound-place-entry:not([data-sound-place="__all__"])')
    .first();
  if (await initialPlaceFilter.count()) {
    const placeId = await initialPlaceFilter.getAttribute("data-sound-place");
    const placeFilter = page.locator(
      '.sound-place-entry[data-sound-place="' + placeId + '"]',
    );
    for (let repetition = 1; repetition <= 5; repetition += 1) {
      await measureModuleOperation(
        page,
        moduleOperationSamples,
        "soundscape",
        "location-filter",
        async () => {
          await activate(placeFilter);
          await page.waitForFunction(
            (id) =>
              document
                .querySelector(
                  '.sound-place-entry[data-sound-place="' + id + '"]',
                )
                ?.getAttribute("aria-pressed") === "true",
            placeId,
            { timeout: 5000 },
          );
        },
        { hasPlaceFilter: true, repetition },
      );
      await measureModuleOperation(
        page,
        moduleOperationSamples,
        "soundscape",
        "location-filter-reset",
        async () => {
          await activate(allPlacesFilter);
          await page.waitForFunction(
            () =>
              document
                .querySelector('.sound-place-entry[data-sound-place="__all__"]')
                ?.getAttribute("aria-pressed") === "true",
            null,
            { timeout: 5000 },
          );
        },
        { repetition },
      );
    }
  }

  // Separate layer-add from record selection so the cold-cache group does not
  // inherit a preview request made by selecting the same source.
  const layerRows = page.locator("[data-sound-layer-row]");
  const layerAddRecordId = await page.evaluate(() => {
    const root = document.querySelector("#artifact .sound-installation");
    return window.JIHANKI_SOUNDSCAPE?.getState?.(root)?.selectedId || null;
  });
  if (!layerAddRecordId)
    throw new Error(
      "Soundscape has no initially selected archive record for layer-add attribution.",
    );
  const layerAddRecord = await page.evaluate(
    (id) => window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(id)?.file || null,
    layerAddRecordId,
  );
  if (!layerAddRecord)
    throw new Error("Soundscape selected archive record has no source file.");
  const layerAddSourceUrl = await page.evaluate(
    (file) => new URL(file, location.href).href,
    layerAddRecord,
  );
  try {
    await page.waitForFunction(
      () => Boolean(navigator.serviceWorker?.controller),
      null,
      { timeout: 10000 },
    );
  } catch (_) {
    fail(
      spec.name +
        ": QA origin did not become controlled by the JIHANKI service worker; CacheStorage attribution is unavailable.",
    );
  }
  const serviceWorkerState = await page.evaluate(async () => {
    const supported = "serviceWorker" in navigator;
    const registrations = supported
      ? await navigator.serviceWorker.getRegistrations().catch(() => [])
      : [];
    const registration =
      registrations.find((item) => location.href.startsWith(item.scope)) ||
      registrations[0] ||
      null;
    return {
      supported,
      controlled: Boolean(navigator.serviceWorker?.controller),
      controllerScriptURL:
        navigator.serviceWorker?.controller?.scriptURL || null,
      activeState: registration?.active?.state || null,
      scope: registration?.scope || null,
      secureContext: Boolean(window.isSecureContext),
      origin: location.origin,
    };
  });
  if (
    !serviceWorkerState.supported ||
    !serviceWorkerState.controlled ||
    serviceWorkerState.activeState !== "activated"
  )
    fail(
      spec.name +
        ": service worker control state is not active/controlled: " +
        JSON.stringify(serviceWorkerState),
    );
  const layerAddNetworkSession = await context.newCDPSession(page);
  await layerAddNetworkSession.send("Network.enable");
  // Disable Chromium's HTTP cache for every sample. The test now isolates
  // JIHANKI CacheStorage and records the actual request headers/response path.
  await layerAddNetworkSession.send("Network.setCacheDisabled", {
    cacheDisabled: true,
  });
  const layerAddNetworkCapture = createSoundscapeNetworkCapture(
    layerAddNetworkSession,
    layerAddSourceUrl,
  );
  const layerAddCacheGroups = { cold: [], warm: [] };
  let layerAddCacheWarmup = { attempted: false, readiness: "not-run" };
  let layerAddCachePrime = { attempted: false, ok: false, reason: "not-run" };
  let layerAddWarmupNetwork = { label: "not-run", requests: [] };
  let layerAddPrimeNetwork = { label: "not-run", requests: [] };
  let layerAddCacheAfterAudioWarmup = null;
  let layerAddCacheAfterPrime = null;
  const layerAddServiceWorkerCacheStart =
    await inspectSoundscapeServiceWorkerCache(page, layerAddSourceUrl, false);
  for (const condition of [
    { name: "cold", cacheDisabled: true, repeat: 5 },
    { name: "warm", cacheDisabled: true, repeat: 5 },
  ]) {
    if (condition.name === "warm") {
      // Reproduce the old detached-Audio prewarm, then inspect whether it
      // actually populated the worker's runtime CacheStorage entry.
      await inspectSoundscapeServiceWorkerCache(page, layerAddSourceUrl, true);
      await clearSoundscapePreviewSource(page, layerAddSourceUrl);
      layerAddNetworkCapture.begin("legacy-audio-element-prewarm");
      layerAddCacheWarmup = {
        attempted: true,
        ...(await warmSoundscapeMediaCache(page, layerAddRecord)),
      };
      await page.waitForTimeout(50);
      layerAddWarmupNetwork = layerAddNetworkCapture.finish();
      layerAddCacheAfterAudioWarmup = await inspectSoundscapeServiceWorkerCache(
        page,
        layerAddSourceUrl,
        false,
      );
      // Also prime through an ordinary same-origin GET (no Range header).
      // This distinguishes a media Range bypass from a failure to store an
      // otherwise eligible response in the worker runtime cache.
      if (!layerAddCacheAfterAudioWarmup.entryPresent) {
        layerAddNetworkCapture.begin("explicit-no-range-fetch-prime");
        layerAddCachePrime = {
          attempted: true,
          ...(await primeSoundscapeServiceWorkerCache(page, layerAddSourceUrl)),
        };
        await page.waitForTimeout(50);
        layerAddPrimeNetwork = layerAddNetworkCapture.finish();
      } else {
        layerAddCachePrime = {
          attempted: false,
          ok: true,
          reason: "legacy-audio-preload-populated-runtime-cache",
        };
      }
      layerAddCacheAfterPrime = await inspectSoundscapeServiceWorkerCache(
        page,
        layerAddSourceUrl,
        false,
      );
      if (!layerAddCacheAfterPrime.entryPresent)
        warn(
          spec.name +
            ": a same-origin no-Range fetch did not produce a JIHANKI runtime-cache entry for the Soundscape source.",
        );
    }
    for (let repetition = 1; repetition <= condition.repeat; repetition += 1) {
      await layerAddNetworkSession.send("Network.clearBrowserCache");
      await clearSoundscapePreviewSource(page, layerAddSourceUrl);
      const cacheBefore = await inspectSoundscapeServiceWorkerCache(
        page,
        layerAddSourceUrl,
        condition.name === "cold",
      );
      await page.evaluate(() => performance.clearResourceTimings());
      if (repetition > 1 || condition.name === "warm") {
        await activate(page.locator('[data-sound-view="field"]'));
        await page.waitForFunction(
          () =>
            document
              .querySelector('[data-sound-view="field"]')
              ?.getAttribute("aria-pressed") === "true" &&
            Boolean(document.querySelector(".sound-record-strip")),
          null,
          { timeout: 5000 },
        );
      }
      const beforeLayerCount = await layerRows.count();
      const probeSetup = await installSoundscapeLayerAddProbe(
        page,
        layerAddRecordId,
      );
      if (!probeSetup.installed)
        throw new Error(
          "Soundscape layer-add attribution probe did not install.",
        );
      const sample = {
        viewport: spec.name,
        cacheCondition: condition.name,
        repetition,
        browserHttpCacheDisabled: true,
        recordId: layerAddRecordId,
        cacheBefore,
        instrumentation: probeSetup.instrumentation,
      };
      layerAddNetworkCapture.begin(condition.name + "-layer-add-" + repetition);
      await measureModuleOperation(
        page,
        moduleOperationSamples,
        "soundscape",
        "layer-add",
        async () => {
          await activate(page.locator("[data-sound-add-layer]"));
          await page.waitForFunction(
            ({ count, id }) => {
              const row = [
                ...document.querySelectorAll("[data-sound-layer-row]"),
              ].find(
                (item) => item.getAttribute("data-sound-layer-row") === id,
              );
              return (
                document.querySelectorAll("[data-sound-layer-row]").length ===
                  count + 1 &&
                Boolean(row) &&
                document
                  .querySelector('[data-sound-view="instrument"]')
                  ?.getAttribute("aria-pressed") === "true"
              );
            },
            { count: beforeLayerCount, id: layerAddRecordId },
            { timeout: 10000 },
          );
          await page.evaluate(() => {
            const probe = window.__jihankiSoundscapeLayerAddProbe;
            if (probe) probe.visibleAt = performance.now();
          });
        },
        {
          repetition,
          cacheCondition: condition.name,
          browserHttpCacheDisabled: true,
          recordId: layerAddRecordId,
        },
      );
      const attribution = await finishSoundscapeLayerAddProbe(page);
      await page.waitForTimeout(50);
      sample.network = layerAddNetworkCapture.finish();
      sample.cacheAfter = await inspectSoundscapeServiceWorkerCache(
        page,
        layerAddSourceUrl,
        false,
      );
      sample.cachePath = classifySoundscapeMediaRequest(
        sample.network,
        serviceWorkerState.controlled,
      );
      sample.network.requestCount = sample.network.requests.length;
      sample.network.rangeRequestCount = sample.network.requests.filter(
        (request) => request.hasRange,
      ).length;
      sample.network.serviceWorkerResponseCount =
        sample.network.requests.filter(
          (request) => request.response?.fromServiceWorker,
        ).length;
      sample.network.runtimeCacheResponseCount = sample.network.requests.filter(
        (request) => request.response?.cacheSizeHeader,
      ).length;
      sample.network.encodedTransferBytes = sample.network.requests.reduce(
        (total, request) =>
          total + Number(request.loadingFinished?.encodedDataLength || 0),
        0,
      );
      sample.attribution = attribution;
      layerAddAttributionSamples.push(sample);
      layerAddCacheGroups[condition.name].push(sample);
      const layerSample = moduleOperationSamples.at(-1);
      if (layerSample?.operation === "layer-add")
        layerSample.phaseAttribution = attribution;
      const missingLayerAddPhases = [
        "clickToSourceLookup",
        "sourceLookup",
        "lookupToAudioCreation",
        "audioElementToSourceAssignment",
        "sourceAssignmentToAudioBankInsertion",
        "audioProcessorSetup",
        "audioBankInsertionToLayerState",
        "layerStateToDomInsertion",
        "domInsertionToLayoutRead",
        "clickToVisibleState",
      ].filter((phase) => !Number.isFinite(attribution.phaseMs?.[phase]));
      if (
        !attribution.captured ||
        missingLayerAddPhases.length ||
        !attribution.timestampOrderValid
      )
        fail(
          spec.name +
            ": layer-add " +
            condition.name +
            " sample " +
            repetition +
            " has an incomplete or out-of-order phase probe (" +
            missingLayerAddPhases.join(", ") +
            ").",
        );
      if (
        !["loadedmetadata", "ready-before-wait"].includes(
          attribution.mediaReadiness,
        )
      )
        fail(
          spec.name +
            ": layer-add " +
            condition.name +
            " sample " +
            repetition +
            " did not reach media metadata readiness (" +
            attribution.mediaReadiness +
            ").",
        );
      if (!sample.network.requestCount)
        warn(
          spec.name +
            ": no CDP request was observed for the layer-add source in " +
            condition.name +
            " sample " +
            repetition +
            ".",
        );
      const layerId = await page
        .locator("[data-sound-layer-row]")
        .last()
        .getAttribute("data-sound-layer-row");
      await measureModuleOperation(
        page,
        moduleOperationSamples,
        "soundscape",
        "layer-remove",
        async () => {
          await activate(
            page.locator('[data-sound-layer-remove="' + layerId + '"]'),
          );
          await page.waitForFunction(
            (expectedCount) => {
              const root = document.querySelector(
                "#artifact .sound-installation",
              );
              const state = window.JIHANKI_SOUNDSCAPE?.getState?.(root);
              const bank = document.querySelector("[data-sound-audio-bank]");
              const mediaCount = bank
                ? [...bank.querySelectorAll("audio")].filter(
                    (media) => !media.hasAttribute("data-sound-preview"),
                  ).length
                : 0;
              return (
                document.querySelectorAll("[data-sound-layer-row]").length ===
                  expectedCount &&
                state?.layerIds?.length === expectedCount &&
                mediaCount === expectedCount
              );
            },
            beforeLayerCount,
            { timeout: 5000 },
          );
        },
        {
          repetition,
          cacheCondition: condition.name,
          layerId,
          beforeLayerCount,
        },
      );
    }
  }
  layerAddServiceWorkerCacheAudit = {
    serviceWorker: serviceWorkerState,
    sourceUrl: layerAddSourceUrl,
    runtimeCacheAtStart: layerAddServiceWorkerCacheStart,
    legacyAudioElementPrewarm: {
      result: layerAddCacheWarmup,
      network: layerAddWarmupNetwork,
      cacheAfter: layerAddCacheAfterAudioWarmup,
    },
    explicitNoRangePrime: {
      result: layerAddCachePrime,
      network: layerAddPrimeNetwork,
      cacheAfter: layerAddCacheAfterPrime,
    },
    coldSamples: layerAddCacheGroups.cold,
    warmSamples: layerAddCacheGroups.warm,
    summary: {
      coldSamples: layerAddCacheGroups.cold.length,
      warmSamples: layerAddCacheGroups.warm.length,
      coldCacheEntryAbsentBefore: layerAddCacheGroups.cold.filter(
        (sample) => !sample.cacheBefore.entryAfter?.present,
      ).length,
      coldCacheEntryPresentAfter: layerAddCacheGroups.cold.filter(
        (sample) => sample.cacheAfter.entryPresent,
      ).length,
      warmCacheEntryPresentBefore: layerAddCacheGroups.warm.filter(
        (sample) => sample.cacheBefore.entryPresent,
      ).length,
      warmRuntimeCacheResponses: layerAddCacheGroups.warm.filter(
        (sample) => sample.network.runtimeCacheResponseCount > 0,
      ).length,
      warmRangeRequestSamples: layerAddCacheGroups.warm.filter(
        (sample) => sample.network.rangeRequestCount > 0,
      ).length,
      warmNetworkFallbackSamples: layerAddCacheGroups.warm.filter(
        (sample) => sample.cachePath !== "jihanki-runtime-cache-response",
      ).length,
      coldCachePreconditionValid:
        layerAddCacheGroups.cold.length === 5 &&
        layerAddCacheGroups.cold.every(
          (sample) =>
            sample.cacheBefore.supported &&
            sample.cacheBefore.controlled &&
            !sample.cacheBefore.entryAfter?.present &&
            sample.network.requestCount > 0 &&
            sample.attribution?.captured,
        ),
      warmCachePreconditionValid:
        layerAddCacheGroups.warm.length === 5 &&
        layerAddCacheGroups.warm.every(
          (sample) =>
            sample.cacheBefore.entryPresent &&
            sample.network.requestCount > 0 &&
            sample.attribution?.captured,
        ),
      warmRangeBypassCount: layerAddCacheGroups.warm.filter(
        (sample) =>
          sample.cachePath === "range-request-bypasses-service-worker",
      ).length,
      warmNonCacheMediaRequestCount: layerAddCacheGroups.warm.filter(
        (sample) => sample.cachePath !== "jihanki-runtime-cache-response",
      ).length,
      coldEncodedTransferBytes: layerAddCacheGroups.cold.reduce(
        (total, sample) =>
          total + Number(sample.network.encodedTransferBytes || 0),
        0,
      ),
      warmEncodedTransferBytes: layerAddCacheGroups.warm.reduce(
        (total, sample) =>
          total + Number(sample.network.encodedTransferBytes || 0),
        0,
      ),
      requestPathCounts: {
        cold: Object.fromEntries(
          [
            ...new Set(
              layerAddCacheGroups.cold.map((sample) => sample.cachePath),
            ),
          ].map((path) => [
            path,
            layerAddCacheGroups.cold.filter(
              (sample) => sample.cachePath === path,
            ).length,
          ]),
        ),
        warm: Object.fromEntries(
          [
            ...new Set(
              layerAddCacheGroups.warm.map((sample) => sample.cachePath),
            ),
          ].map((path) => [
            path,
            layerAddCacheGroups.warm.filter(
              (sample) => sample.cachePath === path,
            ).length,
          ]),
        ),
      },
    },
  };
  await layerAddNetworkSession.detach();

  // Record-selection samples are measured separately after layer-add.
  await activate(page.locator('[data-sound-view="field"]'));
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-sound-view="field"]')
        ?.getAttribute("aria-pressed") === "true" &&
      Boolean(document.querySelector(".sound-record-strip")),
    null,
    { timeout: 5000 },
  );
  const selectionRecords = page.locator(
    ".sound-record-strip [data-sound-record]",
  );
  const selectionRecordCount = await selectionRecords.count();
  if (!selectionRecordCount)
    throw new Error(
      "Soundscape Field did not expose records for the selection probe.",
    );
  for (let repetition = 1; repetition <= 5; repetition += 1) {
    const selectedRecord = selectionRecords.nth(
      Math.min(repetition - 1, selectionRecordCount - 1),
    );
    const recordId = await selectedRecord.getAttribute("data-sound-record");
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "soundscape",
      "record-selection",
      async () => {
        await activate(selectedRecord);
        await page.waitForFunction(
          (id) =>
            document
              .querySelector('[data-sound-record="' + id + '"]')
              ?.getAttribute("aria-pressed") === "true",
          recordId,
          { timeout: 5000 },
        );
      },
      { repetition, recordId },
    );
  }
  // Ten controlled add/remove samples finish at zero layers. Create an
  // independent source for the playback loop and the Chromium layer-add trace.
  await activate(page.locator('[data-sound-view="field"]'));
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-sound-view="field"]')
        ?.getAttribute("aria-pressed") === "true" &&
      Boolean(document.querySelector(".sound-record-strip")),
    null,
    { timeout: 5000 },
  );
  const playbackRecords = page.locator(
    ".sound-record-strip [data-sound-record]",
  );
  const playbackCount = await playbackRecords.count();
  if (playbackCount < 2)
    throw new Error(
      "Soundscape needs two archive records for isolated playback and trace fixtures.",
    );
  const playbackRecord = playbackRecords.last();
  const playbackRecordId =
    await playbackRecord.getAttribute("data-sound-record");
  await activate(playbackRecord);
  await activate(page.locator("[data-sound-add-layer]"));
  await page.waitForFunction(
    (id) =>
      Boolean(document.querySelector('[data-sound-layer-row="' + id + '"]')) &&
      document
        .querySelector('[data-sound-view="instrument"]')
        ?.getAttribute("aria-pressed") === "true",
    playbackRecordId,
    { timeout: 10000 },
  );
  await layerRows.waitFor({ state: "visible", timeout: 10000 });

  const instrumentAudit = await page.evaluate(() => {
    const visible = (element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    const selectors = [
      ".sound-layer-controls>button",
      ".sound-layer-controls select",
      ".sound-layer-controls input[type=range]",
      ".sound-layer-remove",
      ".sound-instrument-actions button",
    ];
    const targets = selectors.flatMap((selector) =>
      [...document.querySelectorAll(selector)]
        .filter(visible)
        .map((element) => ({
          selector,
          width: Math.round(element.getBoundingClientRect().width),
          height: Math.round(element.getBoundingClientRect().height),
        })),
    );
    return {
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
      targets,
    };
  });
  if (instrumentAudit.documentWidth > instrumentAudit.viewportWidth + 2)
    fail(spec.name + ": INSTRUMENT causes horizontal page overflow.");
  if (
    spec.mobile &&
    instrumentAudit.targets.some(
      (target) => target.height < 44 || target.width < 44,
    )
  ) {
    const undersized = instrumentAudit.targets.filter(
      (target) => target.height < 44 || target.width < 44,
    );
    fail(
      spec.name +
        ": INSTRUMENT has touch targets below 44px — " +
        JSON.stringify(undersized.slice(0, 8)),
    );
  }
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-sound-instrument.png"),
    fullPage: false,
    animations: "disabled",
  });

  await page.evaluate(() => window.JIHANKI_AUDIO?.toggleMute?.(false));
  soundPlaybackAudit = {
    attempted: true,
    started: false,
    attempts: [],
    startedCount: 0,
    error: null,
  };
  for (let repetition = 1; repetition <= 5; repetition += 1) {
    const layerPlayButton = page.locator("[data-sound-layer-play]").first();
    if (!(await layerPlayButton.count())) {
      soundPlaybackAudit.error =
        "No Soundscape layer playback control was rendered.";
      break;
    }
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "soundscape",
      "layer-playback-start",
      async () => {
        await activate(layerPlayButton);
        await page.waitForFunction(
          () => {
            const row = document.querySelector("[data-sound-layer-row]");
            const button = row?.querySelector("[data-sound-layer-play]");
            const bank = document.querySelector("[data-sound-audio-bank]");
            const audio = bank?.querySelector(
              "audio:not([data-sound-preview])",
            );
            return Boolean(
              button?.getAttribute("aria-pressed") === "true" ||
              (audio && !audio.paused),
            );
          },
          null,
          { timeout: 5000 },
        );
      },
      { repetition },
    );
    const started = await page.evaluate(() => {
      const bank = document.querySelector("[data-sound-audio-bank]");
      return Boolean(
        bank &&
        [...bank.querySelectorAll("audio:not([data-sound-preview])")].some(
          (audio) => !audio.paused,
        ),
      );
    });
    soundPlaybackAudit.attempts.push({ repetition, started });
    if (started) soundPlaybackAudit.startedCount += 1;
    soundPlaybackAudit.started = soundPlaybackAudit.started || started;

    if (repetition === 5 && started) {
      await measureModuleOperation(
        page,
        moduleOperationSamples,
        "soundscape",
        "layer-playback-sustain-5s",
        async () => page.waitForTimeout(5000),
        { targetDurationMs: 5000 },
      );
      soundPlaybackAudit.afterSustain = await page.evaluate(() => ({
        playingElements: [...document.querySelectorAll("audio,video")].filter(
          (media) => !media.paused,
        ).length,
        longTaskCount: window.__jihankiPerformanceTasks?.length || 0,
      }));
    }

    const stopButton = page.locator("[data-sound-layer-play]").first();
    if ((await stopButton.getAttribute("aria-pressed")) === "true") {
      await measureModuleOperation(
        page,
        moduleOperationSamples,
        "soundscape",
        "layer-playback-stop",
        async () => {
          await activate(stopButton);
          await page.waitForFunction(
            () =>
              document
                .querySelector("[data-sound-layer-play]")
                ?.getAttribute("aria-pressed") !== "true" &&
              [
                ...document.querySelectorAll(
                  "[data-sound-audio-bank] audio:not([data-sound-preview])",
                ),
              ].every((media) => media.paused),
            null,
            { timeout: 5000 },
          );
        },
        { repetition, afterSustain: repetition === 5 },
      );
    }
  }
  if (soundPlaybackAudit.startedCount !== 5) {
    soundPlaybackAudit.error =
      "Playback did not start in every repeat; inspect attempts and browser media state.";
  }
  moduleTraceCaptures.push(
    await captureChromiumPerformanceTrace(
      page,
      spec.name + "-soundscape-layer-add",
      async () => {
        await activate(page.locator('[data-sound-view="field"]'));
        await page.waitForFunction(
          () =>
            document
              .querySelector('[data-sound-view="field"]')
              ?.getAttribute("aria-pressed") === "true" &&
            Boolean(document.querySelector(".sound-record-strip")),
          null,
          { timeout: 5000 },
        );
        const recordButtons = page.locator(
          ".sound-record-strip [data-sound-record]",
        );
        if (!(await recordButtons.count()))
          throw new Error(
            "Soundscape Field did not expose its record strip for trace capture.",
          );
        const traceRecord = recordButtons.first();
        const traceRecordId =
          await traceRecord.getAttribute("data-sound-record");
        await activate(traceRecord);
        const traceProbeSetup = await installSoundscapeLayerAddProbe(
          page,
          traceRecordId,
        );
        await activate(page.locator("[data-sound-add-layer]"));
        await page.waitForFunction(
          (id) =>
            document.querySelectorAll("[data-sound-layer-row]").length >= 2 &&
            Boolean(
              document.querySelector('[data-sound-layer-row="' + id + '"]'),
            ) &&
            document
              .querySelector('[data-sound-view="instrument"]')
              ?.getAttribute("aria-pressed") === "true",
          traceRecordId,
          { timeout: 10000 },
        );
        await page.evaluate(() => {
          const probe = window.__jihankiSoundscapeLayerAddProbe;
          if (probe) probe.visibleAt = performance.now();
        });
        frameBoundaryTraceProbe = await finishSoundscapeLayerAddProbe(page);
        if (
          !traceProbeSetup.installed ||
          !frameBoundaryTraceProbe.timestampOrderValid
        )
          fail(
            spec.name +
              ": frame-boundary trace probe did not produce monotonic source/DOM marks.",
          );
      },
    ),
  );
  const soundViewSequence = [
    "trace",
    "instrument",
    "trace",
    "instrument",
    "trace",
  ];
  for (let index = 0; index < soundViewSequence.length; index += 1) {
    const view = soundViewSequence[index];
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "soundscape",
      "view-switch",
      async () => {
        await activate(page.locator('[data-sound-view="' + view + '"]'));
        await page.waitForFunction(
          (expected) =>
            document
              .querySelector('[data-sound-view="' + expected + '"]')
              ?.getAttribute("aria-pressed") === "true",
          view,
          { timeout: 5000 },
        );
      },
      { targetView: view, repetition: index + 1 },
    );
    performanceCheckpoints.push(
      await capturePerformanceCheckpoint(
        page,
        "soundscape:view-switch:" + view + ":" + (index + 1),
        "soundscape",
      ),
    );
  }
  moduleTraceCaptures.push(
    await captureChromiumPerformanceTrace(
      page,
      spec.name + "-soundscape-view-switch",
      async () => {
        await activate(page.locator('[data-sound-view="instrument"]'));
        await page.waitForFunction(
          () =>
            document
              .querySelector('[data-sound-view="instrument"]')
              ?.getAttribute("aria-pressed") === "true",
          null,
          { timeout: 5000 },
        );
      },
    ),
  );
  // Clear the playback and trace-capture sources before the persistence
  // fixture, so it starts empty and cannot collide with a loaded record.
  await activate(page.locator('[data-sound-view="instrument"]'));
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-sound-view="instrument"]')
        ?.getAttribute("aria-pressed") === "true",
    null,
    { timeout: 5000 },
  );
  while (await layerRows.count()) {
    const row = layerRows.first();
    const id = await row.getAttribute("data-sound-layer-row");
    const countBefore = await layerRows.count();
    await activate(page.locator('[data-sound-layer-remove="' + id + '"]'));
    await page.waitForFunction(
      (count) =>
        document.querySelectorAll("[data-sound-layer-row]").length === count,
      countBefore - 1,
      { timeout: 5000 },
    );
  }

  // Dedicated single-source fixture for local trace save/restore acceptance.
  await activate(page.locator('[data-sound-view="field"]'));
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-sound-view="field"]')
        ?.getAttribute("aria-pressed") === "true",
    null,
    { timeout: 5000 },
  );
  const traceRecord = page
    .locator(".sound-record-strip [data-sound-record]")
    .first();
  const traceSourceId = await traceRecord.getAttribute("data-sound-record");
  await activate(traceRecord);
  await activate(page.locator("[data-sound-add-layer]"));
  await page.waitForFunction(
    (id) =>
      Boolean(document.querySelector('[data-sound-layer-row="' + id + '"]')) &&
      document
        .querySelector('[data-sound-view="instrument"]')
        ?.getAttribute("aria-pressed") === "true",
    traceSourceId,
    { timeout: 10000 },
  );
  const traceLayer = page.locator(
    '[data-sound-layer-row="' + traceSourceId + '"]',
  );
  await activate(traceLayer.locator("[data-sound-layer-loop]"));
  await traceLayer.locator("[data-sound-layer-volume]").fill("61");
  await traceLayer.locator("[data-sound-layer-rate]").selectOption("1.25");
  // Capture Instrument controls before switching to Trace: the view renderer
  // replaces the Instrument row DOM, while the Soundscape state remains live.
  const beforeTraceSave = await page.evaluate((id) => {
    const root = document.querySelector("#artifact .sound-installation");
    const state = window.JIHANKI_SOUNDSCAPE?.getState?.(root);
    const row = document.querySelector('[data-sound-layer-row="' + id + '"]');
    return {
      layerIds: state?.layerIds || [],
      settings: row
        ? {
            id,
            loop:
              row
                .querySelector("[data-sound-layer-loop]")
                ?.getAttribute("aria-pressed") || "false",
            echo:
              row
                .querySelector("[data-sound-layer-echo]")
                ?.getAttribute("aria-pressed") || "false",
            reversed:
              row
                .querySelector("[data-sound-layer-reverse]")
                ?.getAttribute("aria-pressed") || "false",
            rate: row.querySelector("[data-sound-layer-rate]")?.value || null,
            volume:
              row.querySelector("[data-sound-layer-volume]")?.value || null,
            pan: row.querySelector("[data-sound-layer-pan]")?.value || null,
          }
        : null,
    };
  }, traceSourceId);
  if (
    beforeTraceSave.layerIds.length !== 1 ||
    beforeTraceSave.layerIds[0] !== traceSourceId ||
    !beforeTraceSave.settings
  )
    fail(spec.name + ": trace round-trip precondition failed.");

  await activate(page.locator('[data-sound-view="trace"]'));
  await page.locator("[data-sound-trace-form]").waitFor({
    state: "visible",
    timeout: 5000,
  });
  const traceName = "M44.7 lifecycle " + spec.name;
  await page
    .locator("[data-sound-trace-form] input[name='name']")
    .fill(traceName);
  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "soundscape",
    "trace-preserve",
    async () => {
      await page
        .locator("[data-sound-trace-form] button[type='submit']")
        .click();
      await page.waitForFunction(
        (name) =>
          [...document.querySelectorAll(".sound-saved-trace")].some((card) =>
            card.innerText.includes(name),
          ),
        traceName,
        { timeout: 5000 },
      );
    },
    { layerCount: 1 },
  );
  const savedTrace = await page.evaluate((name) => {
    const traces = JSON.parse(
      localStorage.getItem("jihanki.acoustic-field.traces.v1") || "[]",
    );
    return traces.find((item) => item.name === name) || null;
  }, traceName);
  if (
    !savedTrace ||
    savedTrace.sources.length !== 1 ||
    savedTrace.sources[0].id !== traceSourceId
  )
    fail(spec.name + ": saved trace did not retain the source identity.");

  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "soundscape",
    "trace-restore",
    async () => {
      await activate(
        page.locator('[data-sound-trace-restore="' + savedTrace.id + '"]'),
      );
      await page.waitForFunction(
        (ids) => {
          const root = document.querySelector("#artifact .sound-installation");
          const state = window.JIHANKI_SOUNDSCAPE?.getState?.(root);
          return (
            state?.view === "instrument" &&
            JSON.stringify(state.layerIds) === JSON.stringify(ids)
          );
        },
        savedTrace.sources.map((source) => source.id),
        { timeout: 10000 },
      );
    },
    { layerCount: savedTrace.sources.length },
  );
  const afterTraceRestore = await page.evaluate(() => {
    const root = document.querySelector("#artifact .sound-installation");
    const state = window.JIHANKI_SOUNDSCAPE?.getState?.(root);
    const bank = document.querySelector("[data-sound-audio-bank]");
    const mediaCount = bank
      ? [...bank.querySelectorAll("audio")].filter(
          (media) => !media.hasAttribute("data-sound-preview"),
        ).length
      : 0;
    const row = document.querySelector("[data-sound-layer-row]");
    return {
      layerIds: state?.layerIds || [],
      mediaCount,
      settings: row
        ? {
            id: row.getAttribute("data-sound-layer-row"),
            loop:
              row
                .querySelector("[data-sound-layer-loop]")
                ?.getAttribute("aria-pressed") || "false",
            echo:
              row
                .querySelector("[data-sound-layer-echo]")
                ?.getAttribute("aria-pressed") || "false",
            reversed:
              row
                .querySelector("[data-sound-layer-reverse]")
                ?.getAttribute("aria-pressed") || "false",
            rate: row.querySelector("[data-sound-layer-rate]")?.value || null,
            volume:
              row.querySelector("[data-sound-layer-volume]")?.value || null,
            pan: row.querySelector("[data-sound-layer-pan]")?.value || null,
          }
        : null,
    };
  });
  const restoredSource = savedTrace.sources[0];
  const expectedSettings = restoredSource
    ? {
        id: restoredSource.id,
        loop: String(Boolean(restoredSource.loop)),
        echo: String(Boolean(restoredSource.echo)),
        reversed: String(Boolean(restoredSource.reversed)),
        rate: String(restoredSource.speed ?? 1),
        volume: String(Math.round((restoredSource.volume ?? 0.72) * 100)),
        pan: String(Math.round((restoredSource.pan ?? 0) * 100)),
      }
    : null;
  const traceRestored =
    JSON.stringify(afterTraceRestore.layerIds) ===
      JSON.stringify(savedTrace.sources.map((source) => source.id)) &&
    afterTraceRestore.mediaCount === savedTrace.sources.length &&
    JSON.stringify(afterTraceRestore.settings) ===
      JSON.stringify(expectedSettings);
  if (!traceRestored)
    fail(spec.name + ": trace restore source/settings parity failed.");
  const traceRestoreAudit = {
    attempted: true,
    restored: traceRestored,
    sourceIds: afterTraceRestore.layerIds,
    expectedSettings,
    actualSettings: afterTraceRestore.settings,
  };
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-sound-trace.png"),
    fullPage: false,
    animations: "disabled",
  });

  const layerDisposeAudit = {
    attempted: true,
    disposed: false,
    remainingLayerIds: [],
    remainingLayerMedia: null,
    playingMedia: null,
  };
  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "soundscape",
    "layer-dispose",
    async () => {
      await page.evaluate(() => {
        const root = document.querySelector("#artifact .sound-installation");
        window.JIHANKI_SOUNDSCAPE?.dispose?.(root);
      });
      await page.waitForFunction(
        () => {
          const root = document.querySelector("#artifact .sound-installation");
          const state = window.JIHANKI_SOUNDSCAPE?.getState?.(root);
          const bank = document.querySelector("[data-sound-audio-bank]");
          const media = bank
            ? [...bank.querySelectorAll("audio")].filter(
                (item) => !item.hasAttribute("data-sound-preview"),
              )
            : [];
          return (
            state?.layerIds?.length === 0 &&
            media.length === 0 &&
            ![...document.querySelectorAll("audio,video")].some(
              (item) => !item.paused,
            )
          );
        },
        null,
        { timeout: 5000 },
      );
    },
    {
      layerCount: savedTrace.sources.length,
      via: "JIHANKI_SOUNDSCAPE.dispose",
    },
  );
  Object.assign(
    layerDisposeAudit,
    await page.evaluate(() => {
      const root = document.querySelector("#artifact .sound-installation");
      const state = window.JIHANKI_SOUNDSCAPE?.getState?.(root);
      const bank = document.querySelector("[data-sound-audio-bank]");
      const media = bank
        ? [...bank.querySelectorAll("audio")].filter(
            (item) => !item.hasAttribute("data-sound-preview"),
          )
        : [];
      const playingMedia = [...document.querySelectorAll("audio,video")].filter(
        (item) => !item.paused,
      ).length;
      return {
        disposed:
          state?.layerIds?.length === 0 &&
          media.length === 0 &&
          playingMedia === 0,
        remainingLayerIds: state?.layerIds || [],
        remainingLayerMedia: media.length,
        playingMedia,
      };
    }),
  );
  if (!layerDisposeAudit.disposed)
    fail(spec.name + ": dispose retained Soundscape media or active playback.");
  soundPlaybackAudit.traceRestore = traceRestoreAudit;
  soundPlaybackAudit.layerDispose = layerDisposeAudit;
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () => !document.getElementById("artifact")?.classList.contains("open"),
    null,
    { timeout: 5000 },
  );

  // Exercise the actual photo slot and the physical HOME control.
  await activate(page.locator("#photo"));
  await page.waitForFunction(
    () => window.JIHANKI_MACHINE?.getState?.().activeCategory === "photo",
    null,
    { timeout: 5000 },
  );
  const categoryText = await page.locator("#screen-content").innerText();
  if (!/PHOTO/i.test(categoryText))
    fail(spec.name + ": PHOTO slot did not update the CRT content.");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-cabinet-photo-category.png"),
    fullPage: true,
    animations: "disabled",
  });
  // Check the responsive reading window against a record with both related image
  // cards and a Location Index. The preview must not intrude into its copy.
  const locationRecord = page.locator('[data-archive-id="photo-06"]');
  await locationRecord.waitFor({ state: "visible", timeout: 10000 });
  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "machine",
    "archive-record-open",
    async () => {
      await activate(locationRecord);
      await page.locator("#artifact-content .artifact-title").waitFor({
        state: "visible",
        timeout: 10000,
      });
    },
    { recordId: "photo-06", repetition: 1 },
  );
  await page.locator("#artifact-content .artifact-title").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await page
    .locator("#artifact-content .artifact-relations .relation-card")
    .first()
    .waitFor({
      state: "visible",
      timeout: 10000,
    });
  await page
    .locator("#artifact-content .artifact-locations .location-link")
    .first()
    .waitFor({
      state: "visible",
      timeout: 10000,
    });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "machine:archive-record-related-media",
      "machine",
    ),
  );
  for (let repeat = 1; repeat < 5; repeat += 1) {
    await activate(page.locator("#artifact-close"));
    await page.waitForFunction(
      () => !document.getElementById("artifact")?.classList.contains("open"),
      null,
      { timeout: 5000 },
    );
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "machine",
      "archive-record-open",
      async () => {
        await activate(locationRecord);
        await page.locator("#artifact-content .artifact-title").waitFor({
          state: "visible",
          timeout: 10000,
        });
      },
      { recordId: "photo-06", repetition: repeat + 1 },
    );
  }
  moduleTraceCaptures.push(
    await captureChromiumPerformanceTrace(
      page,
      spec.name + "-machine-archive-record",
      async () => {
        await activate(page.locator("#artifact-close"));
        await page.waitForFunction(
          () =>
            !document.getElementById("artifact")?.classList.contains("open"),
          null,
          { timeout: 5000 },
        );
        await activate(locationRecord);
        await page.locator("#artifact-content .artifact-title").waitFor({
          state: "visible",
          timeout: 10000,
        });
      },
    ),
  );
  if (!spec.mobile) {
    const responsiveRelationMetrics = await page.evaluate(() => {
      const cards = [
        ...document.querySelectorAll(
          "#artifact-content .artifact-relations .relation-card:not(.relation-card--text-only)",
        ),
      ];
      const geometry = cards
        .map((card) => {
          const preview = card.querySelector(".relation-card-preview");
          const copy = card.querySelector(".relation-copy");
          if (!preview || !copy) return null;
          const image = preview.getBoundingClientRect();
          const text = copy.getBoundingClientRect();
          return {
            gap: Math.round((text.left - image.right) * 100) / 100,
            previewWidth: Math.round(image.width * 100) / 100,
          };
        })
        .filter(Boolean);
      const locationButtons = [
        ...document.querySelectorAll(
          "#artifact-content .artifact-locations .location-link",
        ),
      ];
      return {
        imageCards: geometry.length,
        geometry,
        locationCount: locationButtons.length,
        locationFontSize: locationButtons.length
          ? parseFloat(getComputedStyle(locationButtons[0]).fontSize)
          : 0,
        locationMinHeight: locationButtons.length
          ? Math.min(
              ...locationButtons.map(
                (button) => button.getBoundingClientRect().height,
              ),
            )
          : 0,
      };
    });
    if (!responsiveRelationMetrics.imageCards)
      fail(
        spec.name +
          ": responsive relation layout did not expose image-backed relation cards.",
      );
    if (responsiveRelationMetrics.geometry.some((item) => item.gap < 6))
      fail(
        spec.name +
          ": relation-copy overlaps or crowds its thumbnail in the default responsive layout.",
      );
    if (
      !responsiveRelationMetrics.locationCount ||
      responsiveRelationMetrics.locationFontSize < 11 ||
      responsiveRelationMetrics.locationMinHeight < 40
    )
      fail(spec.name + ": default LOCATION INDEX controls remain too small.");
    await page.screenshot({
      path: resolve(
        outputDir,
        spec.name + "-artifact-responsive-relations.png",
      ),
      fullPage: true,
      animations: "disabled",
    });
    wideRelationAudit = {
      tested: true,
      mode: "default-responsive",
      ...responsiveRelationMetrics,
    };
  }
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () => !document.getElementById("artifact")?.classList.contains("open"),
    null,
    { timeout: 5000 },
  );
  if (spec.mobile) {
    wideRelationAudit = { tested: false, reason: "mobile responsive layout" };
  }

  // M16-A03: open the actual Memory Weave portal source from ordinary PHOTO,
  // before following any game-entry affordance or entering the game engine.
  const standalonePortal = page.locator('[data-archive-id="photo-251"]');
  await standalonePortal.waitFor({ state: "visible", timeout: 10000 });
  await activate(standalonePortal);
  await page.locator("#artifact.open .artifact-title").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await page.waitForFunction(
    () => {
      const image = document.querySelector(
        "#artifact-content #artifact-body .artifact-photo img",
      );
      return Boolean(image && image.complete && image.naturalWidth > 0);
    },
    null,
    { timeout: 10000 },
  );
  await page.locator("#artifact-content .artifact-caption").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const standalonePortalAudit = await page.evaluate(() => {
    const state = window.JIHANKI_MACHINE?.getState?.();
    const title =
      document
        .querySelector("#artifact-content .artifact-title")
        ?.textContent?.trim() || "";
    const metadata =
      document
        .querySelector("#artifact-content .artifact-meta")
        ?.textContent?.trim() || "";
    const caption =
      document
        .querySelector("#artifact-content #artifact-body .artifact-caption")
        ?.textContent?.trim() || "";
    const image = document.querySelector(
      "#artifact-content #artifact-body .artifact-photo img",
    );
    const locations = [
      ...document.querySelectorAll(
        "#artifact-content .artifact-locations .location-link",
      ),
    ].map((node) => node.textContent.trim());
    const relationTitles = [
      ...document.querySelectorAll(
        "#artifact-content .artifact-relations .relation-card",
      ),
    ].map((node) => node.innerText.trim());
    return {
      currentView: state?.currentView || null,
      activeCategory: state?.activeCategory || null,
      gameSceneVisible: Boolean(
        document.querySelector("#screen-content .crt-game-scene"),
      ),
      title,
      metadata,
      caption,
      imageSource: image?.getAttribute("src") || "",
      imageLoaded: Boolean(image?.complete && image.naturalWidth > 0),
      locations,
      relationTitles,
    };
  });
  if (
    standalonePortalAudit.currentView === "game" ||
    standalonePortalAudit.activeCategory !== "photo" ||
    standalonePortalAudit.gameSceneVisible ||
    standalonePortalAudit.title !== "Uno-Misaki Tunnel — named portal" ||
    !standalonePortalAudit.metadata.includes("2026-08-03T20:15") ||
    !standalonePortalAudit.metadata.toLowerCase().includes("photo") ||
    !standalonePortalAudit.caption.includes(
      "The portal sign names 宇の岬トンネル",
    ) ||
    !standalonePortalAudit.caption.includes("3 August 2026 at 20:15") ||
    !standalonePortalAudit.caption.includes("a later capture") ||
    !standalonePortalAudit.caption.includes("It is not Niikura Tunnel") ||
    !standalonePortalAudit.imageLoaded ||
    !standalonePortalAudit.imageSource.endsWith("3.8.26.20.15-3.jpg") ||
    !standalonePortalAudit.locations.includes("Uno-Misaki Tunnel") ||
    !standalonePortalAudit.relationTitles.some((value) =>
      /photo-206|illuminated interior/i.test(value),
    )
  ) {
    fail(
      spec.name +
        ": standalone PHOTO source encounter was incomplete or relied on game state. " +
        JSON.stringify(standalonePortalAudit),
    );
  }
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-m16-standalone-portal-record.png"),
    fullPage: true,
    animations: "disabled",
  });
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () =>
      !document.getElementById("artifact")?.classList.contains("open") &&
      window.JIHANKI_MACHINE?.getState?.().activeCategory === "photo",
    null,
    { timeout: 5000 },
  );
  const standaloneReturn = await page.evaluate(() => ({
    focusRestored:
      document.activeElement?.matches('[data-archive-id="photo-251"]') || false,
    gameSceneVisible: Boolean(
      document.querySelector("#screen-content .crt-game-scene"),
    ),
    activeCategory: window.JIHANKI_MACHINE?.getState?.().activeCategory || null,
  }));
  if (
    !standaloneReturn.focusRestored ||
    standaloneReturn.gameSceneVisible ||
    standaloneReturn.activeCategory !== "photo"
  ) {
    fail(
      spec.name +
        ": closing the standalone portal reader did not return to the PHOTO list without game state. " +
        JSON.stringify(standaloneReturn),
    );
  }

  // M16-A08: use the actual JIHANKI HOME sound control to enter quiet mode.
  // Keep the same archive/game route operational while ambient and SFX are muted.
  await activate(page.locator("#home-button"));
  await page.locator("#screen-content .home-boot").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const homeAudioToggle = page.locator(
    '#screen-content button[data-home-action="audio"]',
  );
  await homeAudioToggle.waitFor({ state: "visible", timeout: 10000 });
  await activate(homeAudioToggle);
  const homeMuteControl = await page.evaluate(() => {
    const control = document.querySelector(
      '#screen-content button[data-home-action="audio"]',
    );
    return {
      muted: window.JIHANKI_AUDIO?.isMuted?.() === true,
      controlMuted: control?.dataset.muted === "true",
      pressed: control?.getAttribute("aria-pressed"),
      preference: localStorage.getItem("jihanki.audio.muted.v1"),
    };
  });
  if (
    !homeMuteControl.muted ||
    !homeMuteControl.controlMuted ||
    homeMuteControl.pressed !== "false" ||
    homeMuteControl.preference !== "1"
  )
    fail(
      spec.name +
        ": the ordinary HOME sound control did not establish authoritative quiet mode. " +
        JSON.stringify(homeMuteControl),
    );
  quietModeAcceptance.enabledViaHomeControl = true;
  quietModeAcceptance.mutedBeforeGameEntry =
    (await assertQuietMode("ordinary archive before game entry")).muted;

  // HOME returned to the ordinary cabinet; continue through its existing PHOTO slot.
  await activate(page.locator("#photo"));
  await page.waitForFunction(
    () => window.JIHANKI_MACHINE?.getState?.().activeCategory === "photo",
    null,
    { timeout: 5000 },
  );

  // Enter the game from the canonical PHOTO record; the cabinet remains the page.
  const cabinetUrl = page.url();
  const photoRecord = page.locator('[data-archive-id="photo-02"]');
  await photoRecord.waitFor({ state: "visible", timeout: 10000 });
  await activate(photoRecord);
  const traceEntryPanel = page.locator(
    '#artifact-content .trace-navigation-panel[data-trace-navigation="entry"]',
  );
  await traceEntryPanel.waitFor({ state: "visible", timeout: 10000 });
  const traceEntryContent = await traceEntryPanel.innerText();
  if (
    !/RETURN CHANNEL/i.test(traceEntryContent) ||
    !/fictional/i.test(traceEntryContent) ||
    !/photo-02/i.test(traceEntryContent)
  )
    fail(
      spec.name +
        ": the photo-02 trace entry must explain its fictional context and canonical source.",
    );
  const traceEntryPlacement = await traceEntryPanel.evaluate((panel) => ({
    previousClass: panel.previousElementSibling?.className || "",
    mediaBeforePanel: Boolean(
      panel.parentElement?.querySelector("#artifact-body") &&
      panel.parentElement
        .querySelector("#artifact-body")
        .compareDocumentPosition(panel) & Node.DOCUMENT_POSITION_FOLLOWING,
    ),
  }));
  if (
    traceEntryPlacement.previousClass !== "artifact-meta" ||
    traceEntryPlacement.mediaBeforePanel
  )
    fail(
      spec.name +
        ": Return Trace must appear immediately below source metadata and before the archive media body.",
    );
  if (
    (await page
      .locator("#artifact-content .artifact-actions [data-game-trace-action]")
      .count()) !== 0
  )
    fail(
      spec.name +
        ": the contextual trace entry must not be mixed into generic archive actions.",
    );
  const traceAction = traceEntryPanel.locator(
    '[data-game-trace-action="follow"]',
  );
  await traceAction.waitFor({ state: "visible", timeout: 10000 });
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-return-trace-entry.png"),
    fullPage: true,
    animations: "disabled",
  });
  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "cabinet-host",
    "yard-entry",
    async () => {
      await activate(traceAction);
      await page.locator("#screen-content .crt-game").waitFor({
        state: "visible",
        timeout: 10000,
      });
      await page.waitForFunction(
        () => window.JIHANKI_MACHINE?.getState?.().currentView === "game",
        null,
        { timeout: 10000 },
      );
    },
    { sourceRecordId: "photo-02" },
  );
  await page.locator("#screen-content .crt-game").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await page.waitForFunction(
    () => window.JIHANKI_MACHINE?.getState?.().currentView === "game",
    null,
    { timeout: 10000 },
  );

  const yard = await page.evaluate(() => {
    const bank = document.getElementById("game-action-buttons");
    const buttons = [
      ...(bank?.querySelectorAll("button[data-game-control]") || []),
    ];
    return {
      path: location.pathname,
      currentView: window.JIHANKI_MACHINE?.getState?.().currentView || null,
      screenText: document.getElementById("screen-content")?.innerText || "",
      bankHidden: Boolean(bank?.hidden),
      bankAriaHidden: bank?.getAttribute("aria-hidden"),
      bankRole: bank?.getAttribute("role"),
      bankLabel: bank?.getAttribute("aria-label"),
      buttonCount: buttons.length,
      enabledButtons: buttons.filter((button) => !button.disabled).length,
      compareEnabled: Boolean(buttons[3] && !buttons[3].disabled),
      compareName: (() => {
        const id = buttons[3]?.getAttribute("aria-labelledby");
        return id ? document.getElementById(id)?.textContent?.trim() || "" : "";
      })(),
      compareDescription: (() => {
        const id = buttons[3]?.getAttribute("aria-describedby");
        return id ? document.getElementById(id)?.textContent?.trim() || "" : "";
      })(),
      returnDisabled: Boolean(buttons[7]?.disabled),
      missingNames: buttons
        .filter((button) => !button.getAttribute("aria-labelledby")?.trim())
        .map((button) => button.id),
    };
  });
  if (
    page.url() !== cabinetUrl ||
    yard.path !== new URL(cabinetUrl).pathname
  )
    fail(
      spec.name +
        ": game entry navigated away from the original JIHANKI cabinet.",
    );
  if (
    yard.currentView !== "game" ||
    !/CABINET YARD/i.test(yard.screenText)
  )
    fail(
      spec.name +
        ": canonical PHOTO did not open the Cabinet Yard in the CRT.",
    );
  if (yard.bankHidden || yard.bankAriaHidden !== "false")
    fail(
      spec.name +
        ": the game-action bank did not become visible to assistive technology.",
    );
  if (
    yard.bankRole !== "group" ||
    yard.bankLabel !== "Cabinet game actions"
  )
    fail(spec.name + ": the action bank lost its accessible group semantics.");
  if (
    yard.buttonCount !== 8 ||
    yard.enabledButtons !== 7 ||
    !yard.compareEnabled ||
    !yard.returnDisabled
  )
    fail(
      spec.name +
        ": Yard must expose seven enabled verbs and keep entry-scene RETURN disabled.",
    );
  if (
    !/^COMPARE$/i.test(yard.compareName) ||
    !/Compare the relevant objects or archive records/i.test(
      yard.compareDescription,
    )
  )
    fail(
      spec.name +
        ": Yard button 4 must expose the visible COMPARE name and its accessible description.",
    );
  if (yard.missingNames.length)
    fail(
      spec.name +
        ": action controls are missing accessible names: " +
        yard.missingNames.join(", "),
    );

  const creditHeaderAudit = await page.evaluate(() => {
    const title = document.querySelector(
      "#screen-content .crt-game-header > span:first-child",
    );
    const credit = document.getElementById("credit-display");
    if (!title || !credit) return { overlaps: false, available: false };
    const a = title.getBoundingClientRect();
    const b = credit.getBoundingClientRect();
    return {
      available: true,
      overlaps:
        a.right > b.left &&
        a.left < b.right &&
        a.bottom > b.top &&
        a.top < b.bottom,
    };
  });
  if (creditHeaderAudit.available && creditHeaderAudit.overlaps)
    fail(
      spec.name +
        ": the game header overlaps the independent machine credit display.",
    );

  const captionAudit = await page.evaluate(() => {
    const captions = [
      ...document.querySelectorAll("#game-action-buttons .game-action-caption"),
    ];
    const controls = [
      ...document.querySelectorAll("#game-action-buttons .game-action-button"),
    ];
    const slots = [...document.querySelectorAll("#products .product")];
    return {
      count: captions.length,
      labels: captions.map((node) => node.textContent.trim()),
      heights: captions.map((node) => node.getBoundingClientRect().height),
      fontSizes: captions.map((node) =>
        parseFloat(getComputedStyle(node).fontSize),
      ),
      controlGaps: captions.map((node, index) => {
        const caption = node.getBoundingClientRect();
        const control = controls[index]?.getBoundingClientRect();
        return control ? control.top - caption.bottom : -1;
      }),
      slotCenterOffsets: captions.map((node, index) => {
        const caption = node.getBoundingClientRect();
        const slot = slots[index]?.getBoundingClientRect();
        return slot
          ? Math.abs(
              (caption.left + caption.right) / 2 - (slot.left + slot.right) / 2,
            )
          : Infinity;
      }),
      slotBottomGaps: captions.map((node, index) => {
        const caption = node.getBoundingClientRect();
        const slot = slots[index]?.getBoundingClientRect();
        return slot ? slot.bottom - caption.bottom : -1;
      }),
    };
  });
  if (
    captionAudit.count !== 8 ||
    captionAudit.labels.some((label) => !label) ||
    captionAudit.heights.some((height) => height < 9) ||
    captionAudit.controlGaps.some((gap) => gap < 4 || gap > 36) ||
    captionAudit.slotCenterOffsets.some((offset) => offset > 2) ||
    captionAudit.slotBottomGaps.some((gap) => gap < 2 || gap > 28)
  )
    fail(
      spec.name +
        ": the eight cabinet captions must sit inside and centre on their own archive bays, above the round controls. " +
        JSON.stringify({
          slotCenterOffsets: captionAudit.slotCenterOffsets,
          slotBottomGaps: captionAudit.slotBottomGaps,
          controlGaps: captionAudit.controlGaps,
        }),
    );
  const yardMetrics = await inspectOverflow(
    page,
    spec.name + " Cabinet Yard",
  );
  const yardAxe = await scanAxe(page, spec.name + " Cabinet Yard");
  const reducedMotion = await page.evaluate(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const control = document.querySelector(".game-action-button");
    const duration = control
      ? getComputedStyle(control).transitionDuration
      : "";
    return { preference, actionButtonTransitionDuration: duration };
  });
  if (!reducedMotion.preference)
    fail(
      spec.name +
        ": browser context did not honour prefers-reduced-motion: reduce.",
    );
  if (
    reducedMotion.actionButtonTransitionDuration &&
    reducedMotion.actionButtonTransitionDuration
      .split(",")
      .some((value) => Number.parseFloat(value) > 0.001)
  )
    fail(
      spec.name +
        ": game-action controls retain a transition longer than 1 ms under reduced motion.",
    );

  const visibleHotspotSelector = "#products .product[data-game-hotspot]";
  const visibleHotspotOrder = await page
    .locator(visibleHotspotSelector)
    .evaluateAll((buttons) =>
      buttons
        .filter(
          (button) =>
            !button.disabled &&
            button.getAttribute("aria-hidden") !== "true" &&
            button.getClientRects().length > 0 &&
            getComputedStyle(button).visibility !== "hidden",
        )
        .map((button) => button.getAttribute("data-game-hotspot")),
    );
  const arrowHotspotNavigation = {
    tested: visibleHotspotOrder.length >= 2,
    order: visibleHotspotOrder,
    rightFocus: null,
    leftFocus: null,
    leftWrapFocus: null,
    rightWrapFocus: null,
  };
  if (visibleHotspotOrder.length < 2) {
    fail(
      spec.name +
        ": Physical B1–B8 trace rail does not expose at least two visible, enabled slots for arrow navigation.",
    );
  } else {
    const hotspotById = (id) =>
      page.locator(
        visibleHotspotSelector +
          '[data-game-hotspot="' +
          id.replaceAll('"', '\\"') +
          '"]',
      );
    await hotspotById(visibleHotspotOrder[0]).focus();
    await page.keyboard.press("ArrowRight");
    arrowHotspotNavigation.rightFocus = await page.evaluate(
      () => document.activeElement?.getAttribute("data-game-hotspot") || null,
    );
    if (arrowHotspotNavigation.rightFocus !== visibleHotspotOrder[1])
      fail(
        spec.name +
          ": ArrowRight did not move focus to the next physical trace bay.",
      );

    await page.keyboard.press("ArrowLeft");
    arrowHotspotNavigation.leftFocus = await page.evaluate(
      () => document.activeElement?.getAttribute("data-game-hotspot") || null,
    );
    if (arrowHotspotNavigation.leftFocus !== visibleHotspotOrder[0])
      fail(
        spec.name +
          ": ArrowLeft did not return focus to the previous physical trace bay.",
      );

    await page.keyboard.press("ArrowLeft");
    arrowHotspotNavigation.leftWrapFocus = await page.evaluate(
      () => document.activeElement?.getAttribute("data-game-hotspot") || null,
    );
    if (
      arrowHotspotNavigation.leftWrapFocus !==
      visibleHotspotOrder[visibleHotspotOrder.length - 1]
    )
      fail(
        spec.name +
          ": ArrowLeft on the first physical trace bay did not wrap to the last bay.",
      );

    await page.keyboard.press("ArrowRight");
    arrowHotspotNavigation.rightWrapFocus = await page.evaluate(
      () => document.activeElement?.getAttribute("data-game-hotspot") || null,
    );
    if (arrowHotspotNavigation.rightWrapFocus !== visibleHotspotOrder[0])
      fail(
        spec.name +
          ": ArrowRight on the last physical trace bay did not wrap to the first bay.",
      );
  }

  const actionBankTargets = await page
    .locator("#game-action-buttons button[data-game-control]")
    .evaluateAll((buttons) =>
      buttons.map((button) => {
        const rect = button.getBoundingClientRect();
        return {
          id: button.id,
          width: Number(rect.width.toFixed(2)),
          height: Number(rect.height.toFixed(2)),
        };
      }),
    );
  for (const target of actionBankTargets) {
    if (target.width < 24 || target.height < 24)
      fail(
        spec.name +
          ": " +
          target.id +
          " touch/focus target is below 24 CSS px (" +
          target.width +
          "×" +
          target.height +
          ").",
      );
  }

  let actionBankKeyboard = { tested: false, reason: "mobile/touch viewport" };
  if (!spec.mobile) {
    const firstAction = page.locator("#game-action-1");
    await firstAction.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    const tabSequence = [];
    const expectedControlNumbers = [1, 2, 3, 4, 5, 6, 7];
    for (let index = 0; index < expectedControlNumbers.length; index += 1) {
      if (index > 0) await page.keyboard.press("Tab");
      const focused = await page.evaluate(() => ({
        id: document.activeElement?.id || "",
        visible: Boolean(document.activeElement?.getClientRects().length),
        focusVisible: Boolean(
          document.activeElement?.matches(":focus-visible"),
        ),
        outlineStyle: getComputedStyle(document.activeElement).outlineStyle,
        outlineWidth: getComputedStyle(document.activeElement).outlineWidth,
      }));
      tabSequence.push(focused);
      const expectedId = "game-action-" + expectedControlNumbers[index];
      if (focused.id !== expectedId)
        fail(
          spec.name +
            ": game-action Tab order expected " +
            expectedId +
            " but focused " +
            (focused.id || "(no id)") +
            ".",
        );
      if (!focused.visible)
        fail(
          spec.name +
            ": " +
            expectedId +
            " is not visibly rendered when focused.",
        );
      if (
        !focused.focusVisible ||
        focused.outlineStyle === "none" ||
        focused.outlineWidth === "0px"
      )
        fail(
          spec.name +
            ": " +
            expectedId +
            " has no visible keyboard focus indicator.",
        );
    }
    const compareAction = await page
      .locator("#game-action-4")
      .evaluate((button) => {
        const labelledBy = button.getAttribute("aria-labelledby");
        const describedBy = button.getAttribute("aria-describedby");
        return {
          disabled: button.disabled,
          accessibleName: labelledBy
            ? document.getElementById(labelledBy)?.textContent?.trim() || ""
            : "",
          accessibleDescription: describedBy
            ? document.getElementById(describedBy)?.textContent?.trim() || ""
            : "",
        };
      });
    const returnAction = await page
      .locator("#game-action-8")
      .evaluate((button) => ({ disabled: button.disabled }));
    if (
      compareAction.disabled ||
      !/^COMPARE$/i.test(compareAction.accessibleName) ||
      !/Compare the relevant objects or archive records/i.test(
        compareAction.accessibleDescription,
      ) ||
      !returnAction.disabled
    )
      fail(
        spec.name +
          ": Yard must expose COMPARE and keep RETURN disabled at entry.",
      );
    actionBankKeyboard = {
      tested: true,
      tabSequence,
      enabledCompare: true,
      returnDisabledAtEntry: true,
    };
  }

  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-yard.png"),
    fullPage: true,
    animations: "disabled",
  });

  const yardActionCoverage = [];
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "cabinet-host:yard-enter",
      "cabinet-host",
    ),
  );

  // B1–B8 host the scene-specific trace actions. B1 opens PHOTO-02;
  // the modal reader uses its explicit BACK TO TRACE action before the CRT resumes.
  await page.locator("#video[data-game-hotspot='photo-two']").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const firstTraceAction = await page
    .locator("#video .product-label")
    .innerText();
  if (firstTraceAction !== "PHOTO-02")
    fail(spec.name + ": B1 must use the concise PHOTO-02 trace label.");

  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "cabinet-host",
    "panel-open",
    async () => {
      await activate(page.locator("#video"));
      await page
        .locator("#artifact.open")
        .waitFor({ state: "visible", timeout: 10000 });
    },
    { panel: "archive-source-reader" },
  );
  const temporaryRecordReturnPanel = page.locator(
    '#artifact-content .trace-navigation-panel[data-trace-navigation="archive-return"]',
  );
  await temporaryRecordReturnPanel.waitFor({
    state: "visible",
    timeout: 10000,
  });
  const openRecordText = await page.locator("#artifact-content").innerText();
  if (!/A single machine under shelter/i.test(openRecordText))
    fail(
      spec.name + ": B1 did not open the canonical PHOTO-02 archive record.",
    );

  const coveredTraceActions = await page
    .locator("#products .product")
    .evaluateAll((buttons) =>
      buttons.map((button) => ({
        label: button.querySelector(".product-label")?.textContent.trim() || "",
        action: button.dataset.gameHotspot || "",
      })),
    );
  if (
    coveredTraceActions.length !== 8 ||
    coveredTraceActions[0].action !== "photo-two" ||
    coveredTraceActions[1].action !== "yard-hum"
  )
    fail(
      spec.name +
        ": the trace bay mapping must remain attached to the saved scene while the archive reader is open.",
    );
  if (
    !(await page
      .locator("#game-action-buttons")
      .evaluate((bank) => bank.hidden))
  )
    fail(
      spec.name +
        ": the fixed round-action bank must yield while the canonical record reader is open.",
    );

  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "cabinet-host",
    "panel-close-return-to-trace",
    async () => {
      await activate(
        temporaryRecordReturnPanel.locator('[data-game-trace-action="back"]'),
      );
      await page
        .locator("#artifact.open")
        .waitFor({ state: "hidden", timeout: 10000 });
    },
    { panel: "archive-source-reader" },
  );
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  const restoredTraceSlots = await page
    .locator("#products .product")
    .evaluateAll((buttons) =>
      buttons.map((button) => ({
        label: button.querySelector(".product-label")?.textContent.trim() || "",
        action: button.dataset.gameHotspot || "",
      })),
    );
  if (
    restoredTraceSlots.length !== 8 ||
    restoredTraceSlots[0].action !== "photo-two" ||
    restoredTraceSlots[1].action !== "yard-hum" ||
    restoredTraceSlots[0].label !== "PHOTO-02" ||
    restoredTraceSlots[1].label !== "IDLE SIGNAL" ||
    restoredTraceSlots[2].label !== "↪" ||
    restoredTraceSlots[3].label !== "⛓"
  )
    fail(
      spec.name + ": BACK TO TRACE must restore B1–B8 in the same scene order.",
    );

  if (
    await page.locator("#game-action-buttons").evaluate((bank) => bank.hidden)
  )
    fail(
      spec.name +
        ": the fixed round-action bank did not return with the scene.",
    );
  yardActionCoverage.push("B1 / PHOTO-02 / BACK TO TRACE / restore B1–B8");

  for (let repetition = 2; repetition <= 5; repetition += 1) {
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "cabinet-host",
      "panel-open",
      async () => {
        await activate(page.locator("#video"));
        await page.locator("#artifact.open").waitFor({
          state: "visible",
          timeout: 10000,
        });
      },
      { panel: "archive-source-reader", repetition },
    );
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "cabinet-host",
      "panel-close-return-to-trace",
      async () => {
        await activate(
          page.locator('#artifact-content [data-game-trace-action="back"]'),
        );
        await page.locator("#artifact.open").waitFor({
          state: "hidden",
          timeout: 10000,
        });
        await page.locator("#screen-content .crt-game-scene").waitFor({
          state: "visible",
          timeout: 10000,
        });
      },
      { panel: "archive-source-reader", repetition },
    );
  }

  // Capture one unmeasured diagnostic return trace after the five timed
  // repetitions. This preserves the five-sample distribution above.
  const captureCabinetReturnState = async () =>
    page.evaluate(() => {
      const active = document.activeElement;
      const focusedSlot = active?.closest?.("#products .product");
      const screen = document.getElementById("screen-content");
      const scene = screen?.querySelector(".crt-game-scene");
      const slots = [...document.querySelectorAll("#products .product")];
      const profile = window.__jihankiModuleProfileSnapshot?.() || null;
      return {
        artifactOpen: Boolean(document.querySelector("#artifact.open")),
        focusedElement: active
          ? {
              tag: active.tagName,
              id: active.id || null,
              role: active.getAttribute("role"),
              label:
                active.getAttribute("aria-label") ||
                active.textContent?.trim()?.slice(0, 80) ||
                null,
            }
          : null,
        focusedTraceSlot: focusedSlot
          ? {
              label:
                focusedSlot
                  .querySelector(".product-label")
                  ?.textContent?.trim() || "",
              action: focusedSlot.dataset.gameHotspot || "",
            }
          : null,
        windowScroll: { x: window.scrollX, y: window.scrollY },
        screenScrollTop: screen?.scrollTop ?? null,
        sceneText: scene?.innerText?.slice(0, 500) || null,
        traceSlots: slots.map((button) => ({
          label:
            button.querySelector(".product-label")?.textContent?.trim() || "",
          action: button.dataset.gameHotspot || "",
          disabled: Boolean(button.disabled),
        })),
        actionBankHidden:
          document.getElementById("game-action-buttons")?.hidden ?? null,
        callbackTotals: profile?.callbackTotals || {},
        longTaskCount: profile?.longTaskCount ?? null,
        longTaskDurationMs: profile?.longTaskDurationMs ?? null,
        dom: profile?.dom || null,
      };
    });

  const panelReturnBefore = await captureCabinetReturnState();
  const panelReturnTrace = await captureChromiumPerformanceTrace(
    page,
    spec.name + "-cabinet-host-panel-return",
    async () => {
      await activate(page.locator("#video"));
      await page.locator("#artifact.open").waitFor({
        state: "visible",
        timeout: 10000,
      });
      await page
        .locator('#artifact-content [data-game-trace-action="back"]')
        .waitFor({ state: "visible", timeout: 10000 });
      await activate(
        page.locator('#artifact-content [data-game-trace-action="back"]'),
      );
      await page.locator("#artifact.open").waitFor({
        state: "hidden",
        timeout: 10000,
      });
      await page.locator("#screen-content .crt-game-scene").waitFor({
        state: "visible",
        timeout: 10000,
      });
    },
  );
  const panelReturnAfter = await captureCabinetReturnState();
  const callbackDelta = {};
  for (const owner of new Set([
    ...Object.keys(panelReturnBefore.callbackTotals || {}),
    ...Object.keys(panelReturnAfter.callbackTotals || {}),
  ])) {
    callbackDelta[owner] = {};
    for (const kind of new Set([
      ...Object.keys(panelReturnBefore.callbackTotals?.[owner] || {}),
      ...Object.keys(panelReturnAfter.callbackTotals?.[owner] || {}),
    ])) {
      const beforeMetric =
        panelReturnBefore.callbackTotals?.[owner]?.[kind] || {};
      const afterMetric =
        panelReturnAfter.callbackTotals?.[owner]?.[kind] || {};
      callbackDelta[owner][kind] = {
        count: Math.max(
          0,
          Number(afterMetric.count || 0) - Number(beforeMetric.count || 0),
        ),
        totalMs: Math.max(
          0,
          Number(afterMetric.totalMs || 0) - Number(beforeMetric.totalMs || 0),
        ),
      };
    }
  }
  const focusRestored =
    panelReturnBefore.focusedElement?.id ===
      panelReturnAfter.focusedElement?.id &&
    panelReturnBefore.focusedTraceSlot?.label ===
      panelReturnAfter.focusedTraceSlot?.label &&
    panelReturnBefore.focusedTraceSlot?.action ===
      panelReturnAfter.focusedTraceSlot?.action;
  const scrollRestored =
    panelReturnBefore.windowScroll?.x === panelReturnAfter.windowScroll?.x &&
    panelReturnBefore.windowScroll?.y === panelReturnAfter.windowScroll?.y &&
    panelReturnBefore.screenScrollTop === panelReturnAfter.screenScrollTop;
  const sceneRestored =
    panelReturnBefore.sceneText === panelReturnAfter.sceneText &&
    JSON.stringify(panelReturnBefore.traceSlots) ===
      JSON.stringify(panelReturnAfter.traceSlots) &&
    panelReturnBefore.actionBankHidden === panelReturnAfter.actionBankHidden;
  const panelReturnPassed =
    !panelReturnAfter.artifactOpen &&
    !panelReturnAfter.actionBankHidden &&
    panelReturnAfter.traceSlots.length === 8 &&
    panelReturnAfter.traceSlots[0]?.action === "photo-two" &&
    panelReturnAfter.traceSlots[0]?.label === "PHOTO-02" &&
    panelReturnAfter.traceSlots[1]?.action === "yard-hum" &&
    focusRestored &&
    scrollRestored &&
    sceneRestored;
  const panelReturnProbe = {
    viewport: spec.name,
    passed: panelReturnPassed,
    focusRestored,
    scrollRestored,
    sceneRestored,
    before: panelReturnBefore,
    after: panelReturnAfter,
    callbackDelta,
    trace: panelReturnTrace,
  };
  report.cabinetHostPanelReturnProbe.push(panelReturnProbe);
  moduleTraceCaptures.push(panelReturnTrace);
  if (!panelReturnPassed) {
    fail(
      spec.name +
        ": dedicated panel-return trace did not restore exact focus/scroll/scene/action-bank state. " +
        JSON.stringify(panelReturnProbe),
    );
  }

  let returnChannelText = "";
  let yardTextAfterSeam = "";
  for (let repetition = 0; repetition < 5; repetition += 1) {
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "cabinet-host",
      "scene-transition-to-return-channel",
      async () => {
        await activate(
          page.locator("#products .product[data-game-hotspot='service-seam']"),
        );
        await page.waitForFunction(
          () =>
            /RETURN CHANNEL/i.test(
              document.querySelector("#screen-content .crt-game-scene")
                ?.innerText || "",
            ),
          null,
          { timeout: 10000 },
        );
      },
      { repetition: repetition + 1 },
    );
    returnChannelText = await page
      .locator("#screen-content .crt-game-scene")
      .innerText();
    if (!/RETURN CHANNEL/i.test(returnChannelText))
      fail(spec.name + ": B3 / RETURN SEAM did not enter Return Channel.");
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "cabinet-host",
      "scene-transition-to-yard",
      async () => {
        await activate(
          page.locator(
            "#products .product[data-game-hotspot='channel-return']",
          ),
        );
        await page.waitForFunction(
          () =>
            /CABINET YARD/i.test(
              document.querySelector("#screen-content .crt-game-scene")
                ?.innerText || "",
            ),
          null,
          { timeout: 10000 },
        );
      },
      { repetition: repetition + 1 },
    );
    yardTextAfterSeam = await page
      .locator("#screen-content .crt-game-scene")
      .innerText();
    if (!/CABINET YARD/i.test(yardTextAfterSeam))
      fail(
        spec.name +
          ": the Return Channel pictogram did not return to Cabinet Yard.",
      );
  }
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "cabinet-host:scene-transition-cycles",
      "cabinet-host",
    ),
  );
  moduleTraceCaptures.push(
    await captureChromiumPerformanceTrace(
      page,
      spec.name + "-cabinet-host-scene-transition",
      async () => {
        await activate(
          page.locator("#products .product[data-game-hotspot='service-seam']"),
        );
        await page.waitForFunction(
          () =>
            /RETURN CHANNEL/i.test(
              document.querySelector("#screen-content .crt-game-scene")
                ?.innerText || "",
            ),
          null,
          { timeout: 10000 },
        );
        await activate(
          page.locator(
            "#products .product[data-game-hotspot='channel-return']",
          ),
        );
        await page.waitForFunction(
          () =>
            /CABINET YARD/i.test(
              document.querySelector("#screen-content .crt-game-scene")
                ?.innerText || "",
            ),
          null,
          { timeout: 10000 },
        );
      },
    ),
  );

  await activate(
    page.locator(
      "#products .product[data-game-hotspot='archive-thread-entry']",
    ),
  );
  const memoryWeaveText = await page
    .locator("#screen-content .crt-game-scene")
    .innerText();
  if (!/MEMORY WEAVE/i.test(memoryWeaveText))
    fail(spec.name + ": B4 / ARCHIVE LINK did not enter Memory Weave.");
  await activate(
    page.locator(
      "#products .product[data-game-hotspot='return-from-memory-weave']",
    ),
  );
  const yardTextAfterWeave = await page
    .locator("#screen-content .crt-game-scene")
    .innerText();
  if (!/CABINET YARD/i.test(yardTextAfterWeave))
    fail(
      spec.name +
        ": the Memory Weave return pictogram did not restore Cabinet Yard.",
    );
  yardActionCoverage.push("B3–B4 / pictogram links / return routing");

  // Physical COIN must update the existing A4 marquee without replacing the active CRT.
  await page.evaluate(() => {
    if (window.JIHANKI_ANOMALIES) window.JIHANKI_ANOMALIES.maybe = () => false;
  });
  await activate(page.locator("#coin-button"));
  await page.waitForFunction(
    () =>
      Boolean(document.querySelector("#screen-content .crt-game-scene")) &&
      /COIN ACCEPTED/i.test(
        document.querySelector("#screen-content .crt-game-notice-copy")
          ?.textContent || "",
      ),
    null,
    { timeout: 10000 },
  );
  const coinFeedbackState = await page.evaluate(() => ({
    sceneVisible: Boolean(
      document.querySelector("#screen-content .crt-game-scene"),
    ),
    readerVisible: Boolean(
      document.querySelector("#screen-content .crt-game-reader"),
    ),
    notice:
      document.querySelector("#screen-content .crt-game-notice-copy")
        ?.textContent || "",
    fallbackInserted: Boolean(
      document.querySelector("#screen-content [data-back-to-trace]"),
    ),
    title:
      document.querySelector("#screen-content .crt-game-heading h1")
        ?.textContent || "",
    activeSlot:
      document.querySelector(
        "#products .product[data-game-hotspot='photo-two']",
      ) !== null,
  }));
  if (
    !coinFeedbackState.sceneVisible ||
    !coinFeedbackState.readerVisible ||
    !/COIN ACCEPTED/i.test(coinFeedbackState.notice) ||
    coinFeedbackState.fallbackInserted ||
    !/CABINET YARD/i.test(coinFeedbackState.title) ||
    !coinFeedbackState.activeSlot
  )
    fail(
      spec.name +
        ": pressing COIN must preserve the active trace and report through A4. " +
        JSON.stringify(coinFeedbackState),
    );
  yardActionCoverage.push("COIN / A4 feedback / preserve live scene");

  await page.screenshot({
    path: resolve(outputDir, spec.name + "-return-trace-slots.png"),
    fullPage: true,
    animations: "disabled",
  });

  const readInteractionZoneGeometry = async () =>
    page.evaluate(() => {
      const screen = document.getElementById("screen");
      const screenRect = screen?.getBoundingClientRect();
      const read = (selector) => {
        const element = document.querySelector(selector);
        const rect = element?.getBoundingClientRect();
        return rect
          ? {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
            }
          : null;
      };
      if (!screenRect) return null;
      const actual = [
        "#screen-content .crt-game-header",
        "#screen-content .crt-game-reader",
      ].map((selector) => ({ selector, rect: read(selector) }));
      const readerRect = actual[1]?.rect;
      const main = read("#screen-content .crt-game-main");
      const statusBand = read("#screen-content .crt-game-status");
      const notice = read("#screen-content .crt-game-notice");
      const contains = (outer, inner) =>
        Boolean(
          outer &&
          inner &&
          inner.left >= outer.left - 1 &&
          inner.top >= outer.top - 1 &&
          inner.left + inner.width <= outer.left + outer.width + 1 &&
          inner.top + inner.height <= outer.top + outer.height + 1,
        );
      const mainInsideReader = contains(readerRect, main);
      const statusInsideReader = contains(readerRect, statusBand);
      const tickerInsideA4 = contains(statusBand, notice);
      const readerKeepsA4OutsideScroll = Boolean(
        main && statusBand && main.top + main.height <= statusBand.top + 1,
      );
      const credit = read("#screen .credit-display");
      const headerText = read(
        "#screen-content .crt-game-header > span:first-child",
      );
      const headerStatus = read("#screen-content .crt-game-system-status");
      const intersects = (a, b) =>
        Boolean(
          a &&
          b &&
          a.left < b.left + b.width &&
          a.left + a.width > b.left &&
          a.top < b.top + b.height &&
          a.top + a.height > b.top,
        );
      return {
        screen: {
          left: screenRect.left,
          top: screenRect.top,
          right: screenRect.right,
          bottom: screenRect.bottom,
        },
        actual,
        readerRect,
        main,
        statusBand,
        notice,
        mainInsideReader,
        statusInsideReader,
        tickerInsideA4,
        readerKeepsA4OutsideScroll,
        credit,
        creditOverlapsHeaderText: intersects(credit, headerText),
        creditOverlapsHeaderStatus: intersects(credit, headerStatus),
      };
    });

  const initialInteractionZones = await readInteractionZoneGeometry();
  const zones = initialInteractionZones?.actual || [];
  if (
    zones.length !== 2 ||
    zones.some(({ rect }) => !rect || rect.width <= 0 || rect.height <= 0) ||
    zones.some(
      ({ rect }) =>
        rect.left < initialInteractionZones.screen.left ||
        rect.top < initialInteractionZones.screen.top ||
        rect.left + rect.width > initialInteractionZones.screen.right ||
        rect.top + rect.height > initialInteractionZones.screen.bottom,
    ) ||
    zones[0].rect.top + zones[0].rect.height > zones[1].rect.top + 2 ||
    !initialInteractionZones.mainInsideReader ||
    !initialInteractionZones.statusInsideReader ||
    !initialInteractionZones.tickerInsideA4 ||
    !initialInteractionZones.readerKeepsA4OutsideScroll
  )
    fail(
      spec.name +
        ": A2/A3 and A4 must share one CRT reader frame, with A4 fixed outside the scrolling text region. " +
        JSON.stringify({
          screen: initialInteractionZones.screen,
          zones,
          reader: initialInteractionZones.readerRect,
          main: initialInteractionZones.main,
          status: initialInteractionZones.statusBand,
          notice: initialInteractionZones.notice,
          mainInsideReader: initialInteractionZones.mainInsideReader,
          statusInsideReader: initialInteractionZones.statusInsideReader,
          tickerInsideA4: initialInteractionZones.tickerInsideA4,
          readerKeepsA4OutsideScroll:
            initialInteractionZones.readerKeepsA4OutsideScroll,
        }),
    );
  if (
    !initialInteractionZones?.credit ||
    initialInteractionZones.creditOverlapsHeaderText ||
    initialInteractionZones.creditOverlapsHeaderStatus
  )
    fail(
      spec.name + ": the A1 machine credit display overlaps its system label.",
    );

  await activate(page.locator("#game-action-1"));
  await page.waitForFunction(
    () =>
      /display is on/i.test(
        document.querySelector("#screen-content .crt-game-notice")
          ?.textContent || "",
      ),
    null,
    { timeout: 10000 },
  );
  yardActionCoverage.push("FACE / inspect cabinet");
  const updatedInteractionZones = await readInteractionZoneGeometry();
  if (
    !updatedInteractionZones ||
    initialInteractionZones.actual.some((zone, index) => {
      const next = updatedInteractionZones.actual[index]?.rect;
      return (
        !next ||
        Math.abs(zone.rect.top - next.top) > 1 ||
        Math.abs(zone.rect.height - next.height) > 1 ||
        Math.abs(zone.rect.left - next.left) > 1 ||
        Math.abs(zone.rect.width - next.width) > 1
      );
    })
  )
    fail(
      spec.name +
        ": executing INSPECT moved one or more fixed CRT interaction zones.",
    );

  await activate(
    page.locator('#products .product[data-game-hotspot="photo-two"]'),
  );
  await page
    .locator("#artifact.open")
    .waitFor({ state: "visible", timeout: 10000 });
  const recordReturnPanel = page.locator(
    '#artifact-content .trace-navigation-panel[data-trace-navigation="archive-return"]',
  );
  await recordReturnPanel.waitFor({ state: "visible", timeout: 10000 });
  const recordReturnAction = recordReturnPanel.locator(
    '[data-game-trace-action="back"]',
  );
  await recordReturnAction.waitFor({ state: "visible", timeout: 10000 });
  if (
    (await page
      .locator("#artifact-content .artifact-actions [data-game-trace-action]")
      .count()) !== 0
  )
    fail(
      spec.name +
        ": the in-game archive return must use the dedicated trace-navigation panel.",
    );
  const openedPhotoText = await page.locator("#artifact-content").innerText();
  if (!/A single machine under shelter/i.test(openedPhotoText))
    fail(spec.name + ": Yard PHOTO did not open canonical photo-02.");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-return-trace-record.png"),
    fullPage: true,
    animations: "disabled",
  });
  await activate(recordReturnAction);
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  yardActionCoverage.push("PHOTO / open photo-02 and return");

  const memoryWeaveActionCoverage = [];
  await activate(page.locator("#game-action-4"));
  await page.locator("#screen-content .crt-game-memory-weave").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const memoryWeaveIntro = await page.locator("#screen-content").innerText();
  if (!/UNO-MISAKI \/ RELATIONSHIPS/i.test(memoryWeaveIntro))
    fail(spec.name + ": COMPARE from Yard did not open the Memory Weave.");
  const initialRelationshipRows = await page
    .locator("#screen-content .crt-game-thread-row")
    .evaluateAll((rows) =>
      rows.map((row) => ({
        id: row.getAttribute("data-connection-id"),
        text: row.innerText,
        sources: [...row.querySelectorAll("[data-archive-source-id]")].map(
          (source) => {
            const id = source.getAttribute("data-archive-source-id");
            return {
              id,
              title: source.textContent.trim(),
              canonicalTitle:
                window.JIHANKI_ARCHIVE?.find((record) => record.id === id)
                  ?.title || "",
            };
          },
        ),
      })),
    );
  if (
    initialRelationshipRows.length !== 2 ||
    initialRelationshipRows.some(
      (row) => !/AVAILABLE TO EXPLORE/.test(row.text),
    ) ||
    JSON.stringify(initialRelationshipRows.map((row) => row.id)) !==
      JSON.stringify(["uno-misaki-two-views", "uno-misaki-field-to-work"]) ||
    JSON.stringify(
      initialRelationshipRows.map((row) =>
        row.sources.map((source) => source.id),
      ),
    ) !==
      JSON.stringify([
        ["photo-251", "photo-206"],
        ["daily-2026-07-25", "sound-12", "tunnel"],
      ]) ||
    initialRelationshipRows.some((row) =>
      row.sources.some(
        (source) => !source.title || source.title !== source.canonicalTitle,
      ),
    ) ||
    !memoryWeaveIntro.includes(
      "The same named tunnel was photographed on two dates.",
    ) ||
    !memoryWeaveIntro.includes(
      "A dated visit, its bicycle-bell recording, and the audiovisual work form one field-memory thread.",
    ) ||
    !memoryWeaveIntro.includes(
      "This does not establish a continuous passage, capture order, or a route through the tunnel.",
    ) ||
    !memoryWeaveIntro.includes(
      "The finished work is not proven to contain an audible bicycle-bell passage.",
    )
  )
    fail(
      spec.name +
        ": Memory Weave must present both independent relationships, their claims, source evidence and limitations.",
    );
  if (
    /Open each of the five archive records|SOURCES READ/i.test(memoryWeaveIntro)
  )
    fail(
      spec.name +
        ": Memory Weave must not present the five sources as a required checklist.",
    );

  const memoryWeaveActionNames = await page
    .locator("#game-action-buttons button[data-game-control]")
    .evaluateAll((buttons) =>
      buttons.map((button) => {
        const id = button.getAttribute("aria-labelledby");
        return id ? document.getElementById(id)?.textContent?.trim() || "" : "";
      }),
    );
  const memoryWeaveActionDescriptions = await page
    .locator("#game-action-buttons button[data-game-control]")
    .evaluateAll((buttons) =>
      buttons.map((button) => {
        const id = button.getAttribute("aria-describedby");
        return id ? document.getElementById(id)?.textContent?.trim() || "" : "";
      }),
    );
  const expectedMemoryActionNames = [
    "INSPECT",
    "FOLLOW",
    "LISTEN",
    "COMPARE",
    "LOCATE",
    "PRESERVE",
    "CONTEXT",
    "RETURN",
  ];
  if (
    memoryWeaveActionNames.length !== expectedMemoryActionNames.length ||
    expectedMemoryActionNames.some(
      (name, index) => memoryWeaveActionNames[index] !== name,
    ) ||
    memoryWeaveActionDescriptions.some((description) => !description)
  )
    fail(
      spec.name +
        ": Memory Weave must keep the shared eight visible verb names and accessible descriptions.",
    );

  const openMemoryWeaveSource = async (buttonNumber, recordId) => {
    await activate(page.locator("#game-action-" + buttonNumber));
    await page.locator("#artifact.open").waitFor({
      state: "visible",
      timeout: 10000,
    });
    await page.locator("#artifact .artifact-title").waitFor({
      state: "visible",
      timeout: 10000,
    });
    const expectedTitle = await page.evaluate(
      (id) =>
        window.JIHANKI_ARCHIVE?.find((record) => record.id === id)?.title || "",
      recordId,
    );
    const displayedTitle = await page
      .locator("#artifact .artifact-title")
      .innerText();
    if (!expectedTitle || displayedTitle !== expectedTitle)
      fail(
        spec.name +
          ": Memory Weave verb " +
          buttonNumber +
          " did not open canonical source " +
          recordId +
          ".",
      );

    if (recordId === "photo-251") {
      const contextualAction = page.locator(
        '#artifact [data-experience-action][data-experience-profile="memory-weave-photo-251"][data-experience-affordance="open-source-connections"]',
      );
      await contextualAction.waitFor({ state: "visible", timeout: 10000 });
      if (await contextualAction.isDisabled()) {
        const unavailableReason = await contextualAction.getAttribute(
          "data-experience-unavailable-reason",
        );
        fail(
          spec.name +
            ": photo-251 contextual action is unavailable: " +
            String(unavailableReason || "unknown reason"),
        );
      }
      const contextualDescription = await contextualAction
        .locator(".archive-experience-action-description")
        .innerText();
      if (!/canonical record links|Atlas/i.test(contextualDescription)) {
        fail(
          spec.name +
            ": contextual Atlas action lacks a source-specific explanation.",
        );
      }
      await activate(contextualAction);
      const sourceReturn = page.locator(
        "#artifact [data-return-experience-record]",
      );
      await sourceReturn.waitFor({ state: "visible", timeout: 10000 });
      const atlasTitle = await page
        .locator("#artifact")
        .getAttribute("aria-label");
      if (!/TRACE ATLAS/i.test(atlasTitle || "")) {
        fail(
          spec.name +
            ": contextual source action did not open the existing Atlas window.",
        );
      }
      await activate(sourceReturn);
      await page.locator("#artifact.open .artifact-title").waitFor({
        state: "visible",
        timeout: 10000,
      });
      const returnedTitle = await page
        .locator("#artifact .artifact-title")
        .innerText();
      if (returnedTitle !== expectedTitle) {
        fail(
          spec.name +
            ": contextual Atlas return did not restore the exact source record.",
        );
      }
      const placeAction = page.locator(
        '#artifact [data-experience-action][data-experience-profile="memory-weave-photo-251"][data-experience-affordance="open-place-in-atlas"]',
      );
      await placeAction.waitFor({ state: "visible", timeout: 10000 });
      if (await placeAction.isDisabled()) {
        const unavailableReason = await placeAction.getAttribute(
          "data-experience-unavailable-reason",
        );
        fail(
          spec.name +
            ": photo-251 reviewed-place action is unavailable: " +
            String(unavailableReason || "unknown reason"),
        );
      }
      await activate(placeAction);
      await page.locator("#artifact .atlas-place-detail h3").waitFor({
        state: "visible",
        timeout: 10000,
      });
      const selectedPlace = await page
        .locator("#artifact .atlas-place-detail h3")
        .innerText();
      if (selectedPlace.trim() !== "Uno-Misaki Tunnel")
        fail(
          spec.name +
            ": the reviewed-place affordance opened the wrong Atlas place: " +
            selectedPlace,
        );
      const placeSourceReturn = page.locator(
        "#artifact [data-return-experience-record]",
      );
      await placeSourceReturn.waitFor({ state: "visible", timeout: 10000 });
      await activate(placeSourceReturn);
      await page.locator("#artifact.open .artifact-title").waitFor({
        state: "visible",
        timeout: 10000,
      });
      const placeReturnedTitle = await page
        .locator("#artifact .artifact-title")
        .innerText();
      if (placeReturnedTitle !== expectedTitle)
        fail(
          spec.name +
            ": place-specific Atlas did not return to the exact source record.",
        );
      performanceCheckpoints.push(
        await capturePerformanceCheckpoint(
          page,
          "memory-weave-photo-251-atlas-place-return",
        ),
      );
      memoryWeaveActionCoverage.push(
        "photo-251 / canonical Uno-Misaki Tunnel / Atlas place detail / exact source return",
      );
      memoryWeaveActionCoverage.push(
        "photo-251 / contextual affordance / Atlas / exact source return",
      );
    }

    const backToTrace = page.locator(
      '#artifact [data-game-trace-action="back"]',
    );
    await backToTrace.waitFor({ state: "visible", timeout: 10000 });
    await activate(backToTrace);
    await page.locator("#screen-content .crt-game-memory-weave").waitFor({
      state: "visible",
      timeout: 10000,
    });
    performanceCheckpoints.push(
      await capturePerformanceCheckpoint(
        page,
        "memory-weave-return-to-trace-" + recordId,
      ),
    );
    memoryWeaveActionCoverage.push(
      recordId + " / canonical archive viewer / BACK TO TRACE",
    );
  };

  const openMemoryWeaveSpot = async (spotId, recordId) => {
    const physicalSlot = page.locator(
      "#products .product[data-game-hotspot='" + spotId + "']",
    );
    await physicalSlot.waitFor({ state: "visible", timeout: 10000 });
    await activate(physicalSlot);
    await page.locator("#artifact.open .artifact-title").waitFor({
      state: "visible",
      timeout: 10000,
    });
    const expectedTitle = await page.evaluate(
      (id) =>
        window.JIHANKI_ARCHIVE?.find((record) => record.id === id)?.title || "",
      recordId,
    );
    const displayedTitle = await page
      .locator("#artifact .artifact-title")
      .innerText();
    if (!expectedTitle || displayedTitle !== expectedTitle)
      fail(
        spec.name +
          ": physical Memory Weave source slot " +
          spotId +
          " did not open canonical source " +
          recordId +
          ".",
      );
    const backToTrace = page.locator(
      '#artifact [data-game-trace-action="back"]',
    );
    await backToTrace.waitFor({ state: "visible", timeout: 10000 });
    await activate(backToTrace);
    await page.locator("#screen-content .crt-game-memory-weave").waitFor({
      state: "visible",
      timeout: 10000,
    });
  };

  const initialEvidenceControls = await page.evaluate(() => ({
    followDisabled: document.getElementById("game-action-2")?.disabled,
    compareDisabled: document.getElementById("game-action-4")?.disabled,
  }));
  if (
    !initialEvidenceControls.followDisabled ||
    !initialEvidenceControls.compareDisabled
  )
    fail(
      spec.name +
        ": Memory Weave exposed FOLLOW/COMPARE before a source was inspected.",
    );

  // Start with a field-work source directly from its physical source bay.
  await openMemoryWeaveSpot("thread-diary", "daily-2026-07-25");
  const oneFieldEndpointRows = await page
    .locator("#screen-content .crt-game-thread-row")
    .evaluateAll((rows) => rows.map((row) => row.innerText));
  if (
    oneFieldEndpointRows.length !== 2 ||
    oneFieldEndpointRows.some((row) => !/AVAILABLE TO EXPLORE/.test(row))
  )
    fail(
      spec.name + ": one field-work source must not ready either relationship.",
    );
  if (!(await page.locator("#game-action-2").isEnabled()))
    fail(
      spec.name +
        ": FOLLOW did not continue from the visitor's chosen field-work source.",
    );

  // FOLLOW must stay with the relationship represented by the focused source.
  await openMemoryWeaveSource(2, "sound-12");
  await openMemoryWeaveSource(2, "tunnel");
  const fieldWorkReadyRows = await page
    .locator("#screen-content .crt-game-thread-row")
    .evaluateAll((rows) => rows.map((row) => row.innerText));
  if (
    fieldWorkReadyRows.length !== 2 ||
    !/AVAILABLE TO EXPLORE/.test(fieldWorkReadyRows[0]) ||
    !/READY TO PRESERVE/.test(fieldWorkReadyRows[1])
  )
    fail(
      spec.name +
        ": the field-to-work relationship should become ready independently after its own three sources.",
    );
  if (!(await page.locator("#game-action-4").isEnabled()))
    fail(
      spec.name +
        ": COMPARE did not select the ready field-to-work relationship.",
    );

  const scrollBeforeFieldWorkConnect = await page.evaluate(() => {
    const main = document.querySelector("#screen-content .crt-game-main");
    const mainMax = Math.max(
      0,
      (main?.scrollHeight || 0) - (main?.clientHeight || 0),
    );
    if (main) main.scrollTop = Math.min(64, mainMax);
    return { mainTop: main?.scrollTop ?? 0, mainMax };
  });
  await activate(page.locator("#game-action-4"));
  const scrollAfterFieldWorkConnect = await page.evaluate(
    () =>
      document.querySelector("#screen-content .crt-game-main")?.scrollTop ?? 0,
  );
  if (
    scrollBeforeFieldWorkConnect.mainMax > 12 &&
    Math.abs(
      scrollAfterFieldWorkConnect - scrollBeforeFieldWorkConnect.mainTop,
    ) > 2
  )
    fail(
      spec.name +
        ": preserving the field-to-work relationship reset the CRT reading position.",
    );
  const fieldWorkConnectionRows = await page
    .locator("#screen-content .crt-game-thread-row")
    .evaluateAll((rows) =>
      rows.map((row) => ({
        connected: row.classList.contains("is-connected"),
        text: row.innerText,
      })),
    );
  if (
    fieldWorkConnectionRows.length !== 2 ||
    fieldWorkConnectionRows[0].connected ||
    !fieldWorkConnectionRows[1].connected ||
    !/PRESERVED IN NOTEBOOK/.test(fieldWorkConnectionRows[1].text)
  )
    fail(
      spec.name +
        ": COMPARE did not preserve only the ready field-to-work relationship.",
    );
  memoryWeaveActionCoverage.push(
    "FIELD-WORK-FIRST / physical source bay / FOLLOW and focused COMPARE",
  );

  // The documentary relationship remains independently available and can be preserved second.
  await openMemoryWeaveSource(1, "photo-251");
  const oneDocumentaryEndpointRows = await page
    .locator("#screen-content .crt-game-thread-row")
    .evaluateAll((rows) => rows.map((row) => row.innerText));
  if (
    oneDocumentaryEndpointRows.length !== 2 ||
    !/AVAILABLE TO EXPLORE/.test(oneDocumentaryEndpointRows[0]) ||
    !/PRESERVED IN NOTEBOOK/.test(oneDocumentaryEndpointRows[1])
  )
    fail(
      spec.name +
        ": the documentary relationship must remain independently available after the field-work note is preserved.",
    );
  await openMemoryWeaveSource(2, "photo-206");
  const documentaryReadyRows = await page
    .locator("#screen-content .crt-game-thread-row")
    .evaluateAll((rows) => rows.map((row) => row.innerText));
  if (
    documentaryReadyRows.length !== 2 ||
    !/READY TO PRESERVE/.test(documentaryReadyRows[0]) ||
    !/PRESERVED IN NOTEBOOK/.test(documentaryReadyRows[1])
  )
    fail(
      spec.name +
        ": only the documentary relationship should become ready after its own two sources.",
    );
  if (!(await page.locator("#game-action-4").isEnabled()))
    fail(
      spec.name +
        ": COMPARE did not unlock for the focused documentary relationship.",
    );

  const scrollBeforeThreadConnect = await page.evaluate(() => {
    const main = document.querySelector("#screen-content .crt-game-main");
    const mainMax = Math.max(
      0,
      (main?.scrollHeight || 0) - (main?.clientHeight || 0),
    );
    if (main) main.scrollTop = Math.min(64, mainMax);
    return { mainTop: main?.scrollTop ?? 0, mainMax };
  });
  await activate(page.locator("#game-action-4"));
  const scrollAfterThreadConnect = await page.evaluate(
    () =>
      document.querySelector("#screen-content .crt-game-main")?.scrollTop ?? 0,
  );
  if (
    scrollBeforeThreadConnect.mainMax > 12 &&
    Math.abs(scrollAfterThreadConnect - scrollBeforeThreadConnect.mainTop) > 2
  )
    fail(spec.name + ": connecting a THREAD reset the CRT reading position.");
  const documentaryConnectionRows = await page
    .locator("#screen-content .crt-game-thread-row")
    .evaluateAll((rows) =>
      rows.map((row) => ({
        connected: row.classList.contains("is-connected"),
        text: row.innerText,
      })),
    );
  if (
    documentaryConnectionRows.length !== 2 ||
    !documentaryConnectionRows[0].connected ||
    !documentaryConnectionRows[1].connected ||
    !/PRESERVED IN NOTEBOOK/.test(documentaryConnectionRows[0].text) ||
    !/PRESERVED IN NOTEBOOK/.test(documentaryConnectionRows[1].text)
  )
    fail(
      spec.name +
        ": COMPARE did not preserve the documentary relationship after the field-work relationship.",
    );
  memoryWeaveActionCoverage.push(
    "DOCUMENTARY / INSPECT, FOLLOW and focused COMPARE",
  );

  const repeatedCompareDisabled = await page
    .locator("#game-action-4")
    .isDisabled();
  if (!repeatedCompareDisabled)
    fail(
      spec.name +
        ": COMPARE remained active after all archive connections were recorded.",
    );

  const memoryWeaveState = await page.evaluate(() => {
    const screenText =
      document.getElementById("screen-content")?.innerText || "";
    const rows = [
      ...document.querySelectorAll("#screen-content .crt-game-thread-row"),
    ].map((row) => ({
      connected: row.classList.contains("is-connected"),
      text: row.innerText,
    }));
    const envelope = JSON.parse(
      localStorage.getItem("jihanki.game-engine.save.v1") || "null",
    );
    const savedState = envelope?.state || {};
    const connectionNotes = (savedState.notebookEntries || []).filter(
      (entry) => entry.kind === "connection-discovery",
    );
    return {
      screenText,
      rows,
      confirmedArchiveConnectionIds:
        savedState.confirmedArchiveConnectionIds || [],
      notes: connectionNotes.map((entry) => ({
        truthLayer: entry.truthLayer,
        sourceRecordIds: entry.sourceRecordIds || [],
        text: entry.text || "",
      })),
    };
  });
  if (/\d+\s*\/\s*\d+|SOURCES READ/i.test(memoryWeaveState.screenText))
    fail(
      spec.name +
        ": Memory Weave must show relationship states without a small aggregate source count.",
    );
  if (
    memoryWeaveState.rows.length !== 2 ||
    memoryWeaveState.rows.some(
      (row) => !row.connected || !/PRESERVED IN NOTEBOOK/.test(row.text),
    )
  )
    fail(
      spec.name +
        ": both evidence-gated Memory Weave connections were not confirmed.",
    );
  if (
    !memoryWeaveState.confirmedArchiveConnectionIds.includes(
      "uno-misaki-two-views",
    ) ||
    !memoryWeaveState.confirmedArchiveConnectionIds.includes(
      "uno-misaki-field-to-work",
    )
  )
    fail(
      spec.name +
        ": both confirmed archive connection IDs were not preserved in game save.",
    );
  const documentaryNote = memoryWeaveState.notes.find(
    (entry) => entry.truthLayer === "documentary",
  );
  const interpretiveNote = memoryWeaveState.notes.find(
    (entry) => entry.truthLayer === "interpretive",
  );
  if (
    memoryWeaveState.notes.length !== 2 ||
    !documentaryNote ||
    JSON.stringify(documentaryNote.sourceRecordIds) !==
      JSON.stringify(["photo-251", "photo-206"]) ||
    !interpretiveNote ||
    JSON.stringify(interpretiveNote.sourceRecordIds) !==
      JSON.stringify(["daily-2026-07-25", "sound-12", "tunnel"])
  )
    fail(
      spec.name +
        ": the two Notebook entries did not retain their canonical sourceRecordIds exactly once.",
    );
  if (
    !/25 July 2026 at 19:41/i.test(documentaryNote?.text || "") ||
    !/3 August 2026 at 20:15/i.test(documentaryNote?.text || "") ||
    !/two separate dates/i.test(documentaryNote?.text || "") ||
    /same 25 July 2026 visit/i.test(documentaryNote?.text || "") ||
    !/does not prove that the bicycle bell is audible in the finished video/i.test(
      interpretiveNote?.text || "",
    )
  )
    fail(
      spec.name +
        ": Notebook persistence did not retain the cross-date documentary and audiovisual source caveats.",
    );
  memoryWeaveActionCoverage.push(
    "PERSISTENCE / connection IDs, sourceRecordIds, truth layers and caveats",
  );

  const memoryWeaveMetrics = await inspectOverflow(
    page,
    spec.name + " Memory Weave",
  );
  const memoryWeaveAxe = await scanAxe(page, spec.name + " Memory Weave");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-memory-weave.png"),
    fullPage: true,
    animations: "disabled",
  });

  const inspectMemoryWeaveNotebook = async (label) => {
    // Preserve a non-zero position while temporarily entering Personal Tools.
    const scrollBeforePersonalTools = await page.evaluate(() => {
      const main = document.querySelector("#screen-content .crt-game-main");
      const mainMax = Math.max(
        0,
        (main?.scrollHeight || 0) - (main?.clientHeight || 0),
      );
      if (main) main.scrollTop = Math.min(72, mainMax);
      return { mainTop: main?.scrollTop ?? 0, mainMax };
    });
    // CONTEXT remains control 07; the Notebook is a utility inside that shared hub.
    await activate(page.locator("#game-action-7"));
    await page.waitForFunction(
      () =>
        /MACHINE \/ CONTEXT/i.test(
          document.getElementById("screen-content")?.innerText || "",
        ),
      null,
      { timeout: 10000 },
    );
    await activate(
      page.locator('#screen-content [data-game-panel="notebook"]'),
    );
    await page.waitForFunction(
      () =>
        /FIELD NOTEBOOK/i.test(
          document.getElementById("screen-content")?.innerText || "",
        ),
      null,
      { timeout: 10000 },
    );
    const personalPanelAudit = await page.evaluate(() => {
      const panel = document.querySelector("#screen-content .crt-game-panel");
      const back = panel?.querySelector(".crt-game-back");
      const lastEntry = panel?.querySelector(".crt-game-list li:last-child");
      const composerSummary = panel?.querySelector(
        ".crt-game-composer > summary",
      );
      const backRect = back?.getBoundingClientRect();
      const entryRect = lastEntry?.getBoundingClientRect();
      return {
        backPosition: back ? getComputedStyle(back).position : "",
        backTop: backRect?.top ?? -1,
        entryBottom: entryRect?.bottom ?? -1,
        composerSummaryHeight:
          composerSummary?.getBoundingClientRect().height ?? 0,
        composerSummaryWidth:
          composerSummary?.getBoundingClientRect().width ?? 0,
      };
    });
    if (
      personalPanelAudit.backPosition === "sticky" ||
      (personalPanelAudit.entryBottom >= 0 &&
        personalPanelAudit.backTop >= 0 &&
        personalPanelAudit.backTop < personalPanelAudit.entryBottom - 1)
    )
      fail(
        spec.name +
          ": the Personal Tools return control overlaps the Notebook entries.",
      );
    if (
      personalPanelAudit.composerSummaryHeight < 44 ||
      personalPanelAudit.composerSummaryWidth < 24
    )
      fail(
        spec.name +
          ": the Field Impression disclosure is below the 44px mobile touch target.",
      );
    const notebookText = await page.locator("#screen-content").innerText();
    const notebookRows = page.locator(
      "#screen-content .crt-game-panel .crt-game-list > li",
    );
    if (
      (await notebookRows.count()) !== 2 ||
      /\\b2 ENTRIES\\b/i.test(notebookText)
    )
      fail(
        spec.name +
          ": " +
          label +
          " Field Notebook must show both connection entries without an aggregate counter.",
      );
    const notebookMetrics = await inspectOverflow(
      page,
      spec.name + " Memory Weave Field Notebook " + label,
    );
    const notebookAxe = await scanAxe(
      page,
      spec.name + " Memory Weave Field Notebook " + label,
    );
    await page.screenshot({
      path: resolve(
        outputDir,
        spec.name +
          "-game-memory-weave-notebook-" +
          label.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
          ".png",
      ),
      fullPage: true,
      animations: "disabled",
    });
    const notebookSourceIds = await page
      .locator("#screen-content [data-game-notebook-source]")
      .evaluateAll((buttons) =>
        buttons.map((button) => button.dataset.gameNotebookSource || ""),
      );
    const expectedNotebookSourceIds = [
      "daily-2026-07-25",
      "sound-12",
      "tunnel",
      "photo-251",
      "photo-206",
    ];
    if (
      notebookSourceIds.length !== expectedNotebookSourceIds.length ||
      expectedNotebookSourceIds.some((id) => !notebookSourceIds.includes(id))
    )
      fail(
        spec.name +
          ": recent Field Notebook discoveries do not expose all five canonical source records.",
      );

    // A source reopened from the recent Notebook entry must use the canonical
    // archive viewer and return to the same Notebook panel, not the scene.
    const recentNotebookSource = page.locator(
      '#screen-content [data-game-notebook-source="sound-12"]',
    );
    const expectedSoundTitle = await page.evaluate(
      () =>
        window.JIHANKI_ARCHIVE?.find((record) => record.id === "sound-12")
          ?.title || "",
    );
    await activate(recentNotebookSource);
    await page.locator("#artifact.open .artifact-title").waitFor({
      state: "visible",
      timeout: 10000,
    });
    const reopenedSoundTitle = await page
      .locator("#artifact-content .artifact-title")
      .innerText();
    if (!expectedSoundTitle || reopenedSoundTitle !== expectedSoundTitle)
      fail(
        spec.name +
          ": the Field Notebook source action did not open canonical sound-12.",
      );
    const notebookReturnPanel = page.locator(
      '#artifact-content .trace-navigation-panel[data-trace-navigation="notebook-return"]',
    );
    await notebookReturnPanel.waitFor({ state: "visible", timeout: 10000 });
    const backToNotebook = notebookReturnPanel.locator(
      '[data-game-trace-action="notebook"]',
    );
    await backToNotebook.waitFor({ state: "visible", timeout: 10000 });
    if (!/BACK TO FIELD NOTEBOOK/i.test(await backToNotebook.innerText()))
      fail(
        spec.name +
          ": a record opened from the Notebook does not offer a Notebook-specific return.",
      );
    await activate(backToNotebook);
    await page.waitForFunction(
      () => !document.getElementById("artifact")?.classList.contains("open"),
      null,
      { timeout: 5000 },
    );
    if (
      !/FIELD NOTEBOOK/i.test(
        await page.locator("#screen-content .crt-game-panel h2").innerText(),
      )
    )
      fail(
        spec.name +
          ": returning from a recent Notebook source lost the Field Notebook panel.",
      );
    const recentSourceFocusReturned = await page.evaluate(
      () =>
        document.activeElement?.matches(
          '#screen-content [data-game-notebook-source="sound-12"]',
        ) || false,
    );
    if (!recentSourceFocusReturned)
      fail(
        spec.name +
          ": closing a recent Notebook source did not restore focus to its opener.",
      );

    const historyOpener = page.locator(
      '#screen-content [data-game-dialog="notebook-history"]',
    );
    await historyOpener.waitFor({ state: "visible", timeout: 10000 });
    await activate(historyOpener);
    await page.locator("#artifact.open").waitFor({
      state: "visible",
      timeout: 10000,
    });
    const notebookHistory = await page.locator("#artifact-content").innerText();
    if (
      !/DOCUMENTARY/i.test(notebookHistory) ||
      !/INTERPRETIVE/i.test(notebookHistory)
    )
      fail(
        spec.name +
          ": Field Notebook history did not preserve both truth-layer labels.",
      );
    if (
      !/25 July 2026 at 19:41/i.test(notebookHistory) ||
      !/3 August 2026 at 20:15/i.test(notebookHistory) ||
      !/two separate dates/i.test(notebookHistory) ||
      /same 25 July 2026 visit/i.test(notebookHistory)
    )
      fail(
        spec.name +
          ": documentary Notebook entry lost its cross-date source caveat.",
      );
    if (
      !/does not prove that the bicycle bell is audible in the finished video/i.test(
        notebookHistory,
      )
    )
      fail(
        spec.name +
          ": interpretive Notebook entry lost its audiovisual-source caveat.",
      );
    const notebookDialogAxe = await scanAxe(
      page,
      spec.name + " Memory Weave Field Notebook history " + label,
    );
    await page.screenshot({
      path: resolve(
        outputDir,
        spec.name +
          "-game-memory-weave-notebook-history-" +
          label.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
          ".png",
      ),
      fullPage: true,
      animations: "disabled",
    });

    // The full history uses the same canonical source action inside the
    // machine-owned window. Replacing the history panel with a record must
    // still return to the exact Notebook context and its history opener.
    const historySource = page.locator(
      '#artifact-content [data-game-notebook-source="photo-251"]',
    );
    await historySource.waitFor({ state: "visible", timeout: 10000 });
    const forcedHistoryScroll = await page.evaluate(() => {
      const artifactWindow = document.querySelector(
        "#artifact .artifact-window",
      );
      const content = document.getElementById("artifact-content");
      const spacer = document.createElement("div");
      spacer.dataset.qaScrollSpacer = "true";
      spacer.setAttribute("aria-hidden", "true");
      spacer.style.height = "900px";
      content.append(spacer);
      artifactWindow.scrollTop = artifactWindow.scrollHeight;
      return {
        top: artifactWindow.scrollTop,
        max: artifactWindow.scrollHeight - artifactWindow.clientHeight,
      };
    });
    if (forcedHistoryScroll.max < 100 || forcedHistoryScroll.top < 100)
      fail(
        spec.name +
          ": could not place the artifact window at a meaningful scroll offset.",
      );
    const expectedPortalTitle = await page.evaluate(
      () =>
        window.JIHANKI_ARCHIVE?.find((record) => record.id === "photo-251")
          ?.title || "",
    );
    // Trigger the real delegated source action while the window is still at
    // its bottom; a replacement article must start at scrollTop 0.
    await page.evaluate(() => {
      document
        .querySelector(
          '#artifact-content [data-game-notebook-source="photo-251"]',
        )
        ?.click();
    });
    await page.locator("#artifact.open .artifact-title").waitFor({
      state: "visible",
      timeout: 10000,
    });
    const articleScrollAfterReplacement = await page.evaluate(
      () =>
        document.querySelector("#artifact .artifact-window")?.scrollTop ?? -1,
    );
    if (articleScrollAfterReplacement !== 0)
      fail(
        spec.name +
          ": opening a canonical record from a scrolled Notebook history did not reset the artifact window to the top.",
      );
    const reopenedPortalTitle = await page
      .locator("#artifact-content .artifact-title")
      .innerText();
    if (!expectedPortalTitle || reopenedPortalTitle !== expectedPortalTitle)
      fail(
        spec.name +
          ": Field Notebook history did not open canonical photo-251.",
      );
    const historyBackToNotebook = page.locator(
      '#artifact-content [data-game-trace-action="notebook"]',
    );
    await historyBackToNotebook.waitFor({
      state: "visible",
      timeout: 10000,
    });
    await activate(historyBackToNotebook);
    await page.waitForFunction(
      () => !document.getElementById("artifact")?.classList.contains("open"),
      null,
      { timeout: 5000 },
    );
    const historyFocusRestored = await page.evaluate(
      () =>
        document.activeElement?.matches(
          '#screen-content [data-game-dialog="notebook-history"]',
        ) || false,
    );
    if (!historyFocusRestored)
      fail(
        spec.name +
          ": a source opened from Notebook history did not restore focus to the history opener.",
      );

    await activate(historyOpener);
    await page.locator("#artifact.open").waitFor({
      state: "visible",
      timeout: 10000,
    });
    await activate(page.locator("#artifact-close"));
    await page.waitForFunction(
      () => !document.getElementById("artifact")?.classList.contains("open"),
      null,
      { timeout: 5000 },
    );
    const notebookFocusReturned = await page.evaluate(
      () =>
        document.activeElement?.matches(
          '#screen-content [data-game-dialog="notebook-history"]',
        ) || false,
    );
    if (!notebookFocusReturned)
      fail(
        spec.name +
          ": closing Notebook history did not return focus to its opener.",
      );
    await activate(page.locator("#screen-content [data-game-notebook-return]"));
    await page.locator("#screen-content .crt-game-context").waitFor({
      state: "visible",
      timeout: 10000,
    });
    await activate(page.locator("#game-action-8"));
    await page.locator("#screen-content .crt-game-memory-weave").waitFor({
      state: "visible",
      timeout: 10000,
    });
    const scrollAfterPersonalTools = await page.evaluate(
      () =>
        document.querySelector("#screen-content .crt-game-main")?.scrollTop ??
        0,
    );
    if (
      scrollBeforePersonalTools.mainMax > 12 &&
      Math.abs(scrollAfterPersonalTools - scrollBeforePersonalTools.mainTop) > 2
    )
      fail(
        spec.name +
          ": returning from Personal Tools lost the previous THREADS reading position.",
      );
    memoryWeaveActionCoverage.push(
      "FIELD NOTEBOOK / " + label + " / machine dialog / provenance caveats",
    );
    return {
      notebookMetrics,
      notebookAxe,
      notebookDialogAxe,
      entryCount: 2,
    };
  };

  const memoryWeaveNotebook = await inspectMemoryWeaveNotebook("first visit");
  quietModeAcceptance.memoryWeaveMuted =
    (await assertQuietMode("Memory Weave with Notebook open")).muted;
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "memory-weave-notebook-return"),
  );
  const memoryWeaveNotebookMetrics = memoryWeaveNotebook.notebookMetrics;
  const memoryWeaveNotebookAxe = memoryWeaveNotebook.notebookAxe;
  const memoryWeaveNotebookDialogAxe = memoryWeaveNotebook.notebookDialogAxe;

  // The Notebook helper returns to the same Memory Weave scene before the HOME/reload test.

  // Physical HOME exits the Memory Weave scene without deleting its saved trace.
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "memory-weave-before-home-reset"),
  );
  await page.evaluate(() => {
    window.__memoryWeavePhysicalHomeClicks = 0;
    document.addEventListener(
      "click",
      (event) => {
        if (event.target?.closest?.("#home-button"))
          window.__memoryWeavePhysicalHomeClicks += 1;
      },
      { capture: true, once: true },
    );
  });
  await activate(page.locator("#home-button"));
  if ((await page.evaluate(() => window.__memoryWeavePhysicalHomeClicks)) !== 1)
    fail(
      spec.name +
        ": physical HOME did not receive pointer activation from Memory Weave.",
    );
  await page.waitForFunction(
    () =>
      window.JIHANKI_MACHINE?.getState?.().currentView !== "game" &&
      window.JIHANKI_MACHINE?.getState?.().activeCategory === null,
    null,
    { timeout: 10000 },
  );
  const memoryWeaveHomeBank = await page
    .locator("#game-action-buttons")
    .evaluate((element) => ({
      hidden: element.hidden,
      ariaHidden: element.getAttribute("aria-hidden"),
      allDisabled: [
        ...element.querySelectorAll("button[data-game-control]"),
      ].every((button) => button.disabled),
    }));
  if (
    !memoryWeaveHomeBank.hidden ||
    memoryWeaveHomeBank.ariaHidden !== "true" ||
    !memoryWeaveHomeBank.allDisabled
  )
    fail(
      spec.name +
        ": HOME did not hide, aria-hide and disable the action bank from Memory Weave.",
    );

  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("#machine-image").waitFor({
    state: "visible",
    timeout: 15000,
  });
  await page.waitForFunction(
    () => Boolean(window.JIHANKI_MACHINE && window.JIHANKI_ARCHIVE?.length),
    null,
    { timeout: 15000 },
  );
  await activate(page.locator("#photo"));
  const memoryReentryRecord = page.locator('[data-archive-id="photo-02"]');
  await memoryReentryRecord.waitFor({ state: "visible", timeout: 10000 });
  await activate(memoryReentryRecord);
  const memoryReentryTrace = page.locator(
    '#artifact [data-game-trace-action="follow"]',
  );
  await memoryReentryTrace.waitFor({ state: "visible", timeout: 10000 });
  await activate(memoryReentryTrace);
  await page
    .locator("#screen-content .crt-game-memory-weave")
    .waitFor({ state: "visible", timeout: 10000 });
  const memoryWeaveReentry = await page.evaluate(() => {
    const envelope = JSON.parse(
      localStorage.getItem("jihanki.game-engine.save.v1") || "null",
    );
    const savedState = envelope?.state || {};
    return {
      currentView: window.JIHANKI_MACHINE?.getState?.().currentView || null,
      screenText: document.getElementById("screen-content")?.innerText || "",
      url: location.pathname,
      connectedRows: document.querySelectorAll(
        "#screen-content .crt-game-thread-row.is-connected",
      ).length,
      viewedArchiveRecordIds: savedState.viewedArchiveRecordIds || [],
      confirmedArchiveConnectionIds:
        savedState.confirmedArchiveConnectionIds || [],
    };
  });
  if (
    memoryWeaveReentry.currentView !== "game" ||
    /\d+\s*\/\s*\d+|SOURCES READ/i.test(memoryWeaveReentry.screenText) ||
    memoryWeaveReentry.connectedRows !== 2 ||
    !["photo-251", "photo-206", "daily-2026-07-25", "sound-12", "tunnel"].every(
      (id) => memoryWeaveReentry.viewedArchiveRecordIds.includes(id),
    ) ||
    !memoryWeaveReentry.confirmedArchiveConnectionIds.includes(
      "uno-misaki-two-views",
    ) ||
    !memoryWeaveReentry.confirmedArchiveConnectionIds.includes(
      "uno-misaki-field-to-work",
    )
  )
    fail(
      spec.name +
        ": HOME/reload/PHOTO re-entry did not preserve completed Three Marks, both mechanism inputs, the rubbing, five viewed Memory Weave sources and two confirmed connections. " +
        JSON.stringify({
          viewedArchiveRecordIds: memoryWeaveReentry.viewedArchiveRecordIds,
          confirmedArchiveConnectionIds:
            memoryWeaveReentry.confirmedArchiveConnectionIds,
        }),
    );
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-memory-weave-reentry.png"),
    fullPage: true,
    animations: "disabled",
  });
  const memoryWeaveNotebookAfterReload =
    await inspectMemoryWeaveNotebook("after reload");
  quietModeAcceptance.memoryWeaveReloadMuted =
    (await assertQuietMode("Memory Weave after HOME/reload/re-entry")).muted;

  // M16-A06 / visitor-authored Field Impression: keep it interpretive, local to the
  // game save, source-free unless a source is explicitly attached, and safely rendered.
  await activate(page.locator("#game-action-7"));
  await page.locator("#screen-content .crt-game-context").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await activate(page.locator('#screen-content [data-game-panel="notebook"]'));
  await page.locator("#screen-content .crt-game-composer > summary").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const visitorImpressionText =
    "The return pipe feels like a pause between dates. <b>Not archive truth.</b>";
  const fieldImpressionAccessibility = await page
    .locator("#crt-game-impression")
    .evaluate((input) => ({
      label: [...(input.labels || [])]
        .map((label) => label.textContent.trim())
        .join(" "),
      describedBy: input.getAttribute("aria-describedby") || "",
      required: input.required,
    }));
  if (
    !/FIELD IMPRESSION/i.test(fieldImpressionAccessibility.label) ||
    !fieldImpressionAccessibility.describedBy.includes(
      "crt-game-impression-storage",
    ) ||
    !fieldImpressionAccessibility.describedBy.includes(
      "crt-game-impression-help",
    ) ||
    !fieldImpressionAccessibility.required
  )
    fail(
      spec.name +
        ": the Field Impression textarea lacks its own accessible label, storage status and help description. " +
        JSON.stringify(fieldImpressionAccessibility),
    );

  const fieldImpressionDomainsBefore = await page.evaluate(() => ({
    canonicalRecords: JSON.stringify(
      (window.JIHANKI_ARCHIVE || [])
        .filter((record) => ["photo-251", "photo-206"].includes(record.id))
        .sort((a, b) => a.id.localeCompare(b.id)),
    ),
    collection: localStorage.getItem("jihanki.collection.v1"),
    receipts: localStorage.getItem("jihanki.receipts.v1"),
    machine: localStorage.getItem("jihanki.machine.v1"),
  }));
  await activate(page.locator("#screen-content .crt-game-composer > summary"));
  await page.locator("#crt-game-impression").fill(visitorImpressionText);
  await activate(
    page.locator(
      '#screen-content .crt-game-impression-form button[type="submit"]',
    ),
  );
  await page.waitForFunction(
    (expected) =>
      [
        ...document.querySelectorAll("#screen-content .crt-game-list > li"),
      ].some((entry) => entry.textContent.includes(expected)),
    visitorImpressionText,
    { timeout: 10000 },
  );
  const visitorImpressionBeforeReload = await page.evaluate((expected) => {
    const envelope = JSON.parse(
      localStorage.getItem("jihanki.game-engine.save.v1") || "null",
    );
    const state = envelope?.state || {};
    const matching = (state.notebookEntries || []).filter(
      (entry) => entry.kind === "visitor-impression" && entry.text === expected,
    );
    const visibleEntry = [
      ...document.querySelectorAll("#screen-content .crt-game-list > li"),
    ].find((entry) => entry.textContent.includes(expected));
    const paragraph = visibleEntry?.querySelector("p");
    return {
      matchCount: matching.length,
      entry: matching[0] || null,
      renderedText: paragraph?.textContent || "",
      renderedMarkup: paragraph?.innerHTML || "",
      renderedChildElements: paragraph?.children.length || 0,
      archiveRecords: JSON.stringify(
        (window.JIHANKI_ARCHIVE || [])
          .filter((record) => ["photo-251", "photo-206"].includes(record.id))
          .sort((a, b) => a.id.localeCompare(b.id)),
      ),
      collection: localStorage.getItem("jihanki.collection.v1"),
      receipts: localStorage.getItem("jihanki.receipts.v1"),
      machine: localStorage.getItem("jihanki.machine.v1"),
      duplicateCopiesOutsideGameSave: Object.entries(localStorage)
        .filter(
          ([key, value]) =>
            key !== "jihanki.game-engine.save.v1" &&
            String(value).includes(expected),
        )
        .map(([key]) => key),
    };
  }, visitorImpressionText);
  if (
    visitorImpressionBeforeReload.matchCount !== 1 ||
    visitorImpressionBeforeReload.entry?.truthLayer !== "interpretive" ||
    visitorImpressionBeforeReload.entry?.kind !== "visitor-impression" ||
    JSON.stringify(
      visitorImpressionBeforeReload.entry?.sourceRecordIds || [],
    ) !== "[]" ||
    visitorImpressionBeforeReload.renderedText !== visitorImpressionText ||
    visitorImpressionBeforeReload.renderedChildElements !== 0 ||
    !visitorImpressionBeforeReload.renderedMarkup.includes("&lt;b&gt;") ||
    visitorImpressionBeforeReload.duplicateCopiesOutsideGameSave.length
  )
    fail(
      spec.name +
        ": the visitor impression was not stored once as an escaped, source-free interpretive game note. " +
        JSON.stringify({
          matchCount: visitorImpressionBeforeReload.matchCount,
          entry: visitorImpressionBeforeReload.entry,
          renderedText: visitorImpressionBeforeReload.renderedText,
          renderedMarkup: visitorImpressionBeforeReload.renderedMarkup,
          duplicateCopiesOutsideGameSave:
            visitorImpressionBeforeReload.duplicateCopiesOutsideGameSave,
        }),
    );
  if (
    visitorImpressionBeforeReload.archiveRecords !==
      fieldImpressionDomainsBefore.canonicalRecords ||
    visitorImpressionBeforeReload.collection !==
      fieldImpressionDomainsBefore.collection ||
    visitorImpressionBeforeReload.receipts !==
      fieldImpressionDomainsBefore.receipts ||
    visitorImpressionBeforeReload.machine !==
      fieldImpressionDomainsBefore.machine
  )
    fail(
      spec.name +
        ": saving a visitor impression changed canonical archive records, Collection, receipts or machine state.",
    );

  const fieldImpressionAxe = await scanAxe(
    page,
    spec.name + " Visitor Field Impression",
  );
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-field-impression.png"),
    fullPage: true,
    animations: "disabled",
  });

  // The note must survive a second real page reload and return to its saved scene.
  await activate(page.locator("#home-button"));
  await page.waitForFunction(
    () => window.JIHANKI_MACHINE?.getState?.().currentView !== "game",
    null,
    { timeout: 10000 },
  );
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("#machine-image").waitFor({
    state: "visible",
    timeout: 15000,
  });
  await page.waitForFunction(
    () => Boolean(window.JIHANKI_MACHINE && window.JIHANKI_ARCHIVE?.length),
    null,
    { timeout: 15000 },
  );
  await activate(page.locator("#photo"));
  const visitorNoteReentryRecord = page.locator('[data-archive-id="photo-02"]');
  await visitorNoteReentryRecord.waitFor({ state: "visible", timeout: 10000 });
  await activate(visitorNoteReentryRecord);
  const visitorNoteReentryTrace = page.locator(
    '#artifact [data-game-trace-action="follow"]',
  );
  await visitorNoteReentryTrace.waitFor({ state: "visible", timeout: 10000 });
  await activate(visitorNoteReentryTrace);
  await page.locator("#screen-content .crt-game-memory-weave").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const visitorImpressionAfterReload = await page.evaluate((expected) => {
    const envelope = JSON.parse(
      localStorage.getItem("jihanki.game-engine.save.v1") || "null",
    );
    const state = envelope?.state || {};
    const entries = (state.notebookEntries || []).filter(
      (entry) => entry.kind === "visitor-impression" && entry.text === expected,
    );
    return {
      currentScene: state.currentSceneId || null,
      matchingEntries: entries.length,
      entry: entries[0] || null,
      canonicalRecords: JSON.stringify(
        (window.JIHANKI_ARCHIVE || [])
          .filter((record) => ["photo-251", "photo-206"].includes(record.id))
          .sort((a, b) => a.id.localeCompare(b.id)),
      ),
      collection: localStorage.getItem("jihanki.collection.v1"),
      receipts: localStorage.getItem("jihanki.receipts.v1"),
      machine: localStorage.getItem("jihanki.machine.v1"),
    };
  }, visitorImpressionText);
  if (
    visitorImpressionAfterReload.currentScene !== "memory-weave" ||
    visitorImpressionAfterReload.matchingEntries !== 1 ||
    visitorImpressionAfterReload.entry?.truthLayer !== "interpretive" ||
    JSON.stringify(
      visitorImpressionAfterReload.entry?.sourceRecordIds || [],
    ) !== "[]" ||
    visitorImpressionAfterReload.canonicalRecords !==
      fieldImpressionDomainsBefore.canonicalRecords ||
    visitorImpressionAfterReload.collection !==
      fieldImpressionDomainsBefore.collection ||
    visitorImpressionAfterReload.receipts !==
      fieldImpressionDomainsBefore.receipts ||
    visitorImpressionAfterReload.machine !==
      fieldImpressionDomainsBefore.machine
  )
    fail(
      spec.name +
        ": HOME/reload/PHOTO re-entry did not preserve the single interpretive Field Impression and its separate data domains. " +
        JSON.stringify({
          currentScene: visitorImpressionAfterReload.currentScene,
          matchingEntries: visitorImpressionAfterReload.matchingEntries,
          entry: visitorImpressionAfterReload.entry,
        }),
    );

  await activate(page.locator("#game-action-7"));
  await page.locator("#screen-content .crt-game-context").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await activate(page.locator('#screen-content [data-game-panel="notebook"]'));
  const restoredImpressionRow = page
    .locator("#screen-content .crt-game-list > li")
    .filter({ hasText: visitorImpressionText });
  await restoredImpressionRow.waitFor({ state: "visible", timeout: 10000 });
  const restoredNotebookAxe = await scanAxe(
    page,
    spec.name + " Recovered Field Impression Notebook",
  );
  await page.screenshot({
    path: resolve(
      outputDir,
      spec.name + "-game-field-impression-recovered.png",
    ),
    fullPage: true,
    animations: "disabled",
  });
  await activate(page.locator("#screen-content [data-game-notebook-return]"));
  await page.locator("#screen-content .crt-game-context").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await activate(page.locator("#game-action-8"));
  await page.locator("#screen-content .crt-game-memory-weave").waitFor({
    state: "visible",
    timeout: 10000,
  });
  memoryWeaveActionCoverage.push(
    "FIELD IMPRESSION / interpretive provenance / isolated save / HOME-reload recovery",
  );
  const visitorImpressionAcceptance = {
    createdThroughComposer: true,
    accessibleFieldLabel: fieldImpressionAccessibility.label,
    truthLayer: visitorImpressionAfterReload.entry?.truthLayer || null,
    sourceRecordIds: visitorImpressionAfterReload.entry?.sourceRecordIds || [],
    persistedAfterReload: visitorImpressionAfterReload.matchingEntries === 1,
    canonicalArchiveUnchanged:
      visitorImpressionAfterReload.canonicalRecords ===
      fieldImpressionDomainsBefore.canonicalRecords,
    collectionReceiptsAndMachineUnchanged:
      visitorImpressionAfterReload.collection ===
        fieldImpressionDomainsBefore.collection &&
      visitorImpressionAfterReload.receipts ===
        fieldImpressionDomainsBefore.receipts &&
      visitorImpressionAfterReload.machine ===
        fieldImpressionDomainsBefore.machine,
    safeTextRendering:
      visitorImpressionBeforeReload.renderedChildElements === 0,
    axe: {
      beforeReload: fieldImpressionAxe.violations?.length || 0,
      afterReload: restoredNotebookAxe.violations?.length || 0,
    },
  };

  // Return from Memory Weave to Yard before checking Yard actions.
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  await activate(page.locator("#game-action-3"));
  await page.waitForFunction(
    () =>
      /low electrical hum/i.test(
        document.querySelector("#screen-content .crt-game-notice")
          ?.textContent || "",
      ),
    null,
    { timeout: 10000 },
  );
  yardActionCoverage.push("LISTEN / yard signal");

  // LOCATE opens the existing geographic Memory Map through the machine-owned dialog.
  await activate(page.locator("#game-action-5"));
  await page
    .locator("#artifact.open")
    .waitFor({ state: "visible", timeout: 10000 });
  await page
    .locator("#artifact-content .map-canvas")
    .waitFor({ state: "visible", timeout: 10000 });
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-locate-map.png"),
    fullPage: true,
    animations: "disabled",
  });
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () => !document.getElementById("artifact")?.classList.contains("open"),
    null,
    { timeout: 5000 },
  );
  yardActionCoverage.push("LOCATE / open geographic Memory Map");

  // PRESERVE writes only to the visitor's Museum and leaves canonical archive data untouched.
  const museumBeforePreserve = await page.evaluate(
    () => window.JIHANKI_MUSEUM?.keptIds?.() || [],
  );
  await activate(page.locator("#game-action-6"));
  const museumAfterPreserve = await page.evaluate(() => ({
    kept: window.JIHANKI_MUSEUM?.keptIds?.() || [],
    canonicalIds: (window.JIHANKI_ARCHIVE || []).map((record) => record.id),
    notice: document.getElementById("machine-announcer")?.textContent || "",
  }));
  const newlyKept = museumAfterPreserve.kept.filter(
    (id) => !museumBeforePreserve.includes(id),
  );
  if (
    newlyKept.length !== 1 ||
    !museumAfterPreserve.canonicalIds.includes(newlyKept[0]) ||
    !/PRESERVED IN YOUR MUSEUM/i.test(museumAfterPreserve.notice)
  )
    fail(
      spec.name +
        ": PRESERVE must add the currently focused canonical source record to the visitor Museum: " +
        JSON.stringify({
          before: museumBeforePreserve,
          after: museumAfterPreserve.kept,
          newlyKept,
          notice: museumAfterPreserve.notice,
        }),
    );
  await page.evaluate((ids) => {
    ids.forEach((id) => window.JIHANKI_MUSEUM.toggleKeep(id));
  }, newlyKept);
  yardActionCoverage.push(
    "PRESERVE / save canonical source to personal Museum",
  );

  await activate(page.locator("#game-action-7"));
  await activate(page.locator('#screen-content [data-game-panel="status"]'));
  await page.waitForFunction(
    () =>
      /SAVE \/ STATUS/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  await activate(page.locator("#screen-content [data-game-return]"));
  await page
    .locator("#screen-content .crt-game-context")
    .waitFor({ state: "visible", timeout: 10000 });
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  yardActionCoverage.push("STATUS / open and return through Context");

  await activate(page.locator("#game-action-7"));
  await activate(page.locator('#screen-content [data-game-panel="notebook"]'));
  await page.waitForFunction(
    () =>
      /FIELD NOTEBOOK/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  await activate(page.locator("#screen-content [data-game-notebook-return]"));
  await page
    .locator("#screen-content .crt-game-context")
    .waitFor({ state: "visible", timeout: 10000 });
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  yardActionCoverage.push("NOTEBOOK / open and return through Context");

  // MEMORY / PICK UP remains machine-owned; Pocket is reached through CONTEXT.
  await activate(page.locator("#memory-button"));
  await activate(page.locator("#game-action-7"));
  await activate(page.locator('#screen-content [data-game-panel="pocket"]'));
  await page.waitForFunction(
    () =>
      /CARBON SLIP/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  const pocketOpener = page.locator(
    '#screen-content [data-game-dialog="pocket-details"]',
  );
  await pocketOpener.waitFor({ state: "visible", timeout: 10000 });
  const pocketAxe = await scanAxe(page, spec.name + " Pocket panel");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-pocket.png"),
    fullPage: true,
    animations: "disabled",
  });
  await activate(pocketOpener);
  await page
    .locator("#artifact.open")
    .waitFor({ state: "visible", timeout: 10000 });
  await page.waitForFunction(
    () =>
      /CARBON SLIP/i.test(
        document.getElementById("artifact-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  const pocketDialogAxe = await scanAxe(
    page,
    spec.name + " Pocket details dialog",
  );
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-pocket-dialog.png"),
    fullPage: true,
    animations: "disabled",
  });
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () => !document.getElementById("artifact")?.classList.contains("open"),
    null,
    { timeout: 5000 },
  );
  const pocketFocusReturned = await page.evaluate(
    () =>
      document.activeElement?.matches('[data-game-dialog="pocket-details"]') ||
      false,
  );
  if (!pocketFocusReturned)
    fail(
      spec.name +
        ": closing Pocket details did not return focus to its initiating control.",
    );

  // Escape unwinds Pocket → Context → scene, restoring focus at each level.
  await page.keyboard.press("Escape");
  await page.locator("#screen-content .crt-game-context").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const pocketEscapeFocusReturned = await page.evaluate(
    () =>
      document.activeElement?.matches('[data-game-panel="pocket"]') || false,
  );
  if (!pocketEscapeFocusReturned)
    fail(
      spec.name +
        ": Escape from Pocket did not restore focus to its Context card.",
    );

  await page.keyboard.press("Escape");
  await page.locator("#screen-content .crt-game-scene").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const contextEscapeFocusReturned = await page.evaluate(
    () => document.activeElement?.id === "game-action-7",
  );
  if (!contextEscapeFocusReturned)
    fail(
      spec.name +
        ": Escape from Context did not restore focus to the physical CONTEXT action.",
    );

  // FOLLOW enters Return Channel from the Yard without leaving the cabinet.
  if (spec.mobile) {
    await activate(page.locator("#game-action-2"));
  } else {
    await page.locator("#game-action-2").focus();
    await page.keyboard.press("Enter");
  }
  await page.waitForFunction(
    () =>
      /RETURN CHANNEL/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  const returnChannel = await page.evaluate(() => ({
    path: location.pathname,
    currentView: window.JIHANKI_MACHINE?.getState?.().currentView || null,
    screenText: document.getElementById("screen-content")?.innerText || "",
    actionTwoName: (() => {
      const button = document.getElementById("game-action-2");
      const id = button?.getAttribute("aria-labelledby");
      return id ? document.getElementById(id)?.textContent?.trim() || "" : "";
    })(),
  }));
  if (
    returnChannel.path !== new URL(cabinetUrl).pathname ||
    returnChannel.currentView !== "game"
  )
    fail(
      spec.name +
        ": Return Channel did not remain in the original cabinet CRT.",
    );
  if (!/^FOLLOW$/i.test(returnChannel.actionTwoName))
    fail(
      spec.name +
        ": Return Channel changed the permanent FOLLOW control label.",
    );

  const returnChannelActionCoverage = [
    "INSPECT / inspect relay plate",
    "LISTEN / read return-pipe pulses",
  ];
  await activate(page.locator("#game-action-1"));
  await activate(page.locator("#game-action-3"));
  await page.waitForFunction(
    () =>
      /MARKS INSPECTED/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ) &&
      /3 PULSES \/ PAUSE/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );

  // Scene-specific puzzle operations are contextual tools, not new meanings for the round bank.
  await activate(page.locator("#game-action-7"));
  await page
    .locator("#screen-content .crt-game-context")
    .waitFor({ state: "visible", timeout: 10000 });
  const clickContextHotspot = async (id) => {
    const control = page.locator(
      '#screen-content [data-game-hotspot="' + id + '"]',
    );
    await control.waitFor({ state: "visible", timeout: 10000 });
    await activate(control);
  };
  const slipTool = page.locator(
    '#screen-content [data-game-hotspot="slip-slot"]',
  );
  await slipTool.waitFor({ state: "visible", timeout: 10000 });
  if (await slipTool.isEnabled()) {
    await activate(slipTool);
  } else {
    const slipState = await slipTool.innerText();
    if (!/already seated/i.test(slipState))
      fail(
        spec.name +
          ": the Carbon Slip tool was disabled before the slip was seated: " +
          slipState,
      );
  }

  const ensureContextFlag = async (
    target,
    statePattern,
    desiredState,
    label,
  ) => {
    const control = page.locator(
      '#screen-content [data-game-hotspot="' + target + '"]',
    );
    await control.waitFor({ state: "visible", timeout: 10000 });
    let current = await control.innerText();
    if (!statePattern.test(current)) {
      await activate(control);
      await control.waitFor({ state: "visible", timeout: 10000 });
      current = await control.innerText();
    }
    if (!desiredState.test(current))
      fail(
        spec.name +
          ": " +
          label +
          " did not reach its required Context state: " +
          current,
      );
  };
  await ensureContextFlag(
    "cooling-switch",
    /CURRENT STATE \/ VIBRATING/i,
    /CURRENT STATE \/ VIBRATING/i,
    "Cooling Relay",
  );
  await ensureContextFlag(
    "pulse-cycle-selector",
    /CURRENT CYCLE \/ STEADY/i,
    /CURRENT CYCLE \/ STEADY/i,
    "Pipe Cycle / initial STEADY hypothesis",
  );
  returnChannelActionCoverage.push(
    "CONTEXT / seat slip, ensure relay vibrating, ensure THREE / REST",
  );

  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });

  // Test the initial STEADY hypothesis: it must be wrong, not incomplete.
  await activate(page.locator("#game-action-4"));
  const wrongCycleText = await page.locator("#screen-content").innerText();
  if (!/blurred band/i.test(wrongCycleText))
    fail(
      spec.name +
        ": STEADY comparison did not explain the blurred, misaligned result.",
    );
  if (/THREE MARKS \/ RECORDED/i.test(wrongCycleText))
    fail(
      spec.name +
        ": the incorrect STEADY cycle incorrectly completed Three Marks.",
    );
  const rejectedMechanismSave = await page.evaluate(() => {
    const envelope = JSON.parse(
      localStorage.getItem("jihanki.game-engine.save.v1") || "null",
    );
    const savedState = envelope?.state || {};
    return {
      status: savedState.questProgress?.["quest-three-marks"]?.status || null,
      relayPowered: savedState.flags?.["cooling-relay-on"] === true,
      threePulseCycle:
        savedState.flags?.["three-pulse-cycle-selected"] === true,
      rubbingGranted: (savedState.inventoryObjectIds || []).includes(
        "obj-return-rubbing",
      ),
    };
  });
  if (
    rejectedMechanismSave.status !== "ready" ||
    !rejectedMechanismSave.relayPowered ||
    rejectedMechanismSave.threePulseCycle ||
    rejectedMechanismSave.rubbingGranted
  )
    fail(
      spec.name +
        ": rejected STEADY alignment must remain ready, retain the powered relay, leave THREE / REST unset and grant no rubbing. " +
        JSON.stringify(rejectedMechanismSave),
    );
  returnChannelActionCoverage.push("COMPARE / reject STEADY");

  // CYCLE is a scene tool in CONTEXT; it is not the permanent meaning of control 06.
  await activate(page.locator("#game-action-7"));
  await ensureContextFlag(
    "pulse-cycle-selector",
    /CURRENT CYCLE \/ THREE \/ REST/i,
    /CURRENT CYCLE \/ THREE \/ REST/i,
    "Pipe Cycle / solved THREE / REST hypothesis",
  );
  await page.waitForFunction(
    () =>
      /CURRENT CYCLE \/ THREE \/ REST/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  returnChannelActionCoverage.push("CONTEXT / select THREE / REST");
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  await activate(page.locator("#game-action-4"));
  await page.waitForFunction(
    () => {
      try {
        const save = JSON.parse(
          localStorage.getItem("jihanki.game-engine.save.v1") || "null",
        );
        return (
          save?.state?.questProgress?.["quest-three-marks"]?.status ===
          "complete"
        );
      } catch {
        return false;
      }
    },
    null,
    { timeout: 10000 },
  );
  const completedMechanismText = await page
    .locator("#screen-content")
    .innerText();
  const completedMechanismSave = await page.evaluate(() => {
    const envelope = JSON.parse(
      localStorage.getItem("jihanki.game-engine.save.v1") || "null",
    );
    const savedState = envelope?.state || {};
    return {
      status: savedState.questProgress?.["quest-three-marks"]?.status || null,
      relayPowered: savedState.flags?.["cooling-relay-on"] === true,
      threePulseCycle:
        savedState.flags?.["three-pulse-cycle-selected"] === true,
      rubbingGranted: (savedState.inventoryObjectIds || []).includes(
        "obj-return-rubbing",
      ),
    };
  });
  if (
    !/MACHINE RESPONSE RECORDED|THREE MARKS/i.test(completedMechanismText) ||
    completedMechanismSave.status !== "complete" ||
    !completedMechanismSave.relayPowered ||
    !completedMechanismSave.threePulseCycle ||
    !completedMechanismSave.rubbingGranted
  )
    fail(
      spec.name +
        ": the correct THREE / REST alignment must complete Three Marks and persist both mechanism inputs plus its reward. " +
        JSON.stringify(completedMechanismSave),
    );

  quietModeAcceptance.threeMarksMuted =
    (await assertQuietMode("Three Marks wrong alignment and successful completion")).muted;
  // POCKET is a Context destination; preserve the existing reward and source slip.
  await activate(page.locator("#game-action-7"));
  await activate(page.locator('#screen-content [data-game-panel="pocket"]'));
  await page.waitForFunction(
    () =>
      /RETURN-CHANNEL RUBBING/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  returnChannelActionCoverage.push("CONTEXT / inspect Pocket reward");
  const immediatePocketText = await page.locator("#screen-content").innerText();
  if (
    !/CARBON SLIP/i.test(immediatePocketText) ||
    !/RETURN-CHANNEL RUBBING/i.test(immediatePocketText)
  )
    fail(
      spec.name +
        ": Pocket did not preserve the source Carbon Slip and fictional rubbing.",
    );
  // Instrument the current page realm; page.reload() below replaces it.
  await installButtonCueAudit(page);
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-context")
    .waitFor({ state: "visible", timeout: 10000 });
  await activate(page.locator("#game-action-8"));
  await page.waitForFunction(
    () =>
      /RETURN CHANNEL/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );

  const returnChannelMetrics = await inspectOverflow(
    page,
    spec.name + " Return Channel",
  );
  const returnChannelAxe = await scanAxe(page, spec.name + " Return Channel");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-return-channel.png"),
    fullPage: true,
    animations: "disabled",
  });

  await activate(page.locator("#game-action-7"));
  await activate(page.locator('#screen-content [data-game-panel="notebook"]'));
  await page.waitForFunction(
    () =>
      /FIELD NOTEBOOK/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  await activate(page.locator("#screen-content [data-game-notebook-return]"));
  await page
    .locator("#screen-content .crt-game-context")
    .waitFor({ state: "visible", timeout: 10000 });
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  returnChannelActionCoverage.push(
    "NOTEBOOK / open and return through Context",
  );

  // HOME must preserve the game save. Capture each boundary so a reload regression
  // can be attributed to the machine exit, browser startup, or game re-entry.
  const readThreeMarksEnvelope = () =>
    page.evaluate(() => {
      let envelope = null;
      let raw = null;
      try {
        raw = localStorage.getItem("jihanki.game-engine.save.v1");
        envelope = raw ? JSON.parse(raw) : null;
      } catch (error) {
        return { rawPresent: Boolean(raw), parseError: String(error) };
      }
      const savedState = envelope?.state || {};
      return {
        rawPresent: Boolean(raw),
        envelopeFormat: envelope?.format || null,
        envelopeSchemaVersion: envelope?.schemaVersion ?? null,
        worldId: envelope?.worldId || savedState.worldId || null,
        exportedAt: envelope?.exportedAt || null,
        savedAt: savedState.savedAt || null,
        questStatus:
          savedState.questProgress?.["quest-three-marks"]?.status || null,
        coolingRelayOn: savedState.flags?.["cooling-relay-on"] === true,
        threePulseCycleSelected:
          savedState.flags?.["three-pulse-cycle-selected"] === true,
        inventoryObjectIds: savedState.inventoryObjectIds || [],
        viewedArchiveRecordIds: savedState.viewedArchiveRecordIds || [],
        confirmedArchiveConnectionIds:
          savedState.confirmedArchiveConnectionIds || [],
      };
    });
  const threeMarksBeforeHome = await readThreeMarksEnvelope();
  if (
    threeMarksBeforeHome.questStatus !== "complete" ||
    !threeMarksBeforeHome.coolingRelayOn ||
    !threeMarksBeforeHome.threePulseCycleSelected ||
    !threeMarksBeforeHome.inventoryObjectIds.includes("obj-carbon-slip") ||
    !threeMarksBeforeHome.inventoryObjectIds.includes("obj-return-rubbing")
  ) {
    fail(
      spec.name +
        ": Three Marks was already absent before HOME; cannot attribute the loss to reload. " +
        JSON.stringify(threeMarksBeforeHome),
    );
  }
  await activate(page.locator("#home-button"));
  await page.waitForFunction(
    () =>
      window.JIHANKI_MACHINE?.getState?.().currentView !== "game" &&
      window.JIHANKI_MACHINE?.getState?.().activeCategory === null,
    null,
    { timeout: 10000 },
  );
  const inactiveActionBank = await page
    .locator("#game-action-buttons")
    .evaluate((element) => ({
      hidden: element.hidden,
      ariaHidden: element.getAttribute("aria-hidden"),
      allDisabled: [
        ...element.querySelectorAll("button[data-game-control]"),
      ].every((button) => button.disabled),
    }));
  if (
    !inactiveActionBank.hidden ||
    inactiveActionBank.ariaHidden !== "true" ||
    !inactiveActionBank.allDisabled
  )
    fail(
      spec.name +
        ": the game-action bank was not fully hidden, aria-hidden and disabled after physical HOME.",
    );
  const threeMarksAfterHome = await readThreeMarksEnvelope();
  await page.reload({ waitUntil: "domcontentloaded" });
  await page
    .locator("#machine-image")
    .waitFor({ state: "visible", timeout: 15000 });
  await page.waitForFunction(
    () => Boolean(window.JIHANKI_MACHINE && window.JIHANKI_ARCHIVE?.length),
    null,
    { timeout: 15000 },
  );
  const threeMarksAfterReload = await readThreeMarksEnvelope();
  quietModeAcceptance.mutePreferenceSurvivedReload =
    (await assertQuietMode("Three Marks after HOME and full reload")).muted;
  await installButtonCueAudit(page);
  const gameCueBaseline = await page.evaluate(() => ({
    plays: window.__jihankiButtonCueCount || 0,
    calls: window.__jihankiButtonSfxCallCount || 0,
    muted: window.JIHANKI_AUDIO?.isMuted?.() === true,
  }));
  await activate(page.locator("#photo"));
  const reentryRecord = page.locator('[data-archive-id="photo-02"]');
  await reentryRecord.waitFor({ state: "visible", timeout: 10000 });
  await activate(reentryRecord);
  const reentryTraceAction = page.locator(
    '#artifact [data-game-trace-action="follow"]',
  );
  await reentryTraceAction.waitFor({ state: "visible", timeout: 10000 });
  await activate(reentryTraceAction);
  await page.locator("#screen-content .crt-game").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await page.waitForFunction(
    () => window.JIHANKI_MACHINE?.getState?.().currentView === "game",
    null,
    { timeout: 10000 },
  );
  const threeMarksAfterGameReentry = await readThreeMarksEnvelope();
  const restoredSceneText = await page.locator("#screen-content").innerText();
  if (!/RETURN CHANNEL/i.test(restoredSceneText)) {
    // A new save starts in the Yard; an existing save may restore Return Channel.
    await activate(page.locator("#game-action-2"));
    await page.waitForFunction(
      () =>
        /RETURN CHANNEL/i.test(
          document.getElementById("screen-content")?.innerText || "",
        ),
      null,
      { timeout: 10000 },
    );
  } else {
    // Re-entry correctly restores the saved Return Channel scene; do not reinterpret FOLLOW as scene entry.
    await page.waitForFunction(
      () => window.JIHANKI_MACHINE?.getState?.().currentView === "game",
      null,
      { timeout: 10000 },
    );
  }
  await activate(page.locator("#game-action-7"));
  await activate(page.locator('#screen-content [data-game-panel="pocket"]'));
  await page.waitForFunction(
    () =>
      /CARBON SLIP/i.test(
        document.getElementById("screen-content")?.innerText || "",
      ),
    null,
    { timeout: 10000 },
  );
  const reentry = await page.evaluate(() => {
    const envelope = JSON.parse(
      localStorage.getItem("jihanki.game-engine.save.v1") || "null",
    );
    const savedState = envelope?.state || {};
    return {
      currentView: window.JIHANKI_MACHINE?.getState?.().currentView || null,
      pocketText: document.getElementById("screen-content")?.innerText || "",
      url: location.pathname,
      questStatus:
        savedState.questProgress?.["quest-three-marks"]?.status || null,
      relayPowered: savedState.flags?.["cooling-relay-on"] === true,
      threePulseCycle:
        savedState.flags?.["three-pulse-cycle-selected"] === true,
      inventoryObjectIds: savedState.inventoryObjectIds || [],
    };
  });
  const threeMarksAfterPocketReturn = await readThreeMarksEnvelope();
  if (
    reentry.currentView !== "game" ||
    !/CARBON SLIP/i.test(reentry.pocketText)
  )
    fail(
      spec.name +
        ": HOME/reload/PHOTO re-entry did not preserve the collected Carbon Slip.",
    );
  if (!/RETURN-CHANNEL RUBBING/i.test(reentry.pocketText))
    fail(
      spec.name +
        ": HOME/reload/PHOTO re-entry did not preserve the completed Return-Channel Rubbing.",
    );
  if (
    reentry.questStatus !== "complete" ||
    !reentry.relayPowered ||
    !reentry.threePulseCycle ||
    !reentry.inventoryObjectIds.includes("obj-carbon-slip") ||
    !reentry.inventoryObjectIds.includes("obj-return-rubbing")
  )
    fail(
      spec.name +
        ": Three Marks was not preserved after the Return Channel HOME/reload/re-entry sequence. " +
        JSON.stringify({
          threeMarksBeforeHome,
          threeMarksAfterHome,
          threeMarksAfterReload,
          threeMarksAfterGameReentry,
          threeMarksAfterPocketReturn,
          reentry,
        }),
    );
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-game-reentry-pocket.png"),
    fullPage: true,
    animations: "disabled",
  });
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-context")
    .waitFor({ state: "visible", timeout: 10000 });
  await activate(page.locator("#game-action-8"));
  await page
    .locator("#screen-content .crt-game-scene")
    .waitFor({ state: "visible", timeout: 10000 });
  const gameCueAuditAfter = await page.evaluate(() => ({
    plays: window.__jihankiButtonCueCount || 0,
    calls: window.__jihankiButtonSfxCallCount || 0,
    muted: window.JIHANKI_AUDIO?.isMuted?.() === true,
  }));
  if (gameCueBaseline.muted) {
    if (
      gameCueAuditAfter.calls <= gameCueBaseline.calls ||
      gameCueAuditAfter.plays !== gameCueBaseline.plays ||
      !gameCueAuditAfter.muted
    )
      fail(
        spec.name +
          ": game actions must continue while muted, with button SFX delegated to the shared owner and playback suppressed. " +
          JSON.stringify({ before: gameCueBaseline, after: gameCueAuditAfter }),
      );
    quietModeAcceptance.gameButtonSfxSuppressed = true;
  } else if (gameCueAuditAfter.plays <= gameCueBaseline.plays) {
    fail(
      spec.name +
        ": in-CRT game action buttons did not play the cabinet press cue.",
    );
  }
  mapFitAudit.push({
    gameButtonFeedback: {
      observed: gameCueAuditAfter.calls > gameCueBaseline.calls,
      plays: gameCueAuditAfter.plays - gameCueBaseline.plays,
      calls: gameCueAuditAfter.calls - gameCueBaseline.calls,
      muted: gameCueAuditAfter.muted,
      playbackSuppressed: gameCueBaseline.muted
        ? gameCueAuditAfter.plays === gameCueBaseline.plays
        : false,
    },
  });
  await activate(page.locator("#home-button"));
  const finalHomeState = await page.evaluate(() => ({
    machine: window.JIHANKI_MACHINE?.getState?.() || null,
    homeBootVisible: Boolean(
      document.querySelector("#screen-content .home-boot"),
    ),
    artifactOpen: Boolean(
      document.getElementById("artifact")?.classList.contains("open"),
    ),
    actionBankHidden: Boolean(
      document.getElementById("game-action-buttons")?.hidden,
    ),
    actionBankAriaHidden:
      document
        .getElementById("game-action-buttons")
        ?.getAttribute("aria-hidden") || null,
  }));
  if (
    finalHomeState.machine?.currentView !== "idle" ||
    finalHomeState.machine?.activeCategory !== null ||
    !finalHomeState.homeBootVisible ||
    finalHomeState.artifactOpen
  ) {
    fail(
      spec.name +
        ": final HOME did not restore the ordinary cabinet state: " +
        JSON.stringify(finalHomeState),
    );
  }

  // Sound Lab is dynamically rendered into the same artifact window; its view
  // controls must receive the same press feedback as cabinet and game buttons.
  await page.evaluate(() => window.JIHANKI_AUDIO?.toggleMute?.(false));
  const soundLabCueBefore = await page.evaluate(() => ({
    play: window.__jihankiButtonCueCount || 0,
    calls: window.__jihankiButtonSfxCallCount || 0,
    muted: window.JIHANKI_AUDIO?.isMuted?.() ?? null,
  }));
  await activate(page.locator("#sound"));
  await page.locator("#artifact .sound-installation").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const soundLabGeometry = await page.evaluate(() => {
    const panel = document.querySelector("#artifact .artifact-window");
    const home = document.getElementById("home-button");
    const archiveControl = document.querySelector("#products .product");
    const close = document.getElementById("artifact-close");
    if (!panel || !home || !close) return null;
    const panelRect = panel.getBoundingClientRect();
    return {
      viewportWidth: innerWidth,
      viewportHeight: innerHeight,
      panelWidth: panelRect.width,
      panelHeight: panelRect.height,
      panelLeft: panelRect.left,
      panelTop: panelRect.top,
      panelRight: panelRect.right,
      panelBottom: panelRect.bottom,
      panelWidthRatio: panelRect.width / innerWidth,
      panelHeightRatio: panelRect.height / innerHeight,
      panelMaxWidth: getComputedStyle(panel).maxWidth,
      homeInToolbar: Boolean(home.closest(".artifact-window-tools")),
      homePointerEvents: getComputedStyle(home).pointerEvents,
      archivePointerEvents: archiveControl
        ? getComputedStyle(archiveControl).pointerEvents
        : null,
      closeVisible: close.getBoundingClientRect().height > 0,
      closeInToolbar: Boolean(close.closest(".artifact-window-tools")),
      backgroundIsolated: document.body.classList.contains("sound-lab-open"),
      scrollHeight: panel.scrollHeight,
      clientHeight: panel.clientHeight,
    };
  });
  if (
    !soundLabGeometry ||
    soundLabGeometry.panelWidthRatio < 0.995 ||
    soundLabGeometry.panelWidthRatio > 1.005 ||
    soundLabGeometry.panelHeightRatio < 0.995 ||
    soundLabGeometry.panelHeightRatio > 1.005 ||
    Math.abs(soundLabGeometry.panelLeft) > 1 ||
    Math.abs(soundLabGeometry.panelTop) > 1 ||
    Math.abs(soundLabGeometry.panelRight - soundLabGeometry.viewportWidth) >
      1 ||
    Math.abs(soundLabGeometry.panelBottom - soundLabGeometry.viewportHeight) >
      1 ||
    soundLabGeometry.panelMaxWidth !== "none" ||
    soundLabGeometry.homeInToolbar ||
    soundLabGeometry.homePointerEvents !== "none" ||
    soundLabGeometry.archivePointerEvents !== "none" ||
    !soundLabGeometry.closeVisible ||
    !soundLabGeometry.closeInToolbar ||
    !soundLabGeometry.backgroundIsolated
  )
    fail(
      spec.name +
        ": Sound Lab must fill the viewport, use X to close and isolate the cabinet: " +
        JSON.stringify(soundLabGeometry),
    );
  mapFitAudit.push({ soundLabFloatingWorkspace: soundLabGeometry });
  await page.evaluate(() => {
    window.__soundLabViewClickCount = 0;
    document.addEventListener(
      "click",
      (event) => {
        if (event.target?.closest?.('[data-sound-view="instrument"]'))
          window.__soundLabViewClickCount += 1;
      },
      true,
    );
  });
  const instrumentViewButton = page.locator(
    '#artifact [data-sound-view="instrument"]',
  );
  await activate(instrumentViewButton);
  await page.waitForTimeout(150);
  const soundLabCueAfter = await page.evaluate(() => ({
    play: window.__jihankiButtonCueCount || 0,
    calls: window.__jihankiButtonSfxCallCount || 0,
    muted: window.JIHANKI_AUDIO?.isMuted?.() ?? null,
    viewClicks: window.__soundLabViewClickCount || 0,
    instrumentPressed:
      document
        .querySelector('#artifact [data-sound-view="instrument"]')
        ?.getAttribute("aria-pressed") || null,
    activeView:
      document
        .querySelector("#artifact [data-sound-view].is-active")
        ?.getAttribute("data-sound-view") || null,
    customSfxMode:
      document
        .querySelector('#artifact [data-sound-view="instrument"]')
        ?.getAttribute("data-jihanki-sfx") || null,
  }));
  if (soundLabCueAfter.calls <= soundLabCueBefore.calls)
    fail(
      spec.name +
        ": Sound Lab press cue diagnostic " +
        JSON.stringify({ before: soundLabCueBefore, after: soundLabCueAfter }),
    );
  if (soundLabCueAfter.calls <= soundLabCueBefore.calls)
    fail(
      spec.name + ": Sound Lab controls did not call the shared button cue.",
    );
  if (soundLabCueAfter.muted)
    fail(spec.name + ": Sound Lab press cue was muted during browser QA.");
  if (soundLabCueAfter.play <= soundLabCueBefore.play)
    fail(
      spec.name +
        ": Sound Lab called the button SFX API but did not attempt button-sound playback (" +
        JSON.stringify({ before: soundLabCueBefore, after: soundLabCueAfter }) +
        ").",
    );
  mapFitAudit.push({
    soundLabButtonFeedback: {
      observed: soundLabCueAfter.calls > soundLabCueBefore.calls,
      sfxCalls: soundLabCueAfter.calls - soundLabCueBefore.calls,
      playbackAttempts: soundLabCueAfter.play - soundLabCueBefore.play,
      muted: soundLabCueAfter.muted,
    },
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "sound-lab-before-close"),
  );
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () =>
      !document.getElementById("artifact")?.classList.contains("open") &&
      !document.body.classList.contains("sound-lab-open") &&
      Boolean(document.querySelector("#screen-content .home-boot")),
    null,
    { timeout: 5000 },
  );
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "sound-lab-after-close-home-boot"),
  );
  // Keep this baseline HOME transition deterministic without changing the
  // machine's rare authored anomaly behaviour for the rest of the session.
  await page.evaluate(() => {
    const anomalies = window.JIHANKI_ANOMALIES;
    if (!anomalies?.maybe) return;
    const originalMaybe = anomalies.maybe;
    anomalies.maybe = (trigger) => {
      anomalies.maybe = originalMaybe;
      return false;
    };
  });
  // The physical HOME control becomes available again after X closes the panel.
  await activate(page.locator("#home-button"));
  await page.waitForFunction(
    () => Boolean(document.querySelector("#screen-content .home-boot")),
    null,
    { timeout: 5000 },
  );
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "physical-home-reset"),
  );

  // Atlas is the single Home archive entry; Chronicle lives inside its WHEN lens.
  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "machine",
    "atlas-open",
    async () => {
      await activate(page.locator('[data-home-action="map"]'));
      await page.locator("#artifact .atlas-shell").waitFor({
        state: "visible",
        timeout: 10000,
      });
    },
  );
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "machine:atlas-open", "machine"),
  );
  const atlasDialogName = await page
    .locator("#artifact")
    .getAttribute("aria-label");
  const atlasShellHeadingCount = await page
    .locator("#artifact .atlas-shell h1")
    .count();
  const duplicateDialogHeadingCount = await page
    .locator("#artifact #artifact-dialog-title")
    .count();
  if (
    atlasDialogName !== "TRACE ATLAS" ||
    duplicateDialogHeadingCount !== 0 ||
    atlasShellHeadingCount < 1
  )
    fail(
      spec.name +
        ": Atlas dialog naming or single-heading contract failed: " +
        JSON.stringify({
          atlasDialogName,
          atlasShellHeadingCount,
          duplicateDialogHeadingCount,
        }),
    );
  await page
    .locator('#artifact [data-atlas-current-view="territory"]')
    .waitFor({
      state: "visible",
      timeout: 10000,
    });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-entry-territory-before-screenshot",
    ),
  );
  await page.locator("#artifact .map-canvas").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await page.waitForTimeout(60);
  await measureModuleOperation(
    page,
    moduleOperationSamples,
    "machine",
    "atlas-view-switch",
    async () => {
      await activate(page.locator('#artifact [data-atlas-view="chronicle"]'));
      await page.waitForFunction(
        () =>
          document
            .querySelector('#artifact [data-atlas-view="chronicle"]')
            ?.getAttribute("aria-pressed") === "true" &&
          Boolean(document.querySelector("#artifact .temporal-archive")),
        null,
        { timeout: 10000 },
      );
    },
    { targetView: "chronicle" },
  );
  for (let repetition = 0; repetition < 4; repetition += 1) {
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "machine",
      "atlas-view-switch",
      async () => {
        await activate(page.locator('#artifact [data-atlas-view="territory"]'));
        await page.locator("#artifact .atlas-shell").waitFor({
          state: "visible",
          timeout: 10000,
        });
      },
      { targetView: "territory", repetition: repetition + 1 },
    );
    await measureModuleOperation(
      page,
      moduleOperationSamples,
      "machine",
      "atlas-view-switch",
      async () => {
        await activate(page.locator('#artifact [data-atlas-view="chronicle"]'));
        await page.locator("#artifact .temporal-archive").waitFor({
          state: "visible",
          timeout: 10000,
        });
      },
      { targetView: "chronicle", repetition: repetition + 1 },
    );
  }
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "machine:atlas-chronicle-initial-mount",
      "machine",
    ),
  );
  await page
    .locator("#artifact .temporal-archive")
    .waitFor({ state: "visible", timeout: 10000 });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "atlas-chronicle-initial-mount"),
  );
  const directRenderApiSamples = await page.evaluate(() => {
    const atlas = window.JIHANKI_ATLAS;
    const temporal = window.JIHANKI_TEMPORAL;
    if (
      typeof atlas?.render !== "function" ||
      typeof atlas?.currentViewMarkup !== "function" ||
      typeof atlas?.normalizeState !== "function" ||
      typeof temporal?.render !== "function"
    ) {
      throw new Error(
        "Atlas/Temporal render APIs are not available for profiling.",
      );
    }
    const samples = [];
    const measure = (owner, operation, view, invoke) => {
      invoke(); // warm-up, excluded from samples
      for (let repetition = 1; repetition <= 5; repetition += 1) {
        const startedAt = performance.now();
        invoke();
        samples.push({
          owner,
          operation,
          view,
          repetition,
          durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
        });
      }
    };
    for (const view of atlas.views().map((item) => item.id)) {
      const state = atlas.normalizeState(view, {});
      measure("atlas", "render", view, () => atlas.render(view, state));
      measure("atlas", "current-view-markup", view, () =>
        atlas.currentViewMarkup(view, state),
      );
    }
    measure("temporal", "render", "chronicle", () => temporal.render());
    return samples;
  });
  renderApiSamples.push(...directRenderApiSamples);

  moduleTraceCaptures.push(
    await captureChromiumPerformanceTrace(
      page,
      spec.name + "-atlas-render-cycle",
      async () => {
        for (const view of [
          "territory",
          "chronicle",
          "constellations",
          "trajectories",
          "chronicle",
        ]) {
          await activate(
            page.locator('#artifact [data-atlas-view="' + view + '"]'),
          );
          await page.waitForFunction(
            (expected) =>
              document
                .querySelector("#artifact .atlas-shell")
                ?.getAttribute("data-atlas-current-view") === expected,
            view,
            { timeout: 10000 },
          );
        }
      },
    ),
  );

  const chronologyAudit = await page.evaluate(() => {
    const root = document.querySelector("#artifact .temporal-archive");
    const records = [...(root?.querySelectorAll(".temporal-record") || [])];
    const dayDates = records
      .map((button) => button.dataset.temporalDate || "")
      .filter((value) => /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2})?$/.test(value));
    return {
      recordCards: records.length,
      dayDates,
      precisionNoteCount:
        root?.querySelectorAll(".temporal-precision-note").length || 0,
      precisionNote:
        root?.querySelector(".temporal-precision-note")?.textContent || "",
      yearOnlyBuckets:
        root?.querySelectorAll(".temporal-year-only").length || 0,
      fakeTiles:
        root?.querySelectorAll(
          ".temporal-record-placeholder, .temporal-gap, .temporal-echo",
        ).length || 0,
      actions: [
        ...(root?.querySelectorAll(".temporal-actions button") || []),
      ].map((button) => button.textContent.trim()),
      hasMapAction: Boolean(root?.querySelector("[data-temporal-map]")),
      hasJumpAction: Boolean(root?.querySelector("[data-temporal-scroll]")),
      repeatedDashboard: Boolean(
        root?.querySelector(
          ".temporal-lead-grid, .temporal-summary, .temporal-locality, .temporal-now, .temporal-timeline-heading, .temporal-year-stamp",
        ),
      ),
      stats: window.JIHANKI_TEMPORAL?.stats?.() || null,
    };
  });
  if (!chronologyAudit.recordCards || !chronologyAudit.stats?.total)
    fail(
      spec.name + ": archive timeline did not render the catalogue records.",
    );
  if (
    chronologyAudit.actions.length !== 1 ||
    chronologyAudit.actions[0] !== "Random record" ||
    chronologyAudit.hasMapAction ||
    chronologyAudit.hasJumpAction
  )
    fail(
      spec.name +
        ": Chronicle exposes redundant navigation controls: " +
        JSON.stringify(chronologyAudit),
    );
  if (chronologyAudit.repeatedDashboard)
    fail(
      spec.name +
        ": Chronicle repeats catalogue/year statistics in multiple summary blocks.",
    );
  if (chronologyAudit.stats.year) {
    if (
      chronologyAudit.precisionNoteCount !== 1 ||
      !/order within a year is unknown/i.test(chronologyAudit.precisionNote)
    )
      fail(
        spec.name +
          ": Chronicle must explain year-only ordering once, not once per block or year.",
      );
    if (chronologyAudit.yearOnlyBuckets < 1)
      fail(
        spec.name +
          ": year-only records are not separated from precise chronology entries.",
      );
  } else if (chronologyAudit.precisionNoteCount) {
    fail(
      spec.name +
        ": Chronicle shows a year-only explanation when no year-only records exist.",
    );
  }
  const sortedDayDates = chronologyAudit.dayDates
    .slice()
    .sort((a, b) => b.localeCompare(a));
  if (
    JSON.stringify(chronologyAudit.dayDates) !== JSON.stringify(sortedDayDates)
  )
    fail(spec.name + ": exact-date chronology records are not newest-first.");
  if (chronologyAudit.fakeTiles)
    fail(
      spec.name +
        ": chronology still contains empty-year or fake-thumbnail placeholders.",
    );

  await page.screenshot({
    path: resolve(outputDir, spec.name + "-atlas-chronicle.png"),
    fullPage: true,
    animations: "disabled",
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-chronicle-after-first-fullpage-screenshot",
    ),
  );

  // M16 route: Chronicle -> canonical Memory Weave source -> its contextual
  // date affordance -> Atlas Chronicle -> exact source -> same Atlas view.
  const chroniclePhoto251 = page.locator(
    '#artifact .atlas-chronicle .temporal-record[data-temporal-open="photo-251"]',
  );
  await chroniclePhoto251.evaluate((element) => {
    const year = element.closest("details.temporal-year");
    if (year) year.open = true;
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "chronicle-photo-251-after-year-expanded",
    ),
  );
  await chroniclePhoto251.waitFor({ state: "visible", timeout: 10000 });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "chronicle-photo-251-after-year-wait-before-click",
    ),
  );
  await activate(chroniclePhoto251);
  await page.locator("#artifact .artifact-title").waitFor({
    state: "visible",
    timeout: 10000,
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "chronicle-photo-251-after-scroll-and-open",
    ),
  );
  const chronicleSourceTitle = await page
    .locator("#artifact .artifact-title")
    .innerText();
  const chronicleDateAction = page.locator(
    '#artifact [data-experience-profile="memory-weave-photo-251"][data-experience-affordance="open-date-in-chronicle"]',
  );
  await chronicleDateAction.waitFor({ state: "visible", timeout: 10000 });
  if (chronicleSourceTitle.trim() !== "Uno-Misaki Tunnel — named portal")
    fail(
      spec.name +
        ": Chronicle did not open the selected canonical photo-251 source: " +
        chronicleSourceTitle,
    );
  await activate(chronicleDateAction);
  await page.locator("#artifact .atlas-chronicle .temporal-archive").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const contextualChronicleReturn = await page.evaluate(() => ({
    dialogName: document.getElementById("artifact")?.getAttribute("aria-label"),
    focusedRecordId:
      document
        .querySelector("#artifact .atlas-focus-record-heading small")
        ?.textContent?.trim() || null,
    focusedRecordTitle:
      document
        .querySelector("#artifact .atlas-focus-record > strong")
        ?.textContent?.trim() || null,
    returnControl: Boolean(
      document.querySelector("#artifact [data-return-experience-record]"),
    ),
  }));
  if (
    contextualChronicleReturn.dialogName !== "TRACE ATLAS" ||
    contextualChronicleReturn.focusedRecordId !== "photo-251" ||
    contextualChronicleReturn.focusedRecordTitle !==
      "Uno-Misaki Tunnel — named portal" ||
    !contextualChronicleReturn.returnControl
  )
    fail(
      spec.name +
        ": Chronicle date affordance lost its canonical focus or exact source-return affordance: " +
        JSON.stringify(contextualChronicleReturn),
    );
  await activate(page.locator("#artifact [data-return-experience-record]"));
  await page.locator("#artifact .artifact-title").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const returnedChronicleSource = await page
    .locator("#artifact .artifact-title")
    .innerText();
  if (returnedChronicleSource.trim() !== "Uno-Misaki Tunnel — named portal")
    fail(
      spec.name +
        ": Chronicle date affordance did not return to its exact canonical source record.",
    );
  await page.locator("#artifact [data-return-atlas]").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await activate(page.locator("#artifact [data-return-atlas]"));
  await page
    .locator(
      '#artifact .atlas-chronicle .temporal-record[data-temporal-open="photo-251"]',
    )
    .waitFor({ state: "visible", timeout: 10000 });
  mapFitAudit.push({
    chronicleToCanonicalRecord: "photo-251",
    contextualAffordance: "open-date-in-chronicle",
    focusedRecordId: contextualChronicleReturn.focusedRecordId,
    exactSourceReturn: returnedChronicleSource.trim(),
    restoredAtlasView: "chronicle",
  });

  await activate(page.locator('#artifact [data-atlas-view="territory"]'));
  await page.locator("#artifact .map-canvas").waitFor({
    state: "visible",
    timeout: 10000,
  });

  if (await page.locator("#artifact [data-map-mode]").count())
    fail(
      spec.name +
        ": Territory still exposes the retired duplicate map-mode switcher.",
    );

  const territoryMetrics = await page.evaluate(() => {
    const canvas = document.querySelector("#artifact .map-canvas");
    const layer = canvas?.querySelector(".map-pan-layer");
    const canvasRect = canvas?.getBoundingClientRect();
    const pins = [...(layer?.querySelectorAll(".map-pin") || [])];
    const overflow = pins.filter((pin) => {
      const rect = pin.getBoundingClientRect();
      return (
        rect.left < canvasRect.left - 1 ||
        rect.top < canvasRect.top - 1 ||
        rect.right > canvasRect.right + 1 ||
        rect.bottom > canvasRect.bottom + 1
      );
    });
    const legend = canvas
      ?.closest(".memory-map-panel")
      ?.querySelector(".map-legend");
    return {
      pinCount: pins.length,
      outsideCount: overflow.length,
      scale: Number(layer?.dataset.panScale || 0),
      legendFontSize: legend
        ? parseFloat(getComputedStyle(legend).fontSize)
        : 0,
      hasUnplotted: Boolean(
        document.querySelector("#artifact .atlas-unplotted"),
      ),
    };
  });
  if (
    !territoryMetrics.pinCount ||
    !territoryMetrics.scale ||
    territoryMetrics.outsideCount
  )
    fail(
      spec.name + ": Atlas Territory did not fit its visible geographic pins.",
    );
  if (!spec.mobile && territoryMetrics.legendFontSize < 11)
    fail(
      spec.name + ": Atlas Territory legend is too small in the wide CRT view.",
    );
  mapFitAudit.push({ atlasTerritory: territoryMetrics });
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-atlas-territory.png"),
    fullPage: true,
    animations: "disabled",
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-lens-territory-after-screenshot",
    ),
  );

  // Constellations: source-defined record links stay separate from place membership.
  await activate(page.locator('#artifact [data-atlas-view="constellations"]'));
  // Atlas deliberately preserves a focused canonical record across lenses.
  // Use its explicit search-return control before testing the unfiltered index.
  const clearFocusedConstellation = page.locator(
    "#artifact .atlas-constellation-detail [data-atlas-clear-record]",
  );
  if (await clearFocusedConstellation.count())
    await activate(clearFocusedConstellation);
  await page.locator("#artifact .atlas-constellations").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const constellationResults = page.locator("#artifact .atlas-record-result");
  await constellationResults.first().waitFor({
    state: "visible",
    timeout: 10000,
  });
  const focusedRecordId = await constellationResults
    .first()
    .getAttribute("data-atlas-record");
  await activate(constellationResults.first());
  await page.locator("#artifact .atlas-record-connections").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const constellationAudit = await page.evaluate(() => {
    const root = document.querySelector(
      "#artifact .atlas-constellation-detail",
    );
    const cards = [...(root?.querySelectorAll(".atlas-connection-card") || [])];
    return {
      links: cards.length,
      directed:
        root?.querySelectorAll(".atlas-connection-card--directed").length || 0,
      unspecified:
        root?.querySelectorAll(".atlas-connection-card--unspecified").length ||
        0,
      labelled:
        root?.querySelectorAll(".atlas-connection-relationship strong")
          .length || 0,
      endpoints:
        root?.querySelectorAll(".atlas-connection-node button").length || 0,
      placeMembership: Boolean(root?.querySelector(".atlas-record-locations")),
      explanation:
        root?.querySelector(".atlas-record-locations p")?.textContent || "",
      graphLines:
        root?.querySelectorAll("svg, line, .map-connections").length || 0,
      hasSourceAction: Boolean(root?.querySelector("[data-atlas-open-record]")),
    };
  });
  if (
    !constellationAudit.links ||
    !constellationAudit.directed ||
    !constellationAudit.labelled ||
    constellationAudit.endpoints < 2 ||
    !constellationAudit.placeMembership ||
    !constellationAudit.hasSourceAction ||
    constellationAudit.graphLines
  )
    fail(
      spec.name +
        ": Constellations did not show source-labelled endpoint connections and separate place context.",
    );
  if (!/not proof/i.test(constellationAudit.explanation))
    fail(
      spec.name +
        ": Constellations does not explain the limits of shared place membership.",
    );
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-atlas-constellations.png"),
    fullPage: true,
    animations: "disabled",
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-lens-constellations-after-screenshot",
    ),
  );

  // Opening a canonical source record must retain a contextual Back to Atlas action;
  // the normal artifact X remains an independent close action.
  await activate(page.locator("#artifact [data-atlas-open-record]").first());
  await page.locator("#artifact [data-return-atlas]").waitFor({
    state: "visible",
    timeout: 10000,
  });
  await activate(page.locator("#artifact [data-return-atlas]"));
  await page.locator("#artifact .atlas-constellation-detail").waitFor({
    state: "visible",
    timeout: 10000,
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(page, "atlas-source-record-return"),
  );

  // Chronicle reuses the existing temporal renderer and its date-precision model.
  await activate(page.locator('#artifact [data-atlas-view="chronicle"]'));
  await page.locator("#artifact .temporal-archive").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const atlasChronicle = await page.evaluate(() => {
    const root = document.querySelector(
      "#artifact .atlas-chronicle .temporal-archive",
    );
    return {
      stats: window.JIHANKI_TEMPORAL?.stats?.() || null,
      records: root?.querySelectorAll(".temporal-record").length || 0,
      precisionNoteCount:
        root?.querySelectorAll(".temporal-precision-note").length || 0,
      repeatedDashboard: Boolean(
        root?.querySelector(
          ".temporal-lead-grid, .temporal-summary, .temporal-locality, .temporal-now",
        ),
      ),
      atlasStats: Boolean(
        document.querySelector("#artifact .atlas-chronicle-stats"),
      ),
      focusDateDuplicate: Boolean(
        document.querySelector("#artifact .atlas-focus-date"),
      ),
    };
  });
  if (!atlasChronicle.stats?.total || !atlasChronicle.records)
    fail(spec.name + ": Atlas Chronicle did not reuse the canonical timeline.");
  if (atlasChronicle.stats.year && atlasChronicle.precisionNoteCount !== 1)
    fail(
      spec.name +
        ": Atlas Chronicle does not show the single year-only precision note.",
    );
  if (
    atlasChronicle.repeatedDashboard ||
    atlasChronicle.atlasStats ||
    atlasChronicle.focusDateDuplicate
  )
    fail(
      spec.name +
        ": Atlas Chronicle repeats chronology statistics or the focused record date.",
    );
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-lens-chronicle-before-screenshot",
    ),
  );
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-atlas-chronicle.png"),
    fullPage: true,
    animations: "disabled",
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-lens-chronicle-after-screenshot",
    ),
  );

  // The same selected archive record remains the active trace when changing lenses.
  const chronicleFocusId = await page
    .locator("#artifact .atlas-focus-record-heading small")
    .innerText();
  if (!focusedRecordId || chronicleFocusId.trim() !== focusedRecordId)
    fail(
      spec.name +
        ": Chronicle lost the focused record when switching from Constellations.",
    );

  await activate(page.locator('#artifact [data-atlas-view="territory"]'));
  await page.locator("#artifact .atlas-focus-record").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const territoryFocusId = await page
    .locator("#artifact .atlas-focus-record-heading small")
    .innerText();
  if (territoryFocusId.trim() !== focusedRecordId)
    fail(
      spec.name + ": Territory lost the focused record when switching lenses.",
    );

  await activate(page.locator('#artifact [data-atlas-view="trajectories"]'));
  await page.locator("#artifact .atlas-focus-record").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const trajectoryFocusId = await page
    .locator("#artifact .atlas-focus-record-heading small")
    .innerText();
  if (trajectoryFocusId.trim() !== focusedRecordId)
    fail(
      spec.name +
        ": Trajectories lost the focused record when switching lenses.",
    );

  // Trajectories: authored sequence order and no inferred route geometry.
  await activate(page.locator('#artifact [data-atlas-view="trajectories"]'));
  await page.locator("#artifact .atlas-trajectory-index-item").first().waitFor({
    state: "visible",
    timeout: 10000,
  });
  const trajectoryIndex = await page.evaluate(() => {
    const card = document.querySelector(
      "#artifact .atlas-trajectory-index-item",
    );
    return {
      stops: [
        ...(card?.querySelectorAll(".atlas-trajectory-index-stops li button") ||
          []),
      ].map((button) => button.textContent.trim()),
      routeGeometry: Boolean(card?.querySelector("svg, line, path")),
      summary: card?.innerText || "",
    };
  });
  if (trajectoryIndex.stops.length < 2 || trajectoryIndex.routeGeometry)
    fail(
      spec.name +
        ": Trajectories does not preserve an ordered, non-geometric stop sequence.",
    );
  await activate(page.locator("#artifact [data-atlas-trail]").first());
  await page.locator("#artifact .atlas-trajectory-stops").waitFor({
    state: "visible",
    timeout: 10000,
  });
  const trajectoryDetail = await page.evaluate(() => ({
    hasDisclaimer: /does not draw route geometry/i.test(
      document.querySelector("#artifact .atlas-trajectory")?.innerText || "",
    ),
    hasMediaAction: Boolean(
      document.querySelector(
        "#artifact .atlas-trajectory [data-atlas-open-record]",
      ),
    ),
    routeGeometry: Boolean(
      document.querySelector(
        "#artifact .atlas-trajectory svg, #artifact .atlas-trajectory line",
      ),
    ),
  }));
  if (!trajectoryDetail.hasDisclaimer || trajectoryDetail.routeGeometry)
    fail(spec.name + ": Trajectory detail implies unsupported route geometry.");
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-lens-trajectories-before-screenshot",
    ),
  );
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-atlas-trajectories.png"),
    fullPage: true,
    animations: "disabled",
  });
  performanceCheckpoints.push(
    await capturePerformanceCheckpoint(
      page,
      "atlas-lens-trajectories-after-screenshot",
    ),
  );

  // Simulate the ambient loop having stopped while Atlas was open. Closing
  // the trace must resume it without requiring a HOME press.
  await page.waitForTimeout(60);
  const cueCountBeforeClose = await page.evaluate(
    () => window.__jihankiButtonCueCount || 0,
  );
  await page.evaluate(() => window.JIHANKI_AUDIO.stop());
  const ambientBeforeClose = await page.evaluate(
    () => window.JIHANKI_AUDIO?.getState?.().ambientPlaying,
  );
  if (ambientBeforeClose !== false)
    fail(
      spec.name + ": ambient test precondition did not pause the machine loop.",
    );
  await activate(page.locator("#artifact-close"));
  await page.waitForFunction(
    () => {
      const state = window.JIHANKI_AUDIO?.getState?.();
      return Boolean(state && (state.ambientPlaying || state.ambientPlayError));
    },
    null,
    { timeout: 5000 },
  );
  const atlasAudioState = await page.evaluate(() => {
    const state = window.JIHANKI_AUDIO?.getState?.();
    return {
      buttonCueCount: window.__jihankiButtonCueCount || 0,
      ambientPlaying: state?.ambientPlaying ?? false,
      ambientRequested: state?.ambientRequested ?? false,
      ambientPlayError: state?.ambientPlayError ?? null,
      activeOwners: state?.activeOwners || [],
    };
  });
  if (atlasAudioState.buttonCueCount <= cueCountBeforeClose)
    fail(spec.name + ": closing Atlas did not play the cabinet press sound.");
  if (
    !atlasAudioState.ambientPlaying ||
    !atlasAudioState.ambientRequested ||
    atlasAudioState.ambientPlayError
  ) {
    fail(
      spec.name +
        ": ambient sound did not resume when Atlas closed: " +
        JSON.stringify({
          requested: atlasAudioState.ambientRequested,
          playing: atlasAudioState.ambientPlaying,
          playError: atlasAudioState.ambientPlayError,
          activeOwners: atlasAudioState.activeOwners,
        }),
    );
  }
  atlasAudioAudit = {
    tested: true,
    atlasButtonCueObserved: atlasAudioState.buttonCueCount > 0,
    closeButtonCueObserved:
      atlasAudioState.buttonCueCount > cueCountBeforeClose,
    ambientWasStoppedBeforeClose: ambientBeforeClose === false,
    ambientResumedOnClose: atlasAudioState.ambientPlaying,
    ambientPlayError: atlasAudioState.ambientPlayError,
    activeOwnersAfterClose: atlasAudioState.activeOwners,
  };
  mapFitAudit.push({
    atlasConstellations: constellationAudit,
    atlasChronicle: atlasChronicle.stats,
    atlasTrajectories: trajectoryDetail,
    atlasAudio: atlasAudioAudit,
  });

  const sessionPerformanceAudit = await page.evaluate(() => {
    const round = (value) =>
      Number.isFinite(value) ? Math.round(value * 100) / 100 : null;
    window.__jihankiFlushPerformanceSegment?.();
    const segments = JSON.parse(
      sessionStorage.getItem("__jihankiBrowserQaPerformanceSegments") || "[]",
    );
    const resources = segments.map(
      (segment) => segment.sameOriginResources || {},
    );
    const longTasks = segments.map((segment) => segment.longTasks || {});
    const byType = {};
    for (const resource of resources) {
      for (const [type, count] of Object.entries(
        resource.byInitiatorType || {},
      )) {
        byType[type] = (byType[type] || 0) + count;
      }
    }
    const largest = resources
      .flatMap((resource) => resource.largest || [])
      .sort(
        (a, b) =>
          Number(b.decodedBytes || b.encodedBytes || 0) -
          Number(a.decodedBytes || a.encodedBytes || 0),
      )
      .slice(0, 10);
    const taskEntries = longTasks.flatMap((entry) => entry.longest || []);
    return {
      documentSegments: segments.length,
      documentNavigations: segments.map((segment, index) => ({
        index: index + 1,
        documentIndex: Number.isFinite(segment.documentIndex)
          ? segment.documentIndex
          : index,
        documentPath: segment.pagePath || null,
        capturedAt: segment.capturedAt,
        navigation: segment.navigation,
      })),
      resourceSegments: segments.map((segment, index) => ({
        segmentId: "document-reload-tail-" + (index + 1),
        label: "document-reload-tail",
        documentIndex: Number.isFinite(segment.documentIndex)
          ? segment.documentIndex
          : index,
        documentPath: segment.pagePath || null,
        capturedAt: segment.capturedAt,
        entries: segment.sameOriginResources?.resourceEntries || [],
      })),
      sameOriginResources: {
        count: resources.reduce((sum, item) => sum + (item.count || 0), 0),
        encodedBytes: resources.reduce(
          (sum, item) => sum + (item.encodedBytes || 0),
          0,
        ),
        transferBytes: resources.reduce(
          (sum, item) => sum + (item.transferBytes || 0),
          0,
        ),
        byInitiatorType: byType,
        largest,
      },
      longTasks: {
        supported: longTasks.some((entry) => entry.supported),
        count: longTasks.reduce((sum, item) => sum + (item.count || 0), 0),
        totalDurationMs: round(
          longTasks.reduce((sum, item) => sum + (item.totalDurationMs || 0), 0),
        ),
        maxDurationMs: round(
          longTasks.reduce(
            (max, item) => Math.max(max, item.maxDurationMs || 0),
            0,
          ),
        ),
        longest: taskEntries
          .sort((a, b) => b.durationMs - a.durationMs)
          .slice(0, 8),
      },
    };
  });

  const initialResources = initialPerformanceAudit.sameOriginResources;
  const sessionResources = sessionPerformanceAudit.sameOriginResources;
  const initialTasks = initialPerformanceAudit.longTasks;
  const sessionTasks = sessionPerformanceAudit.longTasks;
  const checkpointResourceEntries = performanceCheckpoints.flatMap(
    (checkpoint) => checkpoint.resourceEntries || [],
  );
  const checkpointByInitiatorType = {};
  for (const entry of checkpointResourceEntries) {
    const type = String(entry.initiatorType || "other");
    checkpointByInitiatorType[type] =
      (checkpointByInitiatorType[type] || 0) + 1;
  }
  const checkpointEncodedBytes = checkpointResourceEntries.reduce(
    (sum, entry) => sum + Number(entry.encodedBytes || 0),
    0,
  );
  const checkpointTransferBytes = checkpointResourceEntries.reduce(
    (sum, entry) => sum + Number(entry.transferBytes || 0),
    0,
  );
  const checkpointLargest = checkpointResourceEntries
    .map((entry) => ({
      path: (() => {
        try {
          return new URL(entry.url, baseUrl).pathname;
        } catch (_) {
          return entry.url;
        }
      })(),
      decodedBytes: Number(entry.decodedBytes || 0),
      encodedBytes: Number(entry.encodedBytes || 0),
      transferBytes: Number(entry.transferBytes || 0),
      durationMs: Number(entry.durationMs || 0),
      initiatorType: entry.initiatorType || "other",
    }))
    .sort(
      (a, b) =>
        Number(b.decodedBytes || b.encodedBytes || 0) -
        Number(a.decodedBytes || a.encodedBytes || 0),
    )
    .slice(0, 10);
  const cumulativeByInitiatorType = { ...initialResources.byInitiatorType };
  for (const [type, count] of Object.entries(
    sessionResources.byInitiatorType,
  )) {
    cumulativeByInitiatorType[type] =
      (cumulativeByInitiatorType[type] || 0) + count;
  }
  for (const [type, count] of Object.entries(checkpointByInitiatorType)) {
    cumulativeByInitiatorType[type] =
      (cumulativeByInitiatorType[type] || 0) + count;
  }
  const cumulativeLargest = [
    ...(initialResources.largest || []),
    ...(sessionResources.largest || []),
    ...checkpointLargest,
  ]
    .sort(
      (a, b) =>
        Number(b.decodedBytes || b.encodedBytes || 0) -
        Number(a.decodedBytes || a.encodedBytes || 0),
    )
    .slice(0, 10);
  const resourceRequestSegments = [
    {
      segmentId: "initial-cabinet-home",
      label: "initial-cabinet-home",
      documentIndex: initialPerformanceAudit.documentIndex || 0,
      documentPath: initialPerformanceAudit.documentPath || "/",
      capturedAt: initialPerformanceAudit.capturedAt || null,
      entries: initialPerformanceAudit.resourceEntries || [],
    },
    ...performanceCheckpoints.map((checkpoint, index) => ({
      segmentId: checkpoint.label + "-" + (index + 1),
      label: checkpoint.label,
      documentIndex: checkpoint.documentIndex,
      documentPath: checkpoint.documentPath,
      capturedAt: checkpoint.capturedAt,
      entries: checkpoint.resourceEntries || [],
      imageElements: checkpoint.imageElements || [],
    })),
    ...(sessionPerformanceAudit.resourceSegments || []),
  ];
  const resourceRequestAnalysis = analyzeResourceRequestSegments(
    resourceRequestSegments,
  );
  const initialPerformanceReport = { ...initialPerformanceAudit };
  delete initialPerformanceReport.resourceEntries;
  const sessionPerformanceReport = { ...sessionPerformanceAudit };
  delete sessionPerformanceReport.resourceSegments;
  const performanceAudit = {
    initialCabinetRender: initialPerformanceReport,
    postInitialSession: sessionPerformanceReport,
    resourceCheckpoints: resourceRequestSegments.map((segment) => ({
      segmentId: segment.segmentId,
      label: segment.label,
      documentIndex: segment.documentIndex,
      documentPath: segment.documentPath,
      capturedAt: segment.capturedAt,
      resourceCount: segment.entries.length,
      imageRequestCount: segment.entries.filter((entry) => {
        const url = String(entry.url || "");
        return (
          /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)(?:$|[?#])/i.test(url) ||
          ["img", "image"].includes(
            String(entry.initiatorType || "").toLowerCase(),
          )
        );
      }).length,
      domImageCount: (segment.imageElements || []).length,
      loadedDomImageCount: (segment.imageElements || []).filter(
        (image) => image.complete && image.naturalWidth > 0,
      ).length,
      imageElements: segment.imageElements || [],
    })),
    resourceRequestAnalysis,
    cumulative: {
      sameOriginResources: {
        count:
          initialResources.count +
          sessionResources.count +
          checkpointResourceEntries.length,
        encodedBytes:
          initialResources.encodedBytes +
          sessionResources.encodedBytes +
          checkpointEncodedBytes,
        transferBytes:
          initialResources.transferBytes +
          sessionResources.transferBytes +
          checkpointTransferBytes,
        byInitiatorType: cumulativeByInitiatorType,
        largest: cumulativeLargest,
      },
      longTasks: {
        supported: initialTasks.supported || sessionTasks.supported,
        count: initialTasks.count + sessionTasks.count,
        totalDurationMs:
          initialTasks.totalDurationMs + sessionTasks.totalDurationMs,
        maxDurationMs: Math.max(
          initialTasks.maxDurationMs || 0,
          sessionTasks.maxDurationMs || 0,
        ),
      },
    },
  };

  const moduleProfileCallbacks = await page.evaluate(
    () => window.__jihankiCollectModuleProfile?.() || null,
  );
  const moduleOperationSummary = summarizeModuleOperationSamples(
    moduleOperationSamples,
  );
  const renderApiSummary = summarizeModuleOperationSamples(
    renderApiSamples.map((sample) => ({
      owner: sample.owner,
      operation: sample.operation + "/" + sample.view,
      wallDurationMs: sample.durationMs,
    })),
  );
  const layerAddRequiredPhases = [
    "clickToSourceLookup",
    "sourceLookup",
    "lookupToAudioCreation",
    "audioElementToSourceAssignment",
    "sourceAssignmentToAudioBankInsertion",
    "audioProcessorSetup",
    "audioBankInsertionToLayerState",
    "layerStateToDomInsertion",
    "domInsertionToLayoutRead",
    "clickToVisibleState",
  ];
  const layerAddAttributionAudit = {
    sampleCount: layerAddAttributionSamples.length,
    capturedProbeCount: layerAddAttributionSamples.filter(
      (sample) => sample.attribution?.captured,
    ).length,
    completePhaseProbeCount: layerAddAttributionSamples.filter(
      (sample) =>
        sample.attribution?.captured &&
        layerAddRequiredPhases.every((phase) =>
          Number.isFinite(sample.attribution.phaseMs?.[phase]),
        ),
    ).length,
    mediaReadyCount: layerAddAttributionSamples.filter((sample) =>
      ["loadedmetadata", "ready-before-wait"].includes(
        sample.attribution?.mediaReadiness,
      ),
    ).length,
    timestampOrderValidCount: layerAddAttributionSamples.filter(
      (sample) => sample.attribution?.timestampOrderValid,
    ).length,
  };
  const summarizeFrameValues = (samples, key) => {
    const values = samples
      .map((sample) => sample.attribution?.frameBoundaryMs?.[key])
      .filter((value) => Number.isFinite(value))
      .sort((a, b) => a - b);
    const quantile = (fraction) =>
      values.length
        ? values[Math.max(0, Math.ceil(values.length * fraction) - 1)]
        : null;
    return {
      sampleCount: values.length,
      p50Ms:
        quantile(0.5) === null ? null : Math.round(quantile(0.5) * 100) / 100,
      p95Ms:
        quantile(0.95) === null ? null : Math.round(quantile(0.95) * 100) / 100,
      maxMs: values.length
        ? Math.round(values[values.length - 1] * 100) / 100
        : null,
    };
  };
  const frameBoundaryKeys = [
    "mutationToRafCallback",
    "rafCallbackToGeometryRead",
    "synchronousGeometryRead",
    "geometryReadToNextRaf",
    "mutationToNextRaf",
  ];
  const frameBoundarySummary = {
    all: Object.fromEntries(
      frameBoundaryKeys.map((key) => [
        key,
        summarizeFrameValues(layerAddAttributionSamples, key),
      ]),
    ),
    cold: Object.fromEntries(
      frameBoundaryKeys.map((key) => [
        key,
        summarizeFrameValues(
          layerAddAttributionSamples.filter(
            (sample) => sample.cacheCondition === "cold",
          ),
          key,
        ),
      ]),
    ),
    warm: Object.fromEntries(
      frameBoundaryKeys.map((key) => [
        key,
        summarizeFrameValues(
          layerAddAttributionSamples.filter(
            (sample) => sample.cacheCondition === "warm",
          ),
          key,
        ),
      ]),
    ),
    traceProbe: frameBoundaryTraceProbe?.frameBoundaryMs || null,
  };
  if (
    layerAddAttributionAudit.sampleCount !== 10 ||
    layerAddAttributionAudit.completePhaseProbeCount !== 10 ||
    layerAddAttributionAudit.mediaReadyCount !== 10 ||
    layerAddAttributionAudit.timestampOrderValidCount !== 10
  )
    fail(
      spec.name +
        ": M44.10 requires ten complete, ordered, media-ready phase probes.",
    );
  if (!layerAddServiceWorkerCacheAudit?.serviceWorker?.controlled)
    fail(
      spec.name +
        ": M44.10 did not run under an active JIHANKI service-worker controller.",
    );
  if (!layerAddServiceWorkerCacheAudit?.summary?.warmCachePreconditionValid)
    warn(
      spec.name +
        ": M44.10 could not establish a populated CacheStorage entry before every warm media request.",
    );
  const modulePerformanceProfile = {
    schemaVersion: 1,
    viewport: {
      name: spec.name,
      width: spec.width,
      height: spec.height,
      mobile: Boolean(spec.mobile),
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
      browser: browser.version(),
      platform: process.platform,
      architecture: process.arch,
      networkThrottling: "none",
      contextCache: "new isolated browser context per viewport",
    },
    methodology: {
      eventAndMutationObserverAttribution:
        "Owner is the source file registering the callback; duration is inclusive and may include downstream modules.",
      wallTime:
        "Measured from before the user action through the visible-state wait; includes automation/browser wait and is not CPU-only.",
      layerAddPhases:
        "QA-only Chromium probe: archive lookup, audio/source/processor setup, state and DOM insertion, requestAnimationFrame scheduling, synchronous geometry read, next-frame arrival and media readiness. Ten samples per viewport.",
      serviceWorkerCache:
        "The CI origin is localhost so the existing production registration guard activates the JIHANKI service worker. Chromium's HTTP cache is disabled for all samples. The test separately observes legacy detached-Audio prewarm, an explicit no-Range fetch prime, exact CacheStorage match/delete state, request Range headers, CDP fromServiceWorker and X-Jihanki-Cache-Size response markers.",
      frameBoundary:
        "requestAnimationFrame request-to-callback delay, synchronous getBoundingClientRect duration and the following frame interval are recorded separately. UserTiming marks are included in the representative Chrome trace; Layout/UpdateLayoutTree durations remain trace-derived CPU evidence.",
      longTasks:
        "Document-wide Long Tasks; not falsely attributed to individual modules.",
      frames:
        "requestAnimationFrame intervals sampled only during named operations; 25ms is a diagnostic late-frame threshold.",
      memory:
        "performance.memory is Chromium-only; deltas are observations, not proof of leaks.",
      privacy:
        "No search query, archive text, notebook content, or saved trace contents are collected.",
    },
    operationSummary: moduleOperationSummary,
    operationSamples: moduleOperationSamples,
    layerAddAttribution: layerAddAttributionSamples,
    layerAddCacheWarmup,
    layerAddServiceWorkerCacheAudit,
    layerAddAttributionAudit,
    frameBoundarySummary,
    frameBoundaryTraceProbe,
    renderApiSummary,
    renderApiSamples,
    callbackProfile: moduleProfileCallbacks,
    traceCaptures: moduleTraceCaptures,
    soundPlaybackAudit,
    initialBoot: {
      navigation: initialPerformanceAudit.navigation,
      longTasks: initialPerformanceAudit.longTasks,
      initialCabinetStateCapturedAfter:
        "DOMContentLoaded, cabinet image load, archive initialisation and a 300ms visual settle",
    },
  };
  await writeFile(
    resolve(outputDir, "module-performance-" + spec.name + ".json"),
    JSON.stringify(modulePerformanceProfile, null, 2) + "\n",
  );

  // Aokigahara standalone page: real image, section navigation and internal links.
  await page.goto(new URL("/projects/aokigahara/", baseUrl).toString(), {
    waitUntil: "domcontentloaded",
  });
  await page
    .locator("#main-content")
    .waitFor({ state: "attached", timeout: 10000 });
  await page.waitForTimeout(250);
  const project = await page.evaluate(() => {
    const main = document.querySelector("main");
    const image = main?.querySelector("img");
    const nav = document.querySelector('nav[aria-label="Page sections"]');
    const anchors = [...(nav?.querySelectorAll('a[href^="#"]') || [])];
    return {
      title: document.title,
      heading: main?.querySelector("h1")?.textContent?.trim() || "",
      imageLoaded: Boolean(image?.complete && image.naturalWidth > 0),
      sectionLinks: anchors.length,
      missingAnchors: anchors
        .map((link) => link.getAttribute("href").slice(1))
        .filter((id) => !document.getElementById(id)),
      audioPlayers: main?.querySelectorAll("audio[controls]").length || 0,
    };
  });
  if (!project.heading) fail(spec.name + ": Aokigahara has no main heading.");
  if (!project.imageLoaded)
    fail(spec.name + ": Aokigahara cover image did not load.");
  if (project.missingAnchors.length)
    fail(
      spec.name +
        ": broken Aokigahara section anchors: " +
        project.missingAnchors.join(", "),
    );
  if (!project.audioPlayers)
    warn(spec.name + ": no native audio players were found on Aokigahara.");
  const projectMetrics = await inspectOverflow(page, spec.name + " Aokigahara");
  const projectLinks = await validateLocalAnchors(
    page,
    spec.name + " Aokigahara",
  );
  const projectAxe = await scanAxe(page, spec.name + " Aokigahara");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-aokigahara.png"),
    fullPage: true,
    animations: "disabled",
  });

  if (pageErrors.length)
    fail(spec.name + ": browser/page errors: " + pageErrors.join(" | "));
  if (failedLocalRequests.length)
    fail(
      spec.name + ": failed local requests: " + failedLocalRequests.join(" | "),
    );

  report.viewports.push({
    name: spec.name,
    performanceAudit,
    modulePerformanceProfile,
    soundPlaybackAudit,
    viewport: {
      width: spec.width,
      height: spec.height,
      mobile: Boolean(spec.mobile),
    },
    homepage,
    cabinetMetrics,
    cabinetLinks,
    cabinetAxe,
    keyboardFocus,
    musicPlaybackAudit,
    artifactWidthAudit,
    wideRelationAudit,
    mapFitAudit,
    atlasAudioAudit,
    chronologyAudit,
    yard,
    yardMetrics,
    yardAxe,
    arrowHotspotNavigation,
    reducedMotion,
    actionBankTargets,
    actionBankKeyboard,
    yardActionCoverage,
    memoryWeaveActionCoverage,
    memoryWeaveMetrics,
    memoryWeaveAxe,
    memoryWeaveNotebookMetrics,
    memoryWeaveNotebookAxe,
    memoryWeaveNotebookDialogAxe,
    memoryWeaveHomeBank,
    memoryWeaveReentry,
    quietModeAcceptance,
    memoryWeaveNotebookAfterReload,
    visitorImpressionAcceptance,
    returnChannelActionCoverage,
    inactiveActionBank,
    pocketAxe,
    pocketDialogAxe,
    pocketFocusReturned,
    returnChannel,
    returnChannelMetrics,
    returnChannelAxe,
    reentry,
    project,
    projectMetrics,
    projectLinks,
    projectAxe,
    pageErrors,
    failedLocalRequests,
  });
  await context.close();
}

async function runTransactionViewport(browser, spec) {
  const context = await browser.newContext({
    viewport: { width: spec.width, height: spec.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(spec.mobile),
    hasTouch: Boolean(spec.mobile),
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const pageErrors = [];
  const failedLocalRequests = [];
  const activate = async (locator) => {
    if (spec.mobile) await locator.tap({ timeout: 10000 });
    else await locator.click({ timeout: 10000 });
  };
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const value = message.text();
    if (
      !/fonts\\.googleapis\\.com|fonts\\.gstatic\\.com/.test(value) &&
      value !== "Failed to load resource: net::ERR_FAILED"
    )
      pageErrors.push(value);
  });
  page.on("requestfailed", (request) => {
    if (
      request.resourceType() === "media" &&
      request.failure()?.errorText === "net::ERR_ABORTED"
    )
      return;
    if (new URL(request.url()).origin === new URL(baseUrl).origin) {
      failedLocalRequests.push(
        request.url() + " — " + (request.failure()?.errorText || "failed"),
      );
    }
  });
  page.on("response", (response) => {
    if (
      new URL(response.url()).origin === new URL(baseUrl).origin &&
      response.status() >= 400
    )
      failedLocalRequests.push(response.status() + " " + response.url());
  });
  await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
  await page.route("https://fonts.gstatic.com/**", (route) => route.abort());

  try {
    await page.goto(new URL("/", baseUrl).toString(), {
      waitUntil: "domcontentloaded",
    });
    await page.locator("#machine-image").waitFor({
      state: "visible",
      timeout: 15000,
    });
    await page.waitForFunction(
      () =>
        Boolean(
          window.JIHANKI_MACHINE &&
          window.JIHANKI_ARCHIVE_CATALOGUE?.all &&
          window.JIHANKI_INVENTORY &&
          window.JIHANKI_RECEIPTS &&
          window.JIHANKI_COLLECTION,
        ),
      null,
      { timeout: 15000 },
    );

    const fixture = await page.evaluate(() => {
      window.JIHANKI_ANOMALIES &&
        (window.JIHANKI_ANOMALIES.maybe = () => false);
      const item = window.JIHANKI_INVENTORY.available(
        window.JIHANKI_ARCHIVE_CATALOGUE.all(),
      )[0];
      if (!item)
        throw new Error("No available live archive item for purchase QA.");
      const before = {
        itemId: item.id,
        receiptCount: window.JIHANKI_RECEIPTS.all().length,
        collection: localStorage.getItem("jihanki.collection.v1"),
      };
      window.JIHANKI_MACHINE.openItem(item);
      return before;
    });

    await page
      .locator(
        "#artifact.open .artifact-actions [data-action='insert-credit-current']",
      )
      .waitFor({ state: "visible", timeout: 10000 });
    await activate(
      page.locator(
        "#artifact.open .artifact-actions [data-action='insert-credit-current']",
      ),
    );
    await page
      .locator(
        "#artifact.open .artifact-actions [data-action='purchase-current']",
      )
      .waitFor({ state: "visible", timeout: 10000 });
    await activate(
      page.locator(
        "#artifact.open .artifact-actions [data-action='purchase-current']",
      ),
    );

    await page.waitForFunction(
      (expected) => {
        const state = window.JIHANKI_MACHINE?.getState?.();
        return Boolean(
          state &&
          state.transaction?.status === "dispensed" &&
          String(state.transaction.itemId) === String(expected.itemId) &&
          state.transaction.receiptCode &&
          !state.purchasePending &&
          window.JIHANKI_RECEIPTS.all().length === expected.receiptCount + 1 &&
          localStorage.getItem("jihanki.collection.v1") !== expected.collection,
        );
      },
      fixture,
      { timeout: 10000 },
    );

    const result = await page.evaluate((expected) => {
      const state = window.JIHANKI_MACHINE.getState();
      const receipt = window.JIHANKI_RECEIPTS.get(
        state.transaction.receiptCode,
      );
      const visibleReceiptCode =
        document
          .querySelector("#artifact-content .receipt-ticket .receipt-code")
          ?.textContent?.trim() || null;
      return {
        itemId: expected.itemId,
        credits: state.credits,
        transaction: state.transaction,
        purchasePending: state.purchasePending,
        receiptFound: Boolean(receipt),
        receiptMatchesItem: receipt?.itemId === expected.itemId,
        visibleReceiptMatches:
          visibleReceiptCode === state.transaction.receiptCode,
        receiptCount: window.JIHANKI_RECEIPTS.all().length,
        collectionChanged:
          localStorage.getItem("jihanki.collection.v1") !== expected.collection,
        artifactOpen: document.querySelector("#artifact.open") !== null,
      };
    }, fixture);

    if (
      result.credits !== 0 ||
      result.purchasePending ||
      result.transaction.status !== "dispensed" ||
      !result.transaction.receiptCode ||
      !result.receiptFound ||
      !result.receiptMatchesItem ||
      !result.visibleReceiptMatches ||
      !result.collectionChanged ||
      !result.artifactOpen
    ) {
      fail(
        spec.name +
          ": archive purchase did not complete its receipt/Collection transaction. " +
          JSON.stringify(result),
      );
    }

    if (pageErrors.length) {
      fail(
        spec.name + ": transaction browser errors: " + pageErrors.join(" | "),
      );
    }
    if (failedLocalRequests.length) {
      fail(
        spec.name +
          ": transaction failed local requests: " +
          failedLocalRequests.join(" | "),
      );
    }

    report.transactionAcceptance.push({
      viewport: spec.name,
      passed:
        result.credits === 0 &&
        !result.purchasePending &&
        result.transaction.status === "dispensed" &&
        Boolean(result.transaction.receiptCode) &&
        result.receiptFound &&
        result.receiptMatchesItem &&
        result.visibleReceiptMatches &&
        result.collectionChanged &&
        result.artifactOpen &&
        pageErrors.length === 0 &&
        failedLocalRequests.length === 0,
      ...result,
      pageErrors,
      failedLocalRequests,
    });
  } catch (error) {
    fail(
      spec.name +
        ": transaction acceptance sequence failed: " +
        String(error?.message || error),
    );
    report.transactionAcceptance.push({
      viewport: spec.name,
      passed: false,
      error: String(error?.message || error),
      pageErrors,
      failedLocalRequests,
    });
  } finally {
    await context.close();
  }
}

async function runMaintenanceViewport(browser, spec) {
  const context = await browser.newContext({
    viewport: { width: spec.width, height: spec.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(spec.mobile),
    hasTouch: Boolean(spec.mobile),
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const pageErrors = [];
  const failedLocalRequests = [];
  const activate = async (locator) => {
    if (spec.mobile) await locator.tap({ timeout: 10000 });
    else await locator.click({ timeout: 10000 });
  };
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const value = message.text();
    if (
      !/fonts\\.googleapis\\.com|fonts\\.gstatic\\.com/.test(value) &&
      value !== "Failed to load resource: net::ERR_FAILED"
    )
      pageErrors.push(value);
  });
  page.on("requestfailed", (request) => {
    if (
      request.resourceType() === "media" &&
      request.failure()?.errorText === "net::ERR_ABORTED"
    )
      return;
    if (new URL(request.url()).origin === new URL(baseUrl).origin) {
      failedLocalRequests.push(
        request.url() + " — " + (request.failure()?.errorText || "failed"),
      );
    }
  });
  page.on("response", (response) => {
    if (
      new URL(response.url()).origin === new URL(baseUrl).origin &&
      response.status() >= 400
    )
      failedLocalRequests.push(response.status() + " " + response.url());
  });
  await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
  await page.route("https://fonts.gstatic.com/**", (route) => route.abort());

  try {
    await page.goto(new URL("/", baseUrl).toString(), {
      waitUntil: "domcontentloaded",
    });
    await page.locator("#memory-button").waitFor({
      state: "visible",
      timeout: 15000,
    });
    await page.waitForFunction(
      () => Boolean(window.JIHANKI_MACHINE && window.JIHANKI_INTERACTION),
      null,
      { timeout: 15000 },
    );
    await page.evaluate(() => {
      if (window.JIHANKI_ANOMALIES)
        window.JIHANKI_ANOMALIES.maybe = () => false;
      window.__maintenanceMemoryClickCount = 0;
      document.getElementById("memory-button").addEventListener("click", () => {
        window.__maintenanceMemoryClickCount += 1;
      });
    });

    for (let i = 0; i < 3; i++) {
      await activate(page.locator("#home-button"));
    }
    for (let i = 0; i < 2; i++) {
      await activate(page.locator("#coin-button"));
    }
    await page.waitForFunction(
      () =>
        document
          .getElementById("machine-announcer")
          ?.textContent?.includes("SERVICE SEQUENCE READY"),
      null,
      { timeout: 8000 },
    );

    const memory = page.locator("#memory-button");
    const bounds = await memory.boundingBox();
    if (!bounds)
      throw new Error("Physical Memory / Pick Up control is not measurable.");
    await page.mouse.move(
      bounds.x + bounds.width / 2,
      bounds.y + bounds.height / 2,
    );
    await page.mouse.down();
    await page.waitForTimeout(2700);
    await page.mouse.up();

    await page.waitForFunction(
      () => window.JIHANKI_MACHINE?.getState?.().maintenanceActive === true,
      null,
      { timeout: 8000 },
    );
    const clickCount = await page.evaluate(
      () => window.__maintenanceMemoryClickCount || 0,
    );
    // Mouse-up normally emits the first click and consumes suppression. In
    // browsers that omit that compatibility click, explicitly consume it.
    if (clickCount === 0) await activate(memory);
    const stillInService = await page.evaluate(
      () => window.JIHANKI_MACHINE.getState().maintenanceActive,
    );
    if (!stillInService) {
      throw new Error(
        "The held Memory click was not suppressed after service entry.",
      );
    }

    await activate(memory);
    await page.waitForFunction(
      () => {
        const state = window.JIHANKI_MACHINE?.getState?.();
        return (
          state?.maintenanceActive === false && state.currentView === "idle"
        );
      },
      null,
      { timeout: 8000 },
    );

    const result = await page.evaluate(() => ({
      view: window.JIHANKI_MACHINE.getState().currentView,
      maintenanceActive: window.JIHANKI_MACHINE.getState().maintenanceActive,
      memoryClicks: window.__maintenanceMemoryClickCount,
      credits: window.JIHANKI_MACHINE.getState().credits,
      announcement:
        document.getElementById("machine-announcer")?.textContent || "",
    }));
    const passed =
      result.view === "idle" &&
      result.maintenanceActive === false &&
      result.memoryClicks >= 2 &&
      pageErrors.length === 0 &&
      failedLocalRequests.length === 0;
    if (!passed) {
      fail(
        spec.name +
          ": maintenance access/exit browser acceptance failed. " +
          JSON.stringify(result),
      );
    }
    report.maintenanceAcceptance.push({
      viewport: spec.name,
      passed,
      ...result,
      pageErrors,
      failedLocalRequests,
    });
  } catch (error) {
    fail(
      spec.name +
        ": maintenance access browser sequence failed: " +
        String(error?.message || error),
    );
    report.maintenanceAcceptance.push({
      viewport: spec.name,
      passed: false,
      error: String(error?.message || error),
      pageErrors,
      failedLocalRequests,
    });
  } finally {
    await context.close();
  }
}

async function runResponsiveLayoutViewport(browser, spec) {
  const context = await browser.newContext({
    viewport: { width: spec.width, height: spec.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(spec.mobile),
    hasTouch: Boolean(spec.mobile),
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const pageErrors = [];
  const failedLocalRequests = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => {
    if (new URL(request.url()).origin === new URL(baseUrl).origin)
      failedLocalRequests.push(
        request.url() + " — " + (request.failure()?.errorText || "failed"),
      );
  });
  page.on("response", (response) => {
    if (
      new URL(response.url()).origin === new URL(baseUrl).origin &&
      response.status() >= 400
    )
      failedLocalRequests.push(response.status() + " " + response.url());
  });
  await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
  await page.route("https://fonts.gstatic.com/**", (route) => route.abort());

  await page.goto(new URL("/", baseUrl).toString(), {
    waitUntil: "domcontentloaded",
  });
  await page
    .locator("#machine-image")
    .waitFor({ state: "visible", timeout: 15000 });
  await page.waitForFunction(
    () => Boolean(window.JIHANKI_MACHINE && window.JIHANKI_ARCHIVE?.length),
    null,
    { timeout: 15000 },
  );
  const homepage = await page.evaluate(() => ({
    title: document.title,
    imageLoaded: Boolean(
      document.getElementById("machine-image")?.complete &&
      document.getElementById("machine-image")?.naturalWidth > 0,
    ),
    archiveRecords: window.JIHANKI_ARCHIVE?.length || 0,
  }));
  if (!homepage.imageLoaded)
    fail(spec.name + ": cabinet artwork did not load.");
  if (!homepage.archiveRecords)
    fail(spec.name + ": archive did not initialise.");
  const homepageMetrics = await inspectOverflow(page, spec.name + " homepage");
  const homepageLinks = await validateLocalAnchors(
    page,
    spec.name + " homepage",
  );
  const homepageAxe = await scanAxe(page, spec.name + " homepage");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-homepage.png"),
    fullPage: true,
    animations: "disabled",
  });

  await page.goto(new URL("/projects/aokigahara/", baseUrl).toString(), {
    waitUntil: "domcontentloaded",
  });
  await page.locator("main h1").waitFor({ state: "visible", timeout: 15000 });
  const cover = page.locator(".release-cover img").first();
  await cover.waitFor({ state: "visible", timeout: 15000 });
  await cover.evaluate((image) =>
    image.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        }),
  );
  const project = await page.evaluate(() => {
    const coverImage = document.querySelector(".release-cover img");
    return {
      title: document.title,
      heading: document.querySelector("main h1")?.textContent?.trim() || "",
      coverLoaded: Boolean(coverImage?.complete && coverImage.naturalWidth > 0),
    };
  });
  if (!project.heading) fail(spec.name + ": project heading is missing.");
  if (!project.coverLoaded) fail(spec.name + ": project cover did not load.");
  const projectMetrics = await inspectOverflow(page, spec.name + " Aokigahara");
  const projectLinks = await validateLocalAnchors(
    page,
    spec.name + " Aokigahara",
  );
  const projectAxe = await scanAxe(page, spec.name + " Aokigahara");
  await page.screenshot({
    path: resolve(outputDir, spec.name + "-aokigahara.png"),
    fullPage: true,
    animations: "disabled",
  });

  if (pageErrors.length)
    fail(spec.name + ": browser errors: " + pageErrors.join(" | "));
  if (failedLocalRequests.length)
    fail(
      spec.name + ": failed local requests: " + failedLocalRequests.join(" | "),
    );
  report.viewports.push({
    name: spec.name,
    layoutOnly: true,
    viewport: {
      width: spec.width,
      height: spec.height,
      mobile: Boolean(spec.mobile),
    },
    homepage,
    homepageMetrics,
    homepageLinks,
    homepageAxe,
    project,
    projectMetrics,
    projectLinks,
    projectAxe,
    pageErrors,
    failedLocalRequests,
  });
  await context.close();
}

const browser = await chromium.launch({ headless: true });
try {
  await runViewport(browser, { name: "desktop", width: 1440, height: 960 });
  await runViewport(browser, {
    name: "mobile",
    width: 390,
    height: 844,
    mobile: true,
  });
  await runTransactionViewport(browser, {
    name: "transaction-desktop",
    width: 1440,
    height: 960,
  });
  await runTransactionViewport(browser, {
    name: "transaction-mobile",
    width: 390,
    height: 844,
    mobile: true,
  });
  await runMaintenanceViewport(browser, {
    name: "maintenance-desktop",
    width: 1440,
    height: 960,
  });
  await runMaintenanceViewport(browser, {
    name: "maintenance-mobile",
    width: 390,
    height: 844,
    mobile: true,
  });
  await runResponsiveLayoutViewport(browser, {
    name: "desktop-1440x900",
    width: 1440,
    height: 900,
  });
  await runResponsiveLayoutViewport(browser, {
    name: "mobile-360x800",
    width: 360,
    height: 800,
    mobile: true,
  });
  await runResponsiveLayoutViewport(browser, {
    name: "mobile-320x800",
    width: 320,
    height: 800,
    mobile: true,
  });
} finally {
  await browser.close();
}
const desktopViewport = report.viewports.find(
  (viewport) => viewport.name === "desktop",
);
const mobileViewport = report.viewports.find(
  (viewport) => viewport.name === "mobile",
);
if (desktopViewport && mobileViewport) {
  report.responsiveImageComparison = compareViewportImageRequests(
    desktopViewport.performanceAudit.resourceRequestAnalysis,
    mobileViewport.performanceAudit.resourceRequestAnalysis,
  );
}
const desktopModuleProfile = desktopViewport?.modulePerformanceProfile || null;
const mobileModuleProfile = mobileViewport?.modulePerformanceProfile || null;
const renderApiKeys = new Set([
  ...(desktopModuleProfile?.renderApiSummary || []).map(
    (item) => item.owner + "|" + item.operation,
  ),
  ...(mobileModuleProfile?.renderApiSummary || []).map(
    (item) => item.owner + "|" + item.operation,
  ),
]);
const renderApiComparisons = [...renderApiKeys].sort().map((key) => {
  const [owner, operation] = key.split("|");
  return {
    owner,
    operation,
    desktop:
      desktopModuleProfile?.renderApiSummary?.find(
        (item) => item.owner === owner && item.operation === operation,
      ) || null,
    mobile:
      mobileModuleProfile?.renderApiSummary?.find(
        (item) => item.owner === owner && item.operation === operation,
      ) || null,
  };
});
const comparisonKeys = new Set([
  ...(desktopModuleProfile?.operationSummary || []).map(
    (item) => item.owner + "|" + item.operation,
  ),
  ...(mobileModuleProfile?.operationSummary || []).map(
    (item) => item.owner + "|" + item.operation,
  ),
]);
const operationComparisons = [...comparisonKeys].sort().map((key) => {
  const [owner, operation] = key.split("|");
  return {
    owner,
    operation,
    desktop:
      desktopModuleProfile?.operationSummary?.find(
        (item) => item.owner === owner && item.operation === operation,
      ) || null,
    mobile:
      mobileModuleProfile?.operationSummary?.find(
        (item) => item.owner === owner && item.operation === operation,
      ) || null,
  };
});
report.modulePerformance = {
  schemaVersion: 1,
  interpretation:
    "Desktop and mobile distributions are kept separate. Wall time includes the awaited UI-state condition; callback profiles are synchronous JavaScript attribution; Long Tasks remain document-wide.",
  operationComparisons,
  renderApiComparisons,
  callbackOwners: {
    desktop: desktopModuleProfile?.callbackProfile?.callbacks || [],
    mobile: mobileModuleProfile?.callbackProfile?.callbacks || [],
  },
};
await writeFile(
  resolve(outputDir, "module-performance-comparison.json"),
  JSON.stringify(report.modulePerformance, null, 2) + "\n",
);
const profileMarkdown =
  [
    "# M44 — Browser profiling results",
    "",
    "Generated: " + report.testedAt,
    "",
    "| Owner | Operation | Desktop p50 / p95 / max (ms) | Mobile p50 / p95 / max (ms) | Samples desktop / mobile |",
    "|---|---|---:|---:|---:|",
    ...operationComparisons.map((item) => {
      const format = (summary) =>
        summary
          ? [
              summary.wallTime.p50Ms,
              summary.wallTime.p95Ms,
              summary.wallTime.maxMs,
            ]
              .map((value) => (value === null ? "n/a" : value.toFixed(2)))
              .join(" / ")
          : "n/a";
      return (
        "| " +
        item.owner +
        " | " +
        item.operation +
        " | " +
        format(item.desktop) +
        " | " +
        format(item.mobile) +
        " | " +
        (item.desktop?.wallTime.sampleCount ?? 0) +
        " / " +
        (item.mobile?.wallTime.sampleCount ?? 0) +
        " |"
      );
    }),
    "",
    "",
    "## Direct Atlas and Temporal render API timings",
    "",
    "| API | Desktop p50 / p95 (ms) | Mobile p50 / p95 (ms) | Samples desktop / mobile |",
    "|---|---:|---:|---:|",
    ...renderApiComparisons.map((item) => {
      const format = (summary) =>
        summary
          ? [summary.wallTime.p50Ms, summary.wallTime.p95Ms]
              .map((value) => (value === null ? "n/a" : value.toFixed(2)))
              .join(" / ")
          : "n/a";
      return (
        "| " +
        item.owner +
        "." +
        item.operation +
        " | " +
        format(item.desktop) +
        " | " +
        format(item.mobile) +
        " | " +
        (item.desktop?.wallTime.sampleCount ?? 0) +
        " / " +
        (item.mobile?.wallTime.sampleCount ?? 0) +
        " |"
      );
    }),
    "",
    "Direct API calls use synchronous performance.now() after one warm-up per API/view; they are separate from Playwright wall time. Atlas.render includes its current-view markup internally; current-view-markup and Temporal.render are also timed independently.",
    "",
    "Callback attribution uses the source file registering each callback. Duration is inclusive of downstream calls; a machine-registered delegated callback may include Atlas/Temporal render work. Long Tasks remain document-wide.",
    "",
    "Raw per-viewport measurements: `module-performance-desktop.json` and `module-performance-mobile.json`.",
    "Representative Chromium traces are included as `trace-*.json` files.",
    "",
    "This report does not claim that a large source file is a bottleneck. Use callback distributions and traces to classify CPU, DOM/layout/paint, media/audio or lifecycle cost before extracting a module.",
  ].join("\n") + "\n";
await writeFile(
  resolve(outputDir, "module-performance-report.md"),
  profileMarkdown,
);
await writeFile(
  resolve(outputDir, "report.json"),
  JSON.stringify(report, null, 2) + "\n",
);
console.log(
  JSON.stringify(
    {
      viewports: report.viewports.length,
      errors: report.errors,
      warnings: report.warnings,
      transactionAcceptance: report.transactionAcceptance,
      maintenanceAcceptance: report.maintenanceAcceptance,
      cabinetHostPanelReturnProbe: report.cabinetHostPanelReturnProbe,
      artifactDirectory: "artifacts/browser-qa/",
      modulePerformance: operationComparisons.map((item) => ({
        owner: item.owner,
        operation: item.operation,
        desktop: item.desktop?.wallTime || null,
        mobile: item.mobile?.wallTime || null,
      })),
    },
    null,
    2,
  ),
);
if (report.errors.length) process.exitCode = 1;
