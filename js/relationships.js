/* Typed archive links, geographic relationships and chronological trails. */
(function () {
  const LINKS = {
    "japan-trip-2026": [
      {
        id: "daily-2026-07-20",
        kind: "overview-chapter",
        label: "20 JULY / DEPARTURE",
      },
      {
        id: "daily-2026-07-21",
        kind: "overview-chapter",
        label: "21 JULY / ARRIVAL",
      },
      {
        id: "daily-2026-07-22",
        kind: "overview-chapter",
        label: "22 JULY / FIRST NIGHT AT SAIKO",
      },
      {
        id: "daily-2026-07-23",
        kind: "overview-chapter",
        label: "23 JULY / KOBA-SAN'S LOCAL MAP",
      },
      {
        id: "daily-2026-07-24",
        kind: "overview-chapter",
        label: "24 JULY / AOKIGAHARA AND TOKYO",
      },
      {
        id: "daily-2026-07-25",
        kind: "overview-chapter",
        label: "25 JULY / UNO-MISAKI TUNNEL",
      },
      {
        id: "daily-2026-07-26",
        kind: "overview-chapter",
        label: "26 JULY / SHRINES AND RITUALS",
      },
      {
        id: "daily-2026-07-27",
        kind: "overview-chapter",
        label: "27 JULY / MANYŌSHŪ STONE",
      },
      {
        id: "daily-2026-07-28",
        kind: "overview-chapter",
        label: "28 JULY / HARAJUKU AND MUSIC EXCHANGE",
      },
      {
        id: "daily-2026-07-29",
        kind: "overview-chapter",
        label: "29 JULY / RYUGU CAVE AND KOYODAI",
      },
      {
        id: "daily-2026-07-31",
        kind: "overview-chapter",
        label: "31 JULY / GAKUPO BIRTHDAY",
      },
      {
        id: "daily-2026-08-01",
        kind: "overview-chapter",
        label: "1 AUGUST / MOUNT FUJI",
      },
      {
        id: "daily-2026-08-02",
        kind: "overview-chapter",
        label: "2 AUGUST / HANABI",
      },
      {
        id: "daily-2026-08-03",
        kind: "overview-chapter",
        label: "3 AUGUST / SATYAM 1 AND HIDDEN HISTORY",
      },
      {
        id: "daily-2026-08-18",
        kind: "overview-chapter",
        label: "18 AUGUST / LAST MORNING DANCE",
      },
      {
        id: "daily-2026-08-road-trip",
        kind: "overview-chapter",
        label: "AUGUST / KYOTO AND OSAKA ROAD JOURNEY",
      },
      {
        id: "event-2026-08-15-nagahama-furusato-festival",
        kind: "overview-chapter",
        label: "15 AUGUST / NAGAHAMA FURUSATO FESTIVAL",
      },
      {
        id: "first-jihanki-note",
        kind: "overview-chapter",
        label: "FIRST JIHANKI / PROJECT ORIGIN",
      },
      {
        id: "dynakyris-japan-corroborations",
        kind: "overview-chapter",
        label: "DYNAKYRIS / SELECTED DIARY EXTRACTS",
      },
      {
        id: "takismana-fujisan",
        kind: "overview-chapter",
        label: "TAKISMANA / FUJISAN ACCOUNT",
      },
      {
        id: "takismana-katori",
        kind: "overview-chapter",
        label: "TAKISMANA / KATORI ACCOUNT",
      },
      {
        id: "eli-texture-bicycle",
        kind: "field-recording",
        label: "ROADSIDES / JAPAN EXPEDITION TEXTURES",
      },
      {
        id: "eli-texture-long-cricket",
        kind: "field-recording",
        label: "ROADSIDES / JAPAN EXPEDITION TEXTURES",
      },
      {
        id: "eli-texture-road-crickets",
        kind: "field-recording",
        label: "ROADSIDES / JAPAN EXPEDITION TEXTURES",
      },
    ],

    "daily-2026-08-road-trip": [
      {
        id: "dynakyris-japan-corroborations",
        kind: "companion-diary-context",
        label: "SAME SHOP / SEPARATE VISIT ACCOUNTS",
      },
      {
        id: "photo-167",
        kind: "documented-visit-photograph",
        label: "UENO CASTLE / NIGHT APPROACH",
      },
      {
        id: "photo-172",
        kind: "documented-visit-photograph",
        label: "UENO CASTLE / ILLUMINATED KEEP",
      },
    ],

    "dynakyris-japan-corroborations": [
      {
        id: "daily-2026-08-road-trip",
        kind: "companion-diary-context",
        label: "AUGUST ROAD TRIP / SEPARATE VISIT",
      },
      {
        id: "photo-22",
        kind: "same-shop-separate-visit-context",
        label: "SAME SHOP / SEPARATE VISIT",
      },
      {
        id: "mountain-remembers-mv",
        kind: "audiovisual-account-context",
        label: "THE MOUNTAIN REMEMBERS",
      },
      {
        id: "voice-takismana",
        kind: "credited-utau-voice",
        label: "UTAU VOICE",
      },
      {
        id: "voice-iirai",
        kind: "credited-utau-voice",
        label: "UTAU VOICE",
      },
      {
        id: "voice-eugene",
        kind: "credited-utau-voice",
        label: "UTAU VOICE",
      },
    ],

    "daily-2026-07-22": [
      {
        id: "first-jihanki-note",
        kind: "project-origin-memory",
        label: "FIRST JIHANKI / PROJECT ORIGIN",
      },
    ],

    "first-jihanki-note": [
      {
        id: "daily-2026-07-22",
        kind: "origin-field-note",
        label: "FIRST NIGHT / 22 JULY",
      },
      {
        id: "aokigahara-pentalogy",
        kind: "archive-metaphor-origin",
        label: "MACHINE AS ARCHIVE INTERFACE",
      },
    ],

    "shiawase-ga-kowai-document": [
      {
        id: "voice-eugene",
        kind: "features-voicebank",
        label: "友人 / EUGENE",
      },
    ],
    "voice-eugene": [
      {
        id: "shiawase-ga-kowai-document",
        kind: "featured-in",
        label: "しあわせがこわい",
      },
    ],
    "mountain-remembers-mv": [
      { id: "voice-takismana", kind: "shared-voice", label: "UTAU VOICE" },
      { id: "voice-iirai", kind: "shared-voice", label: "UTAU VOICE" },
      { id: "voice-eugene", kind: "shared-voice", label: "UTAU VOICE" },
      {
        id: "aokigahara-pentalogy",
        kind: "shared-project",
        label: "SOUND WORLD",
      },
    ],
    "endless-road": [
      { id: "voice-iirai", kind: "shared-voice", label: "UTAU VOICE" },
      { id: "voice-takismana", kind: "shared-voice", label: "UTAU VOICE" },
    ],
    gonshan: [
      { id: "voice-takismana", kind: "shared-voice", label: "UTAU VOICE" },
      { id: "voice-eugene", kind: "shared-voice", label: "UTAU VOICE" },
      { id: "daily-2026-07-22", kind: "field-origin", label: "FIELD ORIGIN" },
    ],
    hotaru: [
      { id: "voice-takismana", kind: "shared-voice", label: "UTAU VOICE" },
      { id: "voice-iirai", kind: "shared-voice", label: "UTAU VOICE" },
      { id: "voice-eugene", kind: "shared-voice", label: "UTAU VOICE" },
    ],
    "aokigahara-pentalogy": [
      { id: "daily-2026-07-22", kind: "field-origin", label: "FIELD NOTE" },
      { id: "daily-2026-07-26", kind: "field-origin", label: "FIELD NOTE" },
      {
        id: "daily-2026-07-24",
        kind: "recording-session",
        label: "24 JULY / RECORDER LEFT IN AOKIGAHARA",
      },
      {
        id: "eli-texture-aoki-bird-1",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-birds-and-crickets",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-birds-and-crow",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-birds-and-people",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-birds-dialogue",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-birds-intensive",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-cricket",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-long-japanese-cricket",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-rain",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
      {
        id: "eli-texture-aoki-wind",
        kind: "field-recording-reference",
        label: "AOKIGAHARA / FIELD RECORDING",
      },
    ],
    tunnel: [
      {
        id: "daily-2026-07-25",
        kind: "source-observation",
        label: "FIELD NOTE",
      },
      {
        id: "eli-fx-car-voice",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-garagara-and-voice",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-open-can",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-clap-1",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-clap-2",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-clap-3",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-clap-4",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-coins",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-motobell",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-motobell-long",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-step-1",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
      {
        id: "eli-fx-uno-misaki-step-2",
        kind: "field-recording-reference",
        label: "UNO-MISAKI / FIELD RECORDING",
      },
    ],
    "daily-2026-07-25": [
      {
        id: "eli-fx-car-voice",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-garagara-and-voice",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-open-can",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-clap-1",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-clap-2",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-clap-3",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-clap-4",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-coins",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-motobell",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-motobell-long",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-step-1",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
      {
        id: "eli-fx-uno-misaki-step-2",
        kind: "field-recording",
        label: "UNO-MISAKI / SOUND RECORDED ON THE VISIT",
      },
    ],
    "daily-2026-07-27": [
      {
        id: "daily-2026-08-18",
        kind: "ritual-return",
        label: "LAST RECORDED RITUAL",
      },
    ],
    "daily-2026-08-18": [
      {
        id: "daily-2026-07-27",
        kind: "ritual-origin",
        label: "FIRST RECORDED RITUAL",
      },
    ],
    "fuji-six-yokai-video": [
      {
        id: "fuji-six-yokai-document",
        kind: "creative-work-dossier",
        label: "SCRIPT / ARCHIVE TEXT",
      },
    ],
    "fuji-six-yokai-document": [
      {
        id: "fuji-six-yokai-video",
        kind: "adapted-into-video",
        label: "VIDEO WORK",
      },
    ],
    "daily-2026-08-01": [
      {
        id: "takismana-fujisan",
        kind: "full-first-person-account",
        label: "TAKISMANA / FUJISAN",
      },
    ],
    "takismana-fujisan": [
      {
        id: "daily-2026-08-01",
        kind: "date-chapter-context",
        label: "1 AUGUST / MOUNT FUJI",
      },
    ],
    "daily-2026-07-23": [
      {
        id: "daily-2026-08-03",
        kind: "later-visit-by-local-host",
        label: "KOBA-SAN / LATER DRIVE",
      },
    ],
    "daily-2026-08-03": [
      {
        id: "daily-2026-07-23",
        kind: "guide-to-later-visit",
        label: "KOBA-SAN'S LOCAL MAP",
      },
      {
        id: "photo-127",
        kind: "field-visit-photograph",
        label: "SATYAM 1 / EARLIER VIEW",
      },
      {
        id: "photo-173",
        kind: "field-visit-photograph",
        label: "SATYAM 1 / PRESENT-DAY CLEARING",
      },
      {
        id: "photo-126",
        kind: "museum-visit-photograph",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-252",
        kind: "museum-visit-photograph",
        label: "MUSEUM / HANGAR OVERVIEW",
      },
      {
        id: "photo-253",
        kind: "museum-visit-photograph",
        label: "BATTLESHIP YAMATO / TRIALS PHOTOGRAPH",
      },
      {
        id: "photo-254",
        kind: "museum-visit-photograph",
        label: "AVIATION HALL / AIRCRAFT FUSELAGE",
      },
      {
        id: "photo-255",
        kind: "museum-visit-photograph",
        label: "AVIATION HALL / AIRCRAFT MARKED カ-753",
      },
      {
        id: "photo-256",
        kind: "museum-visit-photograph",
        label: "PEARL HARBOR 75 / DISPLAY CASE",
      },
      {
        id: "photo-257",
        kind: "museum-visit-photograph",
        label: "AVIATION HALL / ENGINE AND PROPELLER",
      },
      {
        id: "photo-258",
        kind: "museum-visit-photograph",
        label: "TOKYO AIR RAID / 10 MARCH 1945",
      },
      {
        id: "photo-259",
        kind: "museum-visit-photograph",
        label: "MUSEUM / PROPELLER AND ENGINE ASSEMBLY",
      },
    ],
    "photo-06": [
      {
        id: "photo-170",
        kind: "possible-same-viewpoint",
        label: "GOKODAI / FOGGY VIEWPOINT",
      },
      {
        id: "photo-171",
        kind: "possible-same-viewpoint",
        label: "GOKODAI / BENCHES ABOVE THE CLOUDS",
      },
    ],
    "photo-127": [
      {
        id: "photo-173",
        kind: "same-site-context",
        label: "SAME SATYAM 1 PLACE / PRESENT-DAY VIEW",
      },
      {
        id: "daily-2026-08-03",
        kind: "field-visit-context",
        label: "KOBA-SAN VISIT / 3 AUGUST",
      },
    ],
    "photo-173": [
      {
        id: "photo-127",
        kind: "same-site-context",
        label: "SAME SATYAM 1 PLACE / EARLIER VIEW",
      },
      {
        id: "daily-2026-08-03",
        kind: "field-visit-context",
        label: "KOBA-SAN VISIT / 3 AUGUST",
      },
    ],
    "photo-206": [
      {
        id: "photo-251",
        kind: "same-tunnel-visit",
        label: "UNO-MISAKI / SAME 25 JULY VISIT",
      },
      {
        id: "tunnel",
        kind: "source-audiovisual-work",
        label: "TUNNEL / FIELD RECORDING AND AV WORK",
      },
    ],
    "photo-251": [
      {
        id: "photo-206",
        kind: "same-tunnel-visit",
        label: "UNO-MISAKI / INTERIOR VIEW",
      },
      {
        id: "tunnel",
        kind: "source-audiovisual-work",
        label: "TUNNEL / FIELD RECORDING AND AV WORK",
      },
    ],
    "photo-207": [
      {
        id: "photo-228",
        kind: "same-subject",
        label: "SHIKI / SECOND DEER PHOTOGRAPH",
      },
      {
        id: "shiki",
        kind: "subject-audiovisual-work",
        label: "SHIKI / AUDIOVISUAL WORK",
      },
    ],
    "photo-228": [
      {
        id: "photo-207",
        kind: "same-subject",
        label: "SHIKI / FIRST DEER PHOTOGRAPH",
      },
      {
        id: "shiki",
        kind: "subject-audiovisual-work",
        label: "SHIKI / AUDIOVISUAL WORK",
      },
    ],
    "photo-219": [
      {
        id: "photo-220",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-221",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-223",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
    ],
    "photo-220": [
      {
        id: "photo-219",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-221",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-223",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
    ],
    "photo-221": [
      {
        id: "photo-219",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-220",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-223",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
    ],
    "photo-223": [
      {
        id: "photo-219",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-220",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
      {
        id: "photo-221",
        kind: "same-hike-sequence",
        label: "FIRST SUMMIT NEAR SAIKO",
      },
    ],
    "photo-226": [
      {
        id: "photo-227",
        kind: "same-region-reference",
        label: "LAKE YAMANAKA / NAVIGATION DISPLAY",
      },
    ],
    "photo-227": [
      {
        id: "photo-226",
        kind: "same-region-reference",
        label: "LAKE YAMANAKA / PARK SIGN",
      },
    ],
    "photo-234": [
      {
        id: "photo-193",
        kind: "same-locality",
        label: "KITAOJI SHINMACHI / EARLIER AREA PHOTOGRAPH",
      },
    ],
    "photo-246": [
      {
        id: "voice-takismana",
        kind: "music-performance-equipment",
        label: "TAKISMANA / NINTENDO DS MUSIC USE",
      },
    ],
    "photo-248": [
      {
        id: "photo-169",
        kind: "same-business-location",
        label: "MCDONALD’S 139 FUJIYOSHIDA / SAME BRANCH",
      },
    ],
    "photo-249": [
      {
        id: "photo-198",
        kind: "same-neighbourhood-context",
        label: "SHINSAIBASHI / UNDERGROUND PARKING AREA",
      },
    ],
    "photo-247": [
      {
        id: "photo-250",
        kind: "same-locality-outing",
        label: "MIYUKIHAMA / BEACH SIGN",
      },
      {
        id: "photo-202",
        kind: "same-locality-outing",
        label: "MIYUKIHAMA / SCHOOL-SIGN STREET",
      },
    ],
    "photo-250": [
      {
        id: "photo-247",
        kind: "same-locality-outing",
        label: "MIYUKIHAMA / NEARBY RESIDENTIAL STREET",
      },
      {
        id: "photo-202",
        kind: "same-locality-outing",
        label: "MIYUKIHAMA / SCHOOL-SIGN STREET",
      },
    ],
    "photo-192": [
      {
        id: "photo-137",
        kind: "same-place-memory",
        label: "GENKO-AN / ROUND AND SQUARE WINDOWS",
      },
      {
        id: "photo-151",
        kind: "same-place-memory",
        label: "GENKO-AN / VERANDA",
      },
      {
        id: "photo-152",
        kind: "same-place-memory",
        label: "GENKO-AN / ENGAWA",
      },
      {
        id: "photo-153",
        kind: "same-place-memory",
        label: "GENKO-AN / TATAMI CORRIDOR",
      },
      {
        id: "daily-2026-08-road-trip",
        kind: "guestbook-date-context",
        label: "KYOTO VISIT / AUGUST 2026",
      },
    ],
    "photo-179": [
      {
        id: "photo-180",
        kind: "same-event-photo-sequence",
        label: "SAME FESTIVAL / SECOND FRAME",
      },
      {
        id: "event-2026-08-15-nagahama-furusato-festival",
        kind: "event-documentation",
        label: "NAGAHAMA FURUSATO FESTIVAL",
      },
    ],
    "photo-180": [
      {
        id: "photo-179",
        kind: "same-event-photo-sequence",
        label: "SAME FESTIVAL / FIRST FRAME",
      },
      {
        id: "event-2026-08-15-nagahama-furusato-festival",
        kind: "event-documentation",
        label: "NAGAHAMA FURUSATO FESTIVAL",
      },
    ],
    "event-2026-08-15-nagahama-furusato-festival": [
      {
        id: "photo-179",
        kind: "event-photograph",
        label: "FIREWORKS / FIRST EVENT FRAME",
      },
      {
        id: "photo-180",
        kind: "event-photograph",
        label: "FIREWORKS / SECOND EVENT FRAME",
      },
      {
        id: "nagahama-vox-song_1",
        kind: "event-audio-recording",
        label: "SONG 1 / EVENT VOICE RECORDING",
      },
      {
        id: "nagahama-vox-song_2",
        kind: "event-audio-recording",
        label: "SONG 2 / EVENT VOICE RECORDING",
      },
      {
        id: "nagahama-vox-story",
        kind: "event-audio-recording",
        label: "SPOKEN STORY / EVENT VOICE RECORDING",
      },
    ],
    "photo-181": [
      {
        id: "photo-182",
        kind: "same-tunnel-installation",
        label: "NIIKURA TUNNEL / R-7 TELEPHONE",
      },
      {
        id: "photo-18",
        kind: "same-tunnel-location",
        label: "NIIKURA TUNNEL / EARLIER PHOTOGRAPH",
      },
    ],
    "photo-182": [
      {
        id: "photo-181",
        kind: "same-tunnel-installation",
        label: "NIIKURA TUNNEL / HYDRANT CABINET",
      },
      {
        id: "photo-18",
        kind: "same-tunnel-location",
        label: "NIIKURA TUNNEL / EARLIER PHOTOGRAPH",
      },
    ],
    "photo-18": [
      {
        id: "photo-181",
        kind: "same-tunnel-location",
        label: "NIIKURA TUNNEL / NEWER DETAIL",
      },
      {
        id: "photo-182",
        kind: "same-tunnel-location",
        label: "NIIKURA TUNNEL / NEWER DETAIL",
      },
    ],
    "photo-184": [
      {
        id: "photo-128",
        kind: "same-viewpoint-location",
        label: "FUJISAN DRAGON TOWER",
      },
      {
        id: "photo-130",
        kind: "same-viewpoint-location",
        label: "FUJISAN DRAGON TOWER",
      },
    ],
    "photo-190": [
      {
        id: "photo-194",
        kind: "same-transit-corridor-context",
        label: "DEMACHIYANAGI / SANJO / OTSU CORRIDOR",
      },
    ],
    "photo-194": [
      {
        id: "photo-190",
        kind: "same-transit-corridor-context",
        label: "DEMACHIYANAGI / SANJO / OTSU CORRIDOR",
      },
    ],
    "photo-196": [
      {
        id: "photo-197",
        kind: "same-photo-sequence",
        label: "OSAKA CASTLE / SECOND FRAME",
      },
      {
        id: "daily-2026-08-road-trip",
        kind: "field-visit-photograph",
        label: "OSAKA CASTLE / KANSAI ROAD TRIP",
      },
    ],
    "photo-197": [
      {
        id: "photo-196",
        kind: "same-photo-sequence",
        label: "OSAKA CASTLE / MOAT AND BOAT",
      },
      {
        id: "daily-2026-08-road-trip",
        kind: "field-visit-photograph",
        label: "OSAKA CASTLE / KANSAI ROAD TRIP",
      },
    ],
    "photo-198": [
      {
        id: "photo-199",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-200",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-201",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
    ],
    "photo-199": [
      {
        id: "photo-198",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-200",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-201",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
    ],
    "photo-200": [
      {
        id: "photo-198",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-199",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-201",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
    ],
    "photo-201": [
      {
        id: "photo-198",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-199",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
      {
        id: "photo-200",
        kind: "same-neighbourhood",
        label: "SHINSAIBASHI AREA / DIFFERENT PLACE",
      },
    ],
    "photo-174": [
      {
        id: "daily-2026-07-24",
        kind: "field-visit-photograph",
        label: "AOKIGAHARA CAVE VISIT",
      },
    ],
    "daily-2026-07-24": [
      {
        id: "eli-texture-aoki-bird-1",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-birds-and-crickets",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-birds-and-crow",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-birds-and-people",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-birds-dialogue",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-birds-intensive",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-cricket",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-long-japanese-cricket",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-rain",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
      {
        id: "eli-texture-aoki-wind",
        kind: "field-recording",
        label: "AOKIGAHARA / RECORDER LEFT IN THE FOREST",
      },
    ],
    "photo-177": [
      {
        id: "daily-2026-07-22",
        kind: "field-context",
        label: "SAIKO / LOCAL TRANSPORT CONTEXT",
      },
      {
        id: "daily-2026-07-23",
        kind: "field-context",
        label: "SAIKO / KOBA-SAN LOCAL MAP",
      },
    ],
    "photo-178": [
      {
        id: "daily-2026-07-21",
        kind: "ticket-evidence",
        label: "HANEDA — SHINJUKU ARRIVAL TICKET",
      },
    ],
    "daily-2026-07-21": [
      {
        id: "photo-178",
        kind: "ticket-evidence",
        label: "AIRPORT LIMOUSINE TICKET",
      },
    ],
    "photo-185": [
      {
        id: "photo-186",
        kind: "same-port-context",
        label: "TAGONOURA PORT / OFFICE MARKER",
      },
      {
        id: "photo-147",
        kind: "same-coastal-area",
        label: "TAGONOURA MINATO PARK / DRAGON TOWER AREA",
      },
      {
        id: "photo-148",
        kind: "same-coastal-area",
        label: "TAGONOURA MINATO PARK / DRAGON TOWER AREA",
      },
    ],
    "photo-186": [
      {
        id: "photo-185",
        kind: "same-port-context",
        label: "TAGONOURA PORT / HAZARD MAP",
      },
      {
        id: "photo-147",
        kind: "same-coastal-area",
        label: "TAGONOURA MINATO PARK / DRAGON TOWER AREA",
      },
      {
        id: "photo-148",
        kind: "same-coastal-area",
        label: "TAGONOURA MINATO PARK / DRAGON TOWER AREA",
      },
    ],
    "photo-187": [
      {
        id: "photo-188",
        kind: "same-photo-sequence",
        label: "TENJOYAMA ROPEWAY / SECOND FRAME",
      },
      {
        id: "photo-135",
        kind: "same-lake-context",
        label: "LAKE KAWAGUCHI / SEPARATE LAKESIDE SCENE",
      },
    ],
    "photo-188": [
      {
        id: "photo-187",
        kind: "same-photo-sequence",
        label: "TENJOYAMA ROPEWAY / PANORAMA",
      },
      {
        id: "photo-135",
        kind: "same-lake-context",
        label: "LAKE KAWAGUCHI / SEPARATE LAKESIDE SCENE",
      },
    ],
    "photo-135": [
      {
        id: "photo-187",
        kind: "same-lake-context",
        label: "LAKE KAWAGUCHI / ROPEWAY OVERLOOK",
      },
      {
        id: "photo-188",
        kind: "same-lake-context",
        label: "LAKE KAWAGUCHI / ROPEWAY STATION",
      },
    ],
    "photo-193": [
      {
        id: "photo-49",
        kind: "shared-theme",
        label: "JIHANKI / VENDING-MACHINE SUBJECT",
      },
      {
        id: "photo-50",
        kind: "shared-theme",
        label: "JIHANKI / VENDING-MACHINE SUBJECT",
      },
      {
        id: "photo-57",
        kind: "shared-theme",
        label: "JIHANKI / VENDING-MACHINE SUBJECT",
      },
      {
        id: "photo-58",
        kind: "shared-theme",
        label: "JIHANKI / VENDING-MACHINE SUBJECT",
      },
    ],
    "photo-195": [
      {
        id: "daily-2026-08-road-trip",
        kind: "regional-journey-context",
        label: "KYOTO–OSAKA JOURNEY / EXACT VENUE UNKNOWN",
      },
    ],
    "daily-2026-08-01": [
      {
        id: "takismana-fujisan",
        kind: "companion-first-person-account",
        label: "TAKISMANA / COMPLETE 1 AUGUST CLIMB ACCOUNT",
      },
    ],
    "takismana-katori": [
      {
        id: "photo-32",
        kind: "shrine-visit-photograph",
        label: "KATORI JINGU / VERMILION APPROACH GATE",
      },
      {
        id: "photo-33",
        kind: "shrine-visit-photograph",
        label: "KATORI JINGU / MAIN GATE",
      },
      {
        id: "photo-34",
        kind: "shrine-visit-photograph",
        label: "KATORI JINGU / GATE DETAIL",
      },
      {
        id: "photo-35",
        kind: "shrine-visit-photograph",
        label: "KATORI JINGU / STONE TORII AND GROUNDS",
      },
      {
        id: "photo-36",
        kind: "locality-evidence",
        label: "KATORI / STREET SIGN",
      },
      {
        id: "photo-37",
        kind: "station-evidence",
        label: "KATORI STATION / SIGN",
      },
      {
        id: "photo-68",
        kind: "station-context",
        label: "KATORI STATION / PLATFORM-SIDE EXIT",
      },
      {
        id: "photo-69",
        kind: "station-context",
        label: "KATORI STATION / WAITING ROOM",
      },
      {
        id: "photo-70",
        kind: "locality-context",
        label: "KATORI / SCHOOL-ROUTE SIGN",
      },
      {
        id: "photo-71",
        kind: "locality-context",
        label: "KATORI / TRADITIONAL HOUSE",
      },
      {
        id: "photo-72",
        kind: "locality-context",
        label: "KATORI / FIELDS AND WOODED EDGE",
      },
      {
        id: "photo-73",
        kind: "locality-context",
        label: "KATORI / ROADSIDE GARDEN",
      },
      {
        id: "photo-74",
        kind: "locality-context",
        label: "KATORI / STONE BOUNDARY WALL",
      },
      {
        id: "photo-38",
        kind: "airport-context-photograph",
        label: "TOKYO AIRPORT / TERMINAL CONTEXT; AIRPORT NOT NAMED IN TEXT",
      },
      {
        id: "photo-39",
        kind: "airport-context-photograph",
        label: "TOKYO AIRPORT / TERMINAL CONTEXT; AIRPORT NOT NAMED IN TEXT",
      },
      {
        id: "photo-40",
        kind: "airport-context-photograph",
        label: "TOKYO AIRPORT / TERMINAL CONTEXT; AIRPORT NOT NAMED IN TEXT",
      },
      {
        id: "photo-41",
        kind: "airport-context-photograph",
        label: "TOKYO AIRPORT / TERMINAL CONTEXT; AIRPORT NOT NAMED IN TEXT",
      },
      {
        id: "first-jihanki-note",
        kind: "shared-concept",
        label: "JIHANKI / RESPAWN-POINT MOTIF",
      },
    ],
    "takismana-fujisan": [
      {
        id: "daily-2026-08-01",
        kind: "companion-daily-chapter",
        label: "1 AUGUST / DAILY EXPEDITION CHAPTER",
      },
      {
        id: "photo-141",
        kind: "upper-ascent-photograph",
        label: "MOUNT FUJI / UPPER ASCENT",
      },
      {
        id: "photo-145",
        kind: "upper-ascent-photograph",
        label: "MOUNT FUJI / FOGBOUND VOLCANIC RIDGE",
      },
      {
        id: "photo-146",
        kind: "upper-ascent-photograph",
        label: "MOUNT FUJI / RED SCORIA",
      },
      {
        id: "photo-104",
        kind: "summit-photograph",
        label: "MOUNT FUJI / CRATER",
      },
      {
        id: "photo-121",
        kind: "summit-photograph",
        label: "MOUNT FUJI / CRATER RIM",
      },
      {
        id: "photo-122",
        kind: "summit-photograph",
        label: "MOUNT FUJI / LAVA RIDGE ABOVE CLOUDS",
      },
      {
        id: "photo-123",
        kind: "summit-photograph",
        label: "MOUNT FUJI / SUMMIT TORII",
      },
      {
        id: "photo-169",
        kind: "post-climb-meal-context",
        label: "FUJI-VIEW MCDONALD’S / RETURN STOP",
      },
      {
        id: "mountain-remembers-mv",
        kind: "shared-landscape-work",
        label: "MOUNT FUJI / AUDIOVISUAL MEMORY",
      },
    ],
    "person-miura-masashige": [
      {
        id: "photo-183",
        kind: "shop-front-photograph",
        label: "KADOYA SHOTEN / SHOP FRONT",
      },
      {
        id: "photo-29",
        kind: "same-shop-interior",
        label: "KADOYA SHOTEN / THE OLD SHOP COUNTER",
      },
      {
        id: "dance-2",
        kind: "performance-filmed-at-shop",
        label: "KADOYA SHOTEN / PERFORMANCE FRAGMENT 02",
      },
    ],
    "photo-183": [
      {
        id: "person-miura-masashige",
        kind: "shop-contact-memory",
        label: "三浦正重さん / KADOYA SHOTEN",
      },
      {
        id: "photo-29",
        kind: "same-shop-interior",
        label: "SAME SHOP / THE OLD COUNTER",
      },
      {
        id: "dance-2",
        kind: "performance-filmed-at-shop",
        label: "SAME SHOP / PERFORMANCE FRAGMENT 02",
      },
    ],
    "photo-29": [
      {
        id: "person-miura-masashige",
        kind: "shop-contact-memory",
        label: "三浦正重さん / KADOYA SHOTEN",
      },
      {
        id: "photo-183",
        kind: "same-shop-exterior",
        label: "SAME SHOP / EXTERIOR",
      },
      {
        id: "dance-2",
        kind: "performance-filmed-at-shop",
        label: "SAME SHOP / PERFORMANCE FRAGMENT 02",
      },
    ],
    "dance-2": [
      {
        id: "person-miura-masashige",
        kind: "shop-contact-memory",
        label: "三浦正重さん / KADOYA SHOTEN",
      },
      {
        id: "photo-183",
        kind: "filming-location-photograph",
        label: "KADOYA SHOTEN / EXTERIOR",
      },
      {
        id: "photo-29",
        kind: "filming-location-interior",
        label: "KADOYA SHOTEN / THE OLD SHOP COUNTER",
      },
    ],
    "photo-252": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-254",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-255",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-257",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
    ],
    "photo-253": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-256",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-258",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-259",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
    ],
    "photo-254": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-252",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-255",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-257",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
    ],
    "photo-255": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-252",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-254",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-257",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
    ],
    "photo-256": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-253",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-258",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-259",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
    ],
    "photo-257": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-252",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-254",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
      {
        id: "photo-255",
        kind: "same-aviation-collection",
        label: "AVIATION HALL / AIRCRAFT COLLECTION",
      },
    ],
    "photo-258": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-253",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-256",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-259",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
    ],
    "photo-259": [
      {
        id: "daily-2026-08-03",
        kind: "museum-visit-photograph",
        label: "3 AUGUST / MUSEUM VISIT",
      },
      {
        id: "photo-126",
        kind: "same-museum-visit",
        label: "KAWAGUCHIKO / OUTDOOR AIRCRAFT DISPLAY",
      },
      {
        id: "photo-253",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-256",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
      {
        id: "photo-258",
        kind: "shared-historical-display-context",
        label: "MUSEUM / HISTORICAL DISPLAYS",
      },
    ],
    "photo-03": [
      {
        id: "daily-2026-07-22",
        kind: "first-evening-phone-booth-context",
        label: "FIRST EVENING / LAKE SAIKO",
      },
      {
        id: "photo-56",
        kind: "near-duplicate-phone-booth-frame",
        label: "SAME PHONE BOOTH / NEAR-DUPLICATE VIEW",
      },
      {
        id: "photo-54",
        kind: "same-phone-booth-stop-different-moment",
        label: "SAME TELEPHONE STOP / PERSON USING THE PHONE",
      },
    ],
    "photo-04": [
      {
        id: "daily-2026-07-22",
        kind: "shared-phone-booth-memory",
        label: "FIRST EVENING / LAKE SAIKO",
      },
    ],
    "photo-09": [
      {
        id: "photo-32",
        kind: "same-shrine-visit",
        label: "KATORI JINGU / SHRINE APPROACH",
      },
      {
        id: "photo-33",
        kind: "same-shrine-visit",
        label: "KATORI JINGU / SHRINE APPROACH",
      },
    ],
    "photo-12": [
      {
        id: "photo-86",
        kind: "same-village-memory",
        label: "SAME VILLAGE / BELL, ROCK GARDEN AND LILY",
      },
    ],
    "photo-30": [
      {
        id: "photo-169",
        kind: "restaurant-preference-context",
        label: "FIRST FAVOURITE / MCDONALD’S 139",
      },
    ],
    "photo-38": [
      {
        id: "photo-41",
        kind: "same-final-evening",
        label: "HANEDA / FINAL EVENING",
      },
      {
        id: "photo-39",
        kind: "same-aircraft-scene-wider-frame",
        label: "SAME HANEDA JAL SCENE / WIDER FRAME",
      },
    ],
    "photo-97": [
      {
        id: "hotaru",
        kind: "source-image-used-in-video",
        label: "FRAME USED IN HOTARU",
      },
    ],
    "photo-117": [
      {
        id: "photo-118",
        kind: "probable-same-rest-stop",
        label: "PROBABLE SAME REST STOP",
      },
    ],
    "photo-118": [
      {
        id: "photo-117",
        kind: "probable-same-rest-stop",
        label: "PROBABLE SAME REST STOP",
      },
    ],
    "photo-133": [
      {
        id: "photo-147",
        kind: "same-coastal-outing",
        label: "FUJI CITY / NEARBY DRAGON TOWER OUTING",
      },
      {
        id: "photo-148",
        kind: "same-coastal-outing",
        label: "FUJI CITY / NEARBY DRAGON TOWER OUTING",
      },
    ],
    "photo-134": [
      {
        id: "photo-187",
        kind: "same-ropeway-visit",
        label: "MT. FUJI PANORAMIC ROPEWAY",
      },
      {
        id: "photo-188",
        kind: "same-ropeway-visit",
        label: "MT. FUJI PANORAMIC ROPEWAY",
      },
    ],
    "photo-137": [
      {
        id: "daily-2026-08-road-trip",
        kind: "temple-visit-context",
        label: "KYOTO / GENKO-AN VISIT",
      },
    ],
    "photo-147": [
      {
        id: "photo-148",
        kind: "same-tower-location",
        label: "FUJISAN DRAGON TOWER",
      },
      {
        id: "photo-128",
        kind: "same-tower-location",
        label: "FUJISAN DRAGON TOWER",
      },
      {
        id: "photo-130",
        kind: "same-tower-location",
        label: "FUJISAN DRAGON TOWER",
      },
    ],
    "photo-148": [
      {
        id: "photo-147",
        kind: "same-tower-location",
        label: "FUJISAN DRAGON TOWER",
      },
    ],
    "photo-170": [
      {
        id: "photo-171",
        kind: "same-gokodai-outing",
        label: "SAME GOKODAI OUTING",
      },
    ],
    "photo-217": [
      {
        id: "photo-134",
        kind: "nearby-ropeway-area",
        label: "KAWAGUCHIKO / ROPEWAY AREA",
      },
      {
        id: "photo-187",
        kind: "nearby-ropeway-area",
        label: "KAWAGUCHIKO / ROPEWAY AREA",
      },
      {
        id: "photo-188",
        kind: "nearby-ropeway-area",
        label: "KAWAGUCHIKO / ROPEWAY AREA",
      },
    ],
    "photo-229": [
      {
        id: "photo-233",
        kind: "same-birthday-preparation",
        label: "GAKUPO BIRTHDAY / FOOD PREPARATION",
      },
    ],
    "photo-54": [
      {
        id: "photo-03",
        kind: "same-phone-booth-stop-different-moment",
        label: "SAME TELEPHONE STOP / EMPTY BOOTH FRAME",
      },
      {
        id: "photo-56",
        kind: "same-phone-booth-stop-different-moment",
        label: "SAME TELEPHONE STOP / EMPTY BOOTH FRAME",
      },
    ],
    "photo-56": [
      {
        id: "photo-03",
        kind: "near-duplicate-phone-booth-frame",
        label: "SAME PHONE BOOTH / NEAR-DUPLICATE VIEW",
      },
      {
        id: "photo-54",
        kind: "same-phone-booth-stop-different-moment",
        label: "SAME TELEPHONE STOP / PERSON USING THE PHONE",
      },
    ],
    "photo-61": [
      {
        id: "photo-62",
        kind: "probable-same-accommodation-interior",
        label: "PROBABLE SAME LODGING / SMALLER ROOM",
      },
    ],
    "photo-62": [
      {
        id: "photo-61",
        kind: "probable-same-accommodation-interior",
        label: "PROBABLE SAME LODGING / MAIN ROOM",
      },
    ],
    "photo-75": [
      {
        id: "photo-128",
        kind: "same-dragon-tower-coastal-outing",
        label: "FUJI CITY / DRAGON TOWER OUTING",
      },
      {
        id: "photo-130",
        kind: "same-dragon-tower-coastal-outing",
        label: "FUJI CITY / DRAGON TOWER OUTING",
      },
      {
        id: "photo-133",
        kind: "same-dragon-tower-coastal-outing",
        label: "FUJI CITY / NEARBY SHORE",
      },
      {
        id: "photo-147",
        kind: "same-dragon-tower-coastal-outing",
        label: "FUJI CITY / DRAGON TOWER",
      },
      {
        id: "photo-148",
        kind: "same-dragon-tower-coastal-outing",
        label: "FUJI CITY / DRAGON TOWER",
      },
      {
        id: "photo-184",
        kind: "same-dragon-tower-coastal-outing",
        label: "TAGONOURA / VIEW FROM THE TOWER",
      },
    ],
    "photo-76": [
      {
        id: "photo-138",
        kind: "near-duplicate-kyoto-street-frames",
        label: "KYOTO / NEAR-IDENTICAL BANNER STREET VIEW",
      },
    ],
    "photo-86": [
      {
        id: "photo-12",
        kind: "same-village-memory",
        label: "SAME VILLAGE / BELL AND ROCK GARDEN",
      },
    ],
    "photo-99": [
      {
        id: "photo-243",
        kind: "same-arcade-frame-duplicate",
        label: "AKIHABARA / SAME BLUE-LIT ARCADE FRAME",
      },
    ],
    "photo-103": [
      {
        id: "daily-2026-07-22",
        kind: "early-bicycle-period-context",
        label: "EARLY STAY / BICYCLE EXPLORATION",
      },
    ],
    "photo-138": [
      {
        id: "photo-76",
        kind: "near-duplicate-kyoto-street-frames",
        label: "KYOTO / NEAR-IDENTICAL BANNER STREET VIEW",
      },
    ],
    "photo-243": [
      {
        id: "photo-99",
        kind: "same-arcade-frame-duplicate",
        label: "AKIHABARA / SAME BLUE-LIT ARCADE FRAME",
      },
    ],
    "photo-39": [
      {
        id: "photo-38",
        kind: "same-aircraft-scene-wider-frame",
        label: "SAME HANEDA JAL SCENE / CLOSER FRAME",
      },
    ],
    "photo-42": [
      {
        id: "photo-43",
        kind: "same-airport-hotel-sequence",
        label: "AIRPORT HOTEL / VENDING MACHINE",
      },
    ],
    "photo-43": [
      {
        id: "photo-42",
        kind: "same-airport-hotel-sequence",
        label: "AIRPORT HOTEL / CORRIDOR",
      },
    ],
  };

  const PLACE_LINKS = [
    {
      from: "Fugaku Wind Cave",
      to: "Aokigahara",
      kind: "within",
      label: "WITHIN",
    },
    {
      from: "Satyam 1",
      to: "Kamikuishiki",
      kind: "within",
      label: "FORMER LOCALITY",
    },
    {
      from: "Kamikuishiki",
      to: "Fujikawaguchiko",
      kind: "within",
      label: "NOW WITHIN",
    },
    {
      from: "Kadoya Shoten",
      to: "Nagahama",
      kind: "within",
      label: "LOCATED IN",
    },
    {
      from: "Nagahama",
      to: "Fujikawaguchiko",
      kind: "within",
      label: "DISTRICT OF",
    },
    {
      from: "Senbon Kitaoji",
      to: "Kyoto",
      kind: "within",
      label: "KYOTO CITY",
    },
    {
      from: "Kitaoji Shinmachi",
      to: "Kyoto",
      kind: "within",
      label: "KYOTO CITY",
    },
    {
      from: "Niikura Tunnel",
      to: "Yamanashi",
      kind: "within",
      label: "IN PREFECTURE",
    },
    {
      from: "Onsen Yurari",
      to: "Yamanashi",
      kind: "within",
      label: "IN PREFECTURE",
    },
    { from: "Akihabara", to: "Tokyo", kind: "within", label: "TOKYO DISTRICT" },
    { from: "Shinjuku", to: "Tokyo", kind: "within", label: "TOKYO DISTRICT" },
    {
      from: "First summit near Saiko",
      to: "Lake Saiko",
      kind: "near",
      label: "NEAR SAIKO",
    },
    {
      from: "Uno-Misaki Tunnel",
      to: "Yamanashi",
      kind: "within",
      label: "IN PREFECTURE",
    },
    {
      from: "Lake Yamanaka",
      to: "Yamanashi",
      kind: "within",
      label: "IN PREFECTURE",
    },
    {
      from: "Fujisan Dragon Tower",
      to: "Tagonoura Minato Park",
      kind: "within",
      label: "INSIDE PARK",
    },
    {
      from: "Tagonoura Minato Park",
      to: "Fuji City",
      kind: "within",
      label: "IN CITY",
    },
    {
      from: "Tagonoura Port",
      to: "Fuji City",
      kind: "within",
      label: "IN CITY",
    },
    {
      from: "Mt. Fuji Panoramic Ropeway",
      to: "Tenjoyama",
      kind: "located-on",
      label: "ON MOUNTAIN",
    },
    {
      from: "Tenjoyama",
      to: "Lake Kawaguchi",
      kind: "overlooks",
      label: "LOOKOUT OVER",
    },
    {
      from: "CRYSTA Nagahori",
      to: "Shinsaibashi",
      kind: "connected-to",
      label: "CONNECTED AREA",
    },
    {
      from: "Shinsaibashi",
      to: "Osaka",
      kind: "within",
      label: "OSAKA DISTRICT",
    },
    { from: "Osaka Castle", to: "Osaka", kind: "within", label: "IN CITY" },
    { from: "Genko-an", to: "Kyoto", kind: "within", label: "IN CITY" },
    { from: "Kinkaku-ji", to: "Kyoto", kind: "within", label: "IN CITY" },
    {
      from: "Demachiyanagi",
      to: "Sanjo",
      kind: "transit-corridor",
      label: "TRANSIT CORRIDOR",
    },
    {
      from: "Sanjo",
      to: "Otsu",
      kind: "transit-corridor",
      label: "TRANSIT CORRIDOR",
    },
    { from: "Miyukihama", to: "Odawara", kind: "within", label: "IN CITY" },
    {
      from: "Fujikawaguchiko",
      to: "Yamanashi",
      kind: "within",
      label: "IN PREFECTURE",
    },
    {
      from: "Katori Station",
      to: "Katori Jingu",
      kind: "near",
      label: "APPROX. HALF-HOUR WALK / TAKISMANA’S ACCOUNT",
    },
    {
      from: "Katori Station",
      to: "Katori",
      kind: "within",
      label: "KATORI LOCALITY",
    },
    {
      from: "Katori Jingu",
      to: "Katori",
      kind: "within",
      label: "KATORI LOCALITY",
    },
    {
      from: "Kashima Jingū",
      to: "Katori Jingu",
      kind: "connected-to",
      label: "TOGOKU SANSHA / TWO SHRINES VISITED IN THE ACCOUNT",
    },
    {
      from: "Kawaguchiko Motor and Aviation Museum",
      to: "Narusawa",
      kind: "within",
      label: "IN NARUSAWA",
    },
    {
      from: "Narusawa",
      to: "Yamanashi",
      kind: "within",
      label: "IN PREFECTURE",
    },
  ];

  const TRAILS = [
    {
      id: "arrival-2026-07-21",
      kind: "arrival-sequence",
      title: "HANEDA — SHINJUKU — KAWAGUCHIKO",
      stops: ["Haneda", "Shinjuku", "Kawaguchiko"],
      mode: "ARRIVAL / AIRPORT LIMOUSINE THEN CONTINUATION",
      description:
        "The 21 July ticket confirms Haneda Terminal 3 to Shinjuku Station West Exit at 21:00. The onward arrival in Kawaguchiko is recorded in the daily note; no unrecorded transfer time or exact route is invented.",
    },
    {
      id: "koba-satyam-visit-2026-08-03",
      kind: "host-led-field-visit",
      title: "SAIKO RESIDENCY — SATYAM 1",
      stops: ["Lake Saiko", "Satyam 1"],
      mode: "CAR / DRIVEN BY KOBA-SAN",
      description:
        "On 3 August Koba-san drove the travellers to the former Kamikuishiki compound. The traveller recalls roughly half an hour from the Saiko residence. This is a visit sequence, not a plotted road route.",
    },
    {
      id: "kansai-road-loop",
      kind: "confirmed-car-loop",
      title: "KAWAGUCHIKO — KYOTO — OSAKA — KAWAGUCHIKO",
      stops: ["Kawaguchiko", "Kyoto", "Osaka", "Kawaguchiko"],
      mode: "CONFIRMED CAR JOURNEY",
      description:
        "A long drive away from the lakes. Kyoto, Osaka, small discoveries — then the road back to Kawaguchiko.",
    },
    {
      id: "saiko-first-summit-2026-07-27",
      kind: "hiking-sequence",
      title: "SAIKONEON — FIRST SUMMIT NEAR SAIKO",
      stops: ["Lake Saiko", "First summit near Saiko"],
      mode: "27 JULY / DOCUMENTED HIKING OUTING",
      mapLine: false,
      description:
        "The 27 July account records a direct ascent from Saikoneon, a difficult slope, a ridge trail and two remembered checkpoints. The two map pins are regional references only: no route line, summit coordinate or exact trail is asserted. The five Addition_5 photographs below form an outing evidence set, not a verified frame-by-frame route sequence; the road-bridge and direction-sign images are contextual evidence, not plotted trail points.",
      stages: [
        {
          title: "DEPARTURE / SAIKONEON",
          detail:
            "The ascent began directly from the Saikoneon residence. Lake Saiko is retained as regional context, not as a precise trailhead coordinate.",
        },
        {
          title: "ASCENT / FINDING THE RIDGE TRAIL",
          detail:
            "The ground was steep and sliding. Eli found a metal hook and used it to help Taki climb; a trail was eventually found through the ridge.",
        },
        {
          title: "MANYŌSHŪ STONE",
          detail:
            "The first checkpoint in the daily note. The stone carries a tanka associated with Mount Fuji.",
        },
        {
          title: "CLOUD VIEWPOINT",
          detail:
            "The second checkpoint: a wooden viewpoint where clouds moved across the view. Several videos were recorded here.",
        },
      ],
      photoIds: [
        "photo-219",
        "photo-220",
        "photo-221",
        "photo-222",
        "photo-223",
      ],
    },
    {
      id: "first-tokyo-road-trip-2026-07-24",
      kind: "first-car-journey",
      title: "KAWAGUCHIKO — TOKYO — AKIHABARA",
      stops: ["Kawaguchiko", "Tokyo", "Akihabara", "Shinjuku"],
      mode: "FIRST CAR JOURNEY TO TOKYO",
      description:
        "The 24 July daily chapter records the first road trip from Kawaguchiko to Tokyo, the Akihabara visit and the later descent / transit toward Shinjuku. Addition_5 (22) places a Bamiyan sign somewhere along the journey, not at a confirmed stop; no exact road or intermediate route is drawn.",
    },
    {
      id: "takismana-katori-final-day",
      kind: "final-day-memory-sequence",
      title: "LAKE SAIKO — TOKYO — KASHIMA — KATORI — TOKYO",
      stops: [
        "Lake Saiko",
        "Tokyo",
        "Kashima Jingū",
        "Katori Station",
        "Katori Jingu",
        "Katori Station",
        "Tokyo",
      ],
      mode: "FINAL-DAY / BUS, LOCAL TRAIN AND TAXI",
      mapLine: false,
      description:
        "Takismana’s full account follows an early bus from Kawaguchiko to Tokyo, a bus to Kashima, a local train to Katori and the shrine visit, then the return to Kashima and a taxi back to Tokyo airport. The source calls it the last day in Japan but gives no exact date or airport name. Ordered memory stops only; no road or transit route is plotted.",
      stages: [
        {
          title: "DEPARTURE / LAKE SAIKO TO TOKYO",
          detail:
            "An early bus brought both travellers from Kawaguchiko to Tokyo. Their suitcases were left at a luggage counter and sent to the hotel.",
        },
        {
          title: "KASHIMA / TOGOKU SANSHA CONTEXT",
          detail:
            "A bus from Tokyo and a local train brought them to Kashima. They visited Kashima Jingū; the account places it and Katori Jingū within the historical Togoku Sansha pilgrimage context. Ikisu Jinja is named as the third shrine, but is not described as a visit.",
        },
        {
          title: "KATORI / THE SHRINE WALK",
          detail:
            "From Katori Station, the walk to Katori Jingū took about half an hour in intense heat. The dojo and shops were closed; the account recalls the offering box and a goshuin.",
        },
        {
          title: "RETURN / CASH-ONLY TICKETS",
          detail:
            "Back in Kashima, the travellers could not buy a bus ticket by card or top up their transport cards without cash. A taxi became the way back to Tokyo.",
        },
        {
          title: "AIRPORT / ONE LAST JIHANKI",
          detail:
            "At the Tokyo airport, they rested, visited the observation deck and used a few coins found in their luggage for one last vending-machine drink.",
        },
      ],
      photoIds: [
        "photo-32",
        "photo-33",
        "photo-35",
        "photo-36",
        "photo-37",
        "photo-68",
        "photo-69",
      ],
    },
    {
      id: "takismana-fujisan-climb-2026-08-01",
      kind: "summit-climb-memory-sequence",
      title: "FUJIKAWAGUCHIKO — MOUNT FUJI / SUMMIT — FUJI-VIEW MCDONALD’S",
      stops: ["Fujikawaguchiko", "Mount Fuji", "McDonald’s 139 Fujiyoshida"],
      mode: "1 AUGUST / BUS, SUMMIT CLIMB AND RETURN",
      mapLine: false,
      description:
        "The 1 August chapter and Takismana’s account describe the bus to the trailhead, the climb to the summit shrine and crater, a difficult descent on the wrong trail, several buses back to Fujikawaguchiko and the McDonald’s stop with a view of Fuji. The trailhead and descent route are unknown; the stops below follow the order of the account and are not a mapped hiking route.",
      stages: [
        {
          title: "APPROACH / FUJIKAWAGUCHIKO",
          detail:
            "The car was left in Fujikawaguchiko before the bus climbed through the forest to the crowded trailhead. The exact trailhead is not named.",
        },
        {
          title: "ASCENT / VOLCANIC GRAVEL",
          detail:
            "The account recalls rocky slopes, loose volcanic gravel, increasingly expensive water and vending machines at the upper stations.",
        },
        {
          title: "SUMMIT / SHRINE AND CRATER",
          detail:
            "At the summit, the travellers visited a shrine, bought goshuin slips and walked to the crater edge. The exact shrine name is not established by the photos.",
        },
        {
          title: "DESCENT / WRONG TURN",
          detail:
            "A fork led them onto a trail descending into a neighbouring prefecture. The account does not identify the trail or bus stop.",
        },
        {
          title: "RETURN / BUSES AND THE FUJI VIEW",
          detail:
            "Several buses brought them back to Fujikawaguchiko. They then drove to the McDonald’s with a view of Fuji.",
        },
      ],
      photoIds: [
        "photo-141",
        "photo-145",
        "photo-146",
        "photo-104",
        "photo-121",
        "photo-122",
        "photo-123",
        "photo-169",
      ],
    },
  ];

  function allRecords() {
    return window.JIHANKI_ARCHIVE || [];
  }
  function byId(id) {
    return allRecords().find((record) => record.id === id) || null;
  }
  function metadataIds(item) {
    return Array.isArray(item?.metadata?.related) ? item.metadata.related : [];
  }
  function explicitLinks(item) {
    const manual = LINKS[item?.id] || [];
    const automatic = metadataIds(item).map((id) => ({
      id,
      kind: "related-record",
      label: "RELATED RECORD",
    }));
    const seen = new Set();
    return [...manual, ...automatic]
      .filter((link) => {
        if (
          !link.id ||
          link.id === item?.id ||
          seen.has(link.id) ||
          !byId(link.id)
        )
          return false;
        seen.add(link.id);
        return true;
      })
      .map((link) => ({ ...link, item: byId(link.id) }));
  }
  function links(item) {
    if (!item) return [];
    const merged = new Map();
    explicitLinks(item).forEach((link) => merged.set(link.id, link));
    Object.entries(LINKS).forEach(([sourceId, targets]) => {
      const match = targets.find((target) => target.id === item.id);
      const source = match && byId(sourceId);
      if (source && !merged.has(source.id))
        merged.set(source.id, {
          id: source.id,
          item: source,
          kind: match.kind,
          label: match.label,
        });
    });
    allRecords().forEach((candidate) => {
      if (
        metadataIds(candidate).includes(item.id) &&
        !merged.has(candidate.id)
      ) {
        merged.set(candidate.id, {
          id: candidate.id,
          item: candidate,
          kind: "related-record",
          label: "RELATED RECORD",
        });
      }
    });
    return [...merged.values()];
  }
  function related(item) {
    return links(item)
      .map((link) => link.item)
      .filter(Boolean);
  }
  function placeEdges() {
    return PLACE_LINKS.slice();
  }
  function placeLinksFor(item) {
    const places = window.JIHANKI_GEOGRAPHY?.locations(item) || [];
    return PLACE_LINKS.filter(
      (edge) => places.includes(edge.from) || places.includes(edge.to),
    );
  }
  function trails() {
    return TRAILS.map((trail) => ({ ...trail, stops: trail.stops.slice() }));
  }
  function validate() {
    const ids = new Set(allRecords().map((record) => record.id));
    const unresolvedSources = Object.keys(LINKS).filter((id) => !ids.has(id));
    const unresolvedTargets = [];
    const duplicateEdges = [],
      selfLinks = [];
    Object.entries(LINKS).forEach(([from, targets]) => {
      const seen = new Set();
      targets.forEach((link) => {
        if (!ids.has(link.id))
          unresolvedTargets.push({ from, to: link.id, source: "curated" });
        if (link.id === from)
          selfLinks.push({ from, to: link.id, source: "curated" });
        if (seen.has(link.id))
          duplicateEdges.push({ from, to: link.id, source: "curated" });
        seen.add(link.id);
      });
    });
    const duplicateMetadataEdges = [],
      selfMetadataLinks = [];
    allRecords().forEach((item) => {
      const seen = new Set();
      metadataIds(item).forEach((to) => {
        if (!ids.has(to))
          unresolvedTargets.push({ from: item.id, to, source: "metadata" });
        if (to === item.id)
          selfMetadataLinks.push({ from: item.id, to, source: "metadata" });
        if (seen.has(to))
          duplicateMetadataEdges.push({
            from: item.id,
            to,
            source: "metadata",
          });
        seen.add(to);
      });
    });
    const knownPlaces = new Set(
      window.JIHANKI_GEOGRAPHY?.places().map((place) => place.name) || [],
    );
    const unresolvedPlaces = PLACE_LINKS.filter(
      (edge) => !knownPlaces.has(edge.from) || !knownPlaces.has(edge.to),
    );
    const placeEdgeKeys = new Set(),
      duplicatePlaceEdges = [];
    PLACE_LINKS.forEach((edge) => {
      const key = [edge.from, edge.to, edge.kind].join("|");
      if (placeEdgeKeys.has(key))
        duplicatePlaceEdges.push({
          from: edge.from,
          to: edge.to,
          kind: edge.kind,
        });
      placeEdgeKeys.add(key);
    });
    return {
      unresolvedSources,
      unresolvedTargets,
      unresolvedPlaces,
      duplicateEdges,
      selfLinks,
      duplicateMetadataEdges,
      selfMetadataLinks,
      duplicatePlaceEdges,
    };
  }
  window.JIHANKI_RELATIONSHIPS = {
    links,
    related,
    placeEdges,
    placeLinksFor,
    trails,
    validate,
    forId(id) {
      const item = byId(id);
      return item ? related(item) : [];
    },
    linkDefinitions: LINKS,
  };
})();
