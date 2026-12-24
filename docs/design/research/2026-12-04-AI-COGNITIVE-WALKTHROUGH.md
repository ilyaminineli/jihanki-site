# JIHANKI — AI-assisted source-based cognitive walkthrough

**Date:** 4 December 2026  
**Repository:** `ilyaminineli/jihanki-site`  
**Branch / source snapshot:** `game-design` at [`41d65a1c9958`](https://github.com/ilyaminineli/jihanki-site/commit/41d65a1c99587cedd19923b46addc8061fc6ae0a)  
**Purpose:** Supplemental pre-B1 design/interaction review  
**Status:** Completed as a source-based walkthrough; not a participant test and not B1 acceptance

## 1. Method and evidence boundary

I traced the intended visitor path using the current world definition, cabinet-host interaction mapping, game engine/state/save implementation, CRT styles, owner-approved gameplay direction, QA playtest guide, moderator protocol, and the current browser/regression test script. I simulated the authored sequence on paper and followed the relevant state transitions and return paths in source.

This was **not** a blind playtest. I had access to the code, authored answers, connection definitions and moderator reference while reviewing the flow. I did not complete an independent live-site click-through or capture new runtime screenshots in this environment. The published site could not be opened by the available inspection tool. The walkthrough therefore establishes implementation paths and candidate interaction tensions—not what a first-time visitor will actually notice, understand, or feel.

No participant, participant quotation, timing result, or usability success rate is claimed. The current exact-head automated results are useful technical evidence, not player-comprehension evidence:

- QA [run 47370711843](https://github.com/ilyaminineli/jihanki-site/actions/runs/47370711843): 139/139 passed, zero failures, skips or TODOs.
- Archive/Browser [run 47370712083](https://github.com/ilyaminineli/jihanki-site/actions/runs/47370712083): archive/reference and desktop/mobile Chromium jobs passed on the same head.
- The workflow reports 14/14 game-core tests, a reproducible 69-dependency offline shell, interface validation, 361 archive records/relationships/local paths, and a current 341-asset media manifest.
- Chromium covered two viewports; its report contained `errors: []` and `warnings: []`. Artifact: [`jihanki-browser-qa-1889`](https://github.com/ilyaminineli/jihanki-site/actions/runs/47370712083/artifacts/15860140621).

## 2. Walked path

### A. Ordinary machine home → archive entry → Cabinet Yard

The documented route is ordinary JIHANKI home, PHOTO, canonical archive record `photo-02`, then the contextual RETURN CHANNEL / FOLLOW RETURN TRACE action. The archive photograph remains documentary; the scene it opens is labelled fictional. The host enters game mode inside the existing CRT, not a second page. The machine owns physical HOME and returns to ordinary JIHANKI home while preserving the game save.

Sources: [machine integration contract](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md), [world entry scene](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json#L17-L100), [host entry and scene rendering](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs#L487-L560), [Return Trace browser flow](https://github.com/ilyaminineli/jihanki-site/blob/game-design/scripts/browser-qa.mjs#L440-L570).

### B. Yard → Carbon Slip → Return Channel / Three Marks

The Yard presents a paper slip at the pickup shutter. The CRT pickup hotspot does not collect it: it announces that MEMORY / PICK UP should be pressed, then focuses that physical control. The physical pickup handler performs the collection and stores the Carbon Slip in game inventory. In Return Channel, MEMORY / PICK UP has a different machine-context action: it opens the game Pocket rather than dispensing an archive item.

Three Marks is authored as a fictional mechanism with five preparation conditions: collect the slip, inspect the relay marks, select LISTEN at the pipe (which records the clue interaction, not proof of audible playback), seat the slip, and power the cooling relay. The rhythm control is separate. STEADY gives a reversible non-completing result; THREE / REST supplies the solution condition. Written/visual evidence carries the clue; audio is optional.

Sources: [Carbon Slip and Return Channel spots](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json#L17-L190), [quest and solution conditions](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json#L320-L397), [physical pickup routing](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs#L1600-L1662), [Three Marks state and guidance](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs#L357-L422), [engine comparison and reversible failure](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-engine.js#L1030-L1105).

### C. Yard → THREADS → Memory Weave

THREADS opens the third in-CRT scene. It presents five canonical archive endpoints: `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel`. Each action opens its canonical record through the existing archive viewer; the archive is not copied into a parallel game database.

Two connection actions are separately gated:

- The documentary connection requires both portal and interior photographs.
- The interpretive connection requires the diary, bicycle-bell record and TUNNEL work.

Opening the required records is a technical prerequisite, but is not itself proof that a visitor read or understood the material. Confirmation writes a game-local Notebook discovery with a truth-layer label and source record IDs; repeat confirmation is idempotent.

The global counter uses six game-wide archive IDs: the Yard entry photo `photo-02` plus the five Memory Weave endpoints. Thus `6 / 6 SOURCES READ` is not a sixth Memory Weave endpoint. This distinction is technically explicit in the moderator material but remains a comprehension question for a first-time visitor.

Sources: [Memory Weave scene and five endpoints](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json#L192-L310), [typed connection definitions and caveats](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json#L397-L420), [connection gating and Notebook write](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-engine.js#L973-L1030), [counter rendering](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs#L423-L466).

### D. Notebook → canonical source reopen → return

The Notebook shows recent discoveries; the full-history view uses the machine-owned artifact window. Where stored source IDs resolve, entries expose native buttons for the canonical records. Activating one opens the canonical record and offers BACK TO FIELD NOTEBOOK, which restores the Notebook context and focus target. The automated browser script checks the recent-entry and full-history routes, including focus return. The player-facing question is still whether visitors discover the Notebook and source buttons without being told to look for them.

Sources: [Notebook entry and source rendering](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs#L667-L815), [source reopen and delegated actions](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs#L1262-L1410), [browser checks for Notebook source return](https://github.com/ilyaminineli/jihanki-site/blob/game-design/scripts/browser-qa.mjs#L1160-L1555).

### E. Return and persistence

The Memory Weave action returns to Cabinet Yard. Physical HOME exits game mode to ordinary JIHANKI home and preserves the game save. Re-entry through PHOTO → `photo-02` → FOLLOW RETURN TRACE resumes saved game state. BACK TO TRACE is a temporary archive-browsing return; BACK TO FIELD NOTEBOOK is the Notebook-source return. These are distinct actions.

Sources: [machine-owned HOME exit](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs#L1568-L1600), [save/load and import validation](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-save.js#L166-L230), [HOME/re-entry automated check](https://github.com/ilyaminineli/jihanki-site/blob/game-design/scripts/browser-qa.mjs#L1490-L1585).

## 3. Candidate friction to test in B1

These are hypotheses from source inspection, not confirmed usability defects. They should be observed without coaching and not “fixed” before the human session.

| ID         | Candidate tension                                                                                                                                                                                                                                                                                                               | Why it may matter                                                                                                                                                       | Neutral observation target                                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| AI-WALK-01 | **Two simultaneous action surfaces.** The CRT scene renders clickable hotspot buttons while the cabinet also exposes the separate round action bank. The CRT hint says to use the round controls.                                                                                                                               | A visitor may not know whether the on-screen hotspots are primary controls, duplicate shortcuts, or merely labels.                                                      | Which surface does the visitor try first? Do they notice both? Do the two surfaces feel consistent?                                              |
| AI-WALK-02 | **Round-button meanings vary by scene.** Yard and Return Channel remap several positions to different verbs; Memory Weave uses the bank for five source opens, two connection actions and a return. The approved direction prefers a stable verb per position but describes that grammar as a preference, not an absolute rule. | Visitors may learn a position-based habit that changes at a scene boundary, or may need to re-read labels each time.                                                    | Does the visitor infer the current action from its label/icon without trying the previous scene's meaning? Which changes, if any, surprise them? |
| AI-WALK-03 | **Pickup hotspot requests a second, physical action.** Activating the visible CRT “Carbon Slip — waiting at pickup” button only announces/focuses MEMORY / PICK UP; the physical control performs collection.                                                                                                                   | A visible button normally looks actionable. The extra step may be meaningful cabinet interaction, or it may feel like a dead-end/duplicate prompt.                      | Does the visitor understand the CRT action as an instruction to use the physical control? Do they retrieve the slip without help?                |
| AI-WALK-04 | **“RETURN / HOME” is the Memory Weave hotspot's short label.** Its full action returns to Cabinet Yard, while physical HOME exits game mode to ordinary JIHANKI home.                                                                                                                                                           | The shared word HOME may blur the distinction between an in-world scene return and the machine-level exit.                                                              | What does the visitor expect this action to do before pressing it? Can they distinguish it from the cabinet's physical HOME?                     |
| AI-WALK-05 | **The `6 / 6` source counter is game-wide.** It includes the entry photograph plus the five Memory Weave endpoints.                                                                                                                                                                                                             | The progress display can be mistaken for six records inside Memory Weave or for a hidden sixth investigation endpoint.                                                  | Does the visitor understand what the denominator counts? Do they search for another thread source after opening the five listed endpoints?       |
| AI-WALK-06 | **Notebook revisiting requires a context change from Memory Weave.** The Memory Weave bank's eighth action returns to Yard; the Yard's eighth action opens the Notebook.                                                                                                                                                        | The persistent NOTES count may imply a direct route, but the scene's action bank uses button 8 for RETURN.                                                              | Does the visitor naturally find the Notebook? After a connection, can they discover and use the source-reopen loop without being directed?       |
| AI-WALK-07 | **Orientation is collapsed.** The scene-specific directions sit behind READ ORIENTATION while the visible scene also has its hotspot labels and control hint.                                                                                                                                                                   | A visitor who never opens the disclosure may miss distinctions among HOME, BACK TO TRACE, scene return and archive return.                                              | Does the visitor open orientation on their own? Which return/entry rules do they infer without it?                                               |
| AI-WALK-08 | **The field-journal presentation adds context to the diary source.** The latest owner update gives `daily-2026-07-25` a structured field-journal layout, a gallery and a clearly marked “Later imaginative reading — the tunnel that remembers (6 August)” section.                                                             | This can make the documentary-to-interpretive transition richer, but the visitor still needs to distinguish the dated field account from later creative interpretation. | What does the visitor treat as a dated observation, what as a later interpretation, and what as the game’s own fictional connective layer?       |

The button-grammar reference is in the [Gameplay Direction](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/design/JIHANKI_GAMEPLAY_DIRECTION.md#L52-L75). The new diary presentation and its later imaginative-reading section are in [`data/documents.json`](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/documents.json#L2956-L3112). The authored source caveats remain controlling and must not be weakened.

## 4. Contracts that appear coherent in source and automation

- The cabinet remains the player-facing host; scene changes do not navigate to a separate game page.
- Game inventory, discoveries and Field Notebook entries are game-local and remain separate from canonical archive records, Collection, credits and purchase receipts.
- The documentary and interpretive Memory Weave connections have distinct endpoint sets, truth layers and caveats.
- Three Marks separates preparation from solution; relay power and cycle rhythm are independent state variables, wrong STEADY feedback is reversible, and essential clue information is visual/textual rather than audio-only.
- Save import/state validation checks canonical archive IDs, Notebook source IDs, confirmed connection IDs and endpoint provenance.
- The automated browser script covers the main entry, scene, connection, Notebook, return and save-reentry routes at desktop and mobile-emulation viewports.

These are source and automated-test observations, not claims about physical control comfort, real screen-reader support, actual audible playback, first-time discoverability or comprehension.

## 5. B1 session additions

Keep the existing [moderator-only protocol](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md) authoritative. Do not show this report or its candidate findings to the participant before the uncoached observation window is complete.

During B1, add notes on the eight candidate tensions above only when the participant naturally encounters them. Record what happened before diagnosing it: first attempted control, expectation before activation, actual outcome, recovery path, participant wording, confidence and whether any moderator prompt occurred. For the field-journal source, distinguish what the participant says comes from the dated diary, the later imaginative section, and the fictional machine layer. Do not disclose the distinction in advance.

The [QA Playtest Guide](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md) remains authoritative for technical preflight, disposable save reset, device/browser/input details, recovery and accessibility checks. Its metadata and the moderator protocol's inspected-source SHA still need their respective owners' refresh before the session.

## 6. Decision

**B1 remains BLOCKED pending an unfamiliar human participant and an owner/moderator-led uncoached session.** This walkthrough supplies candidate questions only. It is not participant evidence, does not satisfy human acceptance, does not authorize B2 implementation and does not authorize new mechanics or content in C.

No game runtime, world data, canonical archive facts, source relationships, CSS or save behavior were changed for this walkthrough.

## 7. Current-source reconciliation — 19 December 2026

**Rechecked branch:** `game-design`  
**Exact source head:** [`ee4c2525c4ff70569ef8ca4f3d33daac8d2dd617`](https://github.com/ilyaminineli/jihanki-site/commit/ee4c2525c4ff70569ef8ca4f3d33daac8d2dd617)  
**Method:** Read-only inspection of the current action registry, action resolver and cabinet-host panel renderer. This is not a participant session and does not revise the original 4 December source snapshot.

The two findings below need a current-source status alongside their original historical wording. The original rows are retained so the dated walkthrough is not silently rewritten.

| Finding                                                                     | Current-source status                            | Verified implementation                                                                                                                                                                                                                                                                                                                                                                                                                                          | What remains untested                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **AI-WALK-02 — round-button meanings vary by scene**                        | **Superseded as an implementation description.** | `CABINET_GAME_ACTIONS` declares one global set of eight labels — INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT and RETURN. `resolveCabinetGameAction` resolves each action against the active scene and panel, changing its target, availability or return destination rather than remapping the bank's label. See [action registry](../../../js/game/action-map.mjs#L1-L55) and [contextual resolver](../../../js/game/action-map.mjs#L253-L323). | Whether a first-time visitor understands these labels and their scene-specific targets remains a human-comprehension question. A separate design mismatch also remains: the current implementation's eight labels do not match the preferred verb table in [Gameplay Direction](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/design/JIHANKI_GAMEPLAY_DIRECTION.md#L52-L69) (INSPECT, TRACE, LISTEN, OPERATE, COMPARE, STATUS, POCKET, NOTEBOOK). Do not silently remap either set; owner review and real-cabinet testing remain necessary. |
| **AI-WALK-06 — Notebook revisiting requires leaving Memory Weave for Yard** | **Superseded as a navigation-path description.** | The global CONTEXT action opens the machine context panel. That panel includes PERSONAL TOOLS cards for POCKET, FIELD NOTEBOOK and SAVE / STATUS; it also lists applicable scene tools. The same Field Notebook panel is available without first returning to Yard. See [CONTEXT panel construction](../../../js/game/cabinet-host.mjs#L660-L710) and [panel rendering](../../../js/game/cabinet-host.mjs#L562-L635).                                            | Whether visitors notice CONTEXT, infer that it contains personal tools, and discover the Notebook/source-reopen flow without coaching remains untested. The source-level path does not establish discoverability.                                                                                                                                                                                                                                                                                                                                                |

### Acceptance boundary

These corrections supersede only the two implementation premises above. They do not invalidate the broader questions in AI-WALK-01 and AI-WALK-03–08, and they do not establish that any action is discoverable, comfortable or understandable to a first-time visitor.

The fixed action-label set also does **not** resolve the difference between the current registry and the owner-preferred control grammar. No control remapping is authorised by this recheck. The 17 December M11.6 task remains **PROPOSED / NOT RUN**; its static pair candidate is not an approved runtime feature or a substitute for the M11 uncoached round.

**B1 remains BLOCKED** pending the existing unfamiliar-participant session. Record the current source head and session conditions when that session is run. Do not show this source-reconciliation appendix to participants before the uncoached observation window.

No runtime JavaScript, CSS, HTML, world data, archive records, relationship data, media, save behavior or visitor-facing interface was changed by this reconciliation.
