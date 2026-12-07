# Japan Photo Location and Timeline Reconciliation

**Review date:** 7 December 2026  
**Target branch:** `game-design`  
**Source inputs:** `photo_locations1.txt` through `photo_locations5.txt` (user-provided EXIF exports)  
**Canonical archive:** `data/archive.js`  
**Geographic projection:** `js/geography.js`

## Scope and method

The five EXIF exports contain 2,340 photo records covering 21 July–20 August 2026. The combined extracts include 1,299 records with GPS coordinates and 2,324 with `DateTimeOriginal`. The repository photo catalogue contains 264 entries. Locations were matched by the basename of the media file, ignoring file-extension case. The media tree was checked for the referenced files.

The EXIF files are split by source folders, not in chronological order. Do not interpret export order as travel order. The archive remains the canonical record catalogue; `js/geography.js` provides the geographic lookup used by the map.

## Time conventions and chronology

The catalogue's date/time values are generally based on the renamed filename (`d.M.yy.HH.mm`). The EXIF `DateTimeOriginal` values are consistently about three hours later than the filename for matching records. For many images the EXIF date rolls into the following calendar day. This review therefore preserves the existing filename-based timestamps and does not rewrite every date from EXIF.

**Question for the archive owner:** what timezone or clock convention does the filename timestamp represent? Until confirmed, the filename is preserved as the existing archive chronology, while EXIF time remains separate evidence.

Three explicit catalogue discrepancies were found:

| Record | Existing date | Filename-derived date | Action |
|---|---|---|---|
| `photo-180` | 15 Aug 2026 | 2 Aug 2026 16:44 | Left unchanged pending image identification; event photo link is marked as a candidate only |
| `photo-192` | 8 Aug 2026 | 11 Aug 2026 10:40 | Corrected catalogue capture date to 11 Aug 2026 10:40; the guestbook's own written date remains unknown |
| `photo-230` | 23 Jul 2026 | 30 Jul 2026 11:35 | Corrected catalogue capture date to 30 Jul 2026 11:35 |

The archive path folders for `photo-192` and `photo-230` still contain the old folder dates (`August/8` and `July/23` respectively). The media files exist at those paths; this review did not move binary files.

## Location updates applied

The following 24 catalogue records were given locations based on matching GPS, distinctive archive descriptions, an established venue path, or an existing event/visit record:

| Record(s) | Location metadata |
|---|---|
| `photo-08` | Kawaguchiko; Yamanashi |
| `photo-16` | Mt. Fuji Panoramic Ropeway; Tenjoyama; Lake Kawaguchi; Fujikawaguchiko; Yamanashi |
| `photo-19` | Kyoto |
| `photo-50`, `photo-58`, `photo-109`, `photo-110`, `photo-112`, `photo-113`, `photo-119`, `photo-120`, `photo-269` | Lake Saiko; Yamanashi |
| `photo-57` | Fujikawaguchiko; Yamanashi |
| `photo-80` | Lake Saiko; Yamanashi |
| `photo-86` | Fuji Five Lakes; Yamanashi (existing map entry reconciled with catalogue metadata) |
| `photo-90`, `photo-129`, `photo-131`, `photo-132` | Tagonoura Port; Fuji City; Shizuoka |
| `photo-91` | Miyukihama; Odawara |
| `photo-184` | Fujisan Dragon Tower; Tagonoura Minato Park; Fuji City; Shizuoka |
| `photo-185`, `photo-186` | Tagonoura Port; Fuji City; Shizuoka |
| `photo-192` | Genko-an; Kyoto |

The same IDs were added to or retained in the geographic projection so the map does not depend on unindexed catalogue values. Locations are kept at a broad named-place level where GPS does not establish an exact camera position. No new coordinates were invented.

## Important evidence and unresolved items

### Nagahama festival

The event is identified as the **Oku-Kawaguchiko / Nagahama Furusato Festival** (`奥河口湖・長浜ふるさと祭り`) on 15 August 2026, in Nagahama on the western shore of Lake Kawaguchi. Public event listings place the festival at Nagahama Shinsui Park. The current `photo-180` file name is `2.8.26.16.44.jpg`, which does not match 15 August. Its event relationship is retained but the image is labelled as a candidate, not confirmed evidence.

**Question:** is `2.8.26.16.44.jpg` the correct fireworks image for 15 August, or is there another photo from the 15 August sequence that should replace it? The 15 August EXIF export contains geotagged photos around Nagahama during the afternoon/evening, but this file name itself points to 2 August.

### Mount Fuji ascent — 1 August

The 1 August GPS ascent points rise through plausible elevations of roughly 2,395–3,700 m on Mount Fuji and support the existing climb entry. The 9:04 ash-and-cloud photo lacks GPS, but its date and visual description fit the climb. The ticket office/return sequence is not a substitute for an exact trailhead or summit-shrine identification.

### Kyoto / Genko-an — 11 August

`photo-192` is matched by its filename to 11 August 10:40. Its GPS is absent, but the image title and existing visit relationship identify Genko-an. The archive capture date was corrected; the date written in the visitor book must be read from the image or confirmed independently.

### Music Forest Museum — 30 July

`photo-230` is a hall/interior image from Kawaguchiko Music Forest Museum. Its filename and EXIF export identify 30 July 11:35, despite its path being under `July/23`. The catalogue date was corrected, but the media file was not physically moved.

### Final-day Katori sequence — 19 August

The 19 August GPS sequence moves from Tokyo to the Katori area and later toward Haneda. The existing `takismana-katori` photo group contains the Katori Jingu and Katori Station image sequence. This is strong chronology context, but the relationship document is still untimed. Do not insert an exact visit time or reconstruct the complete route from sparse GPS samples alone.

**Question:** should the `takismana-katori` account be explicitly dated 19 August 2026, or does its narrative refer to another day in the last part of the trip?

### Potential event identification

- **2 August:** the daily file is titled `Hanabi`; archive notes already retain a fireworks night and link `photo-179` as date-context material. The evidence does not establish a named festival or exact fireworks venue. Keep it as an unnamed fireworks evening.
- **16 August:** the Mt. Fuji Lantern Floating record at Oishi Park / Lake Kawaguchi is separately documented and should not be merged with the 15 August Nagahama festival.
- **30 July:** the Music Forest image suggests a museum visit. Existing notes mention the museum among the Kawaguchiko visits, but exact event sequence within the day remains under-documented; the capture photo can stay linked to the museum record without fabricating a new daily narrative.

## GPS exclusions and confidence limits

Some records carry clearly unreliable GPS:
- A 21 July point reports altitude about 9,482 m with coordinates in flight corridor; it is not a usable ground location.
- 20 August points report altitudes around 6,000–6,900 m and/or large horizontal accuracy; they are not usable as place pins.
- Haneda-adjacent coordinates on 20 August have very poor accuracy (hundreds of metres); keep them at airport/travel context only.
- GPS points should be grouped spatially and cross-checked with titles, image content and dated notes. One point does not automatically prove a precise named venue.

## Photos still requiring human review

The following catalogue entries still have blank `metadata.locations`. This is intentional where the evidence does not identify a specific place, or the media must be visually inspected before attribution:

`photo-01`, `photo-02`, `photo-05`, `photo-11`, `photo-14`, `photo-15`, `photo-17`, `photo-42`, `photo-43`, `photo-44`, `photo-47`, `photo-49`, `photo-55`, `photo-62`, `photo-63`, `photo-64`, `photo-65`, `photo-66`, `photo-67`, `photo-77`, `photo-81`, `photo-84`, `photo-87`, `photo-89`, `photo-102`, `photo-103`, `photo-105`, `photo-106`, `photo-107`, `photo-108`, `photo-115`, `photo-117`, `photo-118`, `photo-125`, `photo-132`, `photo-204`, `photo-205`, `photo-208`, `photo-218`, `photo-222`, `photo-224`, `photo-225`, `photo-227`, `photo-229`, `photo-231`, `photo-246`.

These blank values are not all errors. Some images are interiors, generic objects or route fragments without reliable place evidence. Please resolve the questions above and review the images before filling the remaining gaps.

## Repository corrections made

- Added verified location metadata for 24 photo records in `data/archive.js`.
- Added the corresponding 24 records to `js/geography.js`.
- Corrected `photo-192` capture date to 11 August 10:40; preserved the uncertainty of the guestbook's own inscription date.
- Corrected `photo-230` capture date to 30 July 11:35.
- Removed unrelated 3 August museum images `photo-252`–`photo-259` from the Kyoto–Osaka road-trip `recordIds`; they remain linked to the 3 August museum record.
- Updated the Nagahama event title and added explicit uncertainty to the `photo-180` event image caption/description.
- Updated the event index title.

**Not changed:** media filenames and binary locations, `photo-180` date/file relationship, any speculative exact coordinates, the Katori account's day, and unresolved photo locations.
