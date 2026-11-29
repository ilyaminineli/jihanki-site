# Photo identification evidence and external sources

This register keeps source citations and batch-level provenance that are not part of the visitor-facing catalogue. Individual photograph titles, filenames, descriptions, dates, identified places and record links are maintained in `data/archive.js`. Place descriptions and record-to-place assignments are in `js/geography.js`; WGS84 anchors and precision classes are in `js/map.js`; typed record links, place relationships and documented trails are in `js/relationships.js`.

## Catalogue and source batches

The Japan photo catalogue contains **251 unique records** (`photo-01`–`photo-251`) from 252 source files. `addition_2 (8).jpg` is an exact duplicate of `addition_2 (3).jpg`; the duplicate remains in the media manifest but has no second catalogue record.

| Source batch | Catalogue IDs | Audit note |
| --- | --- | --- |
| Original Eli/Takismana photographs and Additions 1–2 | `photo-01`–`photo-140` | Includes the duplicate source file noted above. |
| `addition_3` | `photo-141`–`photo-172` | 32 files; all 32 Git blob fingerprints are distinct from the earlier media manifest. |
| `addition_4` | `photo-173`–`photo-202` | 30 JPEGs; no embedded EXIF capture dates or GPS coordinates, and no exact duplicate of an earlier photograph was found. |
| `addition_5` | `photo-203`–`photo-251` | 49 JPEGs; no embedded capture dates or GPS coordinates. |

The additional static images in `media/photo/` are presentation artwork and voicebank portraits, not unindexed travel photographs. `assets/jihanki_main.png` is the cabinet artwork; `assets/placeholder.png` is the empty-frame fallback.

## Identification and location boundaries

- A readable sign, traveller confirmation, or corroborated landmark may establish a named place. A locality or regional association is not an exact camera position.
- The `site`, `locality`, `area` and `prefecture` map precision classes are defined alongside the coordinates in `js/map.js`. They describe map-anchor precision, not EXIF accuracy.
- Unknown dates, exact viewpoints, street addresses, individual buildings and event positions remain unknown where the source material does not establish them.
- Similarity between photographs can be described as a tentative relationship; it is not proof that they share a place or outing.
- The source catalogue is authoritative for visitor-facing descriptions and curated record links. This file is not a second photo catalogue.

## External corroboration

The following references support specific catalogue identifications. They are retained here as research provenance; they do not replace the traveller's own account or imply more location precision than the photographs support.

| Records | Evidence source |
| --- | --- |
| `photo-13`, `photo-46`, `photo-85`, `photo-101`, `photo-114`, `photo-116` — Arakurayama Sengen Park / Chureito Pagoda | [Fujiyoshida Tourist Guide — Arakurayama Sengen Park and Chureito Pagoda](https://en.fujiyoshida.net/spot/index.php?p=12); [Arakura Fuji Sengen Shrine](https://en.fujiyoshida.net/spot/index.php?p=27) |
| `photo-21`, `photo-100`, `photo-111` — Kawaguchiko Retro Toys Museum | [Fuji Five Lakes Tourist Federation — Kawaguchiko Nostalgic Toys Museum](https://www.mt-fuji.gr.jp/en/art-museum/) |
| `photo-126` — Kawaguchiko Automobile Museum / Flight Hall | [Aviation museums and Flight Hall information](https://www.j-hangarspace.jp/aviation-museums); [aircraft collection and location notes](https://wrecks.hatenablog.com/entry/2021/04/25/222231) |
| `photo-139` — Kamo River, Kyoto | [Kamo River and Kyoto Tower reference photograph](https://commons.wikimedia.org/wiki/File:Kamo_River_and_Kyoto_Tower.jpg) |
| `photo-24`–`photo-28`, `photo-95` — Fuji Kawaguchiko Lantern Floating | [Official 2026 event gallery](https://www.town.fujikawaguchiko.lg.jp/upload/file/Coco_/COCO_2026.pdf); [event announcement and venue information](https://www.at-s.com/event/article/1850880) |
| `photo-137`, `photo-151`–`photo-153`, `photo-192` — Genko-an | [Kyoto Travel — Genko-an](https://kyoto.travel/en/destinations/genkoan-temple/); [JNTO — Genko-an Temple](https://faq.japan-travel.jnto.go.jp/en/spot/1214/) |
| `photo-174` — Fugaku Wind Cave | [Yamanashi Official Travel Guide — Fugaku Wind Cave](https://www.yamanashi-kankou.jp/english/recover/fugaku-wind-cave.html) |
| `photo-175` — Senbon Kitaoji bus stop | [Kyoto City Transport — bus timetable](https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu222.htm) |
| `photo-185`, `photo-186` — Tagonoura Port | [Shizuoka Prefecture — Tagonoura Port Management Office](https://www.pref.shizuoka.jp/kensei/shisetsu/doboku/1008978.html) |
| `photo-187`, `photo-188` — Mt. Fuji Panoramic Ropeway / Tenjoyama | [Yamanashi official tourism — ropeway location](https://www.yamanashi-kankou.jp/fc/location/17/17009.html) |
| `photo-183` — Kadoya Shoten | [Fuji Five Lakes tourism listing](https://fujisan.ne.jp/sightseeing/1860/) |
| `photo-179`, `photo-180` — Nagahama Furusato Festival, 15 August 2026 | [Fujikawaguchiko Town — Nagahama Furusato Festival](https://www.town.fujikawaguchiko.lg.jp/ka/info.php?if_id=740); [2026 event listing](https://www.walkerplus.com/event/ar0419e195711/data.html) |
| `photo-201` — CRYSTA Nagahori | [CRYSTA Nagahori — official access information](https://global.crystaweb.jp/en/access/) |

## Traveller and companion accounts

Traveller-confirmed corrections are reflected in the corresponding `data/archive.js` records and their curated relationships. These include the separation of Satyam 1 from the Satyam No. 7 chemical plant, the distinction between Odawara Castle and Ueno Castle (Iga-Ueno), the identification of Ueno-ebisumachi, the Lake Kawaguchi boat landing, and the Nagahama fireworks.

The source wording for the Kadoya Shoten contact is retained in the photo record and [Miura / Kadoya Shoten contact note](./contacts/kadoya-shoten-miura.md). DYNAKYRIS's separate account of the Kyoto shop visit remains in [the companion diary extracts](./dynakyris-japan-corroborations-2026-11-27.md). Takismana's Katori and Fujisan accounts remain separate first-person sources.
