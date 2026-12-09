# M11 Evidence Review Queue

**Milestone:** M11 — Evidence and event reconciliation  
**Branch:** `game-design`  
**Created against:** `6fe365a6ad583aff12bfef7163d17040aee567a2`  
**Status:** Open review ledger; no canonical archive fields are changed by this file.

This queue turns the current archive-integrity and chronology review findings into traceable work items. It is an editorial/engineering aid, not a source of archive truth. A finding remains open until its source evidence is inspected and the disposition is recorded. Do not change catalogue data merely to make a validator pass.

## Decision vocabulary

- `open`: finding is recorded but not yet source-reviewed.
- `evidence-review`: exact canonical source and supporting evidence are being compared.
- `owner-confirmation`: requires a decision or recollection from the project owner.
- `resolved`: source-backed correction or explicit non-change disposition has been committed and revalidated.
- `deferred-unknown`: the evidence does not support a stronger claim; retain the unknown and document why.
- `blocked`: a required source, tool, or owner decision is unavailable.

## A. Archive validator findings

These items reproduce the unresolved categories from the 7 December catalogue parity/stability report. Their status is deliberately reset to `open` pending a fresh exact-head review; the historical count is not assumed to describe the current branch head.

| ID          | Canonical target                              | Finding to review                                                                     | Required evidence / safe disposition                                                                                                                                                                 | Status |
| ----------- | --------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| M11-ARC-001 | `photo-277`, `photo-289`, `photo-272`         | Descriptions contain plain-text photo IDs.                                            | Inspect the exact description context and canonical relationship graph. Convert to structured links only where the intended target and relation are unambiguous; otherwise retain prose and explain. | open   |
| M11-ARC-002 | `photo-180`                                   | Catalogue date differs from timestamped source filename.                              | Compare original media, EXIF DateTimeOriginal, filename provenance, review notes and related event body. Keep capture time distinct from event date; do not choose a value from filename alone.      | open   |
| M11-ARC-003 | `kadoya-shoten-miura`                         | Structured document-list validation fails.                                            | Inspect document body, manifest and parser contract; repair only malformed structure without changing prose meaning or inventing references.                                                         | open   |
| M11-ARC-004 | `japan-trip-2026`                             | Two structured document-list validation failures.                                     | Inspect both list locations and their canonical IDs/paths; preserve the original editorial meaning.                                                                                                  | open   |
| M11-ARC-005 | `daily-2026-07-24`                            | Body references an unresolved image path under `media/photo/photos_from_japan/July/`. | Check Git tree, media manifest, migration ledger and original asset history. Restore/update a path only when a unique canonical asset is proven.                                                     |
| M11-ARC-006 | `japan-trip-2026`                             | References unresolved archive ID `event-2026-08-16-mt-fuji-lantern-floating`.         | Determine whether this is a document ID, event ID or intended archive-record ID. Do not create a placeholder archive record to satisfy the validator.                                                |
| M11-ARC-007 | `event-2026-08-16-mt-fuji-lantern-floating`   | Event document self-reference is interpreted as a missing archive record.             | Inspect reference type and validator semantics. Correct the type/validation contract only if the source model proves it is a document self-reference.                                                |
| M11-ARC-008 | Kadoya connected-record checks                | Reported missing links to `photo-183`, `photo-29` and `dance-2`.                      | Inspect the actual document text and relationship authority. Add only supported typed edges; a missing edge is not permission to invent one.                                                         |
| M11-ARC-009 | `event-2026-08-15-nagahama-furusato-festival` | Public search expectation for “fireworks opened above the lake” is not met.           | Inspect source body and index-builder tokenisation. Add wording/index terms only when supported by the public source text; keep editorial sidecars out of public search.                             |
| M11-ARC-010 | `daily-2026-07-24`, `photo-224`               | Expected canonical photograph is absent from reader output.                           | Verify source body reference, media mapping, reader renderer and generated index/manifest. Confirm whether the record belongs in this day before repairing the rendering path.                       |

**Historical baseline:** the report listed 16 validator messages grouped into the ten work items above. It recorded 383 catalogue records, a 383/383 field-parity pilot and green automated/browser checks at its tested candidate, while the archive validator remained failing. These counts and outcomes are historical evidence only; rerun validation at the current exact branch head before claiming current status.

## B. Human and runtime acceptance gates

| ID           | Gate                                           | Required evidence                                                                                                                                                                           | Status             |
| ------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| M11-HUM-001  | Uncoached whole-cabinet session                | At least one unfamiliar visitor starts at ordinary JIHANKI home; moderator records natural route, comprehension, friction and verbatim responses without naming investigations or coaching. | owner-confirmation |
| M11-HUM-002  | Existing Three Marks / Memory Weave diagnostic | Run only after the uncoached segment or after the visitor independently reaches the investigations. Record the participant's own explanation before showing moderator reference answers.    | owner-confirmation |
| M11-DEV-001  | Physical mobile and desktop device acceptance  | Record device, browser, viewport, touch/keyboard behavior, reading fit, return context and observed defects. Chromium emulation is not physical-device evidence.                            | owner-confirmation |
| M11-A11Y-001 | Assistive-technology acceptance                | Actual keyboard-only and screen-reader session, with focus order, announcements, dialog return and control names recorded. Automated axe and DOM assertions are not substitutes.            | owner-confirmation |
| M11-SND-001  | Audible output and mute acceptance             | Confirm real audio output, archive/game transitions, global mute persistence and cancellation of active one-shot cues on an output device.                                                  | owner-confirmation |
| M11-SAVE-001 | Production save/runtime boundary               | Reconcile the classic production engine with the retained unmounted ESM path; preserve both until a tested, reviewed migration/deletion decision exists.                                    | evidence-review    |
| M11-OWN-001  | Optional Field Impression scope                | Project owner explicitly chooses retain-in-slice or defer. Existing source implementation does not imply approval.                                                                          | owner-confirmation |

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

1. Re-fetch the current branch head and the current validator output.
2. Inspect M11-ARC-001 through M11-ARC-010 in small groups, beginning with exact canonical source paths and builder/validator behavior.
3. Keep source edits separate from evidence-ledger edits; rebuild generated indexes and the offline shell using their existing scripts after approved source changes.
4. Run the complete Archive/Browser and QA workflows on the exact resulting head.
5. Conduct the human/device/assistive-technology/audio gates separately; do not mark M11 complete on automation alone.
6. Only after M11 and M12 acceptance should M13 expansion, M14 profiles, M15 systemic expansion or new M16 content clusters proceed.

## E. Current limitations

This file is a queue, not proof that any listed issue persists at the branch head on which it is read. It does not replace the canonical milestone document, Feature Registry, Work Board, QA playtest protocol or originating owner-correction ledger. Specialist-owned files and coordinator-owned tracking were not changed as part of creating this queue.

**Current implementation follow-up — 9 December 2026**

The latest archive-validation run exposed several concrete source-data defects now under repair. The Kadoya Shoten and Japan trip structured readers had list items serialized as character-indexed objects rather than text strings; their list items are being restored to plain text without altering canonical record IDs or the typed relationship graph. Three photo descriptions contained record IDs inline despite already having curated relationships; the prose is being made readable without changing those edges. The 24 July diary's Bamiyan image source pointed to a July 24 path even though the canonical photograph is dated 28 July and stored under the July 28 folder; the image path is corrected while the diary's travel-sequence wording and the photograph's original capture date remain explicit. The Kadoya reader now renders its three already-curated record connections; no relationship is being invented.

The post-Atlas ambient restart browser check remains open separately. The test intentionally stops the ambient loop before closing the Atlas panel. The audio API reports requested and actually-playing as distinct states; the browser test currently only waits for playing, which can fail if Chromium rejects or delays the media play promise. The next verification must inspect the actual media result and report a bounded, actionable failure rather than silently swallowing the play rejection.
