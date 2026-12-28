# M16 — Integrated archive-first immersive-sim acceptance

**Status:** Current integrated implementation passes exact-head automated QA and desktop/mobile Chromium. M16-A09 unfamiliar-visitor, physical-device, real assistive-technology, audible-output and owner acceptance evidence remains pending. These are not code-sequencing stops; M17 is acceptance-pending, not a blocker to independent implementation. Scope stays frozen to the existing source cluster and implemented systems.  
**Branch:** `game-design` only.  
**Parent milestone:** M15 deterministic machine and environmental systems.  
**Related:** [Development milestones](../project/DEVELOPMENT_MILESTONES.md), [Machine-State Ownership and Transition Matrix](MACHINE_STATE_OWNERSHIP_TRANSITION_MATRIX.md).


## Latest exact-head automated revalidation — 29 December 2026

**Runtime candidate:** [`9fe6ee183169e336da8835227603a387f27ecd79`](https://github.com/ilyaminineli/jihanki-site/commit/9fe6ee183169e336da8835227603a387f27ecd79), branch `game-design`.

- Archive/Browser [run #52407380336](https://github.com/ilyaminineli/jihanki-site/actions/runs/52407380336): archive/reference integrity passed; desktop/mobile Chromium QA passed across five viewport scenarios. The report contains **zero errors and zero warnings**.
- The browser route verifies the local authoring preview and its close/restore lifecycle, HOME exit from an archive category while the game host retains its session, and Memory Weave's two independent source-backed relationships.
- Memory Weave checks preserve canonical source IDs and titles, including titles containing slashes; claims and limitations remain hidden until the corresponding relationship's full source set is opened. Each relationship reaches readiness independently.
- QA baseline [run #52406140139](https://github.com/ilyaminineli/jihanki-site/actions/runs/52406140139): **377/377** regression tests passed on the same runtime candidate before the final browser-test-only title parser adjustment.

This is automated browser and regression evidence only. It does not close M16-A09, physical-device, real assistive-technology, audible-output or owner acceptance.

## Owner-directed sequencing update — 27 December 2026

The project owner removed the remaining M11–M16 acceptance gates as hard stops for implementation. The intended milestone order remains, but implementation may continue without waiting for unfamiliar-visitor sessions, physical-device testing, real assistive-technology sessions, audible-output auditions or owner visual acceptance. These remain explicit acceptance/release evidence; none is represented as passed by this sequencing decision.

Exact branch head [`1e8f0de`](https://github.com/ilyaminineli/jihanki-site/commit/1e8f0de53b09da86fc68c9c9e26496d43f9797b2) passed QA baseline [#1415](https://github.com/ilyaminineli/jihanki-site/actions/runs/52118338749), **381/381** regression tests, and Archive/Browser [#3397](https://github.com/ilyaminineli/jihanki-site/actions/runs/52118338765): archive/reference integrity passed and desktop/mobile Chromium passed **14/14** checks across two viewports with zero failed checks.

M16 remains an implemented, in-progress slice with A09 and external acceptance evidence pending. M17 remains **ACCEPTANCE PENDING** and is not an implementation gate. No new content, relationship, room, quest, record, save namespace, machine subsystem or audio owner is authorized by this change.

## Latest exact-head automated revalidation — 19 December 2026

**Exact tested branch HEAD:** [`3aab51b262073608fbea651a6f1096caa92f5db1`](https://github.com/ilyaminineli/jihanki-site/commit/3aab51b262073608fbea651a6f1096caa92f5db1), branch `game-design`. The runtime audio correction is in [`70ba9f96d4eac872eda861ae4108fa274f52d270`](https://github.com/ilyaminineli/jihanki-site/commit/70ba9f96d4eac872eda861ae4108fa274f52d270); the exact-head successor narrows one source assertion to the Sound Lab entry function and does not change runtime behavior.

- QA baseline [run #1283](https://github.com/ilyaminineli/jihanki-site/actions/runs/50417443766): **337/337** full regression tests passed.
- Archive/Browser workflow [run #3254](https://github.com/ilyaminineli/jihanki-site/actions/runs/50417443756): **72/72** production game tests, **10/10** focused validation tests, and **337/337** full regression tests passed.
- Archive/reference integrity passed for **384 runtime archive records**, relationships, local paths, exact media-manifest coverage, Markdown relative links/anchors, HTML IDs and script references. The generated offline shell, document indexes/reader contract, interface hierarchy and **365-asset** media manifest passed.
- Desktop/mobile Chromium passed **14/14** checks across two configured game viewports, with zero failed checks, zero reported errors/warnings, zero page errors and zero failed local requests. The browser journey now verifies that MUSIC player entry suppresses ambient audio before track playback, Acoustic Field entry suppresses the JIHANKI loop, and closing the panel restores the requested ambient profile. Artifact: [jihanki-browser-qa-3254](https://github.com/ilyaminineli/jihanki-site/actions/runs/50417443756/artifacts/17279063817).

This revalidates the automated source-backed portions of the existing slice on the exact branch head. It does **not** close M16-A09, establish first-time visitor comprehension, certify physical ergonomics, screen-reader support or audible playback, or constitute owner acceptance. M16 remains **IN PROGRESS**; M17 remains **BLOCKED BY M16**. No new content, mechanic, UI surface, save schema, archive relationship or runtime subsystem was introduced.

---

## Latest exact-head automated revalidation — 20 December 2026

**Exact tested branch HEAD:** [`7ea4e19dfd0baf168f59f34e2d009020fcd8367f`](https://github.com/ilyaminineli/jihanki-site/commit/7ea4e19dfd0baf168f59f34e2d009020fcd8367f), branch `game-design`.

- QA baseline [run #50418342102](https://github.com/ilyaminineli/jihanki-site/actions/runs/50418342102): completed successfully.
- Archive/Browser workflow [run #50418342015](https://github.com/ilyaminineli/jihanki-site/actions/runs/50418342015): both **Archive and reference integrity** and **Desktop and mobile Chromium QA** jobs completed successfully.
- Archive job step record confirms successful JavaScript syntax, sitemap, SEO, M17.1 navigation ownership, M44 transaction/maintenance/public-machine API checks, generated offline-shell regeneration/validation, Cabinet Yard world/experience/production tests, modular document indexes/reader contract, complete regression suite, interface geometry, archive/relationship/local assets and media manifest.
- Browser job confirms the desktop/mobile Chromium QA and screenshot/accessibility report artifact upload completed successfully.
- This workflow metadata does not expose the numeric test totals or browser viewport/check counts in the retrieved job summaries; those are not restated here.

This is a newer exact-head automated revalidation than the 19 December candidate above. It does **not** close M16-A09, establish first-time visitor comprehension, certify physical ergonomics, screen-reader support or audible playback, or constitute owner acceptance. M16 remains **IN PROGRESS**; M17 remains **BLOCKED BY M16**. No new content, mechanic, UI surface, save schema, archive relationship or runtime subsystem was introduced.

---

## 1. Scope lock

M16 is an integration and acceptance milestone, not a content-expansion milestone.

Until the current slice passes its evidence gates, do not add rooms, scenes, objects, collectibles, quests, machine subsystems, lore, UI surfaces or a new application shell. Do not create duplicate archive records to support game progression. Fix only defects in the current route, existing mechanics, source relationships, feedback, recovery or accessibility.

The existing JIHANKI cabinet remains the only player-facing application. The game remains in the original CRT and uses the current machine-owned artifact window for expanded reading.

## 2. Existing slice under test

The acceptance target is the implemented archive/machine relationship, not a proposed larger world:

- The Chronicle route currently reaches canonical `photo-251`, exposes its contextual date affordance, opens the focused Atlas Chronicle and returns to the exact source record.
- The existing cabinet Yard and Return Channel scenes are tested as a connected machine space.
- Three Marks is tested through reversible failure, mechanism-state feedback and the existing successful three-pulse/rest alignment.
- Memory Weave remains the existing five-source cluster with its two evidence-qualified connections; this milestone verifies source grounding and route comprehension rather than adding more relationships.
- The Field Notebook records visitor impressions as interpretive, game-local data, separate from canonical archive truth.
- Contextual return paths preserve the calling record/scene and do not silently reset progression.
- Save, mute, silence, reduced motion and ordinary archive browsing remain valid independent paths.

## 3. Acceptance gates

| ID      | Evidence required              | Pass condition                                                                                                                                                                                                                                                                                          |
| ------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M16-A01 | Source/relationship audit      | Every source is a canonical archive ID; date, place and relationship claims match reviewed evidence; inference and fiction remain labelled.                                                                                                                                                             |
| M16-A02 | Route diversity                | Existing Chronicle, category/search, relationship and geographic/chronological routes can reach meaningful source understanding without forcing the game quest.                                                                                                                                         |
| M16-A03 | Standalone record encounter    | A visitor can open and understand an individual archive record without solving Three Marks or completing Memory Weave.                                                                                                                                                                                  |
| M16-A04 | Three Marks                    | A wrong alignment gives legible, reversible feedback; the correct existing alignment changes the mechanism deterministically; reload preserves accepted progress.                                                                                                                                       |
| M16-A05 | Memory Weave                   | The five canonical source shortcuts remain independently usable; the two relationship-led encounters show their exact endpoint sets, claim and limitation, preserve independently through explicit COMPARE and never auto-confirm from browsing. Uncoached comprehension remains a separate human gate. |
| M16-A06 | Notebook and provenance        | Visitor impressions remain visibly interpretive and game-local, retain only their actual source IDs and never alter canonical archive text.                                                                                                                                                             |
| M16-A07 | Contextual return and recovery | Record → Atlas/Chronicle/game context → exact prior record/scene returns work; HOME, Escape, dialog close and reload have distinct, predictable effects.                                                                                                                                                |
| M16-A08 | Sensory and access paths       | The slice remains usable when muted or silent, with reduced motion, keyboard and touch; no clue requires sound or hover.                                                                                                                                                                                |
| M16-A09 | Uncoached integrated playtest  | A first-time visitor can find a source, understand its relationship to the machine, make or reject an interpretation, and return to the same context without step-by-step coaching.                                                                                                                     |

### A01 — current source reconciliation checkpoint

The automated source contract now resolves all five Memory Weave IDs against the canonical archive collections and both authored connections against that five-record set. The tunnel relationship is explicitly cross-date: `photo-206` is the illuminated interior captured on 25 July 2026 at 19:41; `photo-251` is the named portal captured on 3 August 2026 at 20:15. Both records identify Uno-Misaki Tunnel. They are not two photographs from the same 25 July visit.

The field-work connection keeps the diary's 25 July date, while `sound-12` and `tunnel` remain year-precision records (`2026`) rather than receiving invented capture/production timestamps. The relationship's own wording also preserves the limitation that the bicycle bell is not proven audible in the finished video.

| A01 automated subcheck                                                         | Result                                 |
| ------------------------------------------------------------------------------ | -------------------------------------- |
| Five scene source IDs resolve to canonical archive records                     | PASS — regression test                 |
| Both authored connection endpoints resolve within the same five-source cluster | PASS — regression test                 |
| 25 July interior / 3 August portal dates agree across archive and graph        | PASS — regression test                 |
| Field sound and audiovisual work retain year-only date precision               | PASS — regression test                 |
| Human interpretation of source relationships and uncertainty                   | OPEN — uncoached review still required |

### A02 — alternate archive routes (automated source-backed check)

The canonical portal record is now exercised through the repository's real archive collections and the existing route projections, without loading the game engine:

- PHOTO category still contains `photo-251`.
- Search for Uno-Misaki Tunnel returns both dated photographs.
- Atlas / Constellations exposes the curated cross-date link from the portal to the interior.
- Atlas / Territory resolves the named place and indexes the same canonical records.
- Atlas / Chronicle exposes both exact catalogue capture dates at minute precision.

The check demonstrates independent route availability at the rendering/API layer; it does not establish that an unfamiliar visitor discovers or understands all routes without coaching.

| A02 automated subcheck                                             | Result                             |
| ------------------------------------------------------------------ | ---------------------------------- |
| PHOTO category and search return canonical portal/interior records | PASS — real-data integration test  |
| Constellations exposes the source-backed cross-date relationship   | PASS — real-data integration test  |
| Territory exposes the shared named-place record index              | PASS — real-data integration test  |
| Chronicle retains both minute-precision dates                      | PASS — real-data integration test  |
| Uncoached visitor route choice and comprehension                   | OPEN — participant review required |

### A03 — standalone record encounter (automated source-backed check)

The real desktop/mobile Chromium route now opens canonical `photo-251` directly from the ordinary PHOTO category, before invoking the Return Trace action or entering game mode. The browser check validates the displayed title, exact catalogue date, loaded source image, archive caption, named location and related `photo-206` source link. It closes the machine-owned artifact window and verifies that focus returns to the same PHOTO list item while the cabinet remains outside game mode.

| A03 automated subcheck                                                | Result                                       |
| --------------------------------------------------------------------- | -------------------------------------------- |
| Canonical portal opens directly from PHOTO without a game/quest state | PASS — desktop/mobile browser QA             |
| Title, date, loaded image and factual caption are present             | PASS — desktop/mobile browser QA             |
| Uno-Misaki place index and related interior source are visible        | PASS — desktop/mobile browser QA             |
| Reader close returns focus to the exact PHOTO list item               | PASS — desktop/mobile browser QA             |
| Visitor understanding of the record and its uncertainty               | OPEN — uncoached participant review required |

### A04 — Three Marks reversible failure and reload recovery (automated source-backed check)

The existing desktop/mobile browser route now asserts the full transition against the real cabinet and save envelope:

1. With the relay powered and the Carbon Slip seated, the initial `STEADY` hypothesis produces explicit blurred-band / misaligned feedback. The quest remains `ready`, the three-pulse flag remains false, and no rubbing reward is granted.
2. The existing Context cycle control changes the hypothesis to `THREE / REST`; comparison then completes the quest, leaves the relay and cycle flags true, and grants the existing `obj-return-rubbing` reward.
3. The test exits through HOME, reloads the application, re-enters through the canonical PHOTO / Return Trace path, and verifies the completed quest, both mechanism flags and reward remain in the game save.

The engine unit tests additionally cover incomplete, misaligned and successful states, toggling the cycle back and forth, import of steady/cycle saves, all four deterministic mechanism states and transition logging.

| A04 automated subcheck                                                            | Result                                           |
| --------------------------------------------------------------------------------- | ------------------------------------------------ |
| Wrong STEADY alignment is legible, reversible and grants no reward                | PASS — desktop/mobile browser QA and engine test |
| Correct THREE / REST alignment completes the quest and grants the existing reward | PASS — desktop/mobile browser QA and engine test |
| Mechanism inputs and completion survive HOME and full reload                      | PASS — desktop/mobile browser QA                 |
| All four mechanism states are deterministic                                       | PASS — engine test                               |
| Visitor comprehension of the clue and reversible failure                          | OPEN — uncoached participant review required     |

**Verified automated candidate:** `52e273509091dc5ae287822436014d2ff411d776` — GitHub Actions archive validation run [#2886](https://github.com/ilyaminineli/jihanki-site/actions/runs/48394113768). Results: 281/281 regression tests, 71/71 production game tests, 4/4 focused game validation tests, archive/reference integrity passed, generated offline shell validated (87 dependencies), media manifest current (365 assets), and desktop/mobile Chromium passed both viewports with zero browser errors or warnings. The Playwright run includes the rejected STEADY → accepted THREE / REST → HOME → full reload → PHOTO / Return Trace path and confirms quest status, both mechanism flags and both persistent game objects after re-entry. Artifact: [browser QA screenshots and accessibility reports](https://github.com/ilyaminineli/jihanki-site/actions/runs/48394113768/artifacts/16328979064).

The browser script contains two distinct reload scenarios: the earlier Memory Weave source/connection return is A05; the later Return Channel completion/recovery sequence is A04. Their assertions must remain separate because Three Marks has not yet been completed during the first scenario.

### A05 — Memory Weave evidence paths and Notebook provenance (automated source-backed check)

Memory Weave now presents the two existing source-qualified relationships as independent encounters rather than a five-record work queue. All five source shortcuts remain in the same CRT and can be opened in any order. The relationship rows expose each authored claim, canonical endpoint titles, and limitation:

- **Two views of one passage** — documentary; endpoints `photo-251` and `photo-206`. Claim: the same named tunnel was photographed on two dates. Limitation: the sources do not establish a continuous passage, capture order or route through the tunnel.
- **A visit becomes a work** — interpretive; endpoints `daily-2026-07-25`, `sound-12` and `tunnel`. Claim: a dated visit, its bicycle-bell recording and the audiovisual work form one field-memory thread. Limitation: the finished work is not proven to contain an audible bicycle-bell passage.

Each row reports its own state: `AVAILABLE TO EXPLORE`, `READY TO PRESERVE` when every endpoint in that relationship has been opened, and `PRESERVED IN NOTEBOOK` after the visitor explicitly uses COMPARE. The two-photo relation does not require the diary, recording or work; the field-to-work relation does not require either tunnel photograph. Opening all five sources does not confirm either relation or create Notebook entries by itself.

The engine integration test executes two valid source-reading orders:

- **Visual-first:** portal `photo-251` → illuminated interior `photo-206` → explicitly preserve the two-view relationship; then read diary `daily-2026-07-25`, sound `sound-12` and work `tunnel` → explicitly preserve the field-to-work relationship.
- **Field-work-first:** diary → sound → work → explicitly preserve the field-to-work relationship; then read illuminated interior → portal → explicitly preserve the two-view relationship.

In both routes, premature preservation is rejected until that connection's own complete endpoint set has been viewed. The existing engine remains the authority for review, confirmation and Notebook creation; it retains the same five canonical viewed IDs, two confirmed connection IDs, truth layers, caveats, idempotency and exact endpoint provenance across save/reload. No save migration or new state owner was added.

The desktop/mobile browser scenario now starts with the field diary through its physical B3 source bay, follows to the sound recording and work, and explicitly preserves the field-to-work relation first. It then opens the portal photograph (including the existing Atlas/Place affordance and exact source return), follows to the illuminated interior and preserves the documentary relation second. This checks that the round-control resolver selects COMPARE from the focused source rather than connection declaration order. The browser also verifies both relationship cards, canonical source titles, claims and limitations, independent readiness, exactly two Notebook connection-discovery entries, documentary/interpretive layers and source IDs, caveats, responsive layout, axe checks, Notebook Context return and persistence after reload.

| A05 automated subcheck                                                                                            | Result                                               |
| ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| All five IDs are canonical and limited to this existing source cluster                                            | PASS — source-integrity regression                   |
| Both links require their own complete endpoint evidence                                                           | PASS — engine integration regression                 |
| Visual-first and field-work-first source orders reach the same two relationships                                  | PASS — alternate-order engine integration regression |
| Notebook retains exactly two connection entries with correct truth layers and source IDs                          | PASS — desktop/mobile browser QA                     |
| Notebook entries survive HOME/reload/re-entry and remain accessible                                               | PASS — desktop/mobile browser QA                     |
| Visitor comprehension, source choice and ability to explain each relationship's claim/limitation without coaching | OPEN — uncoached participant review required         |

### A06 — visitor Field Impressions and Notebook provenance (automated UI acceptance)

The existing engine test already checks that visitor impressions are bounded, trimmed, interpretive, source-free by default, saved only in the game namespace and kept separate from Collection, receipts and machine state. A new desktop/mobile Chromium path now exercises the actual Notebook composer after the Memory Weave return:

1. It checks that the textarea is labelled **FIELD IMPRESSION**, with storage status and explanatory help in its accessible description.
2. It submits a visitor note containing literal markup characters, then checks that the text is escaped as text rather than inserted as HTML.
3. It verifies one `visitor-impression` entry, `truthLayer: interpretive`, and an empty `sourceRecordIds` array. The entry is not copied into other local-storage keys.
4. It compares the two canonical tunnel records, Collection, receipts and machine storage before and after submission; none may change.
5. It exits via HOME, reloads the page, re-enters through PHOTO / FOLLOW RETURN TRACE, and checks the same note appears in Notebook exactly once with the same interpretive provenance.

| A06 automated subcheck                                                              | Result                                       |
| ----------------------------------------------------------------------------------- | -------------------------------------------- |
| Engine enforces bounded interpretive notes and saves in game namespace              | PASS — `tests/game-engine-core.test.mjs`     |
| Textarea has a meaningful accessible name and describes save status/help            | PASS — desktop/mobile Chromium               |
| Visitor note renders as escaped text, not markup                                    | PASS — desktop/mobile Chromium               |
| Source-free field note remains interpretive and is stored only in game save         | PASS — desktop/mobile Chromium               |
| Canonical archive, Collection, receipts and machine state remain unchanged          | PASS — desktop/mobile Chromium               |
| Field Impression survives HOME, full reload and contextual re-entry                 | PASS — desktop/mobile Chromium               |
| Visitor understands the difference between personal impression and archive evidence | OPEN — uncoached participant review required |

### A07 — contextual return and recovery (automated source-backed check)

The existing browser and host integration suites exercise the live return contracts without introducing another navigation owner:

- The standalone `photo-251` record opens from ordinary PHOTO before game entry; closing it returns to the same PHOTO item and restores focus.
- Memory Weave sources opened from the CRT return to the same scene; recent and history Notebook sources use the canonical archive reader and return to the same Notebook/history context and opener.
- Pocket details and machine-owned artifact dialogs close without leaving the underlying panel. Escape closes the dialog first, then unwinds one CRT level, and the scene-root Escape is a guarded machine exit.
- Physical HOME returns to the ordinary cabinet and hides/disables the game action bank. Three Marks and Memory Weave state are verified after full reload and contextual PHOTO re-entry. Save import rejects unknown canonical source IDs and invalid Notebook provenance without replacing the current save.

| A07 automated subcheck                                                                           | Result                                                   |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Standalone record, Notebook source, dialog and nested-panel returns preserve exact context/focus | PASS — desktop/mobile browser and host integration tests |
| HOME/reload/re-entry preserves Memory Weave and Three Marks progress                             | PASS — desktop/mobile browser and engine save tests      |
| Invalid archive or Notebook provenance is rejected without replacing current state               | PASS — engine save/integration tests                     |
| Visitor predicts return behavior and recovers without coaching                                   | OPEN — uncoached participant review required             |

### A08 — sensory and access paths (automated checkpoints; external audition open)

The existing Chromium harness creates both viewports with `prefers-reduced-motion: reduce`. It verifies the game action control transition is reduced to at most 1 ms, checks visible focus and the cabinet action-bank Tab order on desktop, checks the touch target floor on mobile, and runs axe scans across the cabinet, CRT scenes, Memory Weave, Notebook, Pocket and machine-owned dialogs.

The dedicated Acoustic Field / Sound Lab surface is now flush to the full viewport rather than presented as a 90–92% floating rectangle. Its desktop width has no 1240px cap; the outer frame has no margin/padding gap; mobile safe-area insets are applied to the workspace's inner content padding. Browser QA measures the actual Sound Lab rectangle against all four viewport edges on desktop and mobile, requiring width and height ratios within 0.5% of the viewport and each edge within 1 CSS pixel. The shared artifact shell retains its original 1240px responsive behavior for all other archive/game dialogs.

The audio regressions cover shared mute ownership, cancellation of foreground media and one-shot/pickup sequences, ambient restoration and the rule that unmute does not replay interrupted foreground media. The engine has no audio input in its progression API; successful game actions are resolved by the engine and state conditions, not by cue playback.

**Full-slice quiet-mode browser acceptance — 18 December 2026:** the desktop/mobile route now enters mute through the real JIHANKI HOME sound control before following PHOTO → `photo-02` → Return Trace. It keeps quiet mode active while visiting the Memory Weave sources, preserving both relationships and Notebook provenance, and while exercising both the rejected `STEADY` and successful `THREE / REST` Three Marks comparisons. It then exits through HOME, reloads, re-enters through PHOTO and checks the mute preference again. The same route verifies that in-CRT controls still execute while button-SFX requests remain delegated to `JIHANKI_AUDIO` and media playback is suppressed. On both game viewports all seven `quietModeAcceptance` checks passed; `JIHANKI_AUDIO.isMuted()` remained true, the persisted preference remained `1`, foreground session count remained zero, and the ambient loop could remain active only in its muted state. This is a browser mute-path test, not proof of speaker/headphone silence on a physical device.

**Player-workspace ambient suppression regression — 19 December 2026:** the exact-head desktop/mobile route now also opens an archive MUSIC record and checks the panel state **before** pressing Play: ambient target volume is zero, global mute remains off, and no foreground session is required to silence the machine loop. The test then starts the archive track and retains the existing foreground ownership checks. The Acoustic Field entry check confirms the same ambient suppression; closing the panel must restore a positive ambient target when unmuted. These are automated browser assertions against the shared audio owner, not a physical speaker/headphone audition.

| A08 automated subcheck                                                                                        | Result                                                 |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Reduced-motion preference reaches both Chromium viewports; game action transitions are suppressed             | PASS — desktop/mobile Chromium                         |
| Keyboard focus and Tab order remain visible and predictable; axe scans critical surfaces                      | PASS — browser and accessibility tests                 |
| Mobile Notebook disclosure, Memory Weave, game controls and audio-workspace touch targets are measured        | PASS — desktop/mobile Chromium                         |
| Global mute and foreground/one-shot cancellation preserve audio ownership                                     | PASS — audio session and soundscape tests              |
| Archive MUSIC player and Acoustic Field suppress cabinet ambience on entry; close restores the ambient target | PASS — desktop/mobile Chromium and audio-session tests |
| Full muted Memory Weave / Three Marks route, HOME/reload persistence and button-SFX suppression               | PASS — desktop/mobile Chromium, both game viewports    |
| Real screen-reader output and physical audible-output quality                                                 | OPEN — assistive/device audition required              |

**Exact-head A08 verification — 18 December 2026:** commit [`98fabac49575ae10e79c11896619cac950069f6e`](https://github.com/ilyaminineli/jihanki-site/commit/98fabac49575ae10e79c11896619cac950069f6e); Archive/Browser workflow [#3218](https://github.com/ilyaminineli/jihanki-site/actions/runs/50183561274) passed both jobs. The browser artifact [jihanki-browser-qa-3218](https://github.com/ilyaminineli/jihanki-site/actions/runs/50183561274/artifacts/17175388336) records all seven quiet-mode checks as true on desktop and mobile, five browser contexts overall, zero top-level errors/warnings, zero page errors and zero failed local requests. The workflow also passed **335/335** regression tests, **71/71** production game tests, focused navigation **32/32**, transaction/interaction **15/15**, maintenance **20/20**, public machine API **6/6**, experience profiles **5 / 9 affordances / 2 handlers**, archive/reference and interface validation, generated offline shell and **365** media assets.

This closes the automated full muted-playthrough portion of A08 only. A09 remains OPEN; no unfamiliar visitor, physical handset/cabinet, real screen-reader session, physical audible-output audition or owner acceptance is claimed.

## 4. Automated evidence already available

The existing suite already exercises the major seams. Keep these tests as regression gates; do not replace them with a new end-to-end architecture:

- `tests/atlas-navigation.test.mjs`, `tests/atlas-relationship-context.test.mjs`, `tests/temporal-chronology.test.mjs` — source navigation, relationship context and chronology.
- `tests/cabinet-host-interaction.test.mjs`, `tests/game-action-bank-handoff.test.mjs`, `tests/game-trace-navigation.test.mjs` — cabinet integration, action ownership and contextual returns.
- `tests/game-engine-core.test.mjs`, `tests/game-engine-save.test.mjs`, `tests/game-storage-domain-integration.test.mjs` — reversible mechanics, save/reload and persistence boundaries; Three Marks includes wrong/right cycle, save import and four-state transition coverage.
- `scripts/browser-qa.mjs` — end-to-end Three Marks rejection, accepted solution, HOME, reload and quest/mechanism/reward persistence on desktop and mobile.
- `tests/m16-source-integrity.test.mjs`, `tests/game-archive-connections.test.mjs` — canonical five-record Memory Weave membership, cross-date tunnel photographs, authored relationship endpoints and year-only sound/work date precision; visual-first and field-work-first evidence-gated route acceptance.
- `tests/m16-route-diversity.test.mjs` — real-data access through PHOTO, search, Atlas / Constellations, Territory and Chronicle without loading the optional game engine.
- `scripts/browser-qa.mjs` — standalone `photo-251` read/return acceptance before game-mode entry on desktop and mobile.
- `tests/audio-session.test.mjs`, `tests/soundscape-handoff.test.mjs`, `tests/pocket-dialog-accessibility.test.mjs` — mute/audio ownership and dialog keyboard/accessibility contracts.
- `scripts/browser-qa.mjs` — desktop/mobile Chromium, axe checks, responsive and reduced-motion checkpoints.

CI evidence is not a substitute for uncoached visitor observations, a physical handset/cabinet, a real screen reader or audible-output audition.

## 5. Uncoached route protocol

Run the route without explaining the intended puzzle solution or pointing at the next control. Give the visitor only the ordinary machine context. Record:

1. What they chose first and how they reached the source.
2. Which source/date/place/relationship they understood, and what they considered uncertain.
3. Whether they found the existing game entry, optional machine investigation and a way back to the same record.
4. Whether Three Marks failure/success feedback was understood without prompting.
5. Whether Notebook authorship and the distinction between archive evidence and interpretation were clear.
6. Any dead end, accidental reset, focus loss, inaccessible control, unexpected audio or misleading save message.

Do not coach during the run. Afterward, ask what they believed happened and why. Preserve the exact route and observed confusion; do not rewrite the experience around one participant's preferred interpretation without checking it against the evidence.

## 6. Evidence record and stop rule

For each run, record date, device/browser, viewport, input mode, assistive technology, audio/mute state, reduced-motion state, exact route, save/reload outcome, observed issues and whether the visitor received coaching.

M16 can be accepted only when A01–A09 have evidence and the external human/device gates are closed. A green CI run alone cannot close this milestone.

**Expansion stop rule:** no new world content until the current slice passes route integrity, reversible-state, contextual-return, recovery, accessibility and uncoached-playtest acceptance. The next implementation should be the smallest correction to an observed failure, not a larger world.
