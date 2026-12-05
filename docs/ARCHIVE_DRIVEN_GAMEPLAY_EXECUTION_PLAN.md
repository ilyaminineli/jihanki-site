# JIHANKI — Archive-Driven Gameplay Execution Plan

> **Planning supersession — 5 December 2026:** This plan is retained as the implementation reference for the current Three Marks / Return Channel and Memory Weave / Uno-Misaki baseline, including their source caveats and test expectations. It is no longer the forward development sequence. The new forward direction is [Living Archive Research](./design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md), [Living Archive Specification](./superpowers/specs/2026-12-05-jihanki-living-archive-design.md) and [M11–M17 Plan](./superpowers/plans/2026-12-05-jihanki-living-archive-plan.md). Use the new plan for future task registration. Do not infer current branch HEAD or current CI status from this historical snapshot.


**Status:** Historical execution snapshot, reconciled with the existing Three Marks / Memory Weave baseline; forward roadmap superseded 5 December 2026  
**Locked working branch:** game-design  
**Snapshot HEAD:** 3bf9d7203d68b009e094d5cab5f69e799808533d  
**Application:** the existing JIHANKI application in index.html only  
**Vision:** [ARCHIVE_DRIVEN_GAMEPLAY_VISION.md](./ARCHIVE_DRIVEN_GAMEPLAY_VISION.md)  
**Gameplay decisions:** [JIHANKI_GAMEPLAY_DIRECTION.md](./design/JIHANKI_GAMEPLAY_DIRECTION.md)  
**Main roadmap:** [DEVELOPMENT_MILESTONES.md](./project/DEVELOPMENT_MILESTONES.md)  
**Rescue evidence ledger:** [GAME_RESCUE_EXECUTION_ROADMAP.md](./GAME_RESCUE_EXECUTION_ROADMAP.md)

> This document is the current execution plan, not a speculative feature wishlist. Its baseline is the committed source at the snapshot SHA. Re-read the live game-design branch before every implementation round; a newer branch head supersedes this snapshot.

## 1. Objective

Make JIHANKI a coherent archive-driven art game in which a visitor encounters actual records, inspects their source context, compares evidence, makes a qualified connection, and preserves a discovery that can be revisited.

The discovery unit is the relationship, not the number of records opened, scenes visited, buttons pressed, or items collected.

The game already has two complementary playable strands that must not be conflated:

1. **Three Marks / Return Channel** is an authored fictional mechanism puzzle. Its internal logic and objects are fictional. It must never be presented as a fact about a real vending machine or as archive evidence.
2. **Memory Weave / Uno-Misaki** is an archive-led investigation built from canonical source records and curated, qualified relationships. Its records remain documentary material; the relationships carry explicit truth-layer labels and limits.

Do not restart either strand or create a parallel game. The next phase is to evaluate and improve the integrated experience that already exists.

## 2. Verified implementation baseline

At 3bf9d7203d68b009e094d5cab5f69e799808533d, the active source contains:

| Area                  | Current implementation                                                                                                                                    | Evidence / boundary                                                                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Player-facing host    | Existing JIHANKI cabinet in index.html; game renders inside the original CRT. The existing machine-owned artifact window is the expanded reading surface. | No standalone game page or replacement shell is approved.                                                                                                   |
| World scenes          | cabinet-forecourt, machine-interior (Return Channel), and memory-weave.                                                                                   | Three authored in-CRT scene states, not separate applications.                                                                                              |
| Fictional mechanism   | quest-three-marks, Carbon Slip, Return-Channel Rubbing, cooling/power state, and STEADY / THREE / REST cycle selection.                                   | Fictional game rules and objects; not canonical archive claims.                                                                                             |
| Archive substrate     | memory-weave references photo-251, photo-206, daily-2026-07-25, sound-12, and tunnel.                                                                     | The scene opens canonical records through the existing archive viewer; it does not duplicate their media or source text.                                    |
| Curated relationships | uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive).                                                                           | Each connection names its endpoints, relation, discovery text, truth layer, and explicit limit.                                                             |
| Evidence gating       | Every endpoint record must be viewed before its authored connection can be confirmed.                                                                     | Engine action connectArchiveRecords rejects incomplete evidence with connection-evidence-not-reviewed.                                                      |
| Discovery persistence | Confirmed IDs and source-linked connection-discovery Field Notebook entries persist through save/export/import. Repeated confirmation is idempotent.      | tests/game-archive-connections.test.mjs covers endpoint gating, multi-record provenance, idempotency, persistence, and legacy version-1 save compatibility. |
| Cabinet integration   | Existing physical controls, HOME/BACK TO TRACE lifecycle, CRT host, and machine-owned dialog adapter remain the presentation boundary.                    | Do not replace the cabinet, add a second modal, or duplicate the physical control bank.                                                                     |

### Current archive connections and their limits

**uno-misaki-two-views** links photo-251 and photo-206 as two photographs of the same named Uno-Misaki Tunnel during the same 25 July 2026 visit. It does not establish the exact order of capture or a frame-by-frame route through the tunnel.

**uno-misaki-field-to-work** links daily-2026-07-25, sound-12, and tunnel as a dated field visit, a bicycle-bell recording, and a later audiovisual work. It does not prove that the bicycle bell is audible in the finished video.

Do not weaken these caveats, change an interpretive connection to documentary, or infer a more specific relationship from shared geography alone.

### Exact-head automated evidence

At the snapshot SHA:

- QA baseline workflow run 47025417854 completed successfully.
- Archive validation workflow run 47025417915 completed successfully.
- The archive validation run includes successful desktop and mobile Chromium QA and the archive/reference integrity job.
- Browser screenshots and accessibility reports were uploaded as artifact jihanki-browser-qa-1754 (artifact ID 15681191389).

These results establish committed-source and automated-browser checks at the snapshot SHA. They do **not** establish unfamiliar-player comprehension, physical-device ergonomics, actual assistive-technology acceptance, or audible playback behaviour.

## 3. Experience and interaction model

The shared loop is:

**Orient → Encounter → Inspect / Listen → Compare → Connect or leave unresolved → Preserve → Revisit.**

The machine-operation loop may add a physical action where the archive or fictional mechanism gives that action a reason:

**Select → Observe → Connect → Operate → Compare → Preserve → Revisit.**

Rules:

- Open the canonical record, not a paraphrased substitute.
- Show the source relationship and each endpoint's contribution.
- Preserve distinctions between documentary, recollection, interpretive, uncertain, and fictional material.
- A confirmed curated relationship is a player action acknowledging an authored, sourced interpretation; it is not permission to invent a new historical fact.
- Unconfirmed and unresolved relationships remain visible as unresolved where useful; browsing a record is never locked behind a quest.
- A Field Notebook discovery identifies its canonical source IDs and truth layer.
- The machine's fictional voice may frame a discovery, but may not add documentary claims.
- No XP, streaks, arbitrary waiting, artificial scarcity, compulsory collection, or completion percentage.
- Sound is optional enrichment. No essential clue may depend on audible playback.
- The CRT stays concise. Use the existing machine-owned artifact window for longer source reading, comparison, and notebook content.

## 4. Execution milestones

These AD milestones are the archive-game workstream and cross-reference the project's M0-M9 milestones. They do not replace the main roadmap.

| ID  | Focus                                                  | Current status                                        | Next gate                                                                                                                                                  |
| --- | ------------------------------------------------------ | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AD0 | Branch, architecture, source integrity, and baseline   | VERIFIED at snapshot HEAD                             | Re-read live branch and owner-correction briefs before each new batch.                                                                                     |
| AD1 | Three Marks causal mechanism                           | IMPLEMENTED; READY FOR UNCOACHED PLAYER VERIFICATION  | Observe whether a first-time player understands independent power and cycle controls, predicts the result, and recovers from STEADY without coaching.      |
| AD2 | Typed archive relationship contract                    | IMPLEMENTED; AUTOMATED VALIDATION PASS                | Preserve stable canonical IDs, unique endpoints, relation labels, truth layers, and source caveats. Expand only when the source proves the connection.     |
| AD3 | Memory Weave / Uno-Misaki thread                       | IMPLEMENTED; READY FOR PLAYER-EXPERIENCE VERIFICATION | Test discovery, source viewing, connection prerequisites, Notebook result, and return navigation as one uninterrupted experience.                          |
| AD4 | Integrated first-time-player evaluation                | NOT STARTED; REQUIRED NEXT                            | Run an uncoached session covering both Three Marks and Memory Weave. Record actions, questions, misunderstandings, and the player's explanation verbatim.  |
| AD5 | Consequence, persistence, and revisiting               | PARTIALLY IMPLEMENTED; NEEDS EXPERIENCE REVIEW        | Verify that the Notebook entry is understandable and useful on return, not merely a completion token. Improve only the specific friction observed.         |
| AD6 | Accessibility and cabinet acceptance                   | AUTOMATED CHECKS PASS; MANUAL ACCEPTANCE OPEN         | Verify real desktop/mobile interaction, physical controls where available, keyboard/focus, assistive technology, text scaling, mute, and return behaviour. |
| AD7 | Further archive clusters or player-authored hypotheses | DEFERRED                                              | Do not build a free-form graph editor or add another cluster until the current two investigations pass player testing and source review.                   |
| AD8 | Release gate                                           | NOT STARTED                                           | Exact-head tests, source/archive integrity, responsive/accessible browser evidence, owner acceptance, and resolved blockers.                               |

### Crosswalk to the main Development Milestones

- **Main M0–M2:** preserve branch, unify product/creative rules, and keep the cabinet/CRT/dialog integration stable.
- **Main M3:** archive identity, place/date/relationship navigation. Memory Weave is an implemented vertical slice of this milestone, not an unstarted concept.
- **Main M4:** visitor path, game Pocket, archive Collection, receipts, and Notebook remain distinct. The connection discovery is source-linked in the game Field Notebook; full visitor-history integration remains a separate acceptance concern.
- **Main M5:** Three Marks and Memory Weave are the current two investigations. Improve their clarity and consequences before adding spaces.
- **Main M6:** sound remains part of the shared JIHANKI audio owner; design a new sound-led investigation only after the current experience is validated.
- **Main M8–M9:** independent playtesting, integrated QA, and release acceptance remain open.

## 5. Next implementation round — do not add content first

### P0 — Validate the existing player journey

Use the actual current route:

1. Load the normal JIHANKI home.
2. Open PHOTO and inspect canonical record photo-02.
3. Choose FOLLOW RETURN TRACE to enter or resume Cabinet Forecourt.
4. Inspect the Forecourt and enter the Return Channel / Three Marks investigation.
5. Return to Forecourt and enter THREADS / Memory Weave.
6. Open the five canonical Uno-Misaki records using the current cabinet action bank and existing archive viewer.
7. Try each connection before all endpoints are viewed; confirm the interface explains the missing evidence.
8. Open all required endpoints and confirm each connection.
9. Open the Field Notebook and inspect the resulting source IDs, truth layers, explanation, and caveat.
10. Leave through HOME, return through the normal machine navigation, and verify that progress and context are preserved.

Do not coach the participant. Ask them to explain, in their own words, what they think each connection establishes and what it does not establish. Record where they hesitate, where they misread a label, and whether the machine's feedback makes the next action understandable.

### P0 — Fix only evidenced friction

Prioritize:

- unclear entry or return path;
- missing indication that a source record has been opened;
- unclear reason a connection is unavailable or ready;
- unclear distinction between the documentary connection and interpretive connection;
- unreadable CRT labels or dense source metadata;
- Notebook content that is difficult to revisit or interpret;
- loss of scene, focus, or save context when the archive viewer or machine window closes.

Do not redesign the cabinet or add a new control bank to solve an in-CRT content problem.

### P1 — Strengthen revisiting

After observation, improve the path between a saved Notebook discovery and its original canonical records. A discovery should let the visitor reopen its evidence endpoints and re-read the relationship's limits. Do not add scores, rarity, streaks, or a forced reward economy.

### Deferred work

A free-form hypothesis system, user-created graph edges, another archive investigation, extra machine-world rooms, additional collectible categories, and a new sound-led puzzle are deferred until the existing vertical slice has been tested.

## 6. Agent responsibilities for the next round

- **Game Designer:** own the playtest questions, clue fairness, relationship explanation, uncertainty, and design correction proposals. Do not create new quests before the current thread is evaluated.
- **Systems Engineer:** preserve deterministic evidence gating, idempotency, save migration, source provenance, and data validation. Fix only defects demonstrated by tests or playtest.
- **Web Developer:** preserve the original shell, CRT and machine-owned dialog lifecycle. Make the current record/thread/notebook route legible and recoverable without copying Figma geometry.
- **QA Engineer:** verify exact branch-head regressions, the full record-to-connection-to-Notebook route, export/import, HOME/BACK TO TRACE, keyboard/focus, narrow viewport, and desktop/mobile browser acceptance. Distinguish automated checks from owner/manual acceptance.
- **Sound Designer:** audit only current shared audio behaviour relevant to this slice. Do not introduce essential sound clues or a parallel audio system.
- **Integration Coordinator:** reconcile the Work Board, Feature Registry, task ownership, cross-role handoffs, exact SHAs, and open owner-correction items. Do not let specialists concurrently edit coordinator-owned registries.

## 7. Non-negotiable implementation rules

- Work exclusively on the existing locked game-design branch. Never write to main, create a feature branch, force-push, reset, or rewrite shared history.
- Re-fetch the branch head before a write batch and use a non-force, expected-SHA update.
- The existing JIHANKI cabinet in index.html is the only player-facing application.
- The eight archive selectors retain VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF. The round game-action bank remains separate.
- COIN, HOME, and MEMORY / PICK UP retain their existing machine ownership and behaviour. HOME exits to normal JIHANKI home without deleting game progress; BACK TO TRACE is the in-context game return.
- The existing #artifact machine window is the approved expanded reading/interaction surface. Do not create another modal or a second page.
- Canonical records remain in data/archive.js and source documents remain in the modular data/documents/ and data/events/ bodies located by data/documents/index.json. Game-world content references stable canonical IDs; it does not clone source records.
- Confirmed connection IDs and game Notebook entries are game-save data, not archive record mutations.
- Read docs/implementation/owner-correction-briefs/README.md and every relevant owner brief before each task. JH-UI-001 remains the governing machine/CRT/control acceptance reference; do not mark an item solved from documentation or CI alone.
- Treat Figma as a concept reference. Never copy its cabinet coordinates, CRT partitions, mock slots, colours, ticket artwork, or proposed Refund/Archive/lever/service-lock controls.

## 8. Evidence and status discipline

A feature can be designed, implemented, integrated, discoverable, automated-tested, browser-tested, owner-accepted, or playtested. Those are separate states. Do not collapse them into “done”.

Record:

- exact branch and base/resulting SHAs;
- changed paths and feature/task IDs;
- automated tests and workflow run IDs;
- browser viewport/device, screenshots and accessibility artifacts;
- whether the source was inspected by a player;
- unresolved physical-device, screen-reader, audible-playback, and owner-acceptance limitations.

No local working-tree cleanliness claim is allowed when only the remote repository was inspected.

## 9. Change log

- 2026-12-03 — Reconciled the archive-driven plan with the live Memory Weave implementation, connection engine, save state, tests, and exact-head CI at 3bf9d7203d68b009e094d5cab5f69e799808533d. Supersedes the earlier M2/M3 “first implementation batch” and “thread not started” statements.
