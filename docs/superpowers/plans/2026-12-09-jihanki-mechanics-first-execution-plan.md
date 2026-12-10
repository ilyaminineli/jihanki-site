# JIHANKI — Mechanics-first implementation plan (M14–M16)

**Date:** 9 December 2026  
**Branch:** `game-design` only  
**Owner priority:** reusable mechanics before further content expansion  
**Canonical application:** `index.html` / original JIHANKI cabinet  
**Runtime:** classic game engine plus the existing machine-owned CRT host

## Decision

Future archive material must plug into a small, tested interaction system. New content should not require a bespoke handler, a parallel quest engine or a new navigation surface each time it is added.

The implementation priority is therefore **M14 → M15 → M16**, while M11–M13 continue as a parallel evidence and content-model track. This does not waive the M11–M13 gates: new factual event/place/route claims, catalogue migration and profiles that depend on uncertain source associations remain gated by their respective evidence and schema decisions. The mechanics work can proceed now against the already-authored, stable Three Marks and Memory Weave slice.

## Binding constraints

- Keep one visitor-facing JIHANKI application. Game scenes and contextual views stay inside the existing cabinet, CRT and machine-owned artifact window.
- Reuse the existing archive catalogue, typed relationship graph, Atlas, chronology, Memory Map, machine dialog, audio owner and classic game engine.
- Canonical archive records remain read-only to experience profiles. Visitor state stays local and is written only to the owning visitor-state subsystem.
- No executable code, arbitrary expressions, runtime prompts or unbounded scripts in content profiles.
- Every handler has a finite ID, an explicit API owner, validated arguments, a precondition, a visible unavailable state, a deterministic result and a return path.
- No inferred record relationships from shared place membership. No new event facts or fictional claims disguised as documentation.
- Preserve physical controls, archive selectors, COIN, MEMORY / PICK UP, HOME, BACK TO TRACE, mute and save/recovery contracts.
- No new room, quest or archive cluster is part of this implementation plan.

## Parallel tracks

### Mechanics delivery — primary

| Stage                               | Outcome                                                                                                                                            | Required evidence                                                                                                                           |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| M14-A — affordance contract         | Versioned profile schema, finite handler registry, validator, safe resolver and a first profile pilot on reviewed canonical records.               | Schema/runtime parity, known-ID and unknown-handler rejection tests, precondition tests, safe rendering, dispatch and return-context tests. |
| M14-B — machine-owned adapters      | Every handler calls an existing subsystem API or a deliberately scoped machine-owned adapter. No UI module reaches into private machine functions. | Public API tests, source-record return test, exact record/entity argument checks.                                                           |
| M15-A — deterministic machine rules | Explicit state ownership, inputs, preconditions, transitions, feedback, idempotency, reset/recovery and save compatibility for each mechanism.     | State-transition table, positive/negative/repeated/reversed/reload tests, old-save migration tests where state changes.                     |
| M15-B — subsystem integration       | Reconcile machine, archive navigation, inventory/Pocket, game save, shared audio, receipt/collection separation, HOME and temporary record return. | Integrated host tests plus browser assertions for each cross-system transition.                                                             |
| M16 — integrated slice              | Prove the current Three Marks and five-record Memory Weave loops work as one machine/archive experience with multiple entry and return paths.      | Exact-head regression, desktop/mobile browser evidence, independent visitor observations, muted and reduced-motion routes.                  |

### Evidence and content foundation — parallel, non-waived

M11 continues to resolve archive-validator findings and provenance questions. M12 formalises event/day/place/route identities and precision. M13 keeps catalogue parity and authoring safe. These stages gate new factual content and additional source clusters, not the implementation of reusable mechanics using existing, already-linked canonical IDs.

Do not mark M11 complete from CI alone. Uncoached visitors, physical devices, real assistive technology, audible output and owner acceptance are separate evidence classes. Do not create more gameplay content to hide gaps in those acceptance results.

## M14 — Contextual affordance system

### Profile contract

A profile references one canonical entity by typed ID. It declares only:

- a stable profile ID and entity reference;
- stable affordance IDs;
- visitor-facing label and short description;
- a finite handler ID from the registered table;
- finite precondition IDs;
- the unavailable message;
- persistence scope and return-context contract.

The profile does not contain JavaScript, branching expressions, selectors, network calls, prompts, arbitrary mutation names or raw state paths.

### Handler boundary

The profile runtime resolves a handler ID against a fixed registry. A handler:

1. re-resolves its canonical entity at invocation time;
2. rechecks preconditions;
3. validates that the invoking record matches the profile entity;
4. calls one public machine/subsystem API;
5. records only a bounded local interaction event;
6. reports a rejection without changing canonical archive data.

The first pilot applies one reusable handler—opening the source record's existing relationship view in Atlas—to all five existing Memory Weave endpoints: `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel`. It uses existing typed record links; it does not create a second relationship graph or claim that every link has the same epistemic strength.

### M14 acceptance

- The schema, runtime registry and validator agree on allowed handler/precondition IDs.
- Unknown entity IDs, handler IDs, preconditions and duplicate IDs fail closed.
- At least five canonical entities reuse the same tested handler.
- An unavailable action explains why it cannot run.
- The Atlas action returns to the exact source record; leaving or closing the panel cannot strand a stale return control.
- Profile execution does not write to archive records, Notes, Collection, credits, receipts or stock.

## M15 — Deterministic machine and environmental systems

Treat each mechanism as a finite state machine with explicit ownership, not a set of unrelated toggles.

For every system, record:

- inputs and triggering actions;
- current state and owner;
- legal transitions and rejected transitions;
- preconditions and derived state;
- immediate CRT feedback and accessible text equivalent;
- persistence namespace and version;
- idempotency/repeat behavior;
- reset, interruption and recovery;
- shared audio/mute and reduced-motion behavior;
- relationship to archive facts versus authored fiction.

Three Marks remains the first mechanism pilot. Its relay controls the required contact/vibration condition; the cycle selector controls pulse rhythm; the slip, relay and pulse pattern jointly determine the comparison. A failed comparison must be explanatory and reversible. Selecting Listen is not proof that audio was heard; the written/visual pattern remains sufficient.

Do not change save schema or mechanism semantics merely for architectural tidiness. First document and test the current transitions; make a migration only when a concrete missing state or recovery behavior is demonstrated.

## M16 — Integrated archive-first slice

The slice uses the existing Forecourt, Return Channel and Memory Weave—not a new room. Prove these routes and transitions:

- ordinary cabinet → canonical `photo-02` → contextual trace entry;
- archive/category/Atlas/chronology → canonical record → contextual trace return where applicable;
- Forecourt → Three Marks → reversible failure/retry → successful trace → Notebook revisit;
- Forecourt → Memory Weave → five canonical sources → two evidence-qualified connections → source-linked Notebook entries;
- source record → contextual Atlas relationship view → exact source record return;
- HOME, BACK TO TRACE, artifact close, reload, save export/import and storage failure recovery;
- quiet browsing and all required solving with shared audio muted.

M16 is accepted only when the archive, machine state, visitor-local history and source relationships form one coherent environment. A successful quest flag alone is not enough.

## Current acceptance boundary — exact shared-branch evidence, 9 December 2026

**Validated head:** `76802f869140f6c8e93ae0cf066a31cf597918d2` on `game-design`.

- The archive workflow passed 272/272 tests, 71/71 domain checks and 4/4 supplemental checks. Production game validation, interface validation, archive/reference integrity and the 365-asset media manifest passed.
- Desktop Chromium (1440 × 960) and mobile/touch Chromium (390 × 844) both passed with **zero browser errors and zero warnings**. The route suite covers Forecourt, Three Marks, all five Memory Weave sources, both evidence-qualified connections, Notebook provenance/reload, HOME/re-entry, Atlas place/Chronicle/Constellations/Trajectories, audio ownership/mute and the Chronicle-to-source contextual return.
- The Chronicle route now explicitly exercises `photo-251` → `OPEN DATE IN CHRONICLE` → focused Atlas Chronicle → exact canonical source return → restoration of the Chronicle view.
- The Sound Lab captures show the floating window at 90% viewport height on desktop and about 92% on mobile, with its own scroll region, the close control visible and the background cabinet isolated.
- The M15-B storage integration test carries the Three Marks mechanism flags through export/import and reload, then resets only the game-engine namespace while receipts, archive Collection, Museum state and the canonical record remain unchanged.

Automated evidence does **not** establish unfamiliar-player comprehension, physical-button/device ergonomics, real screen-reader use, audible-output acceptance or owner acceptance. Those remain separate human/device evidence gates for M11/M17; M14, M15 and M16 are not declared complete solely because CI is green.

The performance diagnostics added to Chromium are observational. There is no agreed performance budget yet; use this run as a comparable baseline and investigate the mobile image/resource volume before setting thresholds.

## M15-A implementation checkpoint — deterministic mechanism model

**Implemented on the shared branch:** Three Marks now declares a finite machine mechanism with two boolean dimensions (relay power and cycle rhythm), four exhaustive states and two typed toggle inputs. The engine validates every dimension/state/input reference, derives an immutable mechanism snapshot from the existing save flags, records each transition in the bounded local event log, and keeps the existing quest as a separate evidence/completion/reward layer.

**Save compatibility:** no save schema or namespace change. Existing version-1 flags remain the persisted mechanism inputs; older saves without either flag resolve to the declared initial state. The current Atlas/affordance layer remains independent of mechanism state. New archive facts, canonical record mutations or new content clusters are not part of this work.

**Acceptance in this checkpoint:** source validation and automated transition/save tests are added. Browser HOME diagnostics now record the machine state instead of timing out without context. Real unfamiliar-player, physical-device, screen-reader and audible-output acceptance remain separate and open.

## M14-B checkpoint — place-specific machine adapter (9 December 2026)

The `OPEN PLACE IN ATLAS` affordance resolves the first location in a canonical record's authored location order that is also present in the geography index. For the reviewed Uno-Misaki tunnel photographs, this opens the named `Uno-Misaki Tunnel` detail inside the existing Atlas Territory view, not an unfiltered map.

The runtime uses `JIHANKI_GEOGRAPHY.locations(record)` and `places()`; the machine boundary independently verifies that the requested place is both linked to the currently open canonical source record and present in the geography index. Unknown, unrelated or unsupported place requests fail closed. The Atlas return control restores the exact originating record. No canonical record or relationship is mutated.

Acceptance added: runtime tests for first-place selection and unindexed-place rejection; machine-boundary contract tests; desktop/mobile browser coverage for opening the tunnel detail and returning to the same source record. M14 remains in progress pending exact-head archive/browser CI and human/assistive-technology acceptance.

## M15-B implementation checkpoint — subsystem persistence and separation

**Validated at exact head `76802f869140f6c8e93ae0cf066a31cf597918d2`.** The storage-domain integration test now carries the production Three Marks mechanism through the same lifecycle as visitor-owned Receipt, Collection and Museum state:

1. Create a real receipt, collect the canonical `photo-02` record and keep it in the visitor Museum.
2. Enter Return Channel, acquire `obj-carbon-slip`, operate the relay and pulse-cycle selector, and verify `relay-on-three-rest`.
3. Export/import the version-one game save and reload the production engine; verify the current scene, game inventory and derived mechanism state are restored while all visitor-domain storage keys and the canonical archive record remain unchanged.
4. Reset the engine and reload; only the three game-engine save/backup/recovery keys are cleared. Receipt, Collection and Museum values survive, while the new engine returns to the declared initial mechanism state.

No save-schema, storage-key, archive-record or mechanism-rule change was required. This closes the cross-domain persistence test gap; M15 remains in progress until the wider owner/feedback/recovery audit and human/device evidence are accepted.

## M16 route checkpoint — Chronicle entry and contextual return

**Browser acceptance added:** from Atlas Chronicle, open canonical `photo-251` (`Uno-Misaki Tunnel — named portal`), invoke its `OPEN DATE IN CHRONICLE` affordance, verify the focused canonical record and the accessible Atlas dialog name, return to the exact source record, then restore the same Chronicle view. The subsequent Constellations search test explicitly uses its own `CONNECTION SEARCH` return control when Atlas has preserved a focused source across lenses.

The exact-head desktop/mobile run passes this route along with the existing Forecourt, Three Marks, five-source Memory Weave, Notebook, HOME/re-entry, Atlas lens, audio/mute and reduced-motion coverage. M16 remains in progress pending the uncoached visitor observations and remaining human/device/assistive-tech evidence; no new room or factual archive relationship was introduced.

## Performance baseline — scripted cabinet session

The browser QA now captures navigation timing, same-origin resource transfer totals, largest assets and main-thread long tasks **before** it navigates to the separate Aokigahara project.

| Diagnostic                                                            | Desktop 1440 × 960 | Mobile 390 × 844 |
| --------------------------------------------------------------------- | -----------------: | ---------------: |
| DOM content loaded                                                    |             195 ms |           151 ms |
| Load event                                                            |             195 ms |           153 ms |
| Same-origin resources observed over the full scripted cabinet session |                135 |              185 |
| Cumulative same-origin transfer bytes                                 |            9.76 MB |         22.58 MB |
| Image resources observed                                              |                 27 |               80 |
| Long tasks observed                                                   |                  4 |                4 |
| Long-task total / maximum                                             |     297 ms / 84 ms |   283 ms / 84 ms |

The largest individual transfers include an archive PNG at about 898 KB, the machine image at about 691 KB, the ambient Opus loop at about 597 KB and several other archive images between roughly 0.5 and 0.6 MB. These are **whole scripted-session totals**, not the cost of a cold first paint and not measurements under production network throttling. The next performance slice should separate initial-viewport cost from lazy-loaded archive/session cost, audit responsive image delivery and caching, and preserve original documentary media as canonical sources.
