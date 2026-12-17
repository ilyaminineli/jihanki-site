# JH-ARC-004 — M11.4 Owner Confirmation and Uncertainty Closure

**Milestone:** M11 — Evidence and event reconciliation  
**Status:** in-progress — source audit completed; owner decisions still pending  
**Branch:** `game-design` only  
**Base branch HEAD:** `e4202f93a55ee5abac1ce64d231b410f951856ae`  
**Accountable lead:** Project Owner for recollection/confirmation; Integration Coordinator for evidence synthesis and tracking  
**Feature IDs:** none — archive maintenance/editorial work, not a player-facing feature

## Assignment

- **Task ID:** JH-ARC-004
- **Milestone ID:** M11.4 (owner confirmation and uncertainty closure workstream)
- **Agent role:** Integration Coordinator / archive evidence reviewer
- **Priority:** milestone gate
- **Status:** in-progress

## Owner-correction review

- **Correction briefs index reviewed:** `docs/implementation/owner-correction-briefs/README.md`
- **Related owner-correction brief IDs:** none applicable to photo/event evidence.
- **Related correction item IDs:** none.
- **Disposition:** JH-UI-001 was reviewed and is unrelated to this archive-evidence task. Its C1–C5 states remain untouched. No geography-specific owner-correction brief exists.
- **Conflicts with older docs/design/contracts:** the 7 December EXIF queue is retained as a dated snapshot, but its unanswered-cluster list is no longer the current disposition on its own. This task adds a 17 December evidence review without rewriting the historical owner answers.

## Goal

Reconcile the existing owner-confirmation queue against the current canonical photo catalogue, dated event documents, typed relationship data, the five EXIF exports and already-recorded owner responses. Close only the questions that have an adequate existing source basis; label strong candidates as candidates; preserve unknowns where a direct answer or source is still missing.

This is a documentation/evidence pass. It must not add, remove or renumber canonical archive IDs; change media bytes or paths; create new place/event/relationship records; alter generated indexes; or change the visitor-facing site, map, chronology, search, archive viewer, game or cabinet behavior.

## Authoritative inputs

- Main milestone: `docs/project/DEVELOPMENT_MILESTONES.md`, M11.
- Evidence ledger: `docs/PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md`.
- Existing photo reconciliation: `docs/PHOTO_LOCATION_RECONCILIATION_2026-12-07.md`.
- Canonical catalogue: `data/archive/collections/photos.js`.
- Event source documents: `data/events/2026/07/26-daily-2026-07-26/document.json`, `data/events/2026/07/28-daily-2026-07-28/document.json`, `data/events/2026/07/31-daily-2026-07-31/document.json`, `data/events/2026/08/03-daily-2026-08-03/document.json`, and `data/events/2026/08/road-trip/document.json`.
- Typed place context: `data/relationships/place-links.js` and `data/relationships/events.js`.
- Owner responses already recorded: the 7 December 2026 section 5B of the EXIF review. No new owner confirmation was supplied during this task.
- External coordinate cross-checks (corroboration only): [Kinkaku-ji coordinate reference](https://lineageproject.ca/buddhism/en/tree/places/gm16_p_kinkakuji/); [West Japan Railway — Osaka Castle Park](https://www.westjr.co.jp/global/en/ticket/hokuriku-arch-pass/Explore_Japan/spot/osaka/osaka-castle-park/index.html); [Iga-Ueno Castle coordinates](https://en.wikipedia.org/wiki/Iga_Ueno_Castle); [MapFan — Miyukihama](https://mapfan.com/spots/SCC%2CJ%2CE3J5). Accessed 17 December 2026.

## Scope

### Allowed paths

- `docs/agents/tasks/JH-ARC-004_M11.4_OWNER_CONFIRMATION_AND_UNCERTAINTY_CLOSURE.md`
- `docs/PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md`
- `docs/PHOTO_LOCATION_RECONCILIATION_2026-12-07.md`
- `docs/project/DEVELOPMENT_MILESTONES.md`
- `docs/agents/WORK_BOARD.md`

### Forbidden paths

- All canonical archive data: `data/archive/**`, `data/documents/**`, `data/events/**`, `data/relationships/**`, `data/editorial/**`
- All media files and media manifests.
- All runtime, UI, style, page, service-worker, generator, validator, test and generated-index files.
- `main`, any other branch, deployment, merge or release.

### Expected deliverables

1. A current source-evidence disposition for the old owner-confirmation queue.
2. A per-record review of the 16 photo IDs that remain without `metadata.locations`.
3. A smaller, explicit list of owner decisions that are still genuinely needed.
4. A milestone checkpoint and Work Board row identifying what this pass did and did not close.

## Evidence, event and location integrity

### Evidence-backed cluster cross-checks

| Date / cluster                                   | Current repository evidence                                                                                                                                       | Disposition                                                                                                                                                           |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 21 July — China transit                          | Owner confirmed a China stopover; `daily-2026-07-21` already describes Beijing Airport and onward travel to Haneda.                                               | Closed at transit/recollection level only. Do not assign every GPS row or resolve the high-altitude samples from this statement.                                      |
| 25 July — Uno-Misaki                             | Owner identifies the tunnel encounter; `daily-2026-07-25` independently describes the Shojiko night drive and first Uno-Misaki Tunnel encounter.                  | Closed at event/day-cluster level. Exact camera points remain unknown.                                                                                                |
| Filename time vs. DateTimeOriginal               | Owner does not know why the seven matched photo rows are approximately three hours apart.                                                                         | Closed as an explicit unknown. Preserve both values; no blanket timezone conversion.                                                                                  |
| 11 August — Kyoto, 35.039 / 135.729              | Published coordinate references place Kinkaku-ji at approximately this coordinate; the August road-trip account confirms a Kinkaku-ji visit.                      | Strong cluster candidate, not a new photo-to-place assignment. Owner confirmation of the exact cluster association remains open. Other Kyoto clusters are unresolved. |
| 12 August — 34.687–34.688 / 135.525              | The cluster is consistent with Osaka Castle Park. Existing `photo-196` and `photo-197` are dated 12 August and already identify Osaka Castle / Osaka.             | Cross-corroborated against existing records. No new relationship or map point.                                                                                        |
| 12 August — 34.770 / 136.127                     | The cluster matches Iga-Ueno Castle; existing `photo-172` is dated 12 August and already identifies Ueno Castle (Iga-Ueno), Iga City and Mie.                     | Cross-corroborated against an existing canonical record. No new relationship or map point.                                                                            |
| 14 August — 35.247 / 139.161                     | Broadly consistent with Miyukihama / Odawara. Existing `photo-91`, `photo-92`, `photo-202`, `photo-247` and `photo-250` already identify the Miyukihama sequence. | Cross-corroborated at the locality level. Exact camera positions and the full route remain unclaimed.                                                                 |
| 20 August — Haneda-area / high-altitude sequence | First group is airport-area; later points carry reported altitudes around 6.2–6.9 km.                                                                             | Keep the later points out of ground-place assignments. Airborne segment is a strong interpretation; exact flight and departure event still need owner confirmation.   |

These are source cross-checks, not authority to add location metadata. A coordinate match does not establish a record association unless the archive source and date context also support it.

### Existing owner responses and remaining questions

- **Forest route / Gokodai:** owner recollects a walk from “Saikoneon” to Gokodai, but its date and photo set remain unclear. Do not connect it to 28 July or to `photo-117` / `photo-118` without confirmation. Those records carry 28 July timestamps and high-accuracy GPS near Yamakita, Kanagawa.
- **3 August cave:** owner recalls the cave area as somewhere around Aokigahara. This is an attributed broad-area recollection only. Funatsu Tainai remains a candidate; `photo-125` itself has no GPS and its exact cave name remains unconfirmed.
- **Former Aum-related park:** the 3 August source document already identifies `photo-173` and `photo-127` as the Satyam 1 / former Kamikuishiki site. Koba-san’s separate park description is not enough to prove that it refers to the same exact site. Keep the two source statements distinct pending confirmation.
- **30 July grocery shelf / `photo-47`:** GPS 35.4908917, 138.7430278 (±35.6 m) is a useful point observation, not a shop identity. Exact branch remains unknown.
- **24 July Tokyo cluster:** the cluster around 35.702, 139.755 has no sufficiently specific record/event match. Keep it at Tokyo/context level; do not promote a nearby landmark guess.
- **11 August Kyoto:** Kinkaku-ji is a strong candidate for the 35.039 / 135.729 cluster. The other clusters around 34.989 / 135.768, 34.998 / 135.771 and 35.004 / 135.763 remain unassigned at landmark level.
- **13 August “Saikoneon”:** retain the owner-provided event label as an attributed identification. The exact venue, associated photo set and any route linkage remain unresolved.
- **`photo-218`:** its catalogue date is `2026-07-26T17:45`, while its description says the exact date is unknown. Treat this as an editorial consistency question; do not overwrite either field without checking the source.

### Sixteen photo records without structured location metadata

| Record      | What is supported now                                                                                                       | What remains unknown / prohibited inference                                                                              |
| ----------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `photo-43`  | Airport-hotel interior sequence; no matching row in the five exports.                                                       | Hotel and airport remain unnamed.                                                                                        |
| `photo-47`  | 30 July catalogue date; export GPS at 35.4908917, 138.7430278 (±35.6 m).                                                    | Exact grocery branch; do not infer a shop from the coordinate alone.                                                     |
| `photo-55`  | Yōkai display figure behind glass; no matching export row.                                                                  | Venue and exact date.                                                                                                    |
| `photo-106` | Stone marker; matching export has DateTimeOriginal 19:20:26 while filename label is 16:20; no GPS.                          | Inscription, named place and reason for the timestamp difference.                                                        |
| `photo-107` | BOSS coffee cans; the description preserves Julia’s recollection about the packaging.                                       | Exact vending machine, shop or location; no matching export row.                                                         |
| `photo-108` | Rainy city drive; owner memory favors Osaka over Tokyo. DateTimeOriginal is 18:49 against the 15:49 filename label; no GPS. | Exact route, city and stop.                                                                                              |
| `photo-117` | 28 July water channel; GPS near Yamakita at 35.3704000, 139.0244917, ±4.7 m, altitude 187.8 m.                              | Exact bridge/site. Do not attach to the forest/Gokodai recollection.                                                     |
| `photo-118` | 28 July stream; GPS near `photo-117` at 35.3707194, 139.0250083, ±2.0 m, altitude 185.7 m.                                  | Exact waterway/site. Same-stop relationship remains probable, not a named facility.                                      |
| `photo-125` | 3 August cave-interior image; owner’s broad Aokigahara recollection and Koba-san context.                                   | Exact cave. Funatsu Tainai remains unconfirmed; this image has no GPS.                                                   |
| `photo-204` | Misty lake image; Lake Motosu is only a tentative recollection.                                                             | Lake identity and capture date.                                                                                          |
| `photo-205` | Illuminated boats at night.                                                                                                 | Waterbody, event and date.                                                                                               |
| `photo-218` | Spider on an interior wall; export has no matching filename.                                                                | Exact building/place; date-field vs description wording also needs reconciliation.                                       |
| `photo-229` | Description and `daily-2026-07-31` identify the refrigerator context at SAIKONEON on the eve of Gakupo’s birthday.          | Do not create a SAIKONEON map point or new structured location from narrative context alone. Capture date remains broad. |
| `photo-231` | Laptop and Hatsune Miku figure; related to the Nojima Fujiyoshida laptop-purchase memory.                                   | The description explicitly does not claim the photo was taken inside Nojima.                                             |
| `photo-246` | Nintendo DS music interface; related to Takismana’s voice record and the August road-trip chapter.                          | Exact performance/event match and place.                                                                                 |
| `photo-284` | 26 July campsite notice; linked to `daily-2026-07-26`; export has no GPS.                                                   | Specific campsite/facility. Keep the day context, not a guessed venue.                                                   |

For all seven matched filename/EXIF rows (`photo-47`, `photo-106`, `photo-108`, `photo-117`, `photo-118`, `photo-125`, `photo-284`), preserve the filename time and DateTimeOriginal separately. No universal three-hour correction has been established.

## Scope boundaries

- No canonical photo, event, place or relationship data was changed.
- No stable archive ID was created, deleted, renumbered or reassigned.
- No media byte, media path, manifest, generated index or service-worker asset changed.
- No runtime, UI, map, search, chronology, archive viewer, game or cabinet behavior changed.
- The Feature Registry receives no new feature ID because this is maintenance/evidence work only.

## Acceptance criteria

- [x] Current photo catalogue and relevant event documents reviewed against the prior queue.
- [x] Source-supported 12 August and 14 August cluster cross-checks documented without adding canonical data.
- [x] Prior owner answers separated from inference and documentary sources.
- [x] Sixteen location-unknown records reviewed individually.
- [x] Timestamp discrepancies and `photo-218` date wording discrepancy surfaced without silent correction.
- [ ] Remaining owner-confirmation questions answered or explicitly left unknown by the owner.
- [ ] M11.4 accepted by the project owner.
- [ ] M11 remains open until the separate human, device, assistive-technology, audio and other owner gates are satisfied.

## Verification

- **Repository inspection:** GitHub source files on `game-design`; source candidate verified at `e7f06548dcd06b0b8a0460821c7266088fafb2d2`.
- **Direct local commands:** not run in this connected GitHub review session.
- **QA baseline:** [run #50066255910](https://github.com/ilyaminineli/jihanki-site/actions/runs/50066255910) passed on candidate `e7f0654`; Node regression suite **330/330 passed, 0 failed**.
- **Desktop/mobile Chromium:** [Archive/Browser run #50066255663](https://github.com/ilyaminineli/jihanki-site/actions/runs/50066255663) completed its browser job successfully: **2 viewports, 14/14 navigation checks, 0 reported failures**. Artifact: [jihanki-browser-qa-3198](https://github.com/ilyaminineli/jihanki-site/actions/runs/50066255663/artifacts/17123315441).
- **Archive/reference job:** the same run failed at the **Regenerate and validate generated offline shell** step. Syntax, sitemap, SEO, M17.1 machine-navigation, M44 transaction/maintenance/public-machine-API checks before it passed; media-manifest validation also passed. Later game validation, generated document-index checks, document-reader contract, full regression, interface and archive/reference steps were skipped after the shell-step failure.
- **Inherited blocker check:** the same generated offline-shell step had already failed on the untouched starting branch head `e4202f93a55ee5abac1ce64d231b410f951856ae` in [run #50062591250](https://github.com/ilyaminineli/jihanki-site/actions/runs/50062591250). The M11.4 diff contains only documentation files and does not touch shell inputs or `sw-shell.js`; this pass did not attempt an unrelated shell regeneration.
- **Browser/device beyond CI:** physical handset, actual screen reader, audible playback and owner visual review were not performed.
- **Human/owner confirmation:** no new answer received during this task; outstanding items remain open.
- **External coordinate cross-check:** links are listed above; they corroborate candidate geography only and do not substitute for owner/source association.

## Tracking and integration

- **Work Board:** `docs/agents/WORK_BOARD.md`, row JH-ARC-004.
- **Feature Registry:** no update; no player-facing feature changed.
- **Base branch:** `game-design`
- **Base branch HEAD:** `e4202f93a55ee5abac1ce64d231b410f951856ae`
- **Changed paths:** recorded in the Work Board and final task commit.
- **Branch policy:** no branch created; no write to `main`; no merge or deployment.

## Handoff

M11.4 is **in progress**, not accepted. The next owner action is to answer or explicitly leave unknown the remaining questions in the updated EXIF review, especially the forest-route date/photo assignment, exact cave identity, Koba-san park equivalence, the grocery shop and Tokyo/Kyoto residual clusters, and the 20 August flight context.

## Correction closeout

- **Owner-correction status:** not applicable; JH-UI-001 was reviewed and left unchanged.
- **Canonical data correction:** none.
- **Archive/media/runtime changes:** none.

## Branch lock

All writes use the existing `game-design` branch only. No agent branch, PR branch, main-branch write, merge, release or deployment is part of this task.
