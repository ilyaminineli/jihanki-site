# Japan Photo Location, Chronology and Folder Reconciliation

**Review date:** 7 December 2026  
**Branch:** `game-design`  
**Inputs:** `photo_locations1.txt`–`photo_locations5.txt`, `12.8.26.14.34_location.txt`, `eli1_photo_import_candidates.csv`, the existing Japan photo catalogue, the event and companion accounts, and visible inspection of the two import holds and the key fireworks images. The later filename-stem cross-match and per-record questions are documented in [the EXIF Geolocation Export Review](PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md).

## Result at a glance

- **282** photo records are now in `data/archive.js`.
- **18** new timestamped import candidates were catalogued as `photo-272`–`photo-289`.
- **16** records still have no `metadata.locations`; these are intentionally unresolved rather than assigned guessed places.
- **63** media files were moved into date or holding folders: 60 images that were at the photo-folder root, plus three pre-existing files whose day folders disagreed with their filename dates.
- **40** images with no reliable day-level date are held in `unidentified_date/`.
- The photo-folder root has no loose image files.
- The media manifest contains **368** media entries and matches the current Git tree by path, file size and blob SHA.
- No archive catalogue photo path is missing from the repository.

## Filename and EXIF date policy

The `d.M.yy.HH.mm` names are user-applied shot-date labels. The photographs were made across more than one device and some were AirDropped between the user and Takismana. The filename and EXIF `DateTimeOriginal` can therefore disagree; no blanket three-hour timezone conversion has been applied.

The practical rule now is:

1. Keep the renamed filename as the human shot-date label unless stronger evidence contradicts it.
2. Preserve EXIF `DateTimeOriginal` as a separate source field; do not silently rewrite it or infer a universal clock offset.
3. Use event narratives, visible content, GPS and companion accounts to adjudicate a conflict.
4. Where AirDrop/device provenance could explain a filename mismatch, retain the original filename and document the exception rather than moving the image to the wrong day.

The five EXIF exports contain 2,340 extracted photo entries, covering 21 July–20 August 2026. The combined extracts include 1,299 entries with GPS coordinates and 2,324 with `DateTimeOriginal`.

## Location reconciliation

All 282 catalogue photo records were rechecked against existing place metadata, the GPS exports, dated visit accounts, and the newly supplied coordinate text. Raw GPS is retained as source evidence; its usefulness for naming a place depends on horizontal accuracy, altitude, terrain, whether the point is on the ground, and corroborating image/account context. A coordinate alone does not establish an exact venue or event. Aokigahara remains the one area where a coordinate may be displaced by the forest's volcanic terrain; there the archive uses the closest sensible named area rather than claiming a precise camera point.

### Specific identifications added or clarified

- **5 August torii photograph — `photo-11`: Yamanaka Deguchi Inari Jinja (山中出口稲荷神社).** The supplied GPS is 35.4327861, 138.8428806 (±8.3 m). The shrine is documented by the Yamanakako tourism association: [Yamanaka Deguchi Inari Jinja](https://lake-yamanakako.com/en/see-and-do/10353). It is on the Yamanaka side of the route towards Lake Motosuko, matching the user's recollection.
- **9 August vending-machine / flower-area photographs — `photo-02` and `photo-132`: Tagonoura Minato Park, Fuji City, Shizuoka.** Their GPS readings are 35.1359750, 138.6925972 (±2.5 m) and 35.1358611, 138.6923972 (±16.1 m), respectively. These are in the park area; the archive uses the park as the closest sensible locality.
- **1 August bus-ticket-office photograph — `photo-105`: Mt. Fuji Station, Fujiyoshida, Yamanashi.** GPS 35.4838333, 138.7953028 (±7.3 m) is effectively at the station/bus-terminal complex. Nearby station reference: [Mt. Fuji Station](https://mapcarta.com/N243818949).
- **11 August red pedestrian signal — `photo-77`: Kyoto.** GPS 34.9987806, 135.7682944 (±11.5 m) supports the city-level assignment; the exact crossing is not named.
- **8 August R-7 SOS-phone close-up — `photo-89`: Niikura Tunnel, Yamanashi.** The time sequence and matching tunnel installation in `photo-181` and `photo-182` establish the same tunnel.
- **12 August Shinsaibashi sequence — `photo-272`: Shinsaibashi, Osaka.** The supplied `12.8.26.14.34_location.txt` gives 34.6735694, 135.4987194 (±9.9 m), confirming the nearby Shinsaibashi area for the timestamped street sequence.
- **19 August Katori sequence — `photo-273` and `photo-274`:** the first is the road to Katori Jingu; the second is Katori Station. They match the 19 August filename sequence and the user's description.

Other broad localities were added where the date-specific diary establishes the surrounding area but not the exact camera point. These are explicitly broad contextual assignments, not invented street addresses.

## Chronology corrections

- **Genko-an guestbook — `photo-192`:** the photographed page bears the written date **8 August 2026** (visible on the page as `2026年8月8日`). The image itself was captured on **11 August 2026 at 10:40**. The catalogue date now describes capture time; the description preserves the inscription date separately.
- **Kawaguchiko Music Forest Museum — `photo-230`:** corrected capture date to **30 July 2026 at 11:35** and moved the file from `July/23/` to `July/30/`.
- **Bamiyan restaurant sign — `photo-224`:** corrected the day association from 24 July to **28 July** and moved it to `July/28/`, with a link to the 28 July road-journey chapter.
- **Takismana's Katori account:** the original prose says “the last day” but does not state a calendar date. The 19 August Katori approach and station photographs corroborate **19 August 2026**; the account and document index now use that date and retain the provenance note.
- **13 August — `Saikoneon`:** the project owner identified 13 August with the event label “Saikoneon”. Preserve that as an owner-provided event/day identification. The exact venue, spelling beyond the owner's label, and which nearby GPS cluster or images belong to it still require source review; do not invent a precise location.
- **15 August festival photograph — `photo-180`:** the visible frame is fireworks over Lake Kawaguchi and the internal photo-identification record confirms it for the **Oku-Kawaguchiko / Nagahama Furusato Festival**. Its basename is `2.8.26.16.44.jpg`, which conflicts with the event date. Because the photo came through a mixed-device/AirDrop workflow, the original basename is preserved as provenance; the image remains in the 15 August event folder and is not reassigned to 2 August.

## Fireworks event cross-check

There are at least two separate fireworks evenings; they must not be merged.

### 2 August — probable Saiko Ryūgū Festival

The 2 August diary describes `Hanabi` by Lake Saiko. The Fuji Five Lakes Tourism Federation's 2026 schedule lists the **Saiko Ryūgū Festival (西湖竜宮祭)** on 2 August with fireworks at Lake Saiko: [2026 festival schedule](https://www.mt-fuji.gr.jp/en/festival-schedule/).

The existing `photo-179` shows a bright light and reflection over the lakeshore, with tents and parked cars; it is not itself a fireworks burst. The event name is therefore recorded as **probable**, supported by date and place, not as a fact established by that single frame.

### 15 August — Oku-Kawaguchiko / Nagahama Furusato Festival

The 15 August event is a separate festival at Nagahama Shinsui Park on the western shore of Lake Kawaguchi. Sources: [Fuji-Kawaguchiko Town event listing](https://www.town.fujikawaguchiko.lg.jp/ka/info.php?if_id=740) and [Walkerplus 2026 event listing](https://www.walkerplus.com/event/ar0419e195711/data.html). The fireworks-over-the-water photograph `photo-180` remains attached to this event.

The **16 August Mt. Fuji Lantern Floating** is also a separate record; it has not been merged with either fireworks event.

## Folder organisation

All photographs under `media/photo/photos_from_japan/` are now grouped as follows:

- Date-stamped files use `July/<day>/` or `August/<day>/`.
- Older `addition_*`, `eli_photos_*` and camera-named images without a reliable day are held under `unidentified_date/`.
- The 18 accepted CSV candidates are catalogued; the two CSV hold entries remain outside the public catalogue.
- Three existing misfiled images were corrected: Genko-an capture `11.8.26.10.40.jpg` to August/11, Music Forest `30.7.26.11.35.jpg` to July/30, and the Bamiyan sign `28.7.26.08.09.jpg` to July/28.
- **One deliberate folder/name exception remains:** `August/15/2.8.26.16.44.jpg` is the confirmed 15 August Nagahama festival image. Its folder reflects the verified event date; its original basename is retained.

The directory contains no loose photo files at its root. The `data/media-manifest.json` contains 368 media entries, matching the current repository tree exactly by path, byte size and Git blob SHA.

## Import holds

- **`26.7.26.09.27.jpg`:** visually compared with the existing `photo-21` PNG. The visible composition is the same, so the JPG is retained in `July/26/` as a duplicate hold and was not added as a second catalogue record.
- **`IMG_6294.jpg`:** the image shows a vending machine in a dark alcove, but its source filename supplies no date and the image does not uniquely identify the place. It remains in `unidentified_date/` and is not in the public catalogue.

## Remaining unresolved location fields

The following 16 records remain without `metadata.locations` in this reconciliation snapshot:

`photo-43`, `photo-47`, `photo-55`, `photo-106`, `photo-107`, `photo-108`, `photo-117`, `photo-118`, `photo-125`, `photo-204`, `photo-205`, `photo-218`, `photo-229`, `photo-231`, `photo-246`, `photo-284`.

A filename-stem cross-match against the five exports later found GPS rows for `photo-47`, `photo-117` and `photo-118`; DateTimeOriginal without GPS for `photo-106`, `photo-108`, `photo-125` and `photo-284`; and no matching filename stem for the other nine. **The three GPS matches are not yet canonical place assignments.** Their coordinates, accuracy, altitude, timestamps and unresolved questions are recorded in [the EXIF Geolocation Export Review](PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md). Keep all 16 unresolved until a place can be named at a defensible precision; a coordinate can justify a broad candidate without proving the exact site. For `photo-125`, the owner now recalls a cave visit with Koba-san somewhere around Aokigahara. Koba-san's message about a Tainai shrine/cave, plus the 3 August GPS cluster around the Kawaguchiko Field Center, makes Funatsu Tainai a strong candidate; the exact cave is not yet confirmed and `photo-125` itself has no GPS. See the [EXIF Geolocation Export Review](PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md) for evidence and citations.

## M11.4 evidence checkpoint — 17 December 2026

The 7 December unresolved-location list remains intact: all 16 records still have no `metadata.locations` in the current photo catalogue. This pass rechecked the current catalogue descriptions and dated event sources; it did **not** write any archive or relationship data.

Source cross-checks now support the following existing associations:

- The 12 August GPS cluster near 34.687–34.688, 135.525 is consistent with the existing Osaka Castle visit records `photo-196` and `photo-197`.
- The separate 12 August cluster near 34.770, 136.127 matches Iga-Ueno Castle and the existing `photo-172` record.
- The 14 August cluster near 35.247, 139.161 is consistent at locality level with Miyukihama / Odawara and existing `photo-91`, `photo-92`, `photo-202`, `photo-247` and `photo-250`.
- The 11 August cluster near 35.039, 135.729 is a strong Kinkaku-ji candidate, consistent with the named Kinkaku-ji visit in the August road-trip document. Other Kyoto clusters remain unassigned at landmark level.

These are documentary/geospatial cross-checks, not new canonical place assignments. Exact camera positions remain unknown unless an existing source already supports them.

The current photo descriptions also show that “no `metadata.locations`” does not always mean “no narrative context”: `photo-229` already carries SAIKONEON / birthday-preparation context through its description and `daily-2026-07-31`; this is not authorization to recreate a structured map point. Likewise `photo-231` is related to a Nojima laptop-purchase memory but explicitly is not claimed to have been photographed inside the shop.

One source-consistency question was added: `photo-218` has a catalogue date of 26 July 2026 at 17:45 while its description says the exact date remains unknown. No field was changed pending review.

The updated owner-confirmation queue and all 16 per-record dispositions are in [the EXIF Geolocation Export Review](PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md), section 6A. M11.4 remains in progress; the forest-route/photo assignment, exact cave, Koba-san park equivalence, 30 July grocery shop, 24 July Tokyo cluster, residual Kyoto clusters, 20 August departure context and `photo-218` date wording still need owner/source disposition.

## Repository changes

- Added 18 catalogue records, `photo-272`–`photo-289`.
- Reconciled date-based locations and map entries; added the supplied GPS coordinate for Yamanaka Deguchi Inari Jinja.
- Corrected the Genko-an capture/inscription distinction, Music Forest capture date and Bamiyan sign's day association.
- Updated July 22, 23, 24, 26, 27, 28 and August 2, 15, and the August road-trip documents to include their relevant newly imported photos.
- Dated the Katori companion account to 19 August based on its matching photo sequence.
- Updated document, event and search indexes.
- Rebuilt the complete media manifest from the live repository tree.

**Validation scope:** the Git tree, media paths, archive references, manifest path/size/SHA coverage, geography keys and the edited relationship-file structure were checked. The repository's local Node validation scripts were not executed in this connected GitHub session.
