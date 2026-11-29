# M74 — Visual Identity and Repository Refinement

**Status:** Core implementation completed on the redesign branch. The latest code commit passed GitHub Actions, including the interface regression checks. Physical desktop and mobile device review remains outstanding.

## Objective

Refine JIHANKI as a carefully authored physical memory archive. Reduce generic product-template conventions without changing the project's documentary character, archive data, Japanese vending-machine artwork or fixed Figma geometry.

This is a continuation of the existing site. Do not replace it with a new dashboard, portfolio or terminal template.

## Phase 1 — Visual identity

- Keep the interface monochrome. Photographs and source artwork retain their original colour.
- Give typefaces distinct roles: VT323 for selected machine readouts, DotGothic16 for compact Japanese machine labels, Zen Antique for Japanese editorial text, and separate readable faces for English interface and prose.
- Keep CRT treatment restrained. Do not apply scanlines, glow, blur or artificial texture to every panel.
- Keep the machine's geometry and hit areas tied to the 904 × 1656 artboard.
- Avoid repeated rounded cards, generic gradients, decorative labels and unnecessary borders.
- Let the source material determine its presentation.
- Keep the map's 47-prefecture vector, typed relation lines and precision markers; remove decorative grid glow, scanlines and pin shadows that compete with the geography.
- Preserve original colour in photo, video and album artwork viewers. Use monochrome treatment for interface controls, not for source media.
- Keep map labels and relationship lines legible through contrast and line style rather than phosphor glow or text halos.

## Phase 2 — Interface hierarchy

- Keep Search, Memory Map and Chronology as the main archive-discovery actions.
- Keep the visible sound control as a 34 × 34 square tumbler in the upper-right CRT status area, below the credit readout. The first screenshot review caught it covering Chronology when vertically centred; it is now fixed near the top edge. A scale-aware transparent hit area accounts for both the cabinet scale and the CRT's non-uniform 2.307479 × 2.436441 transform, preserving a 44 × 44 CSS-pixel target without enlarging the visible face. It must not overlap Search, Memory Map or Chronology, create another content row or compete with archive browsing.
- Keep My Collection and Sound Lab as secondary destinations.
- Remove Daily Rotation as a visitor feature. Retain all catalogue records, the chronology index and the separate creative idea in research.
- Reduce My Collection's primary navigation to Overview, Works, Objects and Shelves. Place Saved, Visit Trail and Care under More Views.
- Present collection and shelves as catalogue material rather than stacks of identical dashboard cards.

## Phase 3 — CSS and JavaScript cleanup

- Move the fixed cabinet and CRT shell rules into `css/machine-shell.css`.
- Separate chronology, Sound Lab, memory map and Collection styles into dedicated files.
- Remove superseded legacy `css/machine.css` and `css/screen.css`, which were not referenced by the active page and described the old 429 × 786 geometry.
- Remove the Daily Rotation renderer, state transition, script, audio profile and cached asset.
- Keep intentional map and responsive overrides in their owning stylesheet; repeated selectors are not automatically duplicates when they define different device or map states.
- Remove milestone labels from comments in the runtime modules touched by this refinement. Keep milestone history in roadmap documents.
- Do not blindly rewrite the archive runtime or flatten the memory map's tuned responsive rules.

## Phase 4 — Documentation

- Keep the root README focused on what JIHANKI is, how to visit it and how to run checks.
- Keep visual principles separate from architecture and machine geometry.
- Move photo intake registers, open identification prompts and retired concept notes into `documents/research/`. Retain the curated cross-collection identification register in `documents/notes/`.
- Preserve filename mappings, traveller confirmations and uncertainty. Moving working records is not permission to discard their provenance.
- Keep implementation prompts and internal research out of visitor-facing archive records.
- Preserve the original wording of first-person accounts.

## Phase 5 — Quality verification

Automated checks cover:
- JavaScript syntax.
- Media-manifest integrity.
- Archive record, relationship, local asset and Markdown-link integrity.
- Stylesheet references and service-worker cache coverage.
- Fixed cabinet/CRT geometry.
- Sound-control size, top-right position, non-overlap with primary actions and 44 CSS-pixel touch target.
- Sound Lab's compact mixer transport, responsive track controls and reduced-motion behaviour.
- Dynamic viewport and safe-area overlay bounds for mobile Safari.
- 44px touch targets for Memory Map zoom controls and Collection tabs.
- Collection hierarchy and retired Daily Rotation paths.
- Chronology presentation and source-photo/video colour treatment.
- Map styles contain no gradient or shadow decoration.

Manual checks still required:
- Desktop Chrome and Firefox.
- iOS Safari and Android Chrome.
- Keyboard-only navigation and focus visibility.
- Sound toggle behaviour and hit area at actual phone scale.
- Overlay scroll bounds, viewport zoom and map panning.
- Sound playback, offline reload, media loading and performance.

Do not mark physical-device or browser validation complete until those checks have been run on the actual devices.

## Acceptance

- The machine artwork and all supplied Figma coordinates remain unchanged.
- The sound tumbler is square, small and outside navigation flow.
- Archive discovery is visually primary; secondary tools do not compete with it.
- Stylesheet responsibilities are explicit and mirrored in the service-worker cache.
- Research documents are separated from editorial archive notes without losing provenance.
- The interface and archive pass automated regression checks.
- Manual desktop/mobile review is recorded separately from CI.
