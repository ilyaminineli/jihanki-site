# Mobile-First CRT Game UI — Minimal Redesign Proposal

**Status:** Proposal for owner and Game Designer review; not implemented  
**Scope:** Player-facing game-mode presentation inside the existing JIHANKI cabinet  
**Basis:** Owner screenshots supplied on 3 December 2026; current `game-design` implementation; `JIHANKI_GAMEPLAY_DIRECTION.md`; `ARCHIVE_DRIVEN_GAMEPLAY_VISION.md`

## 1. Recommendation

Keep the cabinet, its material character, its controls, the three existing scenes, the current archive relationships and the existing machine-owned reading window.

Redesign only the _information architecture of the game CRT_. Stop treating the CRT as a miniature game HUD. Treat it as a small, readable machine instrument: one place, one meaningful state, one clear instruction, and a short set of understandable actions.

The cabinet already supplies atmosphere. The CRT does not need to reproduce that atmosphere with layers of tiny labels, pseudo-spatial hotspots and multiple status lines. Its job is to make the next interaction obvious.

This is a presentation redesign, not a proposal for a new game, a new shell or an expanded quest system.

## 2. What the screenshots reveal

The difficulty is structural, not just a font-size issue:

- The cabinet artboard is scaled down to fit a phone. Tiny source-artboard typography is reduced again, leaving the CRT's explanatory text, status and action labels difficult to read at normal viewing size.
- The CRT shows several competing information layers at once: scene header, quest summary, Pocket/Notebook counts, truth layer, scene title, collapsed orientation, hotspot diagram, mechanism/connection state, control instructions and a footer. The visitor has to decide which line matters before they can decide what to do.
- The stage uses small hotspot rectangles and labels that resemble interface decoration at this scale. They do not read like a clear model of the mechanism.
- The round controls are mostly pictograms. Their actual names are in accessible labels and tooltips, not in the player's persistent visual field.
- Control meaning changes between scenes. In the current host, Memory Weave assigns source-opening actions to controls 1–5, connection actions to 6–7 and RETURN to 8. This is not the stable verb grammar proposed in the approved gameplay direction. A visitor cannot safely learn a control once and reuse that knowledge.
- The main cabinet and archive selectors remain visually strong, but the game instructions are competing inside the smallest region of the machine.

Increasing every font or adding more helper text would make the CRT denser. The solution is to show less at once, in a much clearer order.

## 3. Design principle: one readable operating card

Every game scene should answer these questions in this order:

1. **Where am I?** One short scene/location label, with the truth layer clearly marked when relevant.
2. **What am I looking at?** One prominent scene or investigation title.
3. **Why does it matter?** One plain-language sentence, visible by default rather than hidden in a collapsed orientation panel.
4. **What can I do next?** One primary action with its physical control clearly named; at most two secondary actions shown at the same time.
5. **What changed?** One concise status response after the action.

The player should not need to read a HUD, decode an icon set, inspect several tiny hotspots and search a footer to discover the intended next step.

## 4. Proposed CRT hierarchy

The default scene should have only five visual regions:

| Region               | Content                                                                | Rule                                                               |
| -------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Identity             | Scene name + DOCUMENTARY / INTERPRETIVE / FICTION label                | One compact line; no duplicate quest counters                      |
| Heading              | One large title                                                        | The most legible text in the CRT                                   |
| Orientation          | One visible sentence                                                   | No hidden `READ ORIENTATION` disclosure for essential instructions |
| Evidence / mechanism | One simple, large visual or a short structured evidence list           | Show only information needed for the current decision              |
| Action + response    | One primary action, up to two secondary actions, and one feedback line | Make the next action unmistakable                                  |

Remove duplicated or decorative status from the default view. Pocket count, Notebook count, save scope and persistence details belong in their respective panels unless they are directly relevant to the current decision. The machine's archive credit counter should not visually compete with the game's scene identity.

### Example only — Return Channel

```text
RETURN CHANNEL                         FICTION

THREE MARKS

The paper slip, relay and pipe pattern must agree.

SLIP       NOT SEATED
RELAY      OFF
PIPE       PATTERN READ

NEXT ACTION
SEAT THE PAPER SLIP
[physical control name / matching touch action]

INSPECT · LISTEN · STATUS
[one clear response after an action]
```

This is a hierarchy example, not replacement narrative or a change to the current puzzle conditions. The actual state labels must be derived from the engine snapshot and existing authored world data.

### Example only — Memory Weave

```text
MEMORY WEAVE                     DOCUMENTARY

TWO VIEWS

These photographs share a named tunnel and visit.

SOURCE 01    OPEN CANONICAL RECORD
SOURCE 02    OPEN CANONICAL RECORD

NEXT
COMPARE THE TWO VIEWS

DOCUMENTARY CONNECTION
The stated limit remains visible.
```

Show one relationship at a time. Do not ask a phone-sized CRT to display a tiny graph, several unrelated records and all connection states simultaneously. Canonical records still open in the existing archive viewer; their full text and source provenance stay there.

## 5. Controls: clarity before cleverness

The physical round-button positions and the eight archive selectors should remain unchanged. COIN, HOME and MEMORY / PICK UP keep their machine-owned meanings.

Before the visual redesign is implemented, reconcile the current scene-specific button mapping with the stable verb table already described in `JIHANKI_GAMEPLAY_DIRECTION.md`. A physical position should not silently become a completely different kind of action in a new scene. If a scene needs an exception, name it explicitly and show it in the CRT.

For the display:

- Give the primary action a visible control number/name, its target and a short expected result.
- Show only controls that have a meaningful action in the current state; do not present eight equally prominent choices by default.
- Keep POCKET and NOTEBOOK as predictable utility destinations, not puzzle actions disguised as icons.
- Where a touch action is presented in the CRT, it must invoke the same existing handler as its physical control. It is an alternate input route, not a new mechanic.
- Do not print tiny words onto the cabinet artwork or turn the physical panel into a dense keypad.

The current mapping discrepancy needs a Game Designer decision before the control presentation is frozen. This proposal does not remap the engine actions.

## 6. Evidence should be legible, not spatially busy

The present hotspot-stage metaphor is trying to make a small diagram behave like a point-and-click game scene. At phone scale, the useful part is the _relationship between pieces of evidence_, not the number of hotspot rectangles.

Use a single semantic visual per scene:

- **Three Marks:** a clear three-part strip or simple mechanism sequence. Each part has a readable word and state, not microtext floating over a miniature machine drawing. The current authored conditions, object use, reversibility and written/visual clue remain unchanged.
- **Memory Weave:** a compact source-to-relationship view. Show the two or three required canonical endpoints as readable rows, then the relationship being considered and its documentary/interpretive boundary. Do not imply that an interpretive relationship is a proven historical fact.
- **Cabinet Forecourt:** one clear invitation and one primary route into the trace. Avoid displaying every possible interaction as if all were equally important.

Do not add 3D navigation, more rooms, more lore or new collectibles to solve a display problem.

## 7. Typography, contrast and touch

Typography must be judged **after the cabinet artboard transform**, in the actual mobile viewport. A 9px source-artboard label is not a 9px label once the whole cabinet has been scaled down.

Design targets for the visible mobile result:

- Essential explanatory copy: approximately 14px or larger.
- Scene title: approximately 20px or larger.
- Action labels and state values: approximately 12px or larger.
- Interactive touch targets: aim for at least 44 × 44 CSS pixels after scaling, with adequate separation.
- High-contrast text and borders; state must never be conveyed by colour or sound alone.
- No horizontally clipped labels, overlapping counters or essential text hidden in disclosure elements.
- No requirement to zoom the page to read the game.

These are post-scale targets to validate on real phones, not source CSS values to paste into the current fixed artboard. To reach them, reduce the amount of content and allow the active text/controls to use the available CRT space.

## 8. Keep the CRT and artifact window complementary

**CRT:** scene identity, truth layer, one-sentence orientation, essential current state, next action and immediate feedback.

**Existing artifact window:** canonical archive articles, full object inspection, complete Notebook history, extended evidence comparison and save/recovery tools.

Do not add another modal, nested window, game-only page, toolbar or full-screen replacement. Keep the source-first principle: an archive source opens in the canonical archive viewer, and return restores the same game context.

## 9. Implementation boundary

A first implementation pass should change presentation only:

- Rework the game scene renderer in `js/game/cabinet-host.mjs`.
- Replace the dense miniature HUD styling in `css/crt-game.css`.
- Revisit the visual affordance of existing round-button overlays in `css/game-action-buttons.css`, without changing their positions or machine ownership.
- Reuse the current game snapshot, actions, archive records, truth labels and save data.
- Do not change world data, quest conditions, archive provenance, engine/save schema, receipts, credits, collection or machine transactions as part of this UI pass.

Work one scene at a time. Compare the same cabinet at the same phone viewport before/after, then check the long-form artifact window separately. Only make the redesigned presentation the default after the owner can read it comfortably and explain the next action without coaching.

## 10. Acceptance test

A first-time visitor looking at the game on a phone, at normal zoom, should be able to answer within a few seconds:

- Where am I?
- Is this documentary, interpretive or fictional?
- What is the current state?
- What is the next useful action, and which control performs it?

They should be able to operate the game without guessing what an icon means, without reading tiny text, without relying on sound and without losing their place when opening or closing a source.

The existing automated checks remain necessary, but acceptance also requires an uncoached human test on an actual phone. Automated accessibility scans are not a substitute for that evaluation.

## 11. Relationship to existing direction

This proposal is additive. It does not replace the owner-approved gameplay direction, its current puzzle, stable-control preference, three-scene scope or acceptance gates. The specific control mapping must be reconciled by the Game Designer before implementation. No change to the game mechanics is authorized by this proposal alone.
