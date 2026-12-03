# JIHANKI — Interaction Zone Map / Production Mapping Specification

**Primary visual source:** [JIHANKI / Interaction zone map](https://www.figma.com/design/k9bq2tn2YPsnmNl8I5cNc3/Untitled?node-id=2-2)  
**Secondary reference:** [JIHANKI / Game UI direction](https://www.figma.com/design/k9bq2tn2YPsnmNl8I5cNc3/Untitled?node-id=4-2) — brainstorming only  
**Branch:** `game-design`  
**Coordinate canvas:** 904 × 1656 machine-local coordinates  
**Production application:** Existing `index.html` and cabinet only

## 1. Reference hierarchy

The Interaction zone map is the authoritative physical mapping and layout reference.

The Game UI direction frame is a collection of gameplay ideas, UI states and possible placements. It is not a replacement for the machine layout, not a source of fictional sample memories, and not permission to move existing controls. Concepts such as inspect/confirm/dispense/collect/revisit may inspire future gameplay only when they fit the Interaction zone map and existing JIHANKI systems.

## 2. The two independent eight-part systems

These must never be conflated.

### A. Eight archive slots — primary navigation

The eight rectangular slots are the existing archive-category controls. They remain clickable and navigate the existing archive:

| Slot | Category | x | y | Width | Height |
| --- | --- | ---: | ---: | ---: | ---: |
| B1 | Video | 80 | 625 | 136 | 245 |
| B2 | Photo | 240 | 625 | 136 | 245 |
| B3 | UTAU | 400 | 625 | 136 | 245 |
| B4 | Documents | 560 | 625 | 136 | 245 |
| B5 | Music | 80 | 951 | 136 | 245 |
| B6 | Sound | 240 | 951 | 136 | 245 |
| B7 | Notes | 400 | 951 | 136 | 245 |
| B8 | Performance | 560 | 951 | 136 | 245 |

Each full slot is a native button. The paper ticket inside is a visual treatment of that same button, not a separate noninteractive preview layer. Ticket content must use true category names and live archive counts only; do not fabricate titles, dates, locations, prices, availability, or sample memories.

### B. Eight round physical buttons — game-mode controls

These are separate physical controls. They are not the archive selectors and do not replace or cover the rectangular slots. The game host may map these eight buttons to scene-specific actions while a game scene is active. Outside an active game scene, the game-action overlay stays hidden and disabled.

| Button | x | y | Width | Height |
| --- | ---: | ---: | ---: | ---: |
| 1 | 119 | 876 | 74 | 74 |
| 2 | 276 | 876 | 74 | 74 |
| 3 | 433 | 876 | 74 | 74 |
| 4 | 590 | 876 | 74 | 74 |
| 5 | 119 | 1211 | 74 | 74 |
| 6 | 276 | 1211 | 74 | 74 |
| 7 | 433 | 1211 | 74 | 74 |
| 8 | 590 | 1211 | 74 | 74 |

These positions retain the Figma enlarged touch area around the cabinet's physical round controls. Their labels/icons are supplied by the active game scene. Archive navigation remains on B1–B8.

## 3. CRT geometry

| Zone | Machine-local x | y | Width | Height | Role |
| --- | ---: | ---: | ---: | ---: | --- |
| Outer CRT | 194 | 160 | 510 | 380 | Glass/screen bounds |
| Safe content | 216 | 180 | 466 | 336 | Shared inner display |
| A1 | 216 | 180 | 466 | 44 | Credit, system and mode |
| A2 | 216 | 232 | 466 | 184 | Main archive/game content |
| A3 | 216 | 424 | 466 | 52 | Context actions and guidance |
| A4 | 216 | 484 | 466 | 32 | Captions, feedback and status |

The three 8px vertical gaps are part of the 336px content height. A2 is the primary scrollable region; A1, A3 and A4 remain stable. Current game scenes use this A1–A4 composition. Existing archive and home views remain inside the same measured CRT and must retain their current navigation.

## 4. Additional physical zones

| Zone | x | y | Width | Height | Production status |
| --- | ---: | ---: | ---: | ---: | --- |
| C1 / Coin insert | 781 | 769 | 58 | 62 | Existing coin action |
| Credit indicator | 785 | 740 | 48 | 27 | Existing live credits remain in CRT A1 |
| C2 / Refund | 781 | 844 | 58 | 60 | Hidden, disabled placeholder |
| D1 / Return lever | 774 | 917 | 76 | 71 | Visual-only; no input |
| D2 / Service lock | 781 | 1016 | 59 | 54 | Visual-only; no input |
| C3 / Archive access | 753 | 1233 | 109 | 75 | Hidden placeholder while HOME owns the overlapping live control |
| C4 / Collect memory | 184 | 1384 | 539 | 122 | Existing pickup action |
| C5 / Physical audio | 43 | 1446 | 89 | 101 | Hidden, disabled placeholder; shared audio/M shortcut remains authoritative |

The existing HOME hit target occupies essentially the same physical location as proposed C3 Archive. HOME remains functional until a separate, explicit control-ownership decision is made. There must never be overlapping active HOME and Archive targets.

## 5. Visual language

| Role | Colour |
| --- | --- |
| Terminal background | `#0B1811` |
| Header surface | `#14281B` |
| Primary information | `#A6EFC6` |
| Selected/next action | `#FFC47D` |
| Secondary text | `#C3CEC5` |
| Ticket paper | `#CECAB2` |
| Ticket ink | `#202C24` |

IBM Plex Mono is used for identifiers, metadata and terminal labels. Inter is used for ticket titles and supporting interface text. Existing Japanese and display faces remain available for the archive's other contexts.

## 6. Future game composition

The six moments in the Game UI direction frame—browse, inspect, confirm, dispense, collect and revisit—are reusable design ideas, not an implemented purchase model. They should compose inside the A1–A4 CRT frame and use the round physical controls only when a game mode calls for them.

The archive slots remain the archive's navigation system. A game mode may temporarily introduce its own CRT-specific controls and responses, but it must not repurpose the archive slots or present mock memory names/prices as real archive content.

## 7. Placeholder rules

Refund, Archive, physical audio, return lever, service lock and credit-indicator placeholders remain hidden, disabled, absent from pointer hit-testing and absent from keyboard focus until there is a real interaction model. They do not receive keyboard shortcuts now. Existing coin, HOME and pickup behaviours remain intact.

## 8. Acceptance checks

- Eight clickable archive slots exist at B1–B8 and route to their existing categories.
- Eight separate round game-action buttons exist at the mapped physical positions.
- Category buttons are not placed over the round physical buttons.
- The game-action bank is hidden outside active gameplay and never replaces the archive slots.
- CRT outer and A1–A4 geometry match the Interaction zone map.
- C1 and C4 keep existing behaviours; HOME remains active at its current physical location.
- Future controls are inert placeholders only.
- No sample memory titles, locations, dates or prices from the Game UI direction mockups are represented as canonical archive data.
- All functionality remains inside the existing JIHANKI application.
