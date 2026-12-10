# JIHANKI Catalogue Parity and Application Stability Report

**Date:** 7 December 2026  
**Branch:** `game-design`  
**Candidate verified:** `5007a799eb526c3f63ac80ebb070f15aa01d7e63`  
**Scope:** initial catalogue source-group deconsolidation, parity, and application stability.  
**Status:** **Parity pilot passed; full archive integrity acceptance remains open.**

## 1. Decision

The first catalogue split is a bounded, reviewable pilot. The nine original catalogue groups are now separate canonical source modules under `data/archive/collections/`. `data/archive.js` remains a compatibility adapter which reconstructs `window.ARCHIVE` and `window.JIHANKI_ARCHIVE` in the original group and record order.

**Do not expand this migration into the remaining runtime modules, split records into one-file-per-entity, or remove the compatibility adapter yet.** M12 remains the upstream event/day/place/route gate. The archive integrity validator still reports unresolved content and reference issues which need evidence review. M13 is therefore not accepted.

## 2. Catalogue parity

The immutable baseline fixture was produced from the original catalogue at base commit `46b706d27787a1e488d52b7bd39bafe61659164f`. The new test executes each collection module and the compatibility adapter, then compares the reconstructed groups and flattened catalogue to that fixture.

| Original group | Records | Canonical source                               |
| -------------- | ------: | ---------------------------------------------- |
| videos         |       7 | `data/archive/collections/videos.js`           |
| photos         |     282 | `data/archive/collections/photos.js`           |
| utau           |       4 | `data/archive/collections/utau.js`             |
| music          |       6 | `data/archive/collections/music.js`            |
| sound          |      17 | `data/archive/collections/sound.js`            |
| fieldSound     |      36 | `data/archive/collections/field-recordings.js` |
| notes          |      24 | `data/archive/collections/notes.js`            |
| text           |       3 | `data/archive/collections/texts.js`            |
| performance    |       4 | `data/archive/collections/performances.js`     |
| **Total**      | **383** |                                                |

**Parity result:** 383 records, 383 unique stable IDs, original group order/counts retained, and field-for-field equality with the original snapshot. The migration ledger has one row per ID and records no event/zone association; those associations were not part of this structural move.

Key files:

- `tests/fixtures/archive-catalogue-baseline.json`
- `tests/modular-archive-catalogue.test.mjs`
- `data/archive/MIGRATION_LEDGER.json`
- `data/archive.js` (compatibility adapter)

## 3. Application and generated-output verification

At candidate `5007a799eb526c3f63ac80ebb070f15aa01d7e63`:

| Check                                           | Result                                                                  |
| ----------------------------------------------- | ----------------------------------------------------------------------- |
| Modular archive field parity                    | **Passed**                                                              |
| Full Node regression suite                      | **191 passed; no failing test cases**                                   |
| Production Cabinet Forecourt/game validation    | **Passed**                                                              |
| Sitemap generation and check                    | **Passed**                                                              |
| SEO metadata and public-route validation        | **Passed**                                                              |
| Modular document-index check                    | **Passed** — 27 public documents indexed; 3 internal documents excluded |
| Modular document-reader contract tests          | **Passed**                                                              |
| Offline service-worker shell                    | **Passed** — 81 dependencies, generated version `v-b6f9c413`            |
| Interface hierarchy and shell geometry          | **Passed**                                                              |
| Media manifest                                  | **Passed** — 368 assets current                                         |
| Desktop and mobile Chromium QA                  | **Passed**                                                              |
| Archive, relationship and local-asset integrity | **Not passed** — unresolved findings listed below                       |

CI evidence:

- [QA baseline run 47801022110](https://github.com/ilyaminineli/jihanki-site/actions/runs/47801022110) — passed.
- [Archive/Browser run 47801022129](https://github.com/ilyaminineli/jihanki-site/actions/runs/47801022129) — desktop/mobile Chromium passed; archive/reference job reached the final integrity validator and failed there.

The generated search index was rebuilt from the 30 manifest-listed document bodies using the repository's deterministic index rules. It includes 27 public documents; 3 internal documents remain excluded. The event index contains 18 public dated/event entries and matches the manifest projection.

## 4. Archive integrity findings still open

The exact-head `scripts/validate-archive.mjs` check reports the following 16 findings:

1. Plain-text photo IDs remain in descriptions for `photo-277`, `photo-289` and `photo-272`.
2. `photo-180` has a capture-time/date mismatch between its timestamped source filename and catalogue date.
3. Structured document list validation fails for `kadoya-shoten-miura`.
4. Structured document list validation fails twice for `japan-trip-2026`.
5. The `daily-2026-07-24` body references the unresolved media path `media/photo/photos_from_japan/July/24/28.7.26.08.09.jpg`.
6. `japan-trip-2026` references the unresolved archive ID `event-2026-08-16-mt-fuji-lantern-floating`.
7. The `event-2026-08-16-mt-fuji-lantern-floating` document contains a self-reference treated as a missing archive record.
8. The Kadoya connected-record checks report missing links to `photo-183`, `photo-29` and `dance-2`.
9. The public search expectation for “fireworks opened above the lake” is not satisfied for `event-2026-08-15-nagahama-furusato-festival`.
10. `daily-2026-07-24` does not render the expected canonical photograph `photo-224`, and the reader output omits its image element.

These are source/content/reference questions, not reasons to loosen the validator. The 383 catalogue records match the original snapshot exactly; the document manifest and relationship source files were not changed by the catalogue split. The search index and offline shell were regenerated by their existing deterministic builders.

No date, place, event, relationship or media path was guessed to clear these failures. In particular, the timestamp mismatch must be reconciled against the original image/EXIF and the event account before changing either field. Document links must be supported by the actual bodies and canonical records.

## 5. Next acceptance sequence

1. Resolve or explicitly disposition every validator finding against the original media, document bodies, EXIF/source notes and typed relationship authority.
2. Re-run `node scripts/validate-archive.mjs` until the result is clean; keep the search index, event index, media manifest and offline shell generated by their existing builders.
3. Re-run the exact-head archive workflow and desktop/mobile Chromium QA.
4. Review all remaining call sites of the legacy globals and adapter.
5. Only after M12 is accepted and the bounded M13 pilot remains green should another coherent catalogue group or runtime responsibility be considered.
6. Remove `data/archive.js` only in a separate reviewed change after every consumer has moved and parity is proven.

**Current stop condition:** no further runtime-module decomposition or catalogue expansion in this pass. Keep the existing application, stable IDs, media paths, machine navigation and compatibility API intact.

## Latest exact-head verification — 7 December 2026

**Tested implementation head:** `cbbd068cdda4b82933b897c057e96d2594f274cf`. The current branch head advanced afterward to `d37208a48b21d03667d161bad5b48c45f01e04eb` in a documentation-only audit update; no application/test source changed between those heads.

The branch now also includes `js/archive-catalogue.js`, a read-only lookup layer over the original archive globals. It exposes ordered groups, `all()`, `get(id)`, `group(name)`, `byCategory(category)` and `count()`. It does not duplicate catalogue records or change canonical ownership; the nine collection modules remain the record sources and `data/archive.js` remains the compatibility adapter.

Exact-head automated results:

- [QA baseline run 47803462940](https://github.com/ilyaminineli/jihanki-site/actions/runs/47803462940): **193/193 passed**, 0 failures, 0 skipped, 0 TODO.
- [Archive/Browser run 47803462870](https://github.com/ilyaminineli/jihanki-site/actions/runs/47803462870): desktop and mobile Chromium **passed**; screenshots/accessibility artifact upload completed.
- Archive/reference job: syntax, sitemap, SEO, Cabinet/game validation, generated document indexes, reader contract, regression suite, offline shell and interface validation **passed**. Offline shell: **82 dependencies**, version `v-00360d08`. Media manifest: **368 assets**, current.
- The remaining failure is confined to `scripts/validate-archive.mjs`, which still reports the 16 source/content/reference findings enumerated above. No record, media, date, place or relationship was altered to suppress them.

**Current decision unchanged:** the catalogue parity pilot is stable at the data and application-test boundary, but full archive integrity acceptance and M13 acceptance remain open. Do not expand the migration into further runtime modules until the 16 findings have been reviewed and exact-head Archive/Browser validation is green. Keep M12 as the event/day/place/route gate and retain the compatibility adapter.

## Current reconciliation update — 9 December 2026

This report records the 7 December candidate and its findings as they stood at that time. The ten grouped M11 archive-validator findings in section 4 have since been source-reviewed and resolved on `game-design`; the original findings above remain as an audit trail, not as a statement of the current branch state. The item-by-item evidence and remaining milestone gates are maintained in [M11 Evidence Review Queue](../../evidence/M11_EVIDENCE_REVIEW_QUEUE.md).

Current verified candidate: [`077d4cf35d3631f27f25436ccbad45f33c8ef998`](https://github.com/ilyaminineli/jihanki-site/commit/077d4cf35d3631f27f25436ccbad45f33c8ef998).

- Archive/Browser workflow [#48404198433](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433): Archive/Reference Integrity and desktop/mobile Chromium passed.
- QA baseline [#48404198293](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198293): passed.
- Regression suite: **286/286**; production game tests: **71/71**; focused game validation: **6/6**.
- Archive validator: **384 runtime-normalized entries**; offline shell: **87 dependencies**, generated fingerprint `v-16de82d9`; media manifest: **365 assets**, current.
- Chromium: two viewports, zero page errors and zero warnings. Evidence artifact: [jihanki-browser-qa-2897](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433/artifacts/16333942196).

The 383-record catalogue parity result remains unchanged. The validator's 384 count is the post-catalogue runtime view after the existing category normalizer adds three derived/pending entries and removes two legacy entries; it does not alter the canonical 383-record source fixture or migration ledger.

**Decision:** the archive/reference integrity blocker represented by the ten historical ARC work items is resolved. This does not complete M11, M12 or M13. Owner confirmation of uncertain event/location questions, the uncoached player baseline, physical-device and assistive-technology acceptance, real audible-output checks, the production-vs-unmounted-ESM save decision, M12 event/day/place/route acceptance and the broader M13 contributor/consumer acceptance remain open. Keep the compatibility adapter and do not begin wholesale runtime deconsolidation on the strength of this validator pass alone.
