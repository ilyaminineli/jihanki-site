#!/usr/bin/env node
/**
 * M17.1 behavioral navigation QA.
 *
 * These scenarios exercise the shipped machine controller and renderer
 * composition in Chromium. They deliberately drive the same DOM controls as
 * an archive visitor; only map/scroll positioning is set programmatically.
 */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.JIHANKI_BASE_URL || "http://127.0.0.1:4173/";
const outputDir = path.resolve(process.cwd(), "artifacts/browser-qa");
await mkdir(outputDir, { recursive: true });

const viewports = [
  { name: "desktop", width: 1440, height: 1000, isMobile: false },
  { name: "mobile", width: 390, height: 844, isMobile: true },
];
const report = {
  milestone: "M17.1 — Behavioral Navigation Harness",
  baseUrl,
  testedAt: new Date().toISOString(),
  viewports: [],
  failures: [],
};

const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile,
      hasTouch: viewport.isMobile,
      deviceScaleFactor: viewport.isMobile ? 2 : 1,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    page.setDefaultNavigationTimeout(20000);
    const pageErrors = [];
    page.on("pageerror", (error) =>
      pageErrors.push(String(error?.stack || error)),
    );
    const results = [];

    async function run(name, operation) {
      try {
        await operation();
        results.push({ name, status: "passed" });
      } catch (error) {
        const message = String(error?.stack || error);
        results.push({ name, status: "failed", error: message });
        report.failures.push({
          viewport: viewport.name,
          scenario: name,
          error: message,
        });
      }
    }

    async function boot() {
      await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
      // Random machine anomalies are a separate feature from deterministic navigation QA.
      await page.evaluate(() => {
        if (window.JIHANKI_ANOMALIES)
          window.JIHANKI_ANOMALIES.maybe = () => false;
      });
      await page.waitForFunction(
        () =>
          Boolean(
            window.JIHANKI_MACHINE &&
            window.JIHANKI_MACHINE_NAVIGATION &&
            document.querySelector('[data-home-action="map"]'),
          ),
        null,
        { timeout: 30000 },
      );
      assert.equal(
        pageErrors.length,
        0,
        "the page must boot without uncaught errors",
      );
    }

    async function openAtlas(view = "territory") {
      const homeAtlas = page.locator('[data-home-action="map"]');
      await homeAtlas.waitFor({ state: "visible" });
      await homeAtlas.click();
      await waitForAtlas("territory");
      if (view !== "territory") await switchAtlasView(view);
    }

    async function waitForAtlas(view) {
      await page.waitForFunction(
        (expected) =>
          document.querySelector("#artifact")?.classList.contains("open") &&
          document.querySelector("#artifact-content [data-atlas-root]")?.dataset
            .atlasCurrentView === expected,
        view,
      );
    }

    async function switchAtlasView(view) {
      const button = page
        .locator('#artifact-content [data-atlas-view="' + view + '"]')
        .first();
      await button.waitFor({ state: "visible" });
      await button.click();
      await waitForAtlas(view);
    }

    async function temporalIds() {
      const ids = await page
        .locator("#artifact-content [data-temporal-open]")
        .evaluateAll((nodes) => [
          ...new Set(
            nodes.map((node) => node.dataset.temporalOpen).filter(Boolean),
          ),
        ]);
      assert.ok(
        ids.length >= 2,
        "Chronicle must expose at least two canonical records",
      );
      return ids;
    }

    async function openTemporalRecord(id) {
      const button = page
        .locator('#artifact-content [data-temporal-open="' + id + '"]')
        .first();
      await button.waitFor({ state: "attached" });
      await button.evaluate((node) => {
        let parent = node.parentElement;
        while (parent) {
          if (parent.tagName === "DETAILS") parent.open = true;
          parent = parent.parentElement;
        }
      });
      await button.scrollIntoViewIfNeeded();
      await button.click();
      await page.waitForFunction(
        () =>
          document.querySelector("#artifact")?.classList.contains("open") &&
          document.querySelector("#artifact-content .artifact-title"),
      );
      const expectedTitle = await page.evaluate((recordId) => {
        const record = (window.JIHANKI_ARCHIVE || []).find(
          (entry) => String(entry.id) === String(recordId),
        );
        return record?.title || record?.id || null;
      }, id);
      assert.ok(
        expectedTitle,
        "the Temporal record ID must resolve in the canonical archive",
      );
      const actualTitle = await page
        .locator("#artifact-content .artifact-title")
        .innerText();
      assert.equal(actualTitle.trim(), expectedTitle);
      return expectedTitle;
    }

    async function clickBackToAtlas(view) {
      await page.locator("#artifact-content [data-return-atlas]").click();
      await waitForAtlas(view);
      const navigation = await readNavigation();
      assert.equal(
        navigation.atlasReturn,
        null,
        "BACK must consume its caller snapshot once",
      );
    }

    async function readNavigation() {
      return page.evaluate(() => window.JIHANKI_MACHINE.getState().navigation);
    }

    async function assertNoReturnContexts() {
      const navigation = await readNavigation();
      assert.equal(
        navigation.atlasReturn,
        null,
        "no stale Atlas return snapshot may remain",
      );
      assert.equal(
        navigation.experienceReturn,
        null,
        "ordinary close and HOME must clear contextual experience return",
      );
    }

    async function closeWithEscape() {
      await page.keyboard.press("Escape");
      await page.waitForFunction(
        () => !document.querySelector("#artifact")?.classList.contains("open"),
      );
      await assertNoReturnContexts();
    }

    async function closeWithX() {
      await page.locator("#artifact-close").click();
      await page.waitForFunction(
        () => !document.querySelector("#artifact")?.classList.contains("open"),
      );
      await assertNoReturnContexts();
    }

    async function closeWithBackdrop() {
      await page.locator("#artifact").evaluate((root) => {
        root.dispatchEvent(
          new MouseEvent("click", { bubbles: true, cancelable: true }),
        );
      });
      await page.waitForFunction(
        () => !document.querySelector("#artifact")?.classList.contains("open"),
      );
      await assertNoReturnContexts();
    }

    async function pressMachineHome() {
      const artifactOpen = await page
        .locator("#artifact")
        .evaluate((root) => root.classList.contains("open"));
      if (artifactOpen) {
        await page.keyboard.press("Escape");
        await page.waitForFunction(
          () =>
            !document.querySelector("#artifact")?.classList.contains("open"),
        );
      }
      await page.locator("#home-button").click();
      await page.waitForFunction(
        () =>
          !document.querySelector("#artifact")?.classList.contains("open") &&
          Boolean(document.querySelector('[data-home-action="map"]')),
      );
      const navigation = await readNavigation();
      assert.equal(navigation.atlasReturn, null);
      assert.equal(navigation.experienceReturn, null);
      assert.deepEqual(navigation.atlasState, {
        view: "territory",
        focusRecordId: null,
        recordId: null,
        place: null,
        trailId: null,
      });
    }

    await boot();

    await run("M17-N01 / N03 — Chronicle → A → BACK → B → BACK", async () => {
      await openAtlas("chronicle");
      const [recordA, recordB] = await temporalIds();
      const titleA = await openTemporalRecord(recordA);
      let navigation = await readNavigation();
      assert.equal(navigation.atlasReturn.previousAtlasState.view, "chronicle");
      assert.equal(navigation.atlasState.view, "chronicle");
      assert.equal(navigation.experienceReturn, null);
      await clickBackToAtlas("chronicle");
      assert.equal((await readNavigation()).atlasState.view, "chronicle");

      const titleB = await openTemporalRecord(recordB);
      assert.notEqual(recordA, recordB);
      navigation = await readNavigation();
      assert.equal(navigation.atlasReturn.previousAtlasState.view, "chronicle");
      await clickBackToAtlas("chronicle");
      navigation = await readNavigation();
      assert.equal(navigation.atlasReturn, null);
      assert.equal(navigation.experienceReturn, null);
      assert.equal(navigation.atlasState.view, "chronicle");
    });

    await run(
      "M17-N04 — Chronicle source close via Escape, X and backdrop",
      async () => {
        await pressMachineHome();
        await openAtlas("chronicle");
        const [recordA, recordB, recordC] = (await temporalIds()).slice(0, 3);
        await openTemporalRecord(recordA);
        await closeWithEscape();

        await pressMachineHome();
        await openAtlas("chronicle");
        await openTemporalRecord(recordB);
        await closeWithX();

        await pressMachineHome();
        await openAtlas("chronicle");
        await openTemporalRecord(recordC || recordA);
        await closeWithBackdrop();
      },
    );

    await run(
      "M17-N05 — Territory → place record → BACK restores map and scroll",
      async () => {
        await pressMachineHome();
        await openAtlas("territory");

        const beforeZoom = await page.evaluate(() =>
          window.JIHANKI_MAP.snapshot(
            document.getElementById("artifact-content"),
          ),
        );
        const zoomIn = page
          .locator('#artifact-content [data-map-zoom="in"]')
          .first();
        if (await zoomIn.count()) {
          await zoomIn.click();
          await zoomIn.click();
        }
        const initialMap = await page.evaluate(() =>
          window.JIHANKI_MAP.snapshot(
            document.getElementById("artifact-content"),
          ),
        );
        assert.ok(initialMap, "Territory must expose a map viewport snapshot");
        assert.notEqual(
          initialMap.scale,
          beforeZoom?.scale,
          "the map zoom interaction must change scale relative to the viewport's own baseline",
        );

        const candidatePlaces = await page.evaluate(() => {
          const buttons = [
            ...document.querySelectorAll(
              "#artifact-content .atlas-territory [data-map-place]",
            ),
          ];
          const seen = new Set();
          return buttons
            .map((button) => button.dataset.mapPlace)
            .filter((place) => {
              if (!place || seen.has(place)) return false;
              seen.add(place);
              return (
                Boolean(window.JIHANKI_MAP?.positions?.[place]) &&
                (window.JIHANKI_GEOGRAPHY?.entries?.(place) || []).length > 0
              );
            })
            .map((place) => ({
              place,
              count: (window.JIHANKI_GEOGRAPHY?.entries?.(place) || []).length,
            }))
            .sort((a, b) => b.count - a.count);
        });
        assert.ok(
          candidatePlaces.length,
          "a mapped place with archive records is required",
        );
        const place = candidatePlaces[0].place;
        await page
          .locator(
            '#artifact-content .atlas-territory [data-map-place="' +
              place +
              '"]',
          )
          .first()
          .click();
        await page.waitForFunction(
          (expected) =>
            document.querySelector("#artifact-content [data-atlas-root]") &&
            window.JIHANKI_MACHINE.getState().navigation.atlasState.place ===
              expected,
          place,
        );

        const recordButton = page
          .locator(
            "#artifact-content .atlas-place-records [data-atlas-open-record]",
          )
          .first();
        await recordButton.waitFor({ state: "visible" });

        const scrollValues = await page.evaluate(() => {
          const windowScroller = document.querySelector(
            "#artifact .artifact-window",
          );
          const contentScroller = document.getElementById("artifact-content");
          const move = (element, target) => {
            if (!element) return 0;
            element.scrollTop = Math.min(
              target,
              Math.max(0, element.scrollHeight - element.clientHeight),
            );
            return element.scrollTop;
          };
          return {
            windowScrollTop: move(windowScroller, 72),
            contentScrollTop: move(contentScroller, 120),
          };
        });
        await recordButton.evaluate((node) => node.click());
        await page.waitForSelector("#artifact-content .artifact-title");
        const navigation = await readNavigation();
        assert.equal(
          navigation.atlasReturn.previousAtlasState.view,
          "territory",
        );
        assert.equal(navigation.atlasReturn.previousAtlasState.place, place);
        assert.ok(
          navigation.atlasReturn.mapSnapshot,
          "record return must retain the pre-detail map viewport",
        );

        await page.locator("#artifact-content [data-return-atlas]").click();
        await page.waitForFunction(
          (expected) =>
            document.querySelector("#artifact-content [data-atlas-root]") &&
            window.JIHANKI_MACHINE.getState().navigation.atlasState.place ===
              expected,
          place,
        );
        const restoredScroll = await page.evaluate(() => ({
          windowScrollTop:
            document.querySelector("#artifact .artifact-window")?.scrollTop ||
            0,
          contentScrollTop:
            document.getElementById("artifact-content")?.scrollTop || 0,
        }));
        assert.equal(
          restoredScroll.windowScrollTop,
          scrollValues.windowScrollTop,
        );
        assert.equal(
          restoredScroll.contentScrollTop,
          scrollValues.contentScrollTop,
        );
        assert.ok(
          scrollValues.windowScrollTop > 0 || scrollValues.contentScrollTop > 0,
          "the return test must exercise a non-zero scroll position",
        );

        await page
          .locator("#artifact-content [data-atlas-clear-place]")
          .click();
        await waitForAtlas("territory");
        const restoredMap = await page.evaluate(() =>
          window.JIHANKI_MAP.snapshot(
            document.getElementById("artifact-content"),
          ),
        );
        assert.deepEqual(
          restoredMap,
          initialMap,
          "map mode, pan and zoom must be restored after the record round-trip",
        );
      },
    );

    await run(
      "M17-N07 — Atlas → physical HOME → reopen without stale state",
      async () => {
        await pressMachineHome();
        await openAtlas("chronicle");
        await switchAtlasView("constellations");
        await switchAtlasView("trajectories");
        await pressMachineHome();
        await assertNoReturnContexts();
        await openAtlas("territory");
        const navigation = await readNavigation();
        assert.equal(navigation.atlasState.view, "territory");
        assert.equal(navigation.atlasState.place, null);
        assert.equal(navigation.atlasState.focusRecordId, null);
      },
    );

    await run(
      "M17-N06 — Constellations and Trajectories return canonical source records to their exact lens context",
      async () => {
        await pressMachineHome();
        await openAtlas("constellations");

        const relationResult = page
          .locator(
            "#artifact-content .atlas-record-results [data-atlas-record]",
          )
          .first();
        await relationResult.waitFor({ state: "visible" });
        const constellationRecordId =
          await relationResult.getAttribute("data-atlas-record");
        await relationResult.evaluate((node) => node.click());
        await page.waitForFunction(
          (recordId) =>
            window.JIHANKI_MACHINE.getState().navigation.atlasState.recordId ===
            recordId,
          constellationRecordId,
        );

        const connectedRecord = page
          .locator(
            "#artifact-content .atlas-constellation-detail [data-atlas-open-record]",
          )
          .first();
        await connectedRecord.waitFor({ state: "visible" });
        await connectedRecord.evaluate((node) => node.click());
        await page.waitForSelector("#artifact-content .artifact-title");
        let navigation = await readNavigation();
        assert.equal(
          navigation.atlasReturn.previousAtlasState.view,
          "constellations",
        );
        assert.equal(
          navigation.atlasReturn.previousAtlasState.recordId,
          constellationRecordId,
        );
        await clickBackToAtlas("constellations");
        navigation = await readNavigation();
        assert.equal(navigation.atlasState.recordId, constellationRecordId);
        assert.equal(navigation.atlasReturn, null);

        await switchAtlasView("trajectories");
        const authoredTrailId = await page.evaluate(() => {
          const archiveIds = new Set(
            (window.JIHANKI_ARCHIVE || []).map((record) => record.id),
          );
          const trail = (window.JIHANKI_RELATIONSHIPS?.trails?.() || []).find(
            (entry) =>
              (entry.evidence || []).some((evidence) =>
                (evidence.recordIds || []).some((recordId) =>
                  archiveIds.has(recordId),
                ),
              ),
          );
          return trail?.id || null;
        });
        assert.ok(
          authoredTrailId,
          "an authored trajectory with canonical record evidence is required",
        );
        const trailButton = page
          .locator(
            '#artifact-content [data-atlas-trail="' + authoredTrailId + '"]',
          )
          .first();
        await trailButton.waitFor({ state: "visible" });
        await trailButton.evaluate((node) => node.click());
        await page.waitForFunction(
          (trailId) =>
            window.JIHANKI_MACHINE.getState().navigation.atlasState.trailId ===
            trailId,
          authoredTrailId,
        );

        const evidenceRecord = page
          .locator(
            "#artifact-content .atlas-trajectory-evidence [data-atlas-open-record]",
          )
          .first();
        await evidenceRecord.waitFor({ state: "visible" });
        await evidenceRecord.evaluate((node) => node.click());
        await page.waitForSelector("#artifact-content .artifact-title");
        navigation = await readNavigation();
        assert.equal(
          navigation.atlasReturn.previousAtlasState.view,
          "trajectories",
        );
        assert.equal(
          navigation.atlasReturn.previousAtlasState.trailId,
          authoredTrailId,
        );
        await clickBackToAtlas("trajectories");
        navigation = await readNavigation();
        assert.equal(navigation.atlasState.trailId, authoredTrailId);
        assert.equal(navigation.atlasReturn, null);
        assert.equal(navigation.experienceReturn, null);
      },
    );

    await run(
      "M17-N08 — Contextual Atlas preserves and returns to its exact source record",
      async () => {
        await pressMachineHome();
        await openAtlas("chronicle");
        await openTemporalRecord("photo-251");
        const contextualAction = page.locator(
          '#artifact-content [data-experience-action][data-experience-affordance="open-date-in-chronicle"]',
        );
        await contextualAction.waitFor({ state: "visible" });
        await contextualAction.click();
        await waitForAtlas("chronicle");

        let navigation = await readNavigation();
        assert.equal(navigation.experienceReturn.recordId, "photo-251");
        assert.equal(navigation.atlasReturn, null);
        assert.ok(
          await page
            .locator("#artifact-content [data-return-experience-record]")
            .count(),
          "contextual Atlas must expose BACK TO SOURCE RECORD",
        );

        await page
          .locator("#artifact-content [data-return-experience-record]")
          .click();
        await page.waitForSelector("#artifact-content .artifact-title");
        assert.equal(
          (
            await page.locator("#artifact-content .artifact-title").innerText()
          ).trim(),
          "Uno-Misaki Tunnel — named portal",
        );
        navigation = await readNavigation();
        assert.equal(
          navigation.atlasReturn.previousAtlasState.view,
          "chronicle",
        );
        assert.equal(navigation.experienceReturn.recordId, "photo-251");

        await page.locator("#artifact-content [data-return-atlas]").click();
        await waitForAtlas("chronicle");
        navigation = await readNavigation();
        assert.equal(navigation.atlasReturn, null);
        assert.equal(navigation.experienceReturn.recordId, "photo-251");

        await page
          .locator("#artifact-content [data-return-experience-record]")
          .click();
        await page.waitForSelector("#artifact-content .artifact-title");
        navigation = await readNavigation();
        assert.equal(navigation.experienceReturn.recordId, "photo-251");
        await closeWithX();
      },
    );

    await run(
      "M17-N09 — Repeated Atlas lens changes and canonical record round-trips",
      async () => {
        await pressMachineHome();
        await openAtlas("territory");
        for (const view of [
          "constellations",
          "chronicle",
          "trajectories",
          "territory",
          "chronicle",
          "constellations",
          "territory",
        ]) {
          await switchAtlasView(view);
          const navigation = await readNavigation();
          assert.equal(navigation.atlasState.view, view);
        }
        await switchAtlasView("chronicle");
        const [record] = await temporalIds();
        await openTemporalRecord(record);
        await clickBackToAtlas("chronicle");
        const navigation = await readNavigation();
        assert.equal(navigation.atlasState.view, "chronicle");
        assert.equal(navigation.atlasReturn, null);
        assert.equal(navigation.experienceReturn, null);
      },
    );

    if (pageErrors.length) {
      throw new Error("Uncaught browser errors:\n" + pageErrors.join("\n"));
    }
    report.viewports.push({
      ...viewport,
      scenarios: results,
      pageErrors,
      passed: results.filter((result) => result.status === "passed").length,
      failed: results.filter((result) => result.status === "failed").length,
    });
    await context.close();
  }
} finally {
  await browser.close();
}

await writeFile(
  path.join(outputDir, "navigation-qa.json"),
  JSON.stringify(report, null, 2) + "\n",
);
console.log(
  JSON.stringify(
    {
      viewports: report.viewports.length,
      passed: report.viewports.reduce((sum, item) => sum + item.passed, 0),
      failed: report.viewports.reduce((sum, item) => sum + item.failed, 0),
      failures: report.failures,
    },
    null,
    2,
  ),
);

if (report.failures.length) process.exitCode = 1;
