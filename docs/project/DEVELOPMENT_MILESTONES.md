# JIHANKI — Main Development Milestones

**Strategic baseline:** 7 December 2026  
**Direction:** Archive-first living world / liminal immersive sim  
**Status:** Owner-directed roadmap — active implementation sequence through M17; external acceptance evidence is tracked separately.  
**Working branch:** **game-design** only  
**Player-facing application:** Existing JIHANKI cabinet in index.html  
**Primary target:** Mobile browser, with desktop parity

## 1. Project direction

JIHANKI is a living archive that behaves as a world. It is not an archive website with a game placed on top, nor a separate game that borrows archive assets. Its photographs, films, recordings, documents, dates, places, visits, creative works, relationships and machine states form the material from which exploration is built.

The archive provides what can be encountered and what can be known. The machine provides the world's operating grammar. The visitor discovers how materials relate by moving through them, inspecting, listening, comparing, following routes, operating meaningful mechanisms, collecting traces and returning with context.

The intended result is a liminal, quietly uncanny immersive-sim experience grounded in actual material. Its mystery must come from the arrangement, recurrence, absence, perspective and interaction of real records and clearly labelled fiction—not from invented facts or arbitrary obscurity.

**The main production sequence is:**

1. Reconcile the evidence and confirm the event chronology.
2. Define the world's event, day, place and relationship structure.
3. Make the archive catalogue modular without breaking existing visitors or IDs.
4. Attach a controlled set of contextual interactions to canonical entities.
5. Make the existing machine and environment respond through understandable rules.
6. Prove the approach through one source-rich, integrated immersive-sim slice.
7. Test it with unfamiliar visitors, improve the authoring workflow and expand carefully.

This sequence makes information quality and provenance a design dependency, not a cleanup task performed after gameplay.

**Owner-directed gate policy — 27 December 2026:** Continue implementation through M13–M17 without waiting for unresolved survey responses, unfamiliar-visitor sessions, physical-device checks, real assistive-technology tests, audible-output checks or owner visual acceptance. These remain explicit acceptance and release-readiness evidence, not code-sequencing stops. This does not authorize unsupported factual promotion, production consumer migration without parity, deployment or claims that unperformed testing passed. Unresolved M11/M12 items remain visible and do not block work that can proceed without them.

## 2. Binding architecture and editorial invariants

### One application, one world

- The existing JIHANKI cabinet is the only player-facing application and persistent frame.
- Keep scenes and internal spaces inside the existing CRT/cabinet surfaces. Reuse the existing machine-owned artifact window for expanded reading and inspection.
- Do not create a second game page, app shell, iframe, replacement navigation system or duplicate modal.
- Code and data should be modular internally while the visitor experiences one continuous machine-world.

### One owner per fact

- Canonical archive records and stable IDs remain in the current archive catalogue until a reviewed migration proves parity.
- Long-form documents and dated/event bodies remain in their established document/event systems. M10 modular documents are complete; do not redo that migration.
- Generated indexes are projections, not second source stores. Rebuild them with their existing builders; do not hand-edit them.
- Typed archive relationships remain in one relationship graph. A shared place or nearby timestamp does not by itself prove that two records belong to the same event.
- Game scenes and experience definitions reference canonical IDs. They must not duplicate source records or silently alter documentary metadata.
- Visitor notes, paths, collection, receipts and game progression remain visitor-local and distinct from canonical archive facts and archive stock/transactions.

### Truth, provenance and uncertainty

Every piece of material must be classifiable as one of:

- **Documentary:** directly supported by a source, media item or verifiable record.
- **Recollection / testimony:** a person's account, memory or identification, attributed to its source.
- **Supported inference:** a conclusion supported by multiple pieces of evidence but not directly stated by one source.
- **Uncertain:** plausible but unresolved identification, chronology, location or relationship.
- **Interpretive:** a deliberately authored reading or association.
- **Fictional:** invented machine-world content, explicitly framed as fiction.
- **Visitor-authored:** a visitor's own note, hypothesis or impression.

Do not silently promote any layer into another. Unknown values may remain unknown. Completeness is not a demand to fill every field.

### Keep different kinds of time separate

At minimum, distinguish:

1. Media capture time (DateTimeOriginal, filename label and any verified timezone/clock note).
2. Event occurrence time (when the represented event happened).
3. Day or temporal chapter (the editorial grouping for the material).
4. Document creation, transcription, import or upload time.
5. Inscriptions or dates depicted inside the media.

These values can differ. Preserve original sources and precision; do not apply a blanket timezone conversion or infer a precise event time from a photo filename.

### Event and place structure

- A **day** is a temporal chapter or grouping, not automatically one event.
- An **event** is an identifiable occurrence and may span multiple days.
- A day may contain several events; one record may relate to several events when evidence supports it.
- A **place** is a separately identifiable geographical entity with its own name, precision and source basis.
- A **route** is an ordered sequence of supported place/segment references, not simply a line drawn between nearby GPS points.
- Media and documents are linked to events and places by IDs; they are not copied into event folders as duplicate records.

Folders help people author and review material. Stable IDs and typed references express the world.

## 3. Current repository baseline

The following is the inspected repository state, not a proposed greenfield design:

- Canonical catalogue records live in `data/archive/collections/*.js`; `data/archive.js` is a compatibility adapter exposing the original public globals.
- M10 already moved long-form documents to independent bodies with manifests and generated indexes under data/documents/.
- data/events/ already contains date-oriented event/diary material and an event index. Treat the index as a generated projection, not as another body store.
- Editorial/provenance sidecars already exist under data/editorial/.
- Typed record/place relationships and trails already exist under data/relationships/.
- Game definitions and schemas already exist under data/game/.
- Archive, geography, chronology, discovery, relationship, sound, machine and game runtime modules already exist.
- The classic game engine loaded by index.html is the production runtime authority. The separate, unmounted ESM game path and its legacy save namespace remain unresolved legacy material; do not delete or migrate them without a tested decision.

### Existing playable material

The latest documented runtime verification snapshot is commit d020a9c9cac17c8988cae0c8c657ca61b7bce05a. At that snapshot, the existing in-cabinet experience includes Cabinet Yard, Return Channel and Memory Weave. Three Marks is an implemented fictional mechanism investigation. Memory Weave uses canonical archive material and two source-qualified connections:

- uno-misaki-two-views — documentary connection between photo-251 and photo-206.
- uno-misaki-field-to-work — interpretive connection involving daily-2026-07-25, sound-12 and tunnel.

The exact-head Archive/Browser workflow recorded in the Work Board passed 150/150 Node tests and its listed production, index, offline-shell, interface, media and desktop/mobile Chromium jobs. That is automated evidence only. It does not establish unfamiliar-player comprehension, physical-device acceptance, real screen-reader acceptance or owner visual acceptance. M11 remains open for those matters and for the legacy-save decision.

Do not rebuild these scenes or connections because an older prompt describes an earlier prototype. Do not expand the room count as a substitute for evaluating the current experience.

### Existing archive reconciliation baseline

The 7 December photo reconciliation records 282 catalogue photo entries, 18 newly imported records (photo-272–photo-289), 63 media-file moves, 40 images held for unidentified dates and a media manifest checked against the Git tree. Its documented 16 unresolved location fields are to be rechecked against the current catalogue before making edits; the note is an audit record, not permission to guess.

The five supplied EXIF exports contain 2,340 photo entries: 1,299 include GPS coordinates, 2,324 include DateTimeOriginal, and 1,041 have no GPS coordinates. The filenames are unique across these exports. These are source observations, not a claim that every coordinate identifies a visit or that every image without GPS lacks a usable place from other evidence.

## 4. Main milestones

Milestones describe outcomes and evidence gates, not calendar deadlines. A milestone is not complete because a document or source file exists; its acceptance evidence must be recorded.

## M11 — Evidence and event reconciliation

**Status: IN PROGRESS**

**Purpose:** Establish the trustworthy information baseline from the actual archive, dated accounts, media, EXIF exports and owner recollections before defining more gameplay.

**Work**

- Audit the current archive, event/day bodies, documents, relationships, media manifest and current review notes. Resolve discrepancies against exact source paths and stable IDs.
- Reconcile the five EXIF exports with existing records. Keep raw filename, DateTimeOriginal, GPS coordinates, horizontal accuracy and altitude distinct.
- Flag in-flight or implausible coordinate/altitude records, low-accuracy GPS and filename/EXIF conflicts for review. Do not convert them into ground locations automatically.
- Reconcile event dates, date ranges, event sequence, participants/credits, places and media links using direct evidence and attributed recollection.
- Maintain an explicit owner-confirmation queue for uncertain events and locations. Ask specific questions grouped by date/cluster; do not commit the proposed answer until the owner confirms it.
- Preserve the distinction between a dated diary, an event, a day chapter, a photo capture and a date written inside a photograph.
- Re-run the uncoached evaluation of the existing investigations and maintain the open runtime/save decision from the current M11 record.

**Acceptance**

- Every change is traceable to a canonical source and stable ID.
- Confirmed facts, attributed memories, supported inferences, uncertain fields and fiction are clearly distinguished.
- All unresolved/high-impact questions are visible in a review queue with evidence and an owner decision status.
- GPS values and accuracy are preserved as supplied; no missing GPS is fabricated.
- The current investigations, archive viewer, map, chronology, controls and return paths remain intact.
- Human, browser, automated, assistive-technology and owner evidence are reported separately.

**Archive-validator reconciliation checkpoint — 9 December 2026:** all ten historical M11-ARC-001–010 findings have now been source-reviewed and closed by correction or explicit typed/non-change disposition. The exact-head Archive/Browser workflow [#48404198433](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433) passes archive integrity and desktop/mobile Chromium; the companion QA baseline [#48404198293](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198293) also passes. Automated evidence on candidate 077d4cf35d3631f27f25436ccbad45f33c8ef998: **286/286** regression tests, **71/71** production game tests, **6/6** focused game validations, 87 offline-shell dependencies, 365 media assets, and two Chromium viewports with zero page errors/warnings. The archive validator reports **384 runtime-normalized entries**. This is not an M11 completion claim: uncoached visitors, owner confirmation of unresolved location/event questions, physical-device behavior, real screen-reader use and audible output remain open.

**Save/runtime reconciliation checkpoint — 10 December 2026:** the current production classic engine already performs a one-time, validated import from the unmounted ESM save namespace when no production save/backup/recovery exists. Automated coverage verifies primary and backup migration, re-evaluated quest completion, original-key preservation, reset isolation, unsupported-save preservation and existing-production-save precedence. The old ESM keys and implementation remain retained; no deletion is authorised. Exact source HEAD `62db720466067b476d78eff1c21024191b0c0529` passed [QA baseline #48405687828](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687828) and [Archive/Browser #48405687553](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687553). The technical M11 save/runtime boundary is reconciled; the remaining owner, visitor, physical-device, assistive-technology and audible-output gates remain open.

**M11.4 owner-confirmation and uncertainty checkpoint — 17 December 2026:** task [JH-ARC-004](../agents/tasks/JH-ARC-004_M11.4_OWNER_CONFIRMATION_AND_UNCERTAINTY_CLOSURE.md) has re-audited the owner-confirmation queue against current canonical photo descriptions, dated event documents, the existing place/relationship files and the five EXIF exports. The 12 August Osaka Castle / Iga-Ueno and 14 August Miyukihama clusters now have stronger cross-source support through already-catalogued records; the 11 August Kinkaku-ji cluster is a strong candidate. These are evidence cross-checks only, not permission to add place metadata or links.

All 16 records without `metadata.locations` remain unchanged. The review surfaced the SAIKONEON narrative context already present for `photo-229`, the explicit non-location caveat for `photo-231`, and a date wording inconsistency for `photo-218`. Owner answers are still needed for the forest-route/photo assignment, exact cave, Koba-san park equivalence, grocery shop, Tokyo cluster, residual Kyoto clusters and 20 August flight context. Filename/DateTimeOriginal differences remain uncorrected.

M11.4 is **IN PROGRESS / NOT ACCEPTED**. No canonical archive IDs, media bytes/paths, event/relationship records, generated indexes, runtime or visitor-facing behavior changed. This checkpoint does not close the separate unfamiliar-visitor, physical-device, assistive-technology, audible-output or owner-acceptance gates. See the [updated EXIF review queue](../PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md#6a-m114-source-review--17-december-2026).

## M12 — Event, day, place and route model

**Purpose:** Make the archive's temporal and geographical structure explicit enough to support navigation, event dossiers and later systemic interactions.

**Architecture contract approved — 20 December 2026:** the [M12 Event, Day, Place and Route Architecture Contract](../implementation/M12_EVENT_DAY_PLACE_ROUTE_CONTRACT.md) settles stable place identity, evidence-bearing place assignments, raw location observations, typed date claims, day/journey scope, many-to-many event/day references, and route stops/segments/measured geometry. Existing v2/name-based structures remain authoritative in the runtime until staged adapter parity is accepted.

**Acceptance review — 21 December 2026:** [M12 Event, Day, Place and Route Acceptance Review](../implementation/M12_EVENT_DAY_PLACE_ROUTE_ACCEPTANCE.md) records the v2 baseline and open criteria. The schema validator, synthetic fixtures and owner-approved `photo-251` place pilot are implemented. Read-only adapter [parity harness](../implementation/M12_PLACE_PILOT_UNO_MISAKI.md) compares all current archive location arrays and place counts against the legacy geography output without changing runtime data. M12 remains **IN PROGRESS / NOT ACCEPTED** because event/place-link/route adapter coverage, downstream consumer parity and exact-head consumer acceptance remain outstanding.

**Bounded place pilot — 21 December 2026:** [M12 Uno-Misaki Tunnel place pilot](../implementation/M12_PLACE_PILOT_UNO_MISAKI.md) contains one owner-approved, confirmed site-depiction assignment for `photo-251`. Its source record describes the portal inscription `宇の岬トンネル`; its capture date remains 3 August 2026. The read-only geography adapter passes all-archive location-array and place-count parity. No coordinate, spatial anchor, route geometry, event/day migration or visitor-facing projection is added. The wider M11 owner-confirmation queue remains open.

**Owner-approved event-place cluster — 24 December 2026:** the project owner explicitly approved the four existing August 15–16 assignments. They are now `confirmed` with per-assignment approval records in `data/relationships/place-assignments.js`: Nagahama (district), Lake Kawaguchi for the 15 August festival (site-level event area), Oishi Park (venue), and Lake Kawaguchi for the 16 August lantern event (site-level event area). Their source evidence and limitations are unchanged; no camera position, coordinate, shoreline point or route geometry is inferred. The event-place regression now checks owner approval, factual eligibility and retained limitations. A read-only event-place compatibility projection now reproduces the legacy event labels in order without mutating either store. This closes the four assignment decisions and their event-place parity check only; M12 remains IN PROGRESS / NOT ACCEPTED pending place-link/route adapter coverage, downstream parity and exact-head consumer acceptance.

**Legacy-name coverage census — 24 December 2026:** [M12 legacy-name coverage](../implementation/M12_EVENT_DAY_PLACE_ROUTE_ACCEPTANCE.md#12-legacy-name-coverage-census--24-december-2026) reports 164 occurrences: 15 resolved, 149 unresolved and zero ambiguous. Events are 4/4 resolved, place links 10/90 and routes 1/70. The Kashima Jingū visit is owner-confirmed and registered as a distinct site from Kashima transit interchange and Katori Jingū. Next: distribute the M12 memory survey to review unresolved place identities and visit/transfer status; poll responses remain leads, not automatic approvals.

**Work**

- Implement and validate the approved [M12 architecture contract](../implementation/M12_EVENT_DAY_PLACE_ROUTE_CONTRACT.md) using versioned schemas and synthetic fixtures before moving data.
- Implement stable place IDs and typed assignment references. Keep day chapters, journey documents and event occurrences distinct; support one event across multiple day chapters and multiple events within one day.
- Implement tagged point/period/interval/unknown date claims, per-assignment spatial precision and explicit provenance without inventing precision.
- Preserve raw GPS/EXIF observations separately from human-reviewed place assignments; numerical accuracy, truth layer and review status remain distinct.
- Build event/day dossiers from existing sources: summary, date precision, locations, participants/credits, media/documents, sequence, relationship references, evidence, open questions and optional experience opportunities.
- Keep event/day reverse lookups and public geography projections generated from canonical sources; do not create duplicate prose/relationship stores or hand-edit projections.
- Pilot the model on one well-documented cluster only after the owner confirmation gate is satisfied.

**Acceptance**

- A contributor can follow an event/day/place reference to its canonical source material.
- One event can reference multiple day chapters and one day chapter can reference multiple events without duplicating media.
- Event, capture, inscription and import dates are not conflated.
- Every place assignment carries an explicit role, spatial precision, truth layer, review status and resolvable evidence.
- Route sequences do not draw lines without measured segment geometry; existing chronology, Memory Map, event reader and archive viewer continue to work through a parity-preserving adapter.


**Read-only place-link and route adapter foundation — 27 December 2026:** the M12 compatibility layer now projects stable-ID place-link endpoints and ordered route stops back to the legacy name-based shape. Route stops require their own confirmed route-stop assignments; route lines require valid geometry whose referenced track/survey observations resolve to the exact segment and source every coordinate. Sequence-only routes remain line-free. Synthetic tests cover place-link projection, route ordering, measured versus sequence-only routes, unresolved stops and source immutability. No canonical legacy relationship rows, route records, archive metadata, generated indexes or runtime callers were changed. Exact-head CI is running; this is implementation progress, not M12 acceptance. The owner clarification survey remains paused after Batch 4; no further batch is initiated.

**Owner-directed sequencing change — 27 December 2026:** the remaining M12 acceptance items are no longer hard gates to M13 implementation. M13 catalogue inventory, authoring, validation and preview tooling may proceed on the existing canonical catalogue and compatibility API. M12 remains **IN PROGRESS / NOT ACCEPTED** for production migration: no target store is made authoritative, no runtime caller is switched, and the unresolved place-name census and paused Batch 4 survey are not bypassed.

## M13 — Modular archive catalogue and authoring foundation

**Purpose:** Make the canonical catalogue safely maintainable and reusable without breaking its existing consumers.

**Canonical catalogue checkpoint — 9 December 2026:** the bounded nine-group source split remains field-for-field equivalent to the immutable **383-record** baseline; its original group order/counts and stable IDs remain intact, and `data/archive.js` remains the compatibility adapter. The archive validator's separate production-runtime pass reports **384 entries** after `js/categories.js` normalization: that view adds the pending Shrine and two derived daily chapters, while removing two legacy IDs, for a net increase of one. It does not change the 383-record canonical parity fixture or migration ledger. The current archive validator and exact-head Archive/Browser workflow now pass (run [#48404198433](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433)); the regression suite is 286/286. The bounded catalogue parity pilot remains a validated source split, not full M13 acceptance. **M13 is IN PROGRESS**: deterministic inventory, immutable transaction validation, archive/document reference audit, static runtime-caller inventory, local cabinet preview and source-level patch generation are implemented. The preview uses the machine-owned reader; the patch CLI emits a deterministic one-file Git unified diff from a validated transaction, validates source/canonical snapshot equality and output reconstruction, and never writes or applies the source. The patch is reviewed and applied separately by a contributor. Production consumer migration remains separate and still requires M12 field-level parity.

**Work**

- Produce a read-only inventory of record IDs, types, fields, media paths, date precision, place/event/document references, relationships and all runtime call sites.
- Identify duplicate IDs, dangling references, absent media, stale paths, malformed or inconsistent metadata and ambiguous ownership. Report candidates; do not auto-merge.
- Define the target record schema and a field-by-field legacy mapping from the actual catalogue.
- Add a compatibility facade/adapter and exact parity tests before moving source records.
- Pilot a small event cluster, compare every public field and verify archive/map/chronology/search/category/media/game behavior.
- Expand incrementally by coherent event/day groups, retaining stable IDs and the existing API during transition.
- Keep data/archive.js until every consumer has migrated and parity plus exact-head browser/CI evidence is demonstrated. Remove it only in a separate reviewed change.
- Stabilise schemas, validators, templates, index generation and a documented CLI workflow. Evaluate a graphical workbench only if repeated authoring needs justify it.

**Acceptance**

- No stable ID, source path or visitor-visible field changes unintentionally.
- Legacy and modular catalogue data are equivalent for every retained field.
- All existing consumers use one canonical owner and all media/reference checks pass.
- A contributor can create or edit one entity, validate it and preview it in the existing cabinet with a reviewable Git diff.



**Owner-directed implementation start — 27 December 2026:** M13 is **IN PROGRESS**. The implementation now includes deterministic read-only inventory, exact one-record transaction validation, archive/document reference resolution, static consumer source/line inventory and a local-only preview bridge that renders validated proposals in the existing cabinet artifact window. Desktop/mobile browser verification is being added at the exact current head. The legacy adapter and all runtime callers remain in place while M12 factual and consumer-parity work continues; this does not authorize wholesale migration or removal of `data/archive.js`.**Source-patch authoring checkpoint — 29 December 2026:** `scripts/archive-authoring-patch.mjs` now emits a deterministic one-file Git patch from the version-one update transaction. It validates the canonical before-snapshot, verifies global stable-ID uniqueness and source text, reconstructs the proposal in isolation, and leaves the canonical source untouched. The CLI smoke test generates a patch for canonical `photo-01` without modifying `photos.js`; synthetic tests verify `git apply --check` and application only inside a temporary test repository. QA baseline [run #52417689468](https://github.com/ilyaminineli/jihanki-site/actions/runs/52417689468) passed **384/384** tests on runtime candidate `91a2a4db22c4408929d0aead05e8309589d706c6`; Archive/Browser [run #52417689504](https://github.com/ilyamineli/jihanki-site/actions/runs/52417689504) passed archive/reference integrity and desktop/mobile Chromium: five viewport scenarios, zero reported errors/warnings, and navigation QA **14/14** across two viewports. M13 remains IN PROGRESS; production consumer migration remains separate behind M12 field-level parity.

## M14 — Entity affordances and shared interaction runtime

**Purpose:** Let canonical archive entities support contextual actions without embedding gameplay logic in the archive record.

**Work**

- Define versioned, optional experience profiles for records, events, places and authored spaces only after the event and catalogue contracts are stable.
- Each profile references canonical IDs and declares human-readable affordances, finite handler IDs, targets, preconditions, feedback, effects, persistence and return context.
- Map every approved handler to an existing subsystem API or a deliberately scoped adapter.
- Prefer direct archive navigation when a special action does not add meaningful agency, insight or contextual response.
- Reject unknown handlers, broken references, unbounded expressions, executable content, runtime prompts and unsupported state changes.
- Preserve documentary content as read-only from the game layer. Discoveries may change visitor-local state, never canonical truth.

**Acceptance**

- Multiple entities reuse a small, tested set of deterministic handlers.
- Actions are context-sensitive and have meaningful targets.
- Every action has a clear outcome, unavailable state, recovery and return path.
- Archive records remain independently accessible and are not duplicated in game data.

**Implementation checkpoint — 29 December 2026:** the Memory Weave scene's two independent source-backed relationships are covered by exact-head desktop/mobile browser acceptance. The test verifies canonical source IDs and titles (including slash-bearing titles with an `OPENED` status suffix), keeps claims/limitations hidden while source evidence is incomplete, and reveals each bounded claim only after its own complete source set is opened. The field-work and documentary relationships reach readiness independently.

**Implementation checkpoint — 9 December 2026:** the versioned profile runtime covers five canonical Memory Weave records with finite connection and Atlas-view handlers. The place handler now opens the first indexed canonical location belonging to the open source record, with machine-boundary validation and exact source return. Automated and browser acceptance is running; this checkpoint does not mark M14 complete.

**Automated implementation checkpoint — 9 December 2026:** the five-record profile runtime and finite connection/Atlas handlers are exercised by the exact-head browser flow. The place affordance opens the first indexed canonical place attached to the open source record; the Chronicle affordance preserves a focused source and returns to that exact source record. Exact-head desktop/mobile browser and archive validation pass at `76802f869140f6c8e93ae0cf066a31cf597918d2`. Human/assistive-technology acceptance is not implied.

## M15 — Deterministic machine and environmental systems

**Purpose:** Make the cabinet and its connected spaces respond coherently through authored, understandable rules.

**Work**

- Audit the current owner of each system: machine state, inventory, receipts, memory traces, field impressions, personality, anomalies, quiet signals, audio, geography, chronology and maintenance.
- Document triggers, inputs, outputs, state ownership, persistence, cooldowns, reset/recovery, accessibility, save compatibility and dependencies.
- Consolidate duplicated state or behavior only after caller, storage and test audits.
- Make responses deterministic and attributable to a real visitor action, archive relationship or declared machine state.
- Preserve silence and inactivity as valid states. Sound is optional and the shared mute/accessibility setting remains authoritative.
- Treat local visitor history as local; never imply global activity, server memory or surveillance.

**Acceptance**

- Every systemic response has an explicit trigger, state owner, feedback, persistence and reset rule.
- A visitor can understand why the machine changed, even if its artistic meaning remains open.
- Save compatibility, mute, foreground audio, keyboard/touch, reduced motion and recovery paths are preserved.

**Implementation checkpoint — 29 December 2026:** physical HOME now exits an active game-host session even when the machine's current view is an archive category or record. `EXIT_GAME_MODE` accepts the host-owned exit from any machine view, while the interaction model's purchase-pending guard still rejects the transition. The game engine is not reset and saved progress remains available for PHOTO → FOLLOW RETURN TRACE re-entry. Unit and desktop/mobile browser coverage pass.

**Implementation checkpoint — 9 December 2026:** M15-A's Three Marks mechanism remains a four-state, two-input finite model derived from version-one save flags. M15-B now has an integrated production-engine storage test proving that relay/cycle flags survive export/import and reload while Receipt, Collection, Museum and canonical archive data remain separate; reset clears only the game-engine namespace. The exact-head workflow passes 272/272 regression tests plus archive validation and desktop/mobile Chromium. M15 remains in progress for the complete system-owner, feedback, recovery and human/device audit.

**Ownership / transition audit checkpoint — 9 December 2026:** the current machine-state audit is consolidated in the [Machine-State Ownership and Transition Matrix](../implementation/MACHINE_STATE_OWNERSHIP_TRANSITION_MATRIX.md). It maps machine view/transaction ownership, the in-cabinet game host, engine/save boundaries, the machine-owned artifact dialog, focus restoration, shared audio/mute, maintenance and reset effects. The Systems handoff now cites the current source snapshot and existing exact-head workflow evidence. No duplicate state machine, save namespace, audio owner or player-facing control was introduced.

**Resolved Web-host findings:** the production host now unwinds one level of nested in-CRT `panelHistory` per Escape before the root Escape follows the machine-owned exit path. HOME feedback reads the engine persistence snapshot and no longer claims durable save for volatile/unavailable or future-version read-only state. Production host/engine tests cover these transitions; the detailed ownership and external acceptance contract remains in the [machine-state matrix](../implementation/MACHINE_STATE_OWNERSHIP_TRANSITION_MATRIX.md).

**Audio observability checkpoint — 9 December 2026:** the shared `js/audio.js` owner now exposes a bounded `ambientPlayError` diagnostic when ambient `play()` is rejected synchronously or asynchronously. A successful retry clears the diagnostic. Browser QA waits for either playback or the recorded failure and reports the actual rejection rather than a generic timeout. This is diagnostic only: it does not create a second audio owner, bypass mute, resume foreground media, or change machine/panel ownership. Candidate `077d4cf35d3631f27f25436ccbad45f33c8ef998` passes Archive/Browser workflow [#48404198433](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433): **286/286** regressions, **71/71** production game tests, **6/6** focused validations, 87 offline dependencies, 365 media assets and desktop/mobile Chromium with zero page errors/warnings. This is automated browser evidence, not physical audio/device acceptance.

M15 remains **IN PROGRESS**. O1/O2 are resolved in the Web host and ambient restoration diagnostics are observable in QA. Human/device recovery, real assistive-technology, audible-output and owner acceptance remain separate external gates.

**Current source-owner rebase — 18 December 2026:** the M15 ownership matrix now reflects the post-M44 implementation rather than the original monolithic machine audit. Artifact-window DOM/focus/keyboard behavior is owned by `js/machine/artifact-window.js`; Atlas caller snapshots and delegated routes are split between `navigation-coordinator.js` and `navigation-controller.js`; purchase sequencing is in `transaction-controller.js`; the transient service unlock/hold protocol is in `maintenance-controller.js`; and the frozen machine facade is in `public-api.js`. Persistent machine transitions remain in `JIHANKI_INTERACTION`, with `js/machine.js` composing physical controls and side effects. Game save and shared audio remain in their existing owners. This is a source/ownership audit, not another runtime extraction.

Exact-head candidate `0e2301f796e2e660db5815f91c4080b701616e48` passed QA baseline [#3214](https://github.com/ilyaminineli/jihanki-site/actions/runs/50180202813) and Archive/Reference Integrity + desktop/mobile Chromium [#3215](https://github.com/ilyaminineli/jihanki-site/actions/runs/50180202818). The run reports **334/334** regressions and **71/71** production game tests; focused navigation, transaction, maintenance and public machine API suites pass, the M14 experience validator reports 5 profiles / 9 affordances / 2 handlers, and archive/index/interface/offline-shell/media checks pass. The current matrix test now checks that the documented extracted owners exist and expose their expected module APIs.

This exact-head automation does not close external acceptance. H01–H07 remain NOT RUN on physical hardware/target devices, real assistive technology or actual audio outputs; no unfamiliar visitor or owner visual session is claimed.

**Ambient player-panel suppression correction — 19 December 2026:** the MUSIC archive player and full-screen Acoustic Field now retain the machine's existing `artifact-panel` suppression token for the entire panel lifetime. The previous path allowed the JIHANKI ambient loop to continue while the player UI was open, particularly before the archive track acquired foreground ownership; Sound Lab entry also immediately released the token it had just acquired. `js/machine.js` now acquires suppression when any archive record panel opens and no longer exempts media records or Sound Lab entry. The existing close path still releases the token and restores the requested ambient profile. Track playback and ambient/mute arbitration remain under the single `js/audio.js` owner. Regression coverage checks suppression before playback, Sound Lab entry, and restoration on close. Runtime fix: [`70ba9f96`](https://github.com/ilyaminineli/jihanki-site/commit/70ba9f96d4eac872eda861ae4108fa274f52d270); exact tested head: [`3aab51b2`](https://github.com/ilyaminineli/jihanki-site/commit/3aab51b262073608fbea651a6f1096caa92f5db1). QA baseline [#1283](https://github.com/ilyaminineli/jihanki-site/actions/runs/50417443766) passed **337/337** regression tests. Archive/Browser [#3254](https://github.com/ilyaminineli/jihanki-site/actions/runs/50417443756) passed **72/72** production game tests, **10/10** focused validation tests, archive/reference/interface/offline-shell/media checks, and desktop/mobile Chromium **14/14** with no page errors or failed local requests. This is automated state/browser evidence; physical speakers/headphones, actual cabinet output and owner audition remain open.

## M16 — Integrated archive-first immersive-sim slice

**Purpose:** Prove that the archive, machine and contextual interactions form one explorable world through a single, well-supported source cluster.

**Exact-head automated revalidation — 29 December 2026:** runtime candidate `9fe6ee183169e336da8835227603a387f27ecd79` passed Archive/Browser [run #52407380336](https://github.com/ilyaminineli/jihanki-site/actions/runs/52407380336). Archive/reference integrity and desktop/mobile Chromium QA succeeded across five viewport scenarios with zero reported errors or warnings. The browser report verifies the local authoring preview lifecycle, HOME exit from an archive view, and independent evidence-gated Memory Weave relationships. QA baseline [run #52406140139](https://github.com/ilyaminineli/jihanki-site/actions/runs/52406140139) passed **377/377** regression tests on the same runtime candidate before the final browser-test-only title parser adjustment. This remains automated evidence; A09, physical-device, actual assistive-technology, audible-output and owner acceptance remain open.



**Exact-head automated revalidation — 20 December 2026:** branch head `7ea4e19dfd0baf168f59f34e2d009020fcd8367f` passed QA baseline [#50418342102](https://github.com/ilyaminineli/jihanki-site/actions/runs/50418342102) and Archive/Browser [#50418342015](https://github.com/ilyaminineli/jihanki-site/actions/runs/50418342015). Both Archive/reference integrity and desktop/mobile Chromium jobs succeeded. The archive job's steps confirm generated offline-shell validation, production world/tests, modular document indexes/reader, full regression, interface geometry, archive/relationship/local-asset and media-manifest validation. The browser job completed its desktop/mobile QA and uploaded its report artifact. Workflow summaries inspected here do not expose numeric test totals or viewport check counts, so none are inferred. This is automated revalidation only: A09, physical-device, actual assistive-technology, audible-output and owner acceptance remain open. See [M16 acceptance record](../implementation/M16_INTEGRATED_EXPERIENCE_ACCEPTANCE.md).

**Work**

- Select a cluster only after its event, date, place and relationship evidence has passed M11–M12 review.
- Start from the actual records and the visitor's possible approaches: map, chronology, category, search, relationship, comparison, listening, collection or an in-cabinet scene.
- Design more than one supported way to reach meaningful understanding or change state. Do not force all visitors through one quest chain.
- Use spatial composition, objects, sound, mechanism and machine response only where the source material or machine rules justify them.
- Make an individual record encounter worthwhile without requiring puzzle completion.
- Keep any authored impossible space or fictional mechanism identifiable as fiction, and ensure its rules remain internally consistent.
- Rework or retain existing investigations based on M11 evidence; do not presume that more rooms, collectibles, lore or UI are required.

**Acceptance**

- The experience is wholly inside the existing cabinet and uses canonical IDs.
- Visitors can discover the cluster through multiple legitimate routes.
- The archive, place, chronology, sound and machine response feel like one coherent world.
- Quiet browsing and listening remain valid complete experiences.
- Documentary truth, recollection, inference, uncertainty, interpretation, fiction and visitor notes remain distinguishable.
- The slice demonstrates understandable state changes and reversible failure/recovery.

**Automated route checkpoint — 9 December 2026:** the browser suite now verifies Chronicle → canonical `photo-251` → contextual date affordance → focused Atlas Chronicle → exact source return → restored Chronicle. Existing automated coverage also exercises Yard, Three Marks reversible failure/success, five Memory Weave sources, two evidence-qualified connections, Notebook provenance/reload, HOME and Atlas lens returns, audio mute and reduced motion. The exact-head archive/browser workflow passes on `76802f869140f6c8e93ae0cf066a31cf597918d2`. M16 remains in progress pending uncoached visitor observations and physical-device, assistive-technology, audible-output and owner acceptance.

**A08 quiet-mode full-slice checkpoint — 18 December 2026:** the exact-head desktop/mobile browser route now enters mute using the ordinary HOME sound control, then completes the existing PHOTO / Return Trace / Yard / Memory Weave / Notebook / Return Channel / Three Marks journey while muted. It verifies the mute preference through Memory Weave reload and Three Marks HOME/reload/PHOTO re-entry, preserves both evidence-qualified connections and the existing mechanism reward, and confirms button SFX is sent through the shared audio owner but not played. All seven quiet-mode checks passed on both game viewports; the report has zero errors, warnings, page errors or failed local requests. Exact-head [Archive/Browser run #3218](https://github.com/ilyaminineli/jihanki-site/actions/runs/50183561274), commit `98fabac49575ae10e79c11896619cac950069f6e`; **335/335** regression tests and all production/archive/browser jobs passed. See the [M16 acceptance record](../implementation/M16_INTEGRATED_EXPERIENCE_ACCEPTANCE.md).

This is automated A08 evidence only. M16 remains **IN PROGRESS**: A09 still requires an actual unfamiliar visitor; real device, screen-reader, audible-output and owner acceptance remain separate external gates. No new content, quest, room, control, save schema or runtime subsystem was introduced.

**Latest exact-head automated revalidation — 19 December 2026:** branch HEAD [`fd250349b2d94fed94aa74d395f632326d412944`](https://github.com/ilyaminineli/jihanki-site/commit/fd250349b2d94fed94aa74d395f632326d412944) passes QA [#50414326924](https://github.com/ilyaminineli/jihanki-site/actions/runs/50414326924) (**336/336**) and Archive/Browser [#50414326937](https://github.com/ilyaminineli/jihanki-site/actions/runs/50414326937): 72/72 production game tests, 10/10 additional validation, 336/336 full regression, 384 runtime archive records/relationships, 365-asset manifest and desktop/mobile Chromium **14/14** with zero reported errors/warnings. Browser artifact: [jihanki-browser-qa-3248](https://github.com/ilyaminineli/jihanki-site/actions/runs/50414326937/artifacts/17277584730). This is exact-head automated evidence only; A09, real physical device, actual assistive technology, audible output and owner acceptance remain open. M16 remains IN PROGRESS and M17 remains blocked. The runtime source candidate is 3792594; commits after that source candidate in this documentation refresh do not change runtime code.

**Performance checkpoint — 9 December 2026:** browser diagnostics now retain resource and long-task entries across reloads instead of reporting only the final document. Exact-head Archive/Browser workflow [#2850](https://github.com/ilyaminineli/jihanki-site/actions/runs/48326622894) passed on `fe33dd34786e74d7dbc1314ae09f16f5dfa5a1e0`; desktop (1440 × 960) and mobile/touch (390 × 844) Chromium reported zero page errors and zero warnings.

The initial cabinet checkpoint is captured after DOMContentLoaded, the cabinet image load, archive/machine initialisation and a 300 ms settling interval. It is **not** a cold first-paint measurement:

| Diagnostic                                              |            Desktop |             Mobile |
| ------------------------------------------------------- | -----------------: | -----------------: |
| Initial checkpoint — same-origin resources              |                 72 |                 72 |
| Initial checkpoint — transfer bytes                     |            2.28 MB |            2.28 MB |
| Initial DOMContentLoaded / load                         |   174.6 / 178.5 ms |   163.9 / 164.0 ms |
| Post-checkpoint document segments retained              |                  3 |                  3 |
| Post-checkpoint resources across those segments         |                381 |                431 |
| Post-checkpoint transfer bytes                          |           18.99 MB |           31.77 MB |
| Post-checkpoint image resource entries                  |                 51 |                104 |
| Post-checkpoint long tasks — count / total / maximum    | 3 / 197 ms / 75 ms | 5 / 299 ms / 76 ms |
| Cumulative transfer bytes, including initial checkpoint |           21.27 MB |           34.05 MB |

The three post-checkpoint segments comprise the remainder of the first document plus two subsequent cabinet document loads in the scripted flow. Transfer totals include repeated resource requests across those reloads; they are not unique-asset sizes. The mobile run recorded roughly twice as many image resource entries as desktop. That is a diagnostic lead, not yet proof of duplicate downloads or a device-performance defect. The largest observed individual resources include an archive PNG at about 898 KB, the cabinet image at about 691 KB and the ambient Opus loop at about 597 KB.

These are local Chromium observations without production-network throttling or a physical handset. Do not set a performance budget or declare performance acceptance from this run. The next measurable investigation is to group image requests by URL and document segment, distinguish repeated requests from responsive variants/cache hits, and inspect initial viewport versus archive/lens navigation while keeping canonical source media unchanged. M16 and M17 human/device acceptance remain open.

**URL-level diagnostic implementation — 9 December 2026:** browser QA now retains exact same-origin resource URLs, query strings, initiator types, encoded/decoded/transfer-byte observations, named interaction checkpoints and document-reload indices. The pure diagnostic helper groups exact URLs, exposes repeated requests by document/segment, reports same-path URL variants, and compares desktop/mobile image request sets. Zero-transfer entries with a non-zero encoded body are reported only as cache/service-worker candidates, never asserted as confirmed cache hits. Four focused regression tests cover exact-URL grouping, reload boundaries, query variants, zero-transfer observations and viewport comparison.

**Measured follow-up — exact-head workflow [#2862](https://github.com/ilyaminineli/jihanki-site/actions/runs/48345449585), commit `f886accc7a5cb9df3ca198f43f9dd9b552a27812`:** archive integrity and desktop/mobile Chromium passed; the complete regression suite passed **276/276**, the generated offline shell and document indexes validated, and the 365-asset media manifest was current. The browser report contained zero page errors and zero warnings. At the first Chronicle mount, the view already contains 288 archive-image elements using native `loading="lazy"`; only 2 desktop / 7 mobile image requests were recorded in that interval. The subsequent checkpoints isolate the synthetic test actions:

| Image requests between checkpoints                                  | Desktop | Mobile |
| ------------------------------------------------------------------- | ------: | -----: |
| First Chronicle mount                                               |       2 |      7 |
| Immediately after the first `fullPage: true` Chronicle screenshot   |      14 |     17 |
| After expanding the year containing `photo-251`                     |       0 |      0 |
| After the locator wait, before click                                |       0 |      0 |
| During click/auto-scroll and opening the source record              |       1 |     13 |
| Next Territory checkpoint, after the timeline DOM had been replaced |       1 |     37 |

The first full-page screenshot itself therefore causes a measurable batch of native lazy-image loads. Expanding the older year and waiting for the card cause no additional requests. The Playwright click then scrolls to `photo-251`, which is still approximately 25,686 px below the desktop viewport and 16,747 px below the mobile viewport in the pre-click snapshot. The following checkpoint can record requests that finish after the Chronicle DOM has already been replaced; its Territory snapshot contains only two image elements. This is why interval totals cannot be attributed to the lens visible at the end of an interval.

Across the entire scripted run, desktop recorded **52 image requests / 32 unique image URLs**, while mobile recorded **106 / 85**. Nine exact image URLs were reused across document loads in each viewport; those are repeated loads across the scripted navigation, not nine additional canonical media files. The larger mobile count is dominated by the test's full-page capture and its deep auto-scroll through the long Chronicle, whose contact sheet is three columns on desktop and two on mobile. It is not evidence of eager loading at Chronicle entry, a map-thumbnail problem, or responsive query-string variants. The later Chronicle snapshot shows 20 loaded images on desktop and 76 on mobile, but that count includes loads accumulated across the synthetic navigation sequence.

This is browser-test instrumentation, not a production media change: canonical image files, archive data and the service-worker asset list remain unchanged. No performance budget is set and M16 is not marked accepted. The next performance check should use a real mobile device and a throttled network with an ordinary viewport scroll path, excluding full-page screenshots from the measurement; only then decide whether the existing native lazy-loading behaviour needs adjustment. Human, physical-device, assistive-technology, audible-output and owner acceptance for M16/M17 remain open.

## M17 — Human acceptance, stewardship and careful expansion

**Status: HUMAN ACCEPTANCE PENDING — not a code-sequencing blocker.** The operational sequence is prepared in the [M17 Human Acceptance and Stewardship runbook](../implementation/M17_HUMAN_ACCEPTANCE_AND_STEWARDSHIP.md). Implementation in earlier milestones may continue while external evidence is gathered.

M17 itself remains an evidence milestone. Its uncoached participant, physical-device, assistive-technology, audible-output and owner acceptance criteria cannot be marked complete without actual sessions and an explicit decision. Their pending status blocks release/acceptance claims that depend on them, not independent implementation work.

**Purpose:** Validate the experience with real visitors and establish the evidence-based process for future additions.

**Work**

- Conduct uncoached sessions with visitors unfamiliar with the project. Observe discovery, comprehension, interest, confusion, memory and voluntary return—not only task completion.
- Test mobile first and desktop parity, keyboard-only, screen readers, muted audio and reduced motion with actual devices/assistive technology where available.
- Separate deliberate wandering from disorientation and inaccessible controls from low engagement.
- Remove or redesign actions that visitors cannot discover, understand or connect to source material.
- Reconcile test evidence, owner corrections, feature registry, milestones and role handoffs at the exact accepted commit.
- Expand only the content types, event clusters and systems that have passed the relevant gates. Preserve a low-friction path for quiet archive visitors.
- Maintain a contributor workflow for event dossiers, location review, provenance, relationships, experience profiles and validation. Do not introduce a hosted CMS/backend without a separate decision.

**Acceptance**

- A first-time visitor can begin without a long tutorial and can explain at least one meaningful connection or machine response.
- Visitors experience one machine/archive, not a website plus a detached game.
- The experience remains worthwhile without solving a puzzle or enabling audio.
- Accessibility, local privacy, source integrity and return behavior are verified.
- Automated, browser, device, assistive-technology, human and owner acceptance are reported as separate evidence classes.

## M44 — Runtime profiling and deconsolidation

Profile js/machine.js, js/game/cabinet-host.mjs and js/soundscape.js on desktop and mobile through the existing Playwright journey. Capture repeated operation p50/p95/max, source-owner callback cost, document-wide Long Tasks, frame intervals, DOM/memory/media observations and representative Chromium traces. Use evidence to sequence extraction; do not split modules by line count. See [Runtime Profiling — M44](../RUNTIME_PROFILING_M44.md) and [M44 Refactoring and Deconsolidation Plan](../implementation/M44_DECONSOLIDATION_PLAN.md).

**M44 first browser baseline — 16 December 2026:** desktop/mobile Chromium QA passed and uploaded 106 artifacts. Nine-sample Atlas view-switch p95 was 120.8 ms desktop / 131.4 ms mobile. Five-sample cabinet scene transitions stayed below 52 ms p95; panel close/return reached 63.2 / 80.2 ms. Soundscape view switching p95 was 34.0 / 51.3 ms, while initial field/filter/layer-add remain single-sample observations requiring repeat. Full data and limits: [M44 First Desktop/Mobile Profiling Results](../implementation/M44_PROFILE_RESULTS_2026-12-16.md). The broader regression suite remains at 250 passed / 45 failed.

**M44 second profiling pass — 16 December 2026:** desktop/mobile Chromium passed on run #2999 with 108 artifacts. Direct `JIHANKI_ATLAS.render()` / `currentViewMarkup()` and `JIHANKI_TEMPORAL.render()` are each around 15 ms p50 on Chronicle, materially below the full Atlas lens-switch wall time (132.2 / 166.4 ms p95). Soundscape initial Field, filter/reset, layer-add and playback-start all have five samples per viewport; layer-add p95 is 119.0 ms desktop / 203.4 ms mobile, but the dedicated trace shows no long CPU task. All five playback-start attempts succeeded in both viewports. Callback-owner values are registration-owner inclusive time, not exclusive CPU attribution. See [M44 First Desktop/Mobile Profiling Results](../implementation/M44_PROFILE_RESULTS_2026-12-16.md).

**M44 extraction 1 — shared artifact-window lifecycle:** `js/machine/artifact-window.js` now owns `#artifact` open/closed DOM and ARIA state, focus-return capture/restoration, initial Close focus, Tab wrapping and Escape delegation. `machine.js` still owns overlay/return state, media cleanup and every shared-audio decision. The script is loaded immediately before `machine.js` and included in the generated offline shell. All seven isolated artifact-window tests pass. Desktop/mobile Chromium QA passed on run #3003 with 108 artifacts. The wider regression remains 257 passed / 45 failed / 302 total; the focused Yard production suite is 62 passed / 9 failed, so M44 browser acceptance is complete while archive/production acceptance remains open.

**M44 extraction 2 — machine navigation behavior routing — accepted:** Atlas/Chronicle event dispatch moved from the main delegated handler in `js/machine.js` into `js/machine/navigation-controller.js`. The existing `navigation-coordinator.js` remains the only mutable owner of `L/R/H` state; the behavior controller owns click routing and calls injected machine adapters for record opening, Atlas rendering, map/scroll restoration and announcements. Physical HOME, artifact/audio/transaction lifecycle, experience-profile execution and Museum/Search/Collection remain machine-owned. Atlas and Temporal renderers and Soundscape are unchanged. The focused coordinator/controller/Atlas gate passed 32/32; Chromium run [#3051](https://github.com/ilyaminineli/jihanki-site/actions/runs/49698945246) passed 14/14 desktop/mobile scenario executions with zero failures; offline-shell validation passed. No player-facing controls or navigation semantics changed. The unrelated Cabinet Yard production-test gate remains red and is tracked separately.

**M44 extraction 3 — purchase/dispense orchestration — accepted:** the purchase pipeline moved from `ue()` into `js/machine/transaction-controller.js`. It sequences live-catalogue and inventory checks, the existing interaction-model reservation, receipt creation, Collection insertion, completion transition, established dispense sequence, event journaling and canonical record opening. Commit failure uses the existing abort/refund transition. It owns no transaction state, stock policy, receipt persistence, Collection data, audio lifecycle or presentation. Seven orchestration/ownership tests plus the interaction-model tests passed 15/15; syntax and offline-shell checks passed. Desktop/mobile browser run [#3065](https://github.com/ilyaminineli/jihanki-site/actions/runs/49700047232) passed both full purchase journeys: completed matching transaction, zero remaining credits, persisted and visible receipt, Collection update, no browser errors and no failed local requests. The same run passed 14/14 navigation scenarios across desktop/mobile. The wider Cabinet Yard production-test gate remains red and is tracked separately. No player-facing behavior was changed.

**M44 extraction 4 — maintenance access/lifecycle — accepted:** `js/machine/maintenance-controller.js` now owns the transient HOME/HOME/HOME/COIN/COIN unlock protocol, seven-second input window, eight-second authorization, 2.6-second hold, cancellation and entry-click suppression. Persistent service state remains solely in `JIHANKI_INTERACTION`; `js/maintenance.js` remains the renderer and all audio, inventory, receipts and physical-control owners are unchanged. The focused maintenance/interaction model gate passed 20/20. Run [#3083](https://github.com/ilyaminineli/jihanki-site/actions/runs/49701497576) passed desktop/mobile hidden service entry, click suppression and exit, plus both purchase journeys and 14/14 navigation scenarios. Syntax and 94-dependency offline-shell checks passed. The existing Cabinet Yard integration gate remains 62/71 and is separately unresolved.

**M44 extraction 5 — thin public machine API façade — accepted:** `js/machine/public-api.js` declares the frozen 18-operation `JIHANKI_MACHINE` contract and receives existing machine-owned closures unchanged. It rejects incomplete/non-function implementations and excludes internal keys. Six contract tests passed. Run [#3093](https://github.com/ilyaminineli/jihanki-site/actions/runs/49702196340) at `2df03403942f8235b1fcf0dad0219dad300e0a1d` passed syntax, the public API gate and 95-dependency offline-shell regeneration/check. Desktop/mobile Chromium passed the full journey: transaction/receipt/Collection on both viewports, maintenance unlock/hold/exit on both, and 14/14 navigation scenarios with zero failures. The wider Cabinet Yard suite remains 62/71 and is tracked separately.

**M44.6.1 — Cabinet Host panel-return profiling — accepted, no extraction:** the dedicated trace and exact state snapshot passed in Archive/Browser run [#3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120). Panel close/return p95 is 63.6 ms desktop / 80.9 ms mobile. Observer cost is 1.20 / 1.00 ms total in the trace, with no new Long Tasks; focus, scroll, scene and all B1–B8 identities restore exactly. The evidence does not justify observer or panel-return extraction. See [M44 Cabinet Host panel-return profile](../implementation/M44_CABINET_HOST_PANEL_RETURN_PROFILE_2026-12-16.md).

**M44.6.2 — Yard production-test stabilization — accepted:** current tests verify the active HOME/COIN/MEMORY adapters, canonical archive-selector/game-action routing, shared action map and game-dialog return contract. The production game suite passed 71/71 on exact-head run #3135; no production runtime/UI code was changed.

**M44.6.3 — architecture and interface regression reconciliation — accepted:** source-ownership tests verify the extracted machine and Cabinet Host modules, and interface/archive validators match the current runtime contracts. Exact-head run #3135 passed 347/347 full regression tests, generated document indexes and 95-dependency offline shell, interface hierarchy, archive/relationship/local-asset checks, and the 365-asset media manifest. Desktop/mobile Chromium passed 14/14 navigation scenarios across two viewports, with zero browser errors or warnings. The uploaded browser artifact is [jihanki-browser-qa-3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120).

**Next — M44.7 Soundscape lifecycle profiling:** repeat source-attributed desktop/mobile measurements for Field render, location filtering, selection, layer add/remove, playback sustain/stop/disposal and trace restore. Keep the shared JIHANKI_AUDIO owner; do not choose an extraction boundary until repeated evidence demonstrates a stable independent responsibility.

## 5. Execution order and hold points

**Current execution priority — owner direction, 9 December 2026:** prioritise **M14 → M15 → M16** as the primary mechanics delivery track. Run **M11 → M12 → M13** in parallel as the archive-trust, event/place-model and catalogue-authoring track. M17 visitor acceptance remains a mandatory cross-cutting gate before expansion or release.

This is a deliberate dependency split, not a waiver of evidence work. M11–M13 gate new factual content, new event/place/route associations, catalogue migration and profiles that depend on unresolved entities. They do **not** block reusable mechanics implemented against already-reviewed, stable canonical IDs and the existing Three Marks / Memory Weave testbed. New content must plug into the mechanics contract; it must not trigger bespoke handlers or a parallel runtime.

- **Mechanics track:** M14 finite affordance schema/registry/validator and machine-owned adapters → M15 deterministic mechanism/state/recovery rules → M16 integration of archive navigation, machine, local visitor state, audio and return context in the existing cabinet.
- **Archive track:** M11 evidence reconciliation → M12 typed event/day/place/route model → M13 safe catalogue authoring and parity. Keep this active while mechanics work proceeds.
- **Acceptance:** M17 tests the integrated mechanics with unfamiliar visitors and real devices/assistive technology. Automated checks do not substitute for these sessions.

Parallel research and implementation must not make conflicting assumptions. Source migration, new event truth, new relationships and profiles for unresolved entities still wait for their relevant evidence/schema/approval gates.

Do not:

- redo completed M10 document modularisation;
- start a wholesale data/archive.js split before M13 inventory/parity;
- create a production data/experience/ tree before M14 schema, validator, handler map and pilot;
- generate missing event dates, GPS, people, routes, chronology or relationships;
- add more rooms/quests/content clusters to avoid evaluating the current experience; build reusable mechanics against the existing Three Marks and Memory Weave slice first;
- build a second player-facing app or generic simulation engine;
- treat the Deep Research report as a repository audit (it explicitly lacked repository access).

## 6. Strategic review checkpoint

This is the current owner-directed v1 baseline. The owner intends to provide a separate strategy produced by Deep Learning Mode later. When received:

1. Compare its proposals against this roadmap, current code/data and owner-correction briefs.
2. Classify each point as compatible, useful refinement, conflicting, unsupported by repository evidence or requiring an owner decision.
3. Preserve the existing invariants unless the owner explicitly changes them.
4. Update this roadmap and the architecture/implementation plan together; do not let competing "main" strategies persist.
5. Record what changed, why, and which milestone gates are affected.

Until that review happens, this roadmap is the active working direction—not a claim that every design proposal is irrevocably frozen.

## 7. Historical roadmap and active references

Milestones M0–M9 describe earlier project phases. M10 (Modular Document Architecture) is complete. These are historical context, not open work to restart. The full pre-archive-first roadmap is preserved in [the historical copy](DEVELOPMENT_MILESTONES_PRE_ARCHIVE_FIRST_2026-12-05.md).

Use the following as the current working set:

- [Archive-to-Immersive-Sim Architecture Blueprint](../superpowers/specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md)
- [Mechanics-first M14–M16 Execution Plan](../superpowers/plans/2026-12-09-jihanki-mechanics-first-execution-plan.md)
- [Contextual Experience Profile Schema](../../schemas/experience-profiles.schema.json)
- [M11 Evidence Review Queue](../evidence/M11_EVIDENCE_REVIEW_QUEUE.md)
- [Archive-first Event and Catalogue Execution Plan](../superpowers/plans/2026-12-07-jihanki-archive-authoring-and-modularisation-plan.md)
- [Authoring and Content Maintenance](../authoring/README.md)
- [Gameplay Direction and Binding Decisions](../design/JIHANKI_GAMEPLAY_DIRECTION.md)
- [Machine Integration Contract](JIHANKI_MACHINE_INTEGRATION_CONTRACT.md)
- [Runtime and Visitor Experience Map](../implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md)
- [Agent Delegation Guide](../agents/AGENT_DELEGATION_GUIDE.md)
- [Agent Prompt Library](../agents/prompts/README.md)
- [Japan Photo Location, Chronology and Folder Reconciliation](../PHOTO_LOCATION_RECONCILIATION_2026-12-07.md)
- [EXIF Export Review and Owner Questions](../PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md)

**M15 Web/QA closure pass — 9 December 2026:** the game host now unwinds the existing in-CRT panel stack on Escape and exits only from the scene root. The machine-owned artifact dialog still closes before host-level Escape. HOME status now distinguishes writable persistent storage, unavailable/volatile storage and a future-version read-only save. Production-engine/host integration coverage exercises nested Escape and all three persistence states; the M15 matrix maps all twelve transition rows to automated evidence and leaves physical handset/cabinet, screen-reader and audible-output acceptance open. M15 remains IN PROGRESS until those external gates pass.

## M16 acceptance resumption — scope frozen

The [M16 Integrated Experience Acceptance brief](../implementation/M16_INTEGRATED_EXPERIENCE_ACCEPTANCE.md) now defines A01–A09 against the current Chronicle/Atlas, cabinet Yard/Return Channel, Three Marks, five-source Memory Weave and Field Notebook slice. This is an acceptance pass only: no new rooms, records, quests, collectibles, machine systems or UI surfaces are approved before the current slice passes source integrity, route diversity, reversible-state, contextual-return, recovery, sensory/accessibility and uncoached-playtest gates. M16 remains IN PROGRESS pending actual visitor and device evidence.

**M15 keyboard-focus refinement — 9 December 2026:** the CRT panel stack now retains the opener associated with each level. Opening a panel moves programmatic focus to its heading; Escape/RETURN restores the invoking control where it still exists. Production integration QA covers Pocket, Notebook, Status and Context returns, and desktop/mobile Chromium asserts the focus destination across Pocket → Context → scene. This remains an automated focus contract; actual screen-reader announcements and physical keyboard/touch ergonomics remain external acceptance.

**M15 external sign-off protocol prepared — 9 December 2026:** [M15 Physical Device, Recovery and Assistive Acceptance](../implementation/M15_HUMAN_DEVICE_ACCEPTANCE.md) now provides H01–H07 procedures and a NOT RUN evidence register for Escape/focus, save recovery, physical maintenance/transaction transitions, iOS/Android handsets, real screen readers, reduced motion/audio and an uncoached visitor. This is a runnable handoff only; M15 is not marked complete until those sessions are actually performed and evidenced.

**M16-A01 source reconciliation — 9 December 2026:** an exact-head comparison found that the Memory Weave description incorrectly grouped the 25 July interior photograph (`photo-206`) and 3 August portal photograph (`photo-251`) into one 25 July visit. The canonical archive and curated record graph agree that these are separate dated captures of the same named Uno-Misaki Tunnel. The game-world connection and scene description now preserve that distinction. A new integration test resolves all five scene IDs to canonical archive records, validates both connection endpoints, and protects year-only date precision for `sound-12` and `tunnel`. Automated A01 subchecks pass; human interpretation and uncoached comprehension remain open.

**M16-A02 alternate-route checkpoint — 9 December 2026:** a new real-data integration test loads the existing canonical archive collections, relationship graph and Atlas/Chronicle modules, then checks that the Uno-Misaki portal/interior sources remain reachable through PHOTO, search, Constellations, Territory and Chronicle without loading the game engine. Automated route availability is covered; first-time visitor route choice and comprehension remain open for uncoached review.

**M16-A03 standalone record encounter — browser acceptance added:** desktop/mobile Chromium now opens canonical `photo-251` directly from the normal PHOTO category before any game-mode transition. It verifies the title, minute-precision catalogue date, loaded source image, archive caption and its explicit date/location caveats, the Uno-Misaki location index, related `photo-206` source link, and exact focus restoration to the PHOTO list on close. This proves the existing standalone record path at the browser level; whether a first-time visitor understands the record without coaching remains open.

**M16-A04 Three Marks recovery checkpoint — browser assertions extended:** the browser journey now checks the rejected STEADY state as `ready`, with the relay powered, THREE / REST unset and no rubbing reward; it then checks the correct THREE / REST result as `complete` with both mechanism flags and the existing rubbing. After HOME and full reload/re-entry, the same quest status, both flags and reward must still be present. Existing engine tests already cover the four deterministic mechanism states and save import; the new browser checks bind those mechanics to the actual cabinet and reload path. Human comprehension remains open.

**M16-A04 automated acceptance passed — 9 December 2026:** candidate `52e273509091dc5ae287822436014d2ff411d776` / GitHub Actions [#2886](https://github.com/ilyaminineli/jihanki-site/actions/runs/48394113768) passed 281/281 regression tests, 71/71 game/production tests, 4/4 focused game checks, archive/reference integrity, 87-dependency offline shell validation, 365-asset media manifest and desktop/mobile Chromium with zero errors/warnings. The browser journey asserts that rejected STEADY remains ready with no reward, correct THREE / REST completes with both mechanism flags and the rubbing, and HOME/full reload/PHOTO re-entry preserve them. A05's earlier Memory Weave reload remains a separate acceptance scenario. Human clue comprehension remains open.

**M16-A05 alternate Memory Weave path acceptance added — 9 December 2026:** `tests/game-archive-connections.test.mjs` now executes both visual-first (portal/interior, then diary/sound/work) and field-work-first (diary/sound/work, then interior/portal) paths. Each route must reject premature connection attempts, confirm only after its own canonical endpoints are reviewed, reach the same two connections within the same five records, and preserve both confirmations plus exact endpoint provenance in a newly loaded engine instance. The desktop/mobile browser QA continues to verify the two Notebook entries, provenance, truth layers, caveats, accessibility and reload. Uncoached route comprehension remains open.

**M16-A06 Notebook composer and provenance acceptance added — 9 December 2026:** desktop/mobile Chromium now submits a visitor-authored Field Impression through the existing Notebook composer, checks the accessible field label, interpretive truth layer, empty source provenance, HTML-safe rendering and game-save-only persistence, then exits via HOME, reloads and re-enters through the canonical PHOTO trace. The test asserts the canonical tunnel records, Collection, receipts and machine storage remain unchanged. The textarea now announces “FIELD IMPRESSION” as its label and exposes storage status/help as description. Uncoached visitor comprehension remains open.

**M16-A07/A08 automated evidence consolidated — 9 December 2026:** the acceptance brief now maps contextual record/Notebook/dialog/panel returns, HOME/reload recovery, invalid-save rejection, reduced-motion, keyboard/focus, mobile target, axe and shared mute/audio ownership checks to their existing browser and unit suites. This records automated coverage only; uncoached return comprehension, real screen readers, full physical muted use and audible-output audition remain external gates.

**M16-A05 relationship-led Memory Weave implementation — 10 December 2026:** the existing five-source scene now presents its two authored relationships as independent evidence encounters. The CRT displays each claim, its canonical source titles, limitation and per-connection availability/preservation state. The five source bays remain independent and order-free; LINK VIEWS and FIELD LINK retain their established compact physical labels, while COMPARE remains the visitor's explicit preservation action. The round-control resolver now follows the focused source to its own authored relationship, so the field-to-work encounter can be preserved before the earlier-declared photo relationship. The production engine, version-one save, Notebook provenance contract and both endpoint sets are unchanged. The exact-head QA baseline and archive/browser workflow passed 288/288 regression tests; desktop/mobile Chromium exercises the field-work-first physical source-bay route before the documentary relation. Validators and offline-shell checks pass. This is an automated mechanics checkpoint, not M16 acceptance: uncoached source choice/comprehension, physical-device, real screen-reader, full muted-use and audible-output evidence remain open.

**Sound Lab viewport correction — 9 December 2026:** the dedicated Acoustic Field artifact window is now a flush 100% viewport surface, with no 90/92dvh sizing, 1240px desktop ceiling or outer overlay gutters. Mobile safe-area padding remains inside the workspace. Browser QA checks all four edges on desktop/mobile; `tests/cabinet-host-interaction.test.mjs`, `tests/soundscape-handoff.test.mjs` and `scripts/validate-interface.mjs` now enforce the full-viewport contract while keeping the shared artifact width cap unchanged for ordinary archive dialogs.

## M11.6 — Pair-direction validation (proposed; NOT RUN)

**Purpose:** Decide whether relationship-led pair encounters deserve a bounded concept test and, later, a place in JIHANKI's direction. This is research and documentation only.

**Dependency:** Reuse the existing M11 cold-start uncoached evaluation (initial target 3–5 unfamiliar participants) unchanged; it also serves M16-A09. Do not create a parallel Stage A. M11.5 physical-control comprehension (6–8) remains separate.

**M11.6 owns:** an optional static pair concept probe after uncoached exploration and debrief, explicit participant agreement, a separately coded record, and an explicit Project Owner decision.

**Current status:** PROPOSED / NOT RUN. PAIR-001 has passed source-data, graph-structure and visual preflight; editorial truth-layer/limitation approval, Project Owner approval and participant display remain blocked. The effective graph contains 385 edge rows, 381 unique directed source/target pairs, 306 unique unordered record pairs and 234 exact-label components; 75 reciprocal pairs include 47 label disagreements, and four redundant directed rows occur in three exact duplicate pairs. The graph has no edge IDs, truth layer, limitation or evidence-basis fields. Repeated stars/cliques, conflicting reciprocal labels and diary/overview endpoints must be screened before any stimulus is shown.

**Hold:** no pair dispenser, new mechanism, UI surface, control remapping, save field, archive/relationship edit or Feature Registry entry while M16 acceptance remains open. M17's frozen scope remains binding. The present recommendation is secondary-action candidate, not primary loop.

**Decision outcomes:** primary loop / secondary action / revise and retest / defer or reject. Automated checks and AI review cannot substitute for participant evidence.

**M11.6 relationship-kind census — 18 December 2026:** the complete mechanical inventory of all 128 kinds is in [M11.6 Relationship-Kind Census](../design/research/2026-12-18-JIHANKI-M11.6-RELATIONSHIP-KIND-CENSUS.md) and its [editable CSV](../design/research/2026-12-18-JIHANKI-M11.6-RELATIONSHIP-KIND-CENSUS.csv). It records counts, endpoint categories/types and repeated/reciprocal/duplicate signals. Editorial family, truth layer, evidence basis and limitations remain unassigned for human review.

## Current branch verification checkpoint — 24 December 2026

**Inspected branch HEAD:** `a5ccb3fe3c40140600b536a3d021ff8755f81dbf` (`UNMINIFICATION`). This commit reformats a broad set of CSS, HTML, JavaScript, JSON and documentation sources. It is not covered by the older 19–20 December exact-head verification snapshots above.

**Exact-head GitHub Actions results:**

- QA baseline [#1326](https://github.com/ilyaminineli/jihanki-site/actions/runs/51643730216): **326/363 passed; 37 failed**.
- Archive/reference [#3302](https://github.com/ilyaminineli/jihanki-site/actions/runs/51643730193): failed in the M17.1 machine-navigation ownership test group; downstream archive/reference steps were skipped.
- Desktop/mobile Chromium in the same Archive/Browser run: **passed**.
- JavaScript syntax, sitemap, SEO/public-route checks and 365-asset media-manifest validation: **passed**.

The failure pattern includes source-shape assertions whose expected strings/identifiers no longer match the reformatted source, plus a JSON parse failure and an `R is not defined` test-evaluation failure in the machine-navigation/game-dialog group. These are not yet classified as test-only failures: each must be checked against the actual source contract and browser behavior before disposition. A passing Chromium job does not replace the skipped archive/reference and full-regression gates.

**Next bounded work — post-unminification regression reconciliation (proposed, not accepted):**

1. Inventory all 37 failing regression cases and the six focused machine-navigation failures by owning test file and assertion.
2. Separate brittle formatting/identifier matchers from genuine contract violations and broken test extraction/evaluation.
3. Replace only brittle assertions with stable structural or behavior-level checks; retain explicit state-owner, load-order, adapter-boundary and accessibility assertions.
4. Fix any real production or test-harness defects with narrow changes; do not re-minify or revert the unminification wholesale to satisfy old matchers.
5. Re-run the exact-head QA baseline and the complete Archive/Browser workflow. Update role handoffs only against the resulting tested SHA.

**Milestone boundary:** M44.1–M44.16 remain historically accepted at their own exact tested commits; this new source-wide formatting commit does not inherit those test results. No further M44 extraction is authorised by this checkpoint. M11–M16 evidence gates and M17's block remain unchanged. No human, physical-device, assistive-technology, audible-output or owner acceptance is inferred.

## Maintenance and integration direction — 24 December 2026

**Formatting policy:** repository-wide Prettier defaults are now defined in `.prettierrc.json`; generated search shards, event index, media manifest, offline-shell manifest, sitemap and local build output are excluded in `.prettierignore`. The Windows command is `npx.cmd prettier --write . --ignore-unknown`. See [Code Formatting](../qa/CODE_FORMATTING.md). Source manifests and authored archive content remain format-eligible; do not blanket-ignore `data/`.

**Regression-test quality:** the post-unminification failures are a test-hardening task, not permission to delete failing coverage. Replace assertions tied to minified/local identifier names, whitespace or exact statement layout with runtime behavior, stable public API and explicit ownership-boundary checks. Remove a test only when it is demonstrably duplicate and its invariant is covered elsewhere. Keep production behavior regressions separate from test-harness failures.

**Soundscape scope freeze — owner direction, 24 December 2026:** retain the current Soundscape generation and runtime integration as-is. No additional sound generation, cue replacement, asset registration, extraction, redesign or Soundscape refactor is in scope for the current M12–M16 pass. Preserve the single shared audio owner, mute behavior and existing archive-panel suppression. Reopen only for a concrete defect or a separately approved task.

**Owner-directed sequencing update — 27 December 2026:** the exact-head parent `ce9b05a` passed QA baseline #1410 and Archive/Browser #3392. The owner has removed the remaining M11–M16 acceptance gates as hard implementation stops. Continue M13 → M14 → M15 → M16 work without waiting for owner survey responses, full M12 migration parity, unfamiliar visitors, physical devices, real assistive technology, audible-output sessions or owner visual acceptance. These remain explicit truth, acceptance and release-readiness evidence, not code-sequencing blockers. Do not invent or promote unsupported facts, do not switch production consumers without field-level parity, and keep the M16 and Soundscape scopes frozen. M17 human acceptance cannot be claimed without actual sessions.

**Event/day compatibility foundation — 27 December 2026:** the read-only M12 adapter now maps target many-to-many dayChapterIds to legacy dailyChapterIds while preserving all other legacy event fields. It validates that every referenced document is a real day-scoped travel-diary chapter; journey documents and unresolved/duplicate references are withheld with diagnostics. Synthetic tests cover a multi-day event and multiple events sharing one day. No canonical event data or runtime consumers were changed. M12 remains gated by source review, complete consumer parity and exact-head acceptance.
**M12 public-consumer contract coverage — 27 December 2026:** added a synthetic integration test that feeds event/day, stable place-link and route compatibility projections through the existing `js/relationships.js` API and checks the visitor-facing relationship read shapes. This is adapter-to-API contract coverage only; chronology, Memory Map, event reader, Atlas, archive views and production runtime consumer parity remain open. No production caller or canonical data was migrated.