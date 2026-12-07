# EXIF Geolocation Export Review — 7 December 2026

**Branch:** game-design  
**Purpose:** Reconcile the five supplied photo-location exports with the existing archive and photo reconciliation record. This is a review ledger, not a new canonical place database.  
**Inputs:** photo_locations1.txt through photo_locations5.txt; current data/archive.js; docs/PHOTO_LOCATION_RECONCILIATION_2026-12-07.md.  
**Status:** Export inventory completed; event and place confirmations remain open.

## 1. Export inventory

| Export | Entries | GPS present | No GPS | DateTimeOriginal present |
|---|---:|---:|---:|---:|
| photo_locations1.txt | 743 | 346 | 397 | 737 |
| photo_locations2.txt | 688 | 271 | 417 | 687 |
| photo_locations3.txt | 313 | 272 | 41 | 310 |
| photo_locations4.txt | 523 | 409 | 114 | 518 |
| photo_locations5.txt | 73 | 1 | 72 | 72 |
| **Total** | **2,340** | **1,299** | **1,041** | **2,324** |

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

| Date | Observed cluster / evidence | Safe statement now | What remains unconfirmed |
|---|---|---|---|
| 21 July | Groups near 40.082, 116.609 and 40.097, 116.592; another group near 35.545, 139.769; two points near 34.954, 136.762 with altitude about 9,481.9 m | The export shows a multi-stage travel sequence with airport-area and anomalous high-altitude points | Whether this was a Beijing stopover before Tokyo/Haneda, and whether the high-altitude points are in-flight metadata |
| 24 July | 14 points around 35.702, 139.755, plus smaller Tokyo-area groups | A concentrated Tokyo visit is supported by the coordinate cluster | Exact destination, activity and which records belong to that stop |
| 25 July | 23 points around 35.485, 138.605, with smaller adjacent groups | There is a concentrated location sequence on the same date as the existing daily-2026-07-25 material | The named locality/venue and its relationship to the day's event account and Memory Weave sources |
| 28 July | 9 points around 35.371, 139.025 late in the EXIF sequence and separate Tokyo-area points around 35.690, 139.702 earlier | The exports show movement between distinct areas on a day already described as a road journey | Which points correspond to the user's remembered road-to-Tokyo sequence and which are genuine stops rather than travel/GPS samples |
| 3 August | Separate groups around 35.453, 138.756; 35.454, 138.742; and 35.428, 138.611. One archive image, photo-125, is described as a cave passage visited with Koba-san | Several nearby but distinct coordinate groups exist; the cave visit is supported by the owner's recollection | Which group corresponds to the cave entrance/interior, the cave's name, and whether the other groups represent separate stops |
| 11 August | Several substantial groups in Kyoto, including approximately 35.039, 135.729; 34.989, 135.768; 34.998, 135.771; and 35.004, 135.763 | Kyoto is supported; the day contains multiple geographically distinct clusters | Which landmarks or events correspond to each cluster. The northern group is a Kinkaku-ji-area candidate only, pending confirmation |
| 12 August | Osaka groups around 34.673–34.674, 135.499 and 34.687–34.688, 135.525; a separate group around 34.770, 136.127 | Shinsaibashi is already established for the relevant street sequence; the exports include another group in Osaka and another point sequence away from the main Osaka groups | Whether the 34.687/135.525 group is an Osaka Castle Park visit; what the 34.770/136.127 group represents |
| 14 August | Repeated groups around 35.247, 139.161 and 35.249, 139.155–.157 | A coherent visit/stop is likely from repeated high-accuracy positions | The town, landmark, event and whether the cluster represents one stop or several nearby stops |
| 20 August | Eight points near 35.548, 139.772 and a later sequence between longitudes 139.235 and 138.876 at altitudes around 6,186–6,896 m | The first group is consistent with an airport-area sequence; the later data is anomalous and strongly suggests an airborne segment | Whether this is the return/departure flight and which location, if any, should be shown as a ground visit |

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

| Record | Catalogue filename | Matching export filename(s) | DateTimeOriginal | GPS result | Review implication |
|---|---|---|---|---|---|
| photo-43 | addition_1 (20).jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-47 | 30.7.26.19.49.jpg | 30.7.26.19.49.JPEG | 2026-07-30 22:49:56 | 35.4908917, 138.7430278; altitude 892.9 m; ±35.6 m | GPS is available; use as a locality clue, not a named shop identification |
| photo-55 | addition_1 (32).jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-106 | 2.8.26.16.20.png | 2.8.26.16.20.JPEG | 2026-08-02 19:20:26 | no GPS | DateTimeOriginal differs from the filename label by about three hours |
| photo-107 | 8.8.26.15.21-2.png | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-108 | 12.8.26.15.49.png | 12.8.26.15.49.JPEG | 2026-08-12 18:49:00 | no GPS | DateTimeOriginal differs from the filename label by exactly three hours |
| photo-117 | 28.7.26.20.43-2.png | 28.7.26.20.43-2.JPEG | 2026-07-28 23:43:52 | 35.3704000, 139.0244917; altitude 187.8 m; ±4.7 m | High-confidence coordinate near the Yamakita area in Kanagawa; exact stop is not established |
| photo-118 | 28.7.26.20.56-3.png | 28.7.26.20.56-3.JPEG | 2026-07-28 23:56:04 | 35.3707194, 139.0250083; altitude 185.7 m; ±2.0 m | High-confidence coordinate about 50 m from photo-117; likely the same stop, subject to owner confirmation |
| photo-125 | 3.8.26.10.44-5.png | 3.8.26.10.44-5.JPEG | 2026-08-03 13:44:29 | no GPS | DateTimeOriginal differs from the filename label by about three hours; cave identity remains unconfirmed |
| photo-204 | addition_5 (2).jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-205 | addition_5 (3).jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-218 | 26.7.26.17.45.jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-229 | addition_5 (27).jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-231 | addition_5 (29).jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-246 | addition_5 (44).jpg | — | not in these exports | no matching export row | Still no export evidence for this file |
| photo-284 | 26.7.26.19.27.jpg | 26.7.26.19.27.JPEG and 26.7.26.19.27.JPG | 2026-07-26 22:27:45 in both entries | no GPS in either entry | Same filename stem appears twice with different extensions in two exports; preserve both export observations until image identity is checked |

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

## 6. Owner confirmation queue

These questions are confirmations, not assumptions. Answers should be attributed to the owner and recorded as recollection unless corroborated by direct source material. Start with the first five; keep the remainder for a later batch.

### First owner-question batch

1. **21 July — flight/arrival sequence:** Did the trip include a Beijing stopover before arriving at Haneda/Tokyo? The exports show coordinate clusters near 40.08, 116.61 and 35.55, 139.77, followed by anomalous points at 34.9543944, 136.7615667 with altitude around 9,481.9 m. Should those high-altitude points be treated as in-flight samples, not ground visits?
2. **Filename time vs. DateTimeOriginal:** For seven matched records (photo-47, photo-106, photo-108, photo-117, photo-118, photo-125 and photo-284), DateTimeOriginal is consistently about three hours later than the user-applied filename time. Does this correspond to a known device clock/timezone setting, an export convention, or something else? I will preserve both values regardless; this answer only clarifies their provenance.
3. **25 July — event identity:** What place or activity is represented by the dense cluster around 35.485, 138.605? Does it belong to the existing `daily-2026-07-25` account, or was there a separate event within that day?
4. **28 July — waterway/bridge stop:** Do `photo-117` and `photo-118` show the same stop on the drive toward Tokyo? Their GPS points (35.3704000, 139.0244917 and 35.3707194, 139.0250083) are about 50 m apart, with ±4.7 m and ±2.0 m accuracy. The coordinates are around the Yamakita area in Kanagawa; do you remember the bridge, roadside facility or reason for stopping? [Open photo-117 point](https://www.google.com/maps?q=35.3704,139.0244917) · [Open photo-118 point](https://www.google.com/maps?q=35.3707194,139.0250083)
5. **3 August — Koba-san cave:** Do you remember the name or general area of the cave Koba-san took you to? `photo-125` is the interior passage, but its matching EXIF row has no GPS. "A cave visit with Koba-san" is enough if the exact name is forgotten.

### Later questions — hold until the first batch is answered

- **30 July — grocery store (`photo-47`):** Was this shelf photographed near Kawaguchiko/Fujikawaguchiko, or somewhere else? GPS 35.4908917, 138.7430278 (±35.6 m) is available, but it does not identify the exact shop. [Open coordinate](https://www.google.com/maps?q=35.4908917,138.7430278)
- **24 July — Tokyo stop:** What place or activity does the cluster around 35.702, 139.755 represent? Was it near Tokyo Dome/Korakuen, or somewhere else?
- **11 August — Kyoto:** Which landmarks/events correspond to the 35.039, 135.729, 34.989, 135.768, 34.998, 135.771 and 35.004, 135.763 clusters? Is the northern cluster the Kinkaku-ji visit?
- **12 August — Osaka / transit:** Was the 34.687–34.688, 135.525 cluster an Osaka Castle Park visit? What does the separate 34.770, 136.127 sequence represent?
- **14 August — unlabelled destination:** What town, coast or venue did you visit around 35.247, 139.161? If the name is forgotten, what was the activity or reason for the stop?
- **20 August — departure:** Was 20 August the return flight out of Japan? Should the 6.2–6.9 km altitude sequence be classified as airborne rather than a ground location?

An answer such as "I don't remember" is valid. Keep the field unknown and preserve the evidence without forcing an identification.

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
