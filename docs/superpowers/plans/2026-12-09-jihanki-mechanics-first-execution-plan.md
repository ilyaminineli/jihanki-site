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

## Current acceptance boundary

Automated game tests at the previous exact branch head passed **246/246**. The same head's broader workflow still reported interface-contract findings and a Chromium timeout in its Sound Lab/return path; those are open integration defects, not waived checks. Real unfamiliar-player, physical-device, screen-reader, audible-output and owner acceptance have not been supplied.

This plan changes the priority of implementation, not the truth status of M11–M13 and not the requirement for M17 acceptance.

## M15-A implementation checkpoint — deterministic mechanism model

**Implemented on the shared branch:** Three Marks now declares a finite machine mechanism with two boolean dimensions (relay power and cycle rhythm), four exhaustive states and two typed toggle inputs. The engine validates every dimension/state/input reference, derives an immutable mechanism snapshot from the existing save flags, records each transition in the bounded local event log, and keeps the existing quest as a separate evidence/completion/reward layer.

**Save compatibility:** no save schema or namespace change. Existing version-1 flags remain the persisted mechanism inputs; older saves without either flag resolve to the declared initial state. The current Atlas/affordance layer remains independent of mechanism state. New archive facts, canonical record mutations or new content clusters are not part of this work.

**Acceptance in this checkpoint:** source validation and automated transition/save tests are added. Browser HOME diagnostics now record the machine state instead of timing out without context. Real unfamiliar-player, physical-device, screen-reader and audible-output acceptance remain separate and open.


## M14-B checkpoint — place-specific machine adapter (9 December 2026)

The `OPEN PLACE IN ATLAS` affordance resolves the first location in a canonical record's authored location order that is also present in the geography index. For the reviewed Uno-Misaki tunnel photographs, this opens the named `Uno-Misaki Tunnel` detail inside the existing Atlas Territory view, not an unfiltered map.

The runtime uses `JIHANKI_GEOGRAPHY.locations(record)` and `places()`; the machine boundary independently verifies that the requested place is both linked to the currently open canonical source record and present in the geography index. Unknown, unrelated or unsupported place requests fail closed. The Atlas return control restores the exact originating record. No canonical record or relationship is mutated.

Acceptance added: runtime tests for first-place selection and unindexed-place rejection; machine-boundary contract tests; desktop/mobile browser coverage for opening the tunnel detail and returning to the same source record. M14 remains in progress pending exact-head archive/browser CI and human/assistive-technology acceptance.
