# M11 Evidence Review Queue

**Milestone:** M11 — Evidence and event reconciliation  
**Branch:** `game-design`  
**Created against:** `6fe365a6ad583aff12bfef7163d17040aee567a2`  
**Status:** M11-ARC-001–010 are source-reviewed and resolved at 077d4cf35d3631f27f25436ccbad45f33c8ef998; M11 as a whole remains IN PROGRESS because owner, human, device, assistive-technology, audio-output and save-boundary gates remain open.

This queue turns the current archive-integrity and chronology review findings into traceable work items. It is an editorial/engineering aid, not a source of archive truth. A finding remains open until its source evidence is inspected and the disposition is recorded. Do not change catalogue data merely to make a validator pass.

## Decision vocabulary

- `open`: finding is recorded but not yet source-reviewed.
- `evidence-review`: exact canonical source and supporting evidence are being compared.
- `owner-confirmation`: requires a decision or recollection from the project owner.
- `resolved`: source-backed correction or explicit non-change disposition has been committed and revalidated.
- `deferred-unknown`: the evidence does not support a stronger claim; retain the unknown and document why.
- `blocked`: a required source, tool, or owner decision is unavailable.

## A. Archive validator findings

These items reproduce the unresolved categories from the 7 December catalogue parity/stability report. The table below records their current 9 December disposition; the 7 December descriptions remain as historical audit context.

| ID          | Canonical target                              | Finding to review                                                                     | Required evidence / safe disposition                                                                                                                                                                 | Status   |
| ----------- | --------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| M11-ARC-001 | `photo-277`, `photo-289`, `photo-272`         | Descriptions contain plain-text photo IDs.                                            | Inspect the exact description context and canonical relationship graph. Convert to structured links only where the intended target and relation are unambiguous; otherwise retain prose and explain. | resolved |
| M11-ARC-002 | `photo-180`                                   | Catalogue date differs from timestamped source filename.                              | Compare original media, EXIF DateTimeOriginal, filename provenance, review notes and related event body. Keep capture time distinct from event date; do not choose a value from filename alone.      | resolved |
| M11-ARC-003 | `kadoya-shoten-miura`                         | Structured document-list validation fails.                                            | Inspect document body, manifest and parser contract; repair only malformed structure without changing prose meaning or inventing references.                                                         | resolved |
| M11-ARC-004 | `japan-trip-2026`                             | Two structured document-list validation failures.                                     | Inspect both list locations and their canonical IDs/paths; preserve the original editorial meaning.                                                                                                  | resolved |
| M11-ARC-005 | `daily-2026-07-24`                            | Body references an unresolved image path under `media/photo/photos_from_japan/July/`. | Check Git tree, media manifest, migration ledger and original asset history. Restore/update a path only when a unique canonical asset is proven.                                                     | resolved |
| M11-ARC-006 | `japan-trip-2026`                             | References unresolved archive ID `event-2026-08-16-mt-fuji-lantern-floating`.         | Determine whether this is a document ID, event ID or intended archive-record ID. Do not create a placeholder archive record to satisfy the validator.                                                | resolved |
| M11-ARC-007 | `event-2026-08-16-mt-fuji-lantern-floating`   | Event document self-reference is interpreted as a missing archive record.             | Inspect reference type and validator semantics. Correct the type/validation contract only if the source model proves it is a document self-reference.                                                | resolved |
| M11-ARC-008 | Kadoya connected-record checks                | Reported missing links to `photo-183`, `photo-29` and `dance-2`.                      | Inspect the actual document text and relationship authority. Add only supported typed edges; a missing edge is not permission to invent one.                                                         | resolved |
| M11-ARC-009 | `event-2026-08-15-nagahama-furusato-festival` | Public search expectation for “fireworks opened above the lake” is not met.           | Inspect source body and index-builder tokenisation. Add wording/index terms only when supported by the public source text; keep editorial sidecars out of public search.                             | resolved |
| M11-ARC-010 | `daily-2026-07-24`, `photo-224`               | Expected canonical photograph is absent from reader output.                           | Verify source body reference, media mapping, reader renderer and generated index/manifest. Confirm whether the record belongs in this day before repairing the rendering path.                       | resolved |

**Historical baseline:** the report listed 16 validator messages grouped into the ten work items above. It recorded 383 catalogue records, a 383/383 field-parity pilot and green automated/browser checks at its tested candidate, while the archive validator remained failing. These counts and outcomes are historical evidence only; rerun validation at the current exact branch head before claiming current status.

**Current resolution checkpoint — 9 December 2026:** all ten grouped findings are now resolved by source correction or explicit typed/non-change disposition, and the exact-head archive validator passes. This does not close M11's remaining owner-confirmation or external acceptance work.

| ID          | Resolution evidence / disposition                                                                                                                                                                                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M11-ARC-001 | photo-277, photo-289 and photo-272 descriptions no longer embed stable IDs as prose; existing structured related-record metadata/curated edges remain the reference path. No new edges were inferred.                                                                                          |
| M11-ARC-002 | photo-180 remains associated with the 15 August Nagahama event only through the reviewed sourceDateConflict entry in data/relationships/events.js. The original filename timestamp and catalogue/event date remain distinct; conflict status is explicitly reviewed, not silently overwritten. |
| M11-ARC-003 | kadoya-shoten-miura now uses valid string list items. The rendered reader retains the documented connections to photo-183, photo-29 and dance-2.                                                                                                                                               |
| M11-ARC-004 | japan-trip-2026 structured lists are restored as text arrays and are exercised through the public document reader.                                                                                                                                                                             |
| M11-ARC-005 | daily-2026-07-24 now references the existing media/photo/photos_from_japan/July/28/28.7.26.08.09.jpg asset for photo-224. The prior July 24 path is absent from the rendered reader test.                                                                                                      |
| M11-ARC-006 | The Japan-trip document no longer models event-2026-08-16-mt-fuji-lantern-floating as an archive record. It remains a typed event/document reference in data/relationships/events.js.                                                                                                          |
| M11-ARC-007 | The 16 August event document's recordIds contain only its five canonical photo records (photo-24 through photo-28). Its own ID is a document/event identifier, not an archive-record self-link.                                                                                                |
| M11-ARC-008 | The Kadoya graph already carries curated, reciprocal connections for the shop-contact record, photo-183, photo-29 and dance-2. The validator/read tests confirm the actual graph and reader.                                                                                                   |
| M11-ARC-009 | The public Nagahama event body contains “Fireworks opened above the lake that evening”; the generated public search index includes its terms. A visitor-API test confirms the phrase resolves the 15 August event.                                                                             |
| M11-ARC-010 | The July 24 document explicitly references photo-224 and its canonical July 28 asset; a reader-level test confirms the generated image element and source path.                                                                                                                                |

**Exact-head automated evidence:** Archive/Browser [run #48404198433](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433), QA baseline [run #48404198293](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198293), browser artifact [jihanki-browser-qa-2897](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433/artifacts/16333942196).

## B. Human and runtime acceptance gates

| ID           | Gate                                           | Required evidence                                                                                                                                                                           | Status             |
| ------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| M11-HUM-001  | Uncoached whole-cabinet session                | At least one unfamiliar visitor starts at ordinary JIHANKI home; moderator records natural route, comprehension, friction and verbatim responses without naming investigations or coaching. | owner-confirmation |
| M11-HUM-002  | Existing Three Marks / Memory Weave diagnostic | Run only after the uncoached segment or after the visitor independently reaches the investigations. Record the participant's own explanation before showing moderator reference answers.    | owner-confirmation |
| M11-DEV-001  | Physical mobile and desktop device acceptance  | Record device, browser, viewport, touch/keyboard behavior, reading fit, return context and observed defects. Chromium emulation is not physical-device evidence.                            | owner-confirmation |
| M11-A11Y-001 | Assistive-technology acceptance                | Actual keyboard-only and screen-reader session, with focus order, announcements, dialog return and control names recorded. Automated axe and DOM assertions are not substitutes.            | owner-confirmation |
| M11-SND-001  | Audible output and mute acceptance             | Confirm real audio output, archive/game transitions, global mute persistence and cancellation of active one-shot cues on an output device.                                                  | owner-confirmation |
| M11-SAVE-001 | Production save/runtime boundary               | Verify classic production authority, one-time legacy ESM import, source-key preservation, reset isolation and rejection/recovery behavior.                                                  | resolved           |
| M11-OWN-001  | Optional Field Impression scope                | Project owner explicitly chooses retain-in-slice or defer. Existing source implementation does not imply approval.                                                                          | owner-confirmation |

### M11-SAVE-001 technical resolution — 10 December 2026

The active runtime is the classic engine loaded by `index.html`. The retained ESM app is unmounted; its save format is handled by the classic `js/game-save.js` compatibility importer. The importer runs only when no production primary, backup or recovery state exists; it validates and maps a compatible legacy primary (or backup), writes the production save plus the one-time receipt `jihanki.game-engine.legacy-esm-import.v1`, and leaves all three original ESM keys unchanged. Existing production state wins. Unsupported or unresolvable legacy state is marked `preserved-unmigrated`; reset does not erase legacy values or re-import them after a successful/terminal disposition.

Coverage in `tests/game-engine-save.test.mjs` includes compatible primary migration, current-condition re-evaluation of old quest completion, corrupt-primary/valid-backup migration, unsupported-save preservation, reset/no-repeat behavior and production-save precedence. The legacy ESM core tests remain retained compatibility tests; they are not production-runtime validation. No ESM source or save key is deleted.

At review start, exact branch HEAD `62db720466067b476d78eff1c21024191b0c0529` had green [QA baseline #48405687828](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687828) and [Archive/Browser #48405687553](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687553). These workflows preceded this documentation-only reconciliation commit. This resolves the technical save/runtime review only; it does not close the remaining owner or human/device gates.

## C. Review protocol

For each item, append a dated resolution note with:

1. exact branch HEAD and affected source blob(s);
2. source evidence examined (canonical media/document/EXIF/recollection/relationship source);
3. what is directly supported, inferred, interpretive or still unknown;
4. change or explicit non-change disposition;
5. validator/test commands and exact CI run URLs when available;
6. remaining uncertainty and the responsible owner.

A task may be closed as `deferred-unknown` when evidence is insufficient. Do not invent a more precise date, named place, route, participant, archive relationship or documentary claim to make a row look complete.

## D. Next execution order

1. Complete the remaining M11 owner-confirmation questions in the EXIF/location/event review; preserve unknowns where the evidence does not support a stronger claim.
2. Retain the tested one-time ESM-to-classic import and original-key preservation policy; do not delete the unmounted ESM implementation or legacy keys as part of M11.
3. Run the uncoached whole-cabinet / Three Marks / Memory Weave sessions, physical-device recovery, real keyboard/screen-reader and audible-output acceptance using the dedicated protocols.
4. Record every external result against an exact branch commit. Automated Chromium and CI evidence must remain separately labelled.
5. Keep M12's event/day/place/route model gated by the remaining source-owner decisions. Do not treat the clean archive validator as blanket acceptance of unresolved geolocation or event chronology.
6. Keep the M13 adapter and nine-module parity baseline intact until M12 and the full M13 acceptance criteria are satisfied.

## E. Current limitations and evidence boundary

The ten ARC rows above are closed for the specific validator/source findings they describe. The exact-head scripts/validate-archive.mjs run is green, but it is not evidence that all historical dates/locations have been independently confirmed or that the project-wide M11 milestone is complete.

Still open:

- M11-HUM-001 / M11-HUM-002: unfamiliar visitor and investigation comprehension sessions.
- M11-DEV-001: real physical mobile/desktop device acceptance.
- M11-A11Y-001: actual keyboard-only and screen-reader sessions.
- M11-SND-001: audible output and mute behavior on speakers/headphones.
- M11-OWN-001: owner decision on Field Impression scope.
- EXIF/location/event owner-confirmation questions retained in the M11 source-review documents.

M15 Escape hierarchy and persistence-aware HOME copy are resolved in the production host and covered by integration tests. Ambient restoration now reports a bounded browser play-rejection diagnostic; headless Chromium confirms the Atlas close/restoration route, but physical audio output is still untested. M16's automated route and Notebook/Field Impression persistence checks do not substitute for the uncoached visitor route or owner acceptance.
