# EXIF Geolocation Export Review — 7 December 2026

**Branch:** game-design  
**Purpose:** Reconcile the five supplied photo-location exports with the existing archive and photo reconciliation record. This is a review ledger, not a new canonical place database.  
**Inputs:** photo_locations1.txt through photo_locations5.txt; current data/archive.js; docs/PHOTO_LOCATION_RECONCILIATION_2026-12-07.md.  
**Status:** Export inventory completed; event and place confirmations remain open.

## 1. Export inventory

| Export               |   Entries | GPS present |    No GPS | DateTimeOriginal present |
| -------------------- | --------: | ----------: | --------: | -----------------------: |
| photo_locations1.txt |       743 |         346 |       397 |                      737 |
| photo_locations2.txt |       688 |         271 |       417 |                      687 |
| photo_locations3.txt |       313 |         272 |        41 |                      310 |
| photo_locations4.txt |       523 |         409 |       114 |                      518 |
| photo_locations5.txt |        73 |           1 |        72 |                       72 |
| **Total**            | **2,340** |   **1,299** | **1,041** |                **2,324** |

All 2,340 filenames are unique across the five exports. The exports span 21 July through 20 August 2026. The filenames, EXIF DateTimeOriginal and event dates must remain separate values. Some files were exchanged between devices, so a filename/EXIF mismatch does not by itself prove that either value is wrong.

The absence of GPS in 1,041 entries is not, by itself, evidence that their archive location is missing. A location may be established by the image, an attributed recollection, a diary, another record or a previously confirmed sequence. Conversely, a GPS point does not automatically establish the named place or event.

## 2. Handling rules

1. Keep the original filename exactly as exported.
2. Preserve DateTimeOriginal exactly as a source value; do not apply a blanket timezone correction.
3. Preserve latitude, longitude, altitude and horizontal accuracy as supplied. Do not round source values in the canonical record.
4. Treat high horizontal-accuracy values as weak location evidence. Several exports contain values above 1,000 m, including one around 2,369 m.
5. Treat unusually high altitude values as anomalies to review, not as proof of a ground visit. The exports include two 21 July entries at approximately 9,481.9 m and a sequence on 20 August from approximately 6,186.9 m to 6,896.6 m.
6. Do not project an in-flight or otherwise anomalous GPS point onto a visited place.
7. A coordinate cluster can support a broad locality or a candidate event sequence; it cannot alone prove the exact venue, participant, purpose or narrative.
8. Do not create a route merely by connecting consecutive GPS points. A route needs a supported travel sequence and explicit uncertainty where the path is incomplete.
9. Do not copy raw export text into visitor-facing captions. Keep evidence and review notes in the appropriate editorial/reconciliation layer.
10. Do not edit canonical archive fields based on an unconfirmed candidate. Record the question and the source basis first.

## 3. Cross-check against existing archive work

The existing 7 December reconciliation remains the primary record for assignments already researched or confirmed. In particular, do not re-open or duplicate its accepted work for:

- 5 August — Yamanaka Deguchi Inari Jinja, photo-11.
- 9 August — Tagonoura Minato Park sequence, photo-02 and photo-132.
- 1 August — Mt. Fuji Station/bus-terminal area, photo-105.
- 11 August — Kyoto city-level assignment for photo-77; the export cluster does not establish every exact stop.
- 8 August — Niikura Tunnel, including the SOS telephone sequence.
- 12 August — Shinsaibashi, Osaka, including photo-272.
- 19 August — road to Katori Jingu and Katori Station, including photo-273 and photo-274.
- 15 August — Oku-Kawaguchiko / Nagahama Furusato Festival fireworks context for photo-180. Preserve its conflicting basename as provenance; do not reassign it to 2 August.

The two fireworks evenings must stay separate: 2 August at Lake Saiko (probable Saiko Ryūgū Festival) and 15 August at Oku-Kawaguchiko / Nagahama. The second event's media naming anomaly is not a reason to merge the events.

## 4. Date clusters requiring contextual review

The following are clusters observed in the raw exports. Coordinates are rounded here only to make clusters readable; the original files retain full precision. These are **review candidates**, not canonical place assignments.

| Date      | Observed cluster / evidence                                                                                                                                                                                    | Safe statement now                                                                                                                                                                                                                                                      | What remains unconfirmed                                                                                                                                                                                                                                         |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 21 July   | Groups near 40.082, 116.609 and 40.097, 116.592; another group near 35.545, 139.769; two points near 34.954, 136.762 with altitude about 9,481.9 m                                                             | Owner confirms there was a China stopover before arrival in Japan; the Beijing-area cluster is consistent with the existing Beijing airport diary entry                                                                                                                 | The exact ownership of each GPS sample and whether the 9,481.9 m points are in-flight metadata remain source-level checks                                                                                                                                        |
| 24 July   | 14 points around 35.702, 139.755, plus smaller Tokyo-area groups                                                                                                                                               | A concentrated Tokyo visit is supported by the coordinate cluster                                                                                                                                                                                                       | Exact destination, activity and which records belong to that stop                                                                                                                                                                                                |
| 25 July   | 23 points around 35.485, 138.605, with smaller adjacent groups; daily-2026-07-25 records the Shojiko night drive and first Uno-Misaki Tunnel encounter                                                         | Owner confirms this cluster/day corresponds to the Uno-Misaki Tunnel encounter; the event is already described in daily-2026-07-25                                                                                                                                      | Exact photo-to-coordinate matching and the exact camera point inside/around the tunnel remain to be checked                                                                                                                                                      |
| 28 July   | 9 points around 35.371, 139.025 late in the EXIF sequence and separate Tokyo-area points around 35.690, 139.702 earlier; photo-117/photo-118 lie near 35.3704, 139.0245                                        | Owner describes a forest walk beginning at “Saikoneon” and ending at Gokodai summit, but the date/record association is not yet clear                                                                                                                                   | Existing daily-2026-07-28 describes a Tokyo trip/return drive; photo-117/photo-118 GPS is in the Yamakita area, not the Aokigahara/Gokodai area. Do not attach the forest route to 28 July or reassign those photos until the date and GPS conflict are resolved |
| 3 August  | GPS cluster around 35.453, 138.756 matches the geocoded location of Kawaguchiko Field Center / Funatsu Tainai; photo-125 is a cave-interior image at 10:44 without GPS; later museum images begin around 11:07 | Owner says the cave was around Aokigahara and supplied Koba-san’s description of a Tainai shrine/cave; the Funatsu Tainai at Kawaguchiko Field Center is a strong candidate because its official description matches the geology, shrine entrance and womb-like passage | The exact photo-125 identification remains provisional until owner/source confirmation; other nearby 3 August clusters may represent separate stops                                                                                                              |
| 11 August | Several substantial groups in Kyoto, including approximately 35.039, 135.729; 34.989, 135.768; 34.998, 135.771; and 35.004, 135.763                                                                            | Kyoto is supported; the day contains multiple geographically distinct clusters                                                                                                                                                                                          | Which landmarks or events correspond to each cluster. The northern group is a Kinkaku-ji-area candidate only, pending confirmation                                                                                                                               |
| 12 August | Osaka groups around 34.673–34.674, 135.499 and 34.687–34.688, 135.525; a separate group around 34.770, 136.127                                                                                                 | Shinsaibashi is already established for the relevant street sequence; the exports include another group in Osaka and another point sequence away from the main Osaka groups                                                                                             | Whether the 34.687/135.525 group is an Osaka Castle Park visit; what the 34.770/136.127 group represents                                                                                                                                                         |
| 14 August | Repeated groups around 35.247, 139.161 and 35.249, 139.155–.157                                                                                                                                                | A coherent visit/stop is likely from repeated high-accuracy positions                                                                                                                                                                                                   | The town, landmark, event and whether the cluster represents one stop or several nearby stops                                                                                                                                                                    |
| 20 August | Eight points near 35.548, 139.772 and a later sequence between longitudes 139.235 and 138.876 at altitudes around 6,186–6,896 m                                                                                | The first group is consistent with an airport-area sequence; the later data is anomalous and strongly suggests an airborne segment                                                                                                                                      | Whether this is the return/departure flight and which location, if any, should be shown as a ground visit                                                                                                                                                        |

### Other useful clusters

- 13 August: the owner has already identified the day with the event label “Saikoneon”. Keep this event label attributed to the owner; the precise site and which GPS cluster/photos belong to the event still need source review.
- 22–23 July: multiple groups around the Lake Saiko / Kawaguchiko region. They can be used to cross-check day accounts, but exact locations should follow visible signs, known venues or owner recollection rather than coordinate proximity alone.
- 26–27 July: several clusters around Kawaguchiko and the Mount Ashiwada / Gokodai area. Existing named assignments should be preserved; unlabelled clusters remain candidate stops.
- 29–31 July: repeated clusters around the Fuji Five Lakes region. Use as chronology cross-checks, not as automatic venue IDs.
- 1 August: many high-altitude points around 35.364, 138.734 with recorded altitudes around 3,727–3,731 m, consistent with the already documented Mount Fuji climb. Retain the raw readings; do not convert them into additional place entities.
- 2 August: clusters near Lake Saiko, consistent with the separate fireworks evening already described in the reconciliation note.
- 9–10 August: Tagonoura and Kawaguchiko-area sequences already partly represented in the archive. Existing confirmed names take precedence over new inferred names.
- 15–18 August: clusters around the Kawaguchiko lakeside area, useful for checking the festival account and subsequent visit sequence.
- 19 August: cluster near Katori (around 35.887, 140.527) and later Haneda-area sequence; Katori road/station assignments are already present.

## 5. Existing unresolved archive location review

The prior photo reconciliation lists these 16 records without metadata.locations:

photo-43, photo-47, photo-55, photo-106, photo-107, photo-108, photo-117, photo-118, photo-125, photo-204, photo-205, photo-218, photo-229, photo-231, photo-246, photo-284.

Before any edit, re-check each exact record in data/archive.js and compare it with its image, event/day body, EXIF export and any attributed recollection. The list is a review starting point, not a guarantee that the current catalogue has not since changed. Leave a record unresolved where no defensible assignment exists.

Additional context from the current record descriptions:

- photo-43: an airport-hotel interior sequence; the hotel and airport are unnamed.
- photo-47: a grocery shelf; no branch or town has been identified.
- photo-106: a stone marker whose inscription is unreadable.
- photo-107: collected BOSS coffee cans; recollection is recorded, but not a precise location.
- photo-108: rainy city drive on a return journey, with Osaka more likely than Tokyo; exact route is unresolved.
- photo-117 and photo-118: likely related images from an unnamed roadside/warehouse waterway stop during the 28 July return drive; exact site unresolved.
- photo-125: cave passage visited with Koba-san; exact cave name unresolved.
- photo-218: spider on an interior wall; no reliable place is identified.
- photo-284: campsite quiet-hours/fireworks prohibition notice; specific campsite unresolved.

The remaining entries (photo-55, photo-204, photo-205, photo-229, photo-231 and photo-246) also require direct record/image review before proposing a location. Do not infer their locations from unrelated metadata.

## 5A. Filename-stem cross-match against the 16 outstanding catalogue records

I compared the actual current catalogue filenames for the 16 records listed in the earlier reconciliation note against all five exports. The match ignores the extension only; it does not assume two different files with similar names are identical.

| Record    | Catalogue filename  | Matching export filename(s)              | DateTimeOriginal                    | GPS result                                         | Review implication                                                                                                                           |
| --------- | ------------------- | ---------------------------------------- | ----------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| photo-43  | addition_1 (20).jpg | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-47  | 30.7.26.19.49.jpg   | 30.7.26.19.49.JPEG                       | 2026-07-30 22:49:56                 | 35.4908917, 138.7430278; altitude 892.9 m; ±35.6 m | GPS is available; use as a locality clue, not a named shop identification                                                                    |
| photo-55  | addition_1 (32).jpg | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-106 | 2.8.26.16.20.png    | 2.8.26.16.20.JPEG                        | 2026-08-02 19:20:26                 | no GPS                                             | DateTimeOriginal differs from the filename label by about three hours                                                                        |
| photo-107 | 8.8.26.15.21-2.png  | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-108 | 12.8.26.15.49.png   | 12.8.26.15.49.JPEG                       | 2026-08-12 18:49:00                 | no GPS                                             | DateTimeOriginal differs from the filename label by exactly three hours                                                                      |
| photo-117 | 28.7.26.20.43-2.png | 28.7.26.20.43-2.JPEG                     | 2026-07-28 23:43:52                 | 35.3704000, 139.0244917; altitude 187.8 m; ±4.7 m  | High-confidence coordinate near the Yamakita area in Kanagawa; exact stop is not established                                                 |
| photo-118 | 28.7.26.20.56-3.png | 28.7.26.20.56-3.JPEG                     | 2026-07-28 23:56:04                 | 35.3707194, 139.0250083; altitude 185.7 m; ±2.0 m  | High-confidence coordinate about 50 m from photo-117; likely the same stop, subject to owner confirmation                                    |
| photo-125 | 3.8.26.10.44-5.png  | 3.8.26.10.44-5.JPEG                      | 2026-08-03 13:44:29                 | no GPS                                             | DateTimeOriginal differs from the filename label by about three hours; cave identity remains unconfirmed                                     |
| photo-204 | addition_5 (2).jpg  | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-205 | addition_5 (3).jpg  | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-218 | 26.7.26.17.45.jpg   | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-229 | addition_5 (27).jpg | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-231 | addition_5 (29).jpg | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-246 | addition_5 (44).jpg | —                                        | not in these exports                | no matching export row                             | Still no export evidence for this file                                                                                                       |
| photo-284 | 26.7.26.19.27.jpg   | 26.7.26.19.27.JPEG and 26.7.26.19.27.JPG | 2026-07-26 22:27:45 in both entries | no GPS in either entry                             | Same filename stem appears twice with different extensions in two exports; preserve both export observations until image identity is checked |

### Important reading of this comparison

- **3 of the 16** outstanding records have GPS rows in the supplied exports: photo-47, photo-117 and photo-118. Their canonical `metadata.locations` are still unresolved in the inspected catalogue. The coordinates should be reviewed against the original image and owner recollection before adding a place.
- **4 more** have a matching DateTimeOriginal but no GPS: photo-106, photo-108, photo-125 and photo-284.
- **9 records** do not have a matching filename stem in these five exports: photo-43, photo-55, photo-107, photo-204, photo-205, photo-218, photo-229, photo-231 and photo-246. This means the supplied exports do not contain those filenames; it does not prove that no other source can establish their location.
- For the seven matched dated records (photo-47, photo-106, photo-108, photo-117, photo-118, photo-125 and photo-284), DateTimeOriginal is approximately three hours later than the filename time. Seconds vary by capture. Preserve both values. This repeated pattern may be device/clock/timezone provenance, but the exports alone do not explain it. Do not apply a three-hour correction automatically.
- The two photo-284 export entries have the same DateTimeOriginal and no GPS, but different file extensions. Do not count them as two distinct photographs or collapse them without checking the underlying images.

Google Maps coordinate links from the exports:

- [photo-47](https://www.google.com/maps?q=35.4908917,138.7430278)
- [photo-117](https://www.google.com/maps?q=35.3704,139.0244917)
- [photo-118](https://www.google.com/maps?q=35.3707194,139.0250083)

## 5B. Owner responses received — 7 December 2026

The following answers were supplied by the project owner. They are attributed recollections/identifications, not automatically promoted to documentary metadata.

| Question / date                      | Owner response                                                                                                                                                                                                                           | Review treatment                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 21 July — China transit              | “Yes, we've been in China stopover.”                                                                                                                                                                                                     | Mark the China stopover as owner-confirmed recollection. This aligns with the existing `daily-2026-07-21` entry for Beijing Airport and departure to Haneda. Keep the original diary departure timestamp flagged for verification; the answer confirms the stopover, not every GPS timestamp.                                                                                                                                                                    |
| Filename time vs. DateTimeOriginal   | Owner does not know the cause and suggests it may be a timezone difference.                                                                                                                                                              | Preserve both raw values. Record timezone difference as an owner-suggested possibility only, not a verified explanation or correction rule.                                                                                                                                                                                                                                                                                                                      |
| 25 July — Uno-Misaki                 | Owner identifies the encounter as the Uno-Misaki Tunnel encounter.                                                                                                                                                                       | This agrees with `daily-2026-07-25`, which describes the Shojiko night drive, first encounter with Uno-Misaki Tunnel and recordings made there. The dense 35.485, 138.605 cluster can now be associated with that day's tunnel encounter at event level; do not invent an exact camera point.                                                                                                                                                                    |
| Forest route / Gokodai               | Owner recalls a walk through the forest, starting at “Saikoneon” and ending at Gokodai summit; “everything was somewhere in that forest locations.”                                                                                      | Record the route as owner recollection with an unassigned date/record set. The owner previously identified 13 August with “Saikoneon”, but the answer was given to the 28 July photo question. Current `daily-2026-07-28` describes Tokyo/Harajuku and a return drive, while photo-117/photo-118 carry GPS near Yamakita, Kanagawa. Do not alter 28 July or relabel those photos until the owner clarifies the date and whether those photos belong to the walk. |
| 3 August — cave area                 | Owner says it was somewhere around Aokigahara and will provide more precise information later.                                                                                                                                           | Keep the broad Aokigahara-area recollection, not an exact location. Koba-san’s message provides a strong Tainai-cave lead; see the candidate assessment below.                                                                                                                                                                                                                                                                                                   |
| Koba-san’s itinerary/context message | Owner supplied Koba-san’s description of a Tainai shrine/cave, its tree-mold formation and womb/rebirth symbolism, plus a former Aum Shinrikyo facility site that had become a park and a drive along the Aokigahara side of the forest. | Treat the message as attributed itinerary/context evidence. It is not, by itself, proof of which cave or former Aum facility the photographs show.                                                                                                                                                                                                                                                                                                               |

### Funatsu Tainai — strong candidate for photo-125, not yet confirmed

The strongest current match is **Funatsu Tainai Lava Tree Molds (船津胎内樹型)**, entered through **Utsumuro Sengen Shrine / Funatsu Tainai Shrine** at the **Kawaguchiko Field Center, 6603 Funatsu, Fujikawaguchiko, Yamanashi**.

Why this candidate fits:

- Koba-san’s explanation of tree trunks being engulfed by lava, then leaving hollow forms, matches the official description of lava tree molds.
- The official Field Center describes the shrine as containing the cave entrance, with rib-like walls, a womb-like interior and a combined passage about 70 metres long.
- The official tourism information says the Tainai can be visited throughout the year; the Field Center's current information lists June–August as open every day.
- The 3 August export cluster around 35.453, 138.756 matches the geocoded location of the Field Center (the source address is Funatsu 6603). The export does not yet establish that photo-125 itself was taken there; that image has no GPS and is timestamped 10:44.
- The existing diary places museum photographs later that morning, from about 11:07 onward, which is compatible with—but does not prove—the candidate sequence.

Useful references:

- [Kawaguchiko Field Center — official facility and Tainai description](https://www.fkchannel.jp/facility-02)
- [Yamanashi Official Travel Guide — Funatsu Lava Tree Molds](https://www.yamanashi-kankou.jp/english/explore-by-area/fujisan-fujigoko/funatsu-lava-tree-molds.html)
- [Japan Tourism Agency — The Funatsu Tainai](https://www.mlit.go.jp/tagengo-db/en/R2-00114.html)
- [Shizuoka Prefecture — Mt. Fuji World Heritage component list](https://www.pref.shizuoka.jp/kankosports/kanko/mtfuji/1002809/1002802/1020132.html)

There are multiple Tainai sites, including Yoshida Tainai, so do not replace the current unknown with “Funatsu Tainai” until the owner confirms that this is the cave in the photograph.

### Gokodai — geographical meaning of the owner’s route description

The name **Gokodai (五湖台)** is used for the summit/viewpoint on **Mount Ashiwada (足和田山)**. The official Yamanashi tourism guide describes the trail running through Koyodai, Sankodai and Mt. Ashiwada/Gokodai; the Japan Tourism Agency description notes that the Koyodai viewpoint looks across the Aokigahara Jukai forest. This supports the broad forest/ridge geography in the owner’s recollection, but not yet the route date or exact “Saikoneon” starting point.

References:

- [Yamanashi Official Travel Guide — Mt. Ashiwada / Gokodai](https://www.yamanashi-kankou.jp/kankou/spot/p1_4757.html)
- [Japan Tourism Agency — Koyodai, Sankodai and Mt. Ashiwada](https://www.mlit.go.jp/tagengo-db/R1-00143.html)
- [Narusawa official tourism guide — Koyodai, Sankodai and Gokodai](https://narusawa-kanko.jp/koyodai.html)

### Former Aum facility / park — do not conflate sites

The 3 August event body already records a visit with Koba-san to the former Kamikuishiki compound and labels the photographed clearing **Satyam 1** (`photo-173`, with an earlier ridge/lookout view in `photo-127`). Koba-san’s message about a former facility site becoming a park is consistent with the broader Kamikuishiki history, but it does not independently prove that the park in the message is the exact Satyam 1 location.

The Ministry of Justice / Public Security Intelligence Agency archive lists multiple Aum facilities in the Kamikuishiki compound and separately lists Seiryū Seisha in Tomizawa. The academic history describes the former Kamikuishiki commune site becoming a publicly maintained park with a cenotaph, but notes that the park later closed in 2001. Keep the specific place identity separate until the owner confirms which site Koba-san meant and which one was visited.

References:

- [Japan PSIA — Aum archive: facility locations](https://www.moj.go.jp/psia/aumarchive/location/)
- [Academic history — Commemorating Crisis: State, Media, and Civil Responses to the Aum Affair](https://academic.oup.com/british-academy-scholarship-online/book/44964/chapter/385185926)
- [Japan PSIA — Aum archive: incident summaries](https://www.moj.go.jp/psia/aumarchive/incident/)

## 6. Owner confirmation queue — 7 December snapshot (status updated below)

These questions are confirmations, not assumptions. Answers should be attributed to the owner and recorded as recollection unless corroborated by direct source material. The first question batch has been answered; the remaining high-impact questions are listed below.

### Outstanding questions after the 7 December owner responses

1. **Forest route date and photo assignment:** Is the walk from “Saikoneon” to Gokodai summit the 13 August Saikoneon outing, or was it a separate date? Should any of `photo-117` / `photo-118` be associated with that walk, despite their July 28 timestamps and GPS points around Yamakita?
2. **Aum-related park:** Was the former facility site Koba-san described the same former Kamikuishiki / Satyam 1 clearing represented by `photo-173` and `photo-127`, or was it a different former Aum site?
3. **Tainai cave:** Does Funatsu Tainai / Utsumuro Sengen Shrine at the Kawaguchiko Field Center look like the cave in `photo-125` or the place Koba-san took you to? It is a strong candidate, not a confirmed identification.

The filename-time cause remains unknown; no additional question is needed until further device/timezone evidence appears. The owner has said that more precise cave information may follow later, so do not pressure for an exact name now. “I don't remember” remains a valid answer.

### Other unresolved clusters — next batches after the current confirmations

- **30 July — grocery store (`photo-47`):** Was this shelf photographed near Kawaguchiko/Fujikawaguchiko, or somewhere else? GPS 35.4908917, 138.7430278 (±35.6 m) is available, but it does not identify the exact shop. [Open coordinate](https://www.google.com/maps?q=35.4908917,138.7430278)
- **24 July — Tokyo stop:** What place or activity does the cluster around 35.702, 139.755 represent? Was it near Tokyo Dome/Korakuen, or somewhere else?
- **11 August — Kyoto:** Which landmarks/events correspond to the 35.039, 135.729, 34.989, 135.768, 34.998, 135.771 and 35.004, 135.763 clusters? Is the northern cluster the Kinkaku-ji visit?
- **12 August — Osaka / transit:** Was the 34.687–34.688, 135.525 cluster an Osaka Castle Park visit? What does the separate 34.770, 136.127 sequence represent?
- **14 August — unlabelled destination:** What town, coast or venue did you visit around 35.247, 139.161? If the name is forgotten, what was the activity or reason for the stop?
- **20 August — departure:** Was 20 August the return flight out of Japan? Should the 6.2–6.9 km altitude sequence be classified as airborne rather than a ground location?

An answer such as "I don't remember" is valid. Keep the field unknown and preserve the evidence without forcing an identification.

## 6A. M11.4 source review — 17 December 2026

**Task:** [JH-ARC-004 — M11.4 Owner Confirmation and Uncertainty Closure](agents/tasks/JH-ARC-004_M11.4_OWNER_CONFIRMATION_AND_UNCERTAINTY_CLOSURE.md)  
**Status:** IN PROGRESS — source cross-checks recorded; owner decisions remain open.  
**Scope:** documentation/evidence only. No canonical archive, relationship, event, media or visitor-facing files changed.

### Evidence-backed cross-checks since the 7 December queue

| Cluster                                                  | Cross-check                                                                                                                                                   | Current disposition                                                                                                                       |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 11 August — Kyoto, approximately 35.039 / 135.729        | Kinkaku-ji is published at approximately this coordinate, and the August road-trip document explicitly records a Kinkaku-ji visit.                            | Strong candidate for this cluster; exact cluster-to-visit association still awaits owner confirmation. Do not add a new photo/place link. |
| 12 August — Osaka, approximately 34.687–34.688 / 135.525 | Consistent with Osaka Castle Park. Existing `photo-196` and `photo-197` are dated 12 August and already identify Osaka Castle / Osaka.                        | Cross-corroborated against current archive records. No new record or map point.                                                           |
| 12 August — approximately 34.770 / 136.127               | Matches Iga-Ueno Castle. Existing `photo-172` is dated 12 August and already identifies Ueno Castle (Iga-Ueno), Iga City and Mie.                             | Cross-corroborated against an existing record. No new record or map point.                                                                |
| 14 August — approximately 35.247 / 139.161               | Consistent with the Miyukihama / Odawara coastal area. Existing `photo-91`, `photo-92`, `photo-202`, `photo-247` and `photo-250` already carry that locality. | Cluster association is supported at locality level. The exact camera position on the shoreline remains unestablished.                     |

External coordinate checks used as corroboration only: [Kinkaku-ji coordinate reference](https://lineageproject.ca/buddhism/en/tree/places/gm16_p_kinkakuji/); [West Japan Railway — Osaka Castle Park](https://www.westjr.co.jp/global/en/ticket/hokuriku-arch-pass/Explore_Japan/spot/osaka/osaka-castle-park/index.html); [Iga-Ueno Castle](https://en.wikipedia.org/wiki/Iga_Ueno_Castle); [MapFan — Miyukihama](https://mapfan.com/spots/SCC%2CJ%2CE3J5). Accessed 17 December 2026.

These matches do not justify changing `metadata.locations` or the typed relationship graph. A coordinate can corroborate a cluster only when the existing archive/date context also agrees.

### Previously received owner responses — current disposition

- **21 July China stopover:** owner-confirmed as recollection and consistent with `daily-2026-07-21`. Closed at the stopover/transit level only; this does not identify every GPS sample or resolve the high-altitude points.
- **25 July Uno-Misaki encounter:** owner-confirmed and consistent with `daily-2026-07-25`. Closed at event/day-cluster level; exact camera positions remain unknown.
- **Filename / DateTimeOriginal offset:** owner does not know the cause. Closed as an explicit unknown; preserve both source values and do not apply a universal timezone correction.
- **Forest route from “Saikoneon” to Gokodai:** recollection retained, but date and record assignment remain open. Do not attach it to 28 July or to `photo-117` / `photo-118` on the available evidence.
- **3 August cave:** owner’s broad “around Aokigahara” recollection is retained. Funatsu Tainai remains a candidate only; the exact cave is not confirmed and `photo-125` has no GPS.
- **13 August “Saikoneon”:** retain the owner-provided label as an attributed event/day identification. The exact venue, photo set and route association remain unassigned.
- **Former Aum-related park:** the 3 August event document identifies `photo-173` and `photo-127` as the Satyam 1 / former Kamikuishiki site. This does not prove that the separate park described in Koba-san’s message is the same exact site; keep the statements distinct.

### Current record-level uncertainty

The 16 records listed in section 5 remain without `metadata.locations`. The catalogue was rechecked for their current descriptions and relationships:

| Records                               | Current finding                                                                                                                                       | Disposition                                                                                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `photo-43`, `photo-55`                | Airport-hotel sequence and yōkai display respectively; neither has a matching row in the five EXIF exports.                                           | Keep venue/date unknown.                                                                           |
| `photo-47`                            | Export GPS 35.4908917, 138.7430278 (±35.6 m); the row does not identify the grocery branch.                                                           | Keep exact shop unknown; GPS remains a clue, not a named venue.                                    |
| `photo-106`, `photo-108`, `photo-284` | DateTimeOriginal is about three hours later than the filename label; no GPS in the matched rows.                                                      | Preserve both times. Do not apply a blanket correction.                                            |
| `photo-107`                           | BOSS cans and Julia’s recollection of the packaging; no matching export row.                                                                          | Keep the exact vending machine/place unknown.                                                      |
| `photo-117`, `photo-118`              | High-accuracy points near Yamakita, Kanagawa, on 28 July; current descriptions place them at an unnamed waterway/bridge stop during the return drive. | Keep the exact site unnamed; do not connect to the Saikoneon–Gokodai forest route.                 |
| `photo-125`                           | Cave-interior image, broad Aokigahara-area recollection, no GPS; Funatsu Tainai is only a candidate.                                                  | Keep exact cave unknown.                                                                           |
| `photo-204`, `photo-205`              | Lake Motosu is only a tentative recollection for `photo-204`; `photo-205` shows boats on unidentified water.                                          | Keep both place/event identities unresolved.                                                       |
| `photo-218`                           | Catalogue date is `2026-07-26T17:45`, but its description says the exact date remains unknown.                                                        | Flag date-field/description inconsistency for source review; do not silently rewrite either field. |
| `photo-229`                           | Description and `daily-2026-07-31` already preserve the SAIKONEON refrigerator / birthday-preparation context.                                        | Narrative context is present; do not infer a new structured map location or map pin.               |
| `photo-231`                           | Linked to the Nojima Fujiyoshida laptop-purchase memory, but the description explicitly says the image is not claimed to be inside the shop.          | Do not assign Nojima as the photograph’s location.                                                 |
| `photo-246`                           | Nintendo DS music interface; related to `voice-takismana` and the August road-trip chapter.                                                           | Exact performance/event match remains unknown.                                                     |

The seven matched filename/EXIF rows remain `photo-47`, `photo-106`, `photo-108`, `photo-117`, `photo-118`, `photo-125` and `photo-284`. Preserve filename time, DateTimeOriginal, altitude and horizontal accuracy as separate values.

### Owner decisions still required

1. **Forest route:** Is the Saikoneon–Gokodai walk the 13 August outing or another date? Are `photo-117` / `photo-118` unrelated to that walk and solely part of the 28 July Yamakita-area return stop?
2. **Cave:** Does Funatsu Tainai identify the cave in `photo-125`? An explicit “unknown / I do not remember” is acceptable.
3. **Koba-san’s park:** Was the park in the separate message the same Satyam 1 / former Kamikuishiki site, or a different place?
4. **30 July grocery shelf:** Can the shop in `photo-47` be named, or should it remain a coordinate-only clue?
5. **24 July Tokyo cluster:** Can the 35.702 / 139.755 cluster be connected to a known stop, or should it remain Tokyo-level only?
6. **11 August Kyoto:** Can the Kinkaku-ji candidate and the remaining 34.989 / 135.768, 34.998 / 135.771 and 35.004 / 135.763 clusters be assigned from memory?
7. **20 August departure:** Was this the return flight out of Japan? Should the 6.2–6.9 km altitude sequence be retained as airborne rather than ground-location evidence?
8. **`photo-218` date wording:** Is the catalogue capture date of 26 July correct, with only the exact place unknown, or is the date itself uncertain?

“I do not remember” remains a valid answer. No proposed answer is to be promoted into canonical data until confirmed or directly sourced. The 12 August and 14 August cross-checks above reduce the queue but do not close M11.4.

## 7. Update protocol after confirmation

For each answer:

1. Record the owner's exact identification and whether it is recollection, inference or documentary confirmation.
2. Link the answer to the affected stable archive IDs and the exact export filenames.
3. Decide the appropriate location precision (named venue, district, city, prefecture or unknown).
4. Update the canonical archive record only after reviewing the source and confirming the wording.
5. Add/adjust a typed relationship only if the relationship itself is supported.
6. Regenerate the media manifest or indexes only if their canonical inputs changed.
7. Re-run archive/game validation and report the exact output. Do not claim a test was run if the repository environment was not available.

No new canonical place registry or alternate location database is created by this audit. M12 must approve the event/place contract before such a structure is introduced.
