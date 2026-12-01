# JIHANKI — Cabinet Forecourt Game Design

**Role:** Game Design  
**Status:** Content definition for the first vertical slice  
**Branch:** `docs/art-game-direction-and-milestones`  
**Design target:** 5–10 minutes, with no timer or compulsory completion

## 1. Design intent

Cabinet Forecourt is a small encounter that teaches one rule through play: the cabinet is not a portal to a separate fantasy world. Its visible body, the return channel, the archive source and the visitor's local record are parts of one machine-world.

The visitor begins inside the original JIHANKI application, with the physical cabinet remaining visible as the persistent frame. The CRT initially presents the Cabinet Forecourt: a roadside-machine view grounded by a documentary photograph that can be opened from the glass. A fictional paper slip can be collected through the existing pickup control. A seam or machine operation changes the CRT to a fictional Return Channel: an internal machine-space view made from the cabinet's own operational vocabulary. The visitor compares three marks there, records the discovery and returns to the forecourt using the machine's HOME/return affordance. The visitor never leaves the original cabinet application.

The experience is observational and associative. There is no avatar movement, combat, score, deadline, random event, forced objective or explanation of who built the machine.

## 2. Truth layers and archive contract

| Material | Truth layer | Rule |
|---|---|---|
| `photo-02` — “A single machine under shelter” | Documentary | Resolve through the canonical archive at runtime. Do not copy its title, caption or image into game data. |
| Cabinet Forecourt and Return Channel scenes | Fictional | Authored spaces in the game. The Return Channel is not a claim about the construction of a real photographed machine. |
| Carbon Slip and Return-Channel Rubbing | Fictional | Game objects only; neither is presented as a found item from the trip. |
| The Three Marks discovery | Fictional | A puzzle inside the authored machine-space. |
| Visitor-authored field impression | Interpretive | Kept in the visitor's browser and does not alter the source archive. |

The world references the existing stable archive ID `photo-02`. Its content is loaded from `window.JIHANKI_ARCHIVE` when the player opens the hotspot. The game state stores only the viewed ID. It does not make a documentary claim that the pictured roadside machine contains the fictional Return Channel.

Satyam 1 is not part of this slice. Its existing archive trace remains separate and must not be substituted for Cabinet Forecourt.

## 3. Scene flow

**Presentation invariant:** the cabinet shell stays visible throughout. These are CRT/content states inside the same `index.html` application, not separate pages or full-screen game shells. Hotspots are confined to the CRT content area; existing physical controls remain available.

```text
CABINET FORECOURT (surface / fictional CRT presentation)
  ├─ inspect cabinet face
  ├─ open photo-02 (documentary source)
  ├─ collect Carbon Slip (fictional object)
  ├─ listen to forecourt ambience (optional)
  ├─ wait (optional, no timer)
  └─ enter side seam
       ↓
RETURN CHANNEL (internal CRT view / fictional machine-space state)
  ├─ inspect relay plate
  ├─ listen at return pipe (if pursuing the optional discovery)
  ├─ seat Carbon Slip in slot
  ├─ operate cooling relay (optional)
  ├─ compare three marks (optional discovery)
  └─ return to cabinet
       ↓
CABINET FORECOURT
```

The intended integrated runtime presents these states as responsive, room-like hotspot surfaces contained within the existing CRT/screen. Navigation is point-and-select, not continuous character movement. The scene transition is spatial and conceptual: the second view is another part of the same machine, while the outer cabinet remains visible.

Both CRT states expose a return route. The Return Channel includes an integrated “Return to cabinet” hotspot, while the physical HOME control remains available as the cabinet-level safety affordance. Both change the machine's current display/state within the same application; neither navigates to another page.

## 4. Interaction design

| Scene / hotspot ID | Verb | Player-facing purpose | State effect |
|---|---|---|---|
| Forecourt / `cabinet-face` | Inspect | Establish the cabinet as a material place, not just a menu. | Records a spot inspection. |
| Forecourt / `photo-two` | Inspect / open | Reveal a real archive source and ground the liminal presentation in a documented image. | Stores the stable ID `photo-02` as viewed, then opens the canonical record. |
| Forecourt / `pickup-tray` | Collect | Find the Carbon Slip, the first fictional game object. | Adds `obj-carbon-slip` to game inventory. Repeated pickup is safe. |
| Forecourt / `forecourt-hum` | Listen | Notice the ambient machine/roadside layer. | Records an optional listen interaction; not required for progression. |
| Forecourt / `service-seam` | Move / enter | Cross from the visible surface into its internal operation space. | Enters `machine-interior`. |
| Forecourt / `forecourt-wait` | Wait | Allow a pause without manufacturing a timed event. | Records an optional wait; no timer or random response. |
| Return Channel / `relay-plate` | Inspect | Introduce the three marks as a legible visual clue. | Satisfies one optional discovery condition. |
| Return Channel / `return-pipe` | Listen | Add a rhythm that echoes the three marks. The response text also describes the pulse count. | Satisfies one discovery condition; audio playback is never a gate. |
| Return Channel / `slip-slot` | Use | Optionally test the paper against the relay marks. | Sets `carbon-slip-seated` when used; requires the Carbon Slip, but is not a quest condition. |
| Return Channel / `cooling-switch` | Operate | Let the visitor try one machine control and receive a stable on/off response. | Toggles `cooling-relay-on`; not required for the discovery. |
| Return Channel / `three-cut-marks` | Compare | Invite the visitor to interpret the relation between paper cuts and relay marks. | Completes the optional discovery only when its three conditions are met. |
| Return Channel / `channel-return` | Move / return | Retrace the route. | Enters `cabinet-forecourt`. |
| Return Channel / `channel-wait` | Wait | Permit a pause in the channel. | Records an optional wait; nothing is timed. |

## 5. Optional discovery: The Three Marks

**ID:** `quest-three-marks`  
**Classification:** Fictional  
**Availability:** Optional / discoverable after entering the Return Channel  
**Completion action:** Select “Compare the three marks”

The discovery uses three deterministic conditions. They may be satisfied in any order that the scene layout allows:

1. **Collect** `obj-carbon-slip` from the forecourt pickup tray.
2. **Inspect** `relay-plate` in the Return Channel.
3. **Listen** at `return-pipe`. The response gives the three-pulse pattern in text; the condition records selecting the Listen interaction, not whether audio playback succeeded.

The explicit compare hotspot is the confirmation action. Trying it too early gives a non-punitive progress message and a practical hint. It does not consume the object, lock the scene or create a failure state. Repeating the compare after completion reports that the pattern is already recorded and does not duplicate the reward.

The return-pipe Listen interaction is one of the three authored conditions, but the condition is satisfied by selecting the hotspot and reading its text response—not by hearing a sound. Muting, blocked audio or silent devices therefore do not prevent progression. Seating the slip in the slot and operating the cooling relay are optional interactions. Waiting, rapid clicking and real-world time never affect completion.

### Why these three conditions belong together

The object supplies a physical pattern; the relay inspection gives that pattern a second point of reference; the pipe response adds a short rhythm that can be read as text. Comparing these three traces is a small act of personal archaeology inside the machine. The optional slot interaction lets the visitor test the paper against the relay, but is not a progression gate.

This is not a claim that any such paper, marks or service passage existed in the photographed location.

## 6. Object lifecycle and reward

### Carbon Slip — `obj-carbon-slip`

- **Truth layer:** fictional.
- **Source record IDs:** none.
- **Acquisition:** pickup tray hotspot.
- **Persistence:** browser-local game inventory; remains carried after leaving the scene and reloading.
- **Optional use target:** `slip-slot`; seating it is not a quest condition.
- **Purpose:** make the three-mark pattern tangible and give the visitor a reason to compare the machine's internal details.
- **Failure behaviour:** attempting to use it before collecting it returns the authored missing-object message; nothing is lost.

The object's runtime description includes both its fictional provenance and the visual clue because the current object-inspection function displays `description`. The schema also permits `inspectText`, but the current game core does not yet read that field separately. Content must not depend on `inspectText` being displayed until the systems implementation supports it.

### Return-Channel Rubbing — `obj-return-rubbing`

- **Truth layer:** fictional.
- **Source record IDs:** none.
- **Acquisition:** automatic reward for completing The Three Marks.
- **Persistence:** browser-local game inventory.
- **Purpose:** preserve the discovery as a small material trace that can be inspected later.
- **Duplicate behaviour:** only one copy is added.

The reward is not added to the archive's My Collection, the catalogue stock, or the transaction receipt system.

## 7. Notebook and impression response

Completing The Three Marks adds the authored completion text to the game Field Notebook with a **fictional** truth-layer label. It records a discovery within the authored machine-space, not a documentary memory from the Japan journey.

The game also records scene-entry encounters locally. A visitor may write a separate field impression of up to 500 characters; those entries are labelled **interpretive**. They remain in the game save and must not be merged into `data/documents.json`, `data/archive.js` or the existing archive collection.

This distinction is important:
- the authored discovery says what happened inside the fictional game-space;
- the visitor's impression says how that person interpreted the encounter;
- the documentary photograph remains its own canonical source record.

The game Field Notebook is not the machine's purchase receipt printer and must not imply a real transaction.

## 8. Pacing target

The intended first-play session is approximately 5–10 minutes, paced through attention rather than waiting:

| Beat | Target time | Design purpose |
|---|---:|---|
| Arrive and inspect the cabinet | 1–2 min | Recognise the cabinet as a place with inspectable details. |
| Open the documentary photograph and collect the slip | 1–2 min | Encounter grounded archive material and a fictional object side by side. |
| Enter and orient in the Return Channel | 1 min | Understand that the internal space is part of the cabinet. |
| Inspect, listen or operate; optionally compare | 1–3 min | Discover internal rules and complete or skip The Three Marks. |
| Read the notebook and return | 1 min | Preserve the encounter and retrace the passage. |

These are playtest targets, not measured results. The two-room slice may currently play faster than five minutes for an experienced visitor. Do not add mandatory delays, repeated actions or artificial gates just to reach the target duration. Add depth only if unfamiliar-player testing shows a real need.

## 9. Accessibility, control and recovery principles

- Every hotspot remains a labelled button usable by pointer, touch and keyboard.
- Arrow keys / WASD move focus among hotspots; Enter activates the focused hotspot. Escape closes the record or utility panel and can return from the internal scene.
- A clear return control remains visible. Returning never requires completion of The Three Marks.
- The pipe's pulse pattern has a written equivalent. Ambient sound is an optional layer, not a progression requirement.
- Reduced motion must preserve the same scene information and hotspot positions.
- No clue depends on colour alone, audio alone, a timing window, random chance or pixel-perfect pointer placement.
- Waiting is an authored pause only; it never advances a hidden timer.
- If browser storage is unavailable, the visitor can still explore, with honest feedback that progress may not persist.
- Existing archive collection, receipts, credits, maintenance and browse state are separate from game state.

## 10. Data contract and integration notes

The scene IDs (`cabinet-forecourt` and `machine-interior`) identify machine display/content states. They do not identify separate browser pages. The renderer must mount inside the existing JIHANKI CRT/screen content area (or another explicitly approved cabinet surface), while the original cabinet shell remains visible. The canonical host is `index.html`; do not use `game.html` as a player-facing entry point. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`.

The current runtime loads a single composite world definition from `data/game/world.json`. Scenes, objects and quests are therefore authored together, with stable IDs and references between them. The runtime schema is in `data/game/schemas.json`; the engine implementation and validation contract are in `js/game/core.mjs`.

Do not split this definition into separate `data/game-world.json`, `data/game-objects.json` and `data/game-quests.json` without a coordinated loader/schema change. Creating parallel files now would leave the running page unaware of them.

The current engine exposes a finite interaction vocabulary and deterministic conditions. The Three Marks uses only supported actions and condition types: `object-collected`, `spot-inspected` and `flag-set`. No executable content or arbitrary JavaScript is used.

### Cross-role handoffs

- **Systems Engineer:** consider exposing `inspectText` separately in object inspection, or explicitly retire the unused field. Until then, keep all player-facing object clue text in `description`.
- **Web Developer:** the current two-scene hotspot renderer is sufficient for this content contract. Preserve the explicit source-record open behaviour, the always-available return action, and the written equivalent of the pipe pattern. Do not treat the notebook as a transaction receipt.
- **Sound Designer:** the return-pipe Listen action is a discovery condition, but actual playback is not. The text response carries the pulse pattern; keep playback optional and mute-safe.
- **QA Engineer:** verify The Three Marks with all combinations of collect, inspect and Listen actions; test the Listen action while muted or audio-blocked, use-before-collect at the optional slot, early compare, repeated compare and reload persistence.

## 11. Content acceptance checklist

- [x] Cabinet Forecourt is the starting scene.
- [x] The Return Channel is a connected internal machine space with two return paths.
- [x] The documentary archive entry is linked by stable ID and never duplicated.
- [x] The Carbon Slip is a fictional, persistent game object with an explicit use target.
- [x] The optional discovery has exactly three deterministic conditions and does not require audio playback.
- [x] Audio playback, wait and cooling-relay operation remain optional; the Listen button's text response is sufficient.
- [x] Completion yields a fictional reward and a fictional notebook entry.
- [x] Player-authored notes remain interpretive and local.
- [x] No source archive record or original media is modified.
- [x] No Satyam 1 trace is substituted for this experience.
- [ ] An unfamiliar-player session confirms discoverability and the 5–10-minute pacing target.

---

**Design handoff:** This document describes intended content and player experience. It does not certify runtime implementation, browser/device accessibility, sound playback or successful QA.
