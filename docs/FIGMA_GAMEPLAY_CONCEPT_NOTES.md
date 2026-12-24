# JIHANKI — Figma Gameplay Concept Notes

**Status:** Concept reference only. Not a production layout specification. Reconciled against the implemented game on 3 December 2026.  
**Production branch:** `game-design`

## Purpose

The Figma frames **JIHANKI / Interaction zone map** and **JIHANKI / Game UI direction** are retained only as exploratory references for possible gameplay interactions. Neither frame defines the current cabinet's screen geometry, slot dimensions, control positions, responsive scaling, typography, colours, or production component hierarchy.

- [Interaction zone map](https://www.figma.com/design/k9bq2tn2YPsnmNl8I5cNc3/Untitled?node-id=2-2) — a visual inventory of possible interaction areas, useful only for discussing gameplay affordances.
- [Game UI direction](https://www.figma.com/design/k9bq2tn2YPsnmNl8I5cNc3/Untitled?node-id=4-2) — an exploratory set of game states and interaction ideas, not a visual target to copy into the cabinet.

Do not copy coordinates, measurements, mock screen partitions, ticket artwork, colour tokens, sample labels, or placeholder controls from these frames into production CSS or HTML.

## What the current Figma boards contribute

The Interaction zone map (node 2:2) inventories proposed cabinet hit zones and possible control affordances. The Game UI direction board (node 4:2) explores several CRT states and a machine-integrated presentation. The current selection labelled “Live machine / selected memory 03” is part of that concept board, not a verified production screen.

Use these boards to discuss player intent, possible state transitions, and which information belongs on the CRT versus an expanded reading surface. They do not authorize a new cabinet geometry, a new control, or a dense grid of fixed CRT sub-panels. The production CRT is still the existing viewport; the existing machine-owned artifact window is the expanded surface. The repository exports under css/layout/interaction_zone_map/ and css/layout/game_ui_direction/ are isolated design references, not production includes or CSS sources. Keep them out of the runtime import path unless the owner explicitly approves a separately scoped asset or interaction.

The game already has a minimal implementation of the most useful interaction ideas: source browsing, evidence comparison, authored connection confirmation, source-linked Notebook preservation, and return to the previous machine context. Review and improve these existing interactions before designing additional ones.

Do not implement concept-board proposals for Refund, Archive access, a return lever, a service lock, a second audio toggle, extra coin/credit indicators, or alternative pickup/transaction behaviour. Do not import A1–A4 coordinates, B1–B8 slot cards, sample text, measurement overlays, or proposed colour coding.

## Gameplay ideas worth retaining

The concepts may be useful when designing what the player does inside the game:

- browse an archive trace;
- inspect a source record;
- compare evidence from multiple records;
- confirm or leave a relationship unresolved;
- preserve a source-linked discovery in the game Field Notebook;
- revisit the saved source endpoints and return to the previous cabinet context.

These are interaction ideas, not requirements for a new cabinet layout. Every game state must fit the existing application and its existing CRT without changing the cabinet's established geometry.

## Production interface is owned elsewhere

The live cabinet is governed by the original production files:

| Responsibility                                        | Production owner                                     |
| ----------------------------------------------------- | ---------------------------------------------------- |
| Physical machine artwork                              | `assets/jihanki_main.png`                            |
| Eight archive-category bay positions and appearance   | `css/machine-shell.css`                              |
| CRT frame, content scale and original screen geometry | `css/machine-screen.css` and `css/modular-style.css` |
| Eight independent round game-action hit areas         | `css/game-action-buttons.css`                        |
| Responsive scale of the 904 × 1656 cabinet canvas     | `js/machine-layout.js`                               |
| Existing controls and archive navigation markup       | `index.html`                                         |

The established archive controls are the eight dark rectangular bays labelled VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF. Each full bay is one category-navigation button. Their original plain treatment is intentional: no paper ticket insert, B1–B8 badge, barcode, extra card, pale fill, green border, or additional decorative state.

The eight round physical buttons are a separate control bank. They are available to the game host only while a game scene is active. They must never replace or overlap the eight rectangular archive-category buttons.

The original CRT is the main content surface. Do not shrink it to fit a Figma frame, split it into fixed A1–A4 dimensions, or reposition its content using concept-board coordinates. Game content should flow and scroll within the original CRT dimensions.

COIN, HOME and MEMORY / PICK UP retain their existing production behaviour and ownership. Do not add speculative Refund, Archive, physical-audio, lever, service-lock, or other placeholder controls from the concept frames.

## Review rule

Before accepting a visual change, compare it with the original cabinet at the same viewport dimensions. Preserve the original CRT scale, original black-bay appearance, negative space, and separation between the rectangular archive controls and round game controls. A Figma idea is discarded whenever it conflicts with the established cabinet or makes the interface busier without improving play.
