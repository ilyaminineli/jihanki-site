# Photo archive reconciliation — eli(1).zip

Review date: 7 December 2026  
Target branch: `game-design`

## Result

The ZIP contains 73 entries. Comparing Git blob hashes against `media/photo/photos_from_japan/` shows:

- 51 ZIP files are byte-for-byte copies of media already in the repository. Do not upload these again.
- 22 entries do not match an existing repository blob.
- Two pairs within those 22 entries are exact duplicates of one another:
  - `22.7.26.12.45 (2).JPG` and `22.7.26.12.45-2.JPG`
  - `28.7.26.08.09 (2).JPG` and `28.7.26.08.09-2.JPG`
- After collapsing those pairs, 20 distinct image files remain.
- 18 are dateable and have a recommended archive path; one of those (26 July 09:27) is a near-duplicate of the existing handheld-game display record `photo-21` and is held for review.
- `IMG_6294.JPG` has no EXIF capture date and should stay in an undated holding folder until recognised.

No ZIP-only binary files have been copied into the repository by this review. This document records proposed destinations and descriptions without creating archive records that would point to missing media.

## Candidate register

| Source file             | Proposed destination             | Identification / description                                                                                                                       | Status                              |
| ----------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `12.8.26.13.26.JPG`     | `August/12/12.8.26.13.26.jpg`    | Shinsaibashi urban street, between existing Osaka street photographs `photo-199` and `photo-200`                                                   | Recommended                         |
| `19.8.26.13.33.JPG`     | `August/19/19.8.26.13.33.jpg`    | Road to Katori Jingu; matches the user-confirmed 13:30–13:42 approach sequence                                                                     | Recommended                         |
| `19.8.26.13.50-2.JPG`   | `August/19/19.8.26.13.50-2.jpg`  | Hand-drawn anti-littering and road-safety notices at Katori Station                                                                                | Recommended                         |
| `22.7.26.10.17.JPG`     | `July/22/22.7.26.10.17.jpg`      | Traditional tatami accommodation room; Saikoneon is likely from the first-day diary, but the precise accommodation attribution remains provisional | Recommended / provisional           |
| `22.7.26.10.40.JPG`     | `July/22/22.7.26.10.40.jpg`      | Yamanashi notice on unauthorized river-water extraction, construction, excavation, sand removal and dumping; Lake Saiko-area context               | Recommended                         |
| `22.7.26.12.45 (2).JPG` | `July/22/22.7.26.12.45-2.jpg`    | Wider view of the vending-machine stop already represented by `photo-65`; import once, collapsing its identical ZIP copy                           | Recommended                         |
| `22.7.26.13.38.JPG`     | `July/22/22.7.26.13.38.jpg`      | Forest hazard sign identifying `西湖16 小津原地区`, a landslide/debris-flow hazard area                                                            | Recommended                         |
| `22.7.26.17.55.JPG`     | `July/22/22.7.26.17.55.jpg`      | Night view of a National Park Saiko / Aokigahara sign listing boats, tent village, meals and accommodation                                         | Recommended                         |
| `22.7.26.18.56.JPG`     | `July/22/22.7.26.18.56.jpg`      | Road signs at night: 40 km/h speed limit, no overtaking, and no parking/no stopping; exact road unknown                                            | Recommended                         |
| `23.7.26.13.06.JPG`     | `July/23/23.7.26.13.06.jpg`      | Root-covered forest path; exact location is not identifiable from the frame                                                                        | Recommended / unresolved location   |
| `26.7.26.08.52.JPG`     | `July/26/26.7.26.08.52.jpg`      | Stone boundary wall and house on a roadside; exact street unknown                                                                                  | Recommended / regional context only |
| `26.7.26.09.18.JPG`     | `July/26/26.7.26.09.18.jpg`      | Robot figure in the Kawaguchiko Nostalgic Toys Museum                                                                                              | Recommended                         |
| `26.7.26.09.27.JPG`     | `July/26/26.7.26.09.27.jpg`      | Another view of the same LCD-game display as `photo-21`; not byte-identical, but a near-duplicate subject                                          | Hold for review                     |
| `26.7.26.19.27.JPG`     | `July/26/26.7.26.19.27.jpg`      | Night photograph of a quiet-hours notice prohibiting fireworks near residents; venue unknown                                                       | Recommended / unresolved location   |
| `27.7.26.12.18-2.JPG`   | `July/27/27.7.26.12.18-2.jpg`    | Raised timber lookout / shelter on the 27 July mountain ascent; exact lookout not established                                                      | Recommended / route context         |
| `28.7.26.08.09 (2).JPG` | `July/28/28.7.26.08.09-2.jpg`    | Tiled roadside planter; import once, collapsing its identical ZIP copy                                                                             | Recommended / unresolved location   |
| `28.7.26.08.09-4.JPG`   | `July/28/28.7.26.08.09-4.jpg`    | Building with a visible SPORTS BOX sign; possible roadside stop on the second Tokyo journey, town unconfirmed                                      | Recommended / provisional route     |
| `28.7.26.09.17.JPG`     | `July/28/28.7.26.09.17.jpg`      | JA building and roadside billboard; likely route sequence, branch and town unconfirmed                                                             | Recommended / provisional route     |
| `8.8.26.15.47.JPG`      | `August/8/8.8.26.15.47.jpg`      | Additional close-up of the R-7 SOS emergency telephone in Niikura Tunnel; related to `photo-181` and `photo-182`                                   | Recommended                         |
| `IMG_6294.JPG`          | `unidentified_date/IMG_6294.jpg` | Vertical night photograph of an illuminated vending machine; no EXIF date, so do not assign a calendar day yet                                     | Hold / undated                      |

## Decisions to preserve

1. Filename-derived capture time remains separate from the EXIF clock, which is approximately three hours later in this source batch.
2. The user confirmed that the 19 August 13:30, 13:34 and 13:42 frames are on the road to Katori Jingu; 13:43 and 13:50 belong to Katori Station.
3. The 28 July roadside sequence is only tentatively associated with the second Tokyo journey. Do not assign a specific town or stop without confirmation.
4. Keep the near-duplicate 26 July museum image and undated `IMG_6294.JPG` out of the automatic import set.
5. Regenerate `data/media-manifest.json` only after the actual binary media has been copied into the repository and the repository's media-manifest builder can be run.

The machine-readable candidate details are available in the accompanying `eli1_photo_import_candidates.json` analysis file outside the repository.
