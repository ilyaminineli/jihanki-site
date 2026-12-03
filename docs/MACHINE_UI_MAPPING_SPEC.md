# JIHANKI — Figma Machine UI Mapping & CRT State Specification

**Source of truth:** [JIHANKI / Interaction zone map](https://www.figma.com/design/k9bq2tn2YPsnmNl8I5cNc3/Untitled?node-id=2-2) and [JIHANKI / Game UI direction](https://www.figma.com/design/k9bq2tn2YPsnmNl8I5cNc3/Untitled?node-id=4-2)  
**Branch:** `game-design`  
**Coordinate canvas:** 904 × 1656, existing JIHANKI cabinet artwork  
**Production surface:** existing `index.html`; no second application

## 1. Mapping principles

- The original 904 × 1656 machine coordinate system remains canonical.
- The physical cabinet artwork is not resized, redrawn, or replaced.
- The CRT bounds and its safe content area are separate measurements.
- The eight printed bays are passive previews. They do not receive pointer events.
- The eight numbered circular selectors are the category controls. Their hit areas are separate overlays aligned to the physical round buttons.
- In game mode, the same eight round buttons are remapped to the scene's game-action bank. The category selector overlay is hidden while the game-action overlay is active.
- Hit areas must remain at least 44 × 44 CSS px after the cabinet's responsive scale. Their transparent target can expand around the Figma centre without changing the artwork.
- No placeholder may intercept input, appear active, or imply a function that is not implemented.

## 2. CRT geometry

| Zone | Canvas x/y | Width × height | Responsibility |
| --- | ---: | ---: | --- |
| Physical screen | 194 / 160 | 510 × 380 | Outer CRT bounds |
| Safe content | 216 / 180 | 466 × 336 | Shared application surface |
| A1 | 216 / 180 | 466 × 44 | Credit/system/header |
| A2 | 216 / 232 | 466 × 184 | Main memory, game or archive content |
| A3 | 216 / 424 | 466 × 52 | Choose, confirm, back and context actions |
| A4 | 216 / 484 | 466 × 32 | Captions, feedback and status |

All game scenes use the same A1–A4 frame. A2 is the scrollable content zone; A1, A3 and A4 remain stable. The screen-content CSS is transformed by the existing CRT scale variables, so the measured 466 × 336 safe area is converted into the corresponding unscaled content dimensions rather than changing the cabinet's 904 × 1656 coordinate space.

## 3. Archive bays and selectors

### Read-only memory preview bays

| Bay | x | y | Width × height |
| --- | ---: | ---: | ---: |
| B1 | 80 | 625 | 136 × 245 |
| B2 | 240 | 625 | 136 × 245 |
| B3 | 400 | 625 | 136 × 245 |
| B4 | 560 | 625 | 136 × 245 |
| B5 | 80 | 951 | 136 × 245 |
| B6 | 240 | 951 | 136 × 245 |
| B7 | 400 | 951 | 136 × 245 |
| B8 | 560 | 951 | 136 × 245 |

Each bay contains a 112 × 150 visual ticket at a 12 px horizontal and 33 px vertical inset. The current preview copy identifies only the existing archive category; it must not fabricate sample memory titles, dates, locations, prices or counts. Empty categories must say **UNAVAILABLE / NO RECORDS** rather than relying on dimming alone.

### Selector hit areas

Each target is 74 × 74 at the 904 × 1656 design scale. Their top-left coordinates are:

| Selector | x | y | Centre |
| --- | ---: | ---: | ---: |
| 1 | 119 | 876 | 156 / 913 |
| 2 | 276 | 876 | 313 / 913 |
| 3 | 433 | 876 | 470 / 913 |
| 4 | 590 | 876 | 627 / 913 |
| 5 | 119 | 1211 | 156 / 1248 |
| 6 | 276 | 1211 | 313 / 1248 |
| 7 | 433 | 1211 | 470 / 1248 |
| 8 | 590 | 1211 | 627 / 1248 |

Keyboard 1–8 selects the matching category in archive mode and the corresponding action in active game mode. Selected selectors use an amber ring; unavailable selectors have an explicit status.

## 4. Physical control registry

| Zone | x / y | Width × height | Current implementation |
| --- | ---: | ---: | --- |
| C1 / coin insert | 781 / 769 | 58 × 62 | Existing coin action, remapped |
| Credit indicator | 785 / 740 | 48 × 27 | Visual-only information; current live credit display remains in A1 |
| C2 / refund credit | 781 / 844 | 58 × 60 | Hidden, disabled placeholder; no refund action added |
| D1 / return lever | 774 / 917 | 76 × 71 | Decorative visual placeholder only |
| D2 / service lock | 781 / 1016 | 59 × 54 | Decorative visual placeholder only |
| C3 / archive access | 753 / 1233 | 109 × 75 | Hidden, disabled future placeholder |
| C4 / collect memory | 184 / 1384 | 539 × 122 | Existing pickup action, remapped |
| C5 / audio toggle | 43 / 1446 | 89 × 101 | Hidden, disabled physical placeholder; shared audio and M shortcut remain the active path |

### C3 conflict: preserve HOME

The current working HOME control physically occupies the C3 region. It remains the live HOME action at its existing position; it is not silently renamed or repurposed as Archive. The Archive placeholder stays hidden and disabled until a later design decision relocates HOME or assigns Archive another reliable access point. There must never be two active hit targets stacked in this zone.

The existing shared audio module and its M shortcut remain authoritative. The C5 visual placeholder is not connected to a second mute implementation. Refund (R) and Archive (A) shortcuts remain unbound until those functions have an approved state model and real behaviour.

## 5. Visual language

| Role | Token |
| --- | --- |
| Cabinet / terminal background | `#0B1811` |
| Header surface | `#14281B` |
| Primary terminal phosphor | `#A6EFC6` |
| Action / selected / confirmation | `#FFC47D` |
| Secondary text | `#C3CEC5` |
| Visual-only annotations in the design study | `#94BFFF` |

- IBM Plex Mono is used for terminal labels, dates, identifiers, tags and controls.
- Inter is used for supporting UI copy and readable ticket text.
- Keep the project's existing Japanese and display typefaces available for archive-specific contexts.
- Ticket bays use an archival paper surface against the machine's dark green.
- Do not import the Figma export's `v4_*` absolute-positioned CSS as production UI. It is a static visual prototype; production layout uses the repository's existing machine canvas, tokens and component ownership.

## 6. CRT state grammar

The Figma Game UI direction defines six reusable presentation states:

1. **Attract / Browse** — category bays, selected memory preview, credit/system header.
2. **Inspect a Memory** — record title, location/date context, media or document preview, explicit provenance.
3. **Confirm** — clear selection, price/credit consequence and a back path before any charge. This visual state does not add a new purchase rule by itself.
4. **Dispense** — a distinct transaction-in-progress presentation; controls that could duplicate a transaction remain unavailable.
5. **Collect** — pickup is the single primary action; successful collection has an observable outcome.
6. **Revisit Archive** — preserve a route back to the memory and its source relationships.

A separate **Not Enough Credit** recovery state explains the shortfall and offers a clear return path. No new transaction code is implied by documenting these future states.

For the current archive-game slice, the same frame hosts the Cabinet Forecourt, Return Channel and Memory Weave. The scene-specific 1–8 controls are accessible and fully labelled; A3 explains their current use. A4 is the live feedback/caption strip.

## 7. Keyboard and accessibility

| Key | Status |
| --- | --- |
| 1–8 | Implemented: category selectors in archive mode; mapped round action in game mode |
| I | Implemented: activate the existing coin control |
| Enter | Native activation of the currently focused control; do not hijack text inputs or create an unconfirmed global action |
| Escape | Existing artifact close; in game mode return to the preceding cabinet scene or close from the Forecourt |
| M | Existing shared audio mute toggle |
| R / A | Reserved; no refund or separate Archive shortcut until those functions exist |

All selector controls are native buttons with visible focus, an accessible name, `aria-pressed`, and `aria-keyshortcuts`. Ticket previews are hidden from keyboard interaction and screen-reader control order. The game-action overlay is independently labelled and hidden outside game mode. Sound is never required to understand a clue.

## 8. Future-only placeholders

Refund, Archive, speaker button, return lever and service lock may exist as hidden/disabled markup for layout reservation and future mapping. Until implementation, placeholders must:
- remain `hidden`, `disabled`, and `aria-hidden`;
- have no event listener or keyboard shortcut;
- never overlap an active control except the explicitly documented C3/HOME visual reservation;
- never receive focus or pointer events.

## 9. Acceptance checks

- CRT outer bounds and A1–A4 safe areas match the 904 × 1656 source map.
- All eight preview bays are passive; all eight round selectors are active native buttons.
- Selector centres match the Figma measurements and remain at least 44 × 44 CSS px at supported responsive scales.
- Game mode hides category selectors and reuses the same eight measured round buttons for scene actions.
- C1 and C4 still perform their original coin and pickup behaviour.
- HOME remains functional; C3 Archive, C2 Refund and C5 physical audio are inert placeholders.
- All six CRT state directions can be built inside the same A1–A4 frame without a separate game shell.
- No fictional sample memories from the Figma prototype are presented as canonical archive records.
