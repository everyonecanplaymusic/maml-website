// facts-data.js — SINGLE SOURCE OF TRUTH for the FACTS 2026–27 page.
//
// FACTS = Folk Arts-Cultural Treasures Charter School, Philadelphia.
// This page is for ONE class: the Friday Đàn Tranh Ensemble, lead
// teacher in `teachers` below (grades 5–6 and 7–8). The contract email also
// lists a "Friday Folk Arts Class" (T. Senfu · T. John) and Black
// Heritage Day (T. Senfu · T. Kenny) — those are other classes and are
// deliberately NOT on this page.
//
// Everything the page shows comes from this file. facts.js is a
// data-agnostic renderer — to change the page, edit THIS file only.
//
//   calendar   ← copied verbatim from the contract email (SOURCES.contract).
//                Do not "fix" dates without a new source; if a date
//                moves, add a comment saying where the change came from.
//   materials  ← registry of everything a student can open. Each entry
//                has a `kind`; facts.js draws it with MATERIAL_KINDS
//                (video / youtube / app / tab / levels / page; "guide-…"
//                materials are derived from `guides`). Videos are built
//                from the originals by build-videos.sh.
//   plan       ← session number → material ids. A session with no entry
//                shows "nothing to watch yet". Only real, existing
//                materials go in; the order is a proposal (see plan).
//                "New" vs "review" in a session is DERIVED (first session
//                that lists a material = new) — never stored.
//   songs      ← pieces for this year, each with its materials + story.
//   earlierSongs ← the old class site's repertoire (2022–25).
//   guides     ← the handbook: one page each (facts/guide.html?id=…),
//                content blocks drawn with BLOCK_KINDS in facts.js.
//   glossary   ← the ONLY Vietnamese on the page. Students read English;
//                a Vietnamese word appears only as the real name of a
//                thing and must be listed here with its meaning.
//
// Dates are ISO "YYYY-MM-DD", read as local calendar days.

window.FACTS = {
  SOURCES: {
    contract: "Ensemble Artist Contract Details 2026-27 (MAML email, Aug 25, 2026)",
    booklet: "Học Đàn Tranh — 2026–2027 Introduction, grades 5–6 and 7–8 (by the lead teacher)",
    showcase2026: "Spring Showcase 2026 introducers' script (FACTS 2026)",
    oldsiteSongs: "From the FACTS class site's song list, 2022–25 (yeswecanmusic.org/folk.arts/facts).",
  },

  // ---- teachers --------------------------------------------------------
  // The ONLY place a teacher's name lives. The lead teacher is shown once,
  // in the page header. Temporary teachers appear only on their dates,
  // always alongside the lead teacher. Prose elsewhere must not repeat
  // names — say "your teacher" instead.
  teachers: {
    lead: "Ngô Thanh Nhàn",
    temporary: [
      { name: "Victoria Ruslan", dates: ["2026-10-09"] },
    ],
  },

  // ---- calendar ------------------------------------------------------
  calendar: {
    title: "Đàn Tranh Ensemble",
    dates: [
      "2026-09-25",
      "2026-10-02", "2026-10-09", "2026-10-16", "2026-10-23", "2026-10-30",
      "2026-11-06", "2026-11-13", "2026-11-20",
      "2026-12-04", "2026-12-11", "2026-12-18",
      "2027-01-08", "2027-01-15", "2027-01-22", "2027-01-29",
      "2027-02-12", "2027-02-19", "2027-02-26",
      "2027-03-05", "2027-03-12", "2027-03-19",
      "2027-04-02", "2027-04-09", "2027-04-16", "2027-04-23", "2027-04-30",
      "2027-05-07", "2027-05-14", "2027-05-21",
    ],
    expectedCount: 30, // "Total # of sessions: 30" — facts.js checks this
    closures: ["2026-11-27", "2026-12-25", "2027-01-01", "2027-02-05", "2027-03-26"],
  },

  events: [
    {
      date: "2027-02-03",
      title: "Lunar New Year (Tết)",
      // Contract email: "Lunar New Year: Feb. 3rd (for T. John and T. Nhan)".
    },
    {
      date: "2027-05-14",
      kind: "showcase", // star on the calendar; the next-class card counts down to it
      title: "Showcase",
      // Source: the email says "Showcase on the 21st (need to make it the
      // 14th)"; its FFAC list confirms "May 14th (Showcase)".
    },
    {
      date: "2027-05-21",
      kind: "finale",
      title: "Last class · celebrations",
    },
  ],

  // The Đàn Tranh Tab app. `tab` / `levels` materials link to TAB_APP + "?score=<id>".
  TAB_APP: "https://anhthuphan.com/DanTranhTab/",

  // ---- tabs: the FACTS pages, one bar on every page --------------------
  // "year" is facts/index.html, "handbook" is facts/guide.html (every
  // guide lives there too); the others share ONE shell, facts/page.html,
  // which draws `sections` — each `show` names a SECTION_KINDS renderer in
  // facts.js; `anchor` is the section's id (search results link to it).
  // `count` names what the tab label counts (derived, never typed).
  tabs: [
    { id: "year", title: "Your year", href: "./" },
    { id: "handbook", title: "Handbook", href: "guide.html", count: "guides",
      summary: "How to care for your đàn tranh and how to play it — one page per topic." },
    { id: "songs", title: "Songs", href: "page.html?id=songs", count: "songs",
      summary: "This year's songs with their stories, and the songs of earlier FACTS years.",
      sections: [
        { title: "Songs this year", show: "songs", anchor: "songs" },
        { title: "More songs from earlier FACTS years", show: "earlierSongs", anchor: "earlier", source: "oldsiteSongs" },
      ] },
    { id: "videos", title: "Videos", href: "page.html?id=videos", count: "videos",
      summary: "Every video of the year in one place — press one to play it here.",
      sections: [{ title: "All videos", show: "videos", anchor: "videos" }] },
    { id: "words", title: "Words", href: "page.html?id=words", count: "words",
      summary: "The Vietnamese words on these pages, and what they mean.",
      sections: [{ title: "Words we use", show: "glossary", anchor: "glossary" }] },
  ],

  // ---- materials registry -------------------------------------------
  // kind: "video"  → facts/videos/<id>.mp4 (built by build-videos.sh; `origin`
  //                  is the source path inside archive/facts-originals/).
  //                  Opens in the page's one video player (no jumping).
  // kind: "youtube"→ a video on YouTube (`youtube` = its 11-letter id, or
  //                  `playlist` = a playlist id). Same player, youtube-nocookie.
  //                  EMPTY id = not uploaded yet: shown as "coming", never
  //                  linked. `upload` = row in archive/YOUTUBE-UPLOAD-FACTS.md
  //                  (local only) that says which file to upload.
  // kind: "app"    → external MAML app, opens in a new tab
  // kind: "tab"    → one song in the Đàn Tranh Tab app (`score` = its ?score= id)
  // kind: "levels" → one song in several levels/versions, each a tab score;
  //                  drawn as one row of buttons so a student picks a level
  //                  and lands straight on that tab (no hunting in the library)
  // kind: "page"   → a page on this site (path relative to site root)
  // kind: "guide"  → a handbook page (facts/guide.html?id=…). NOT listed here:
  //                  facts.js derives one "guide-<id>" material per entry in
  //                  `guides`, so the plan can say "guide-tuning".
  materials: [
    // getting started (care)
    { id: "unpack-and-pack", kind: "video",
      title: "Taking the đàn tranh out of its bag — and putting it back",
      // original file had no descriptive name; title written from watching it
      origin: "videos/video_03.mp4" },
    { id: "check-at-home", kind: "video",
      title: "Checking your đàn tranh at home",
      origin: "videos/04_check-dan-tranh_at-home_01.mp4" },
    { id: "tuning", kind: "video",
      title: "Tuning the đàn tranh",
      origin: "Lesson Materials/Week 3 11-2-2020/10_tuning.mp4" },
    // the two short clips of the old class site's "replace a string" page
    { id: "string-turn-peg", kind: "video",
      title: "Turn the peg counter-clockwise",
      origin: "old-site/images/20_turn-the-peg-counterclockwise.mp4" },
    { id: "string-stand-swallow", kind: "video",
      title: "Stand the swallow up under the new string",
      origin: "old-site/images/21_standing_the-swallow-up.mp4" },

    // techniques — each clip shows the tablature symbol next to the hand
    { id: "tech-glide-1", kind: "video",
      title: "Glide (Á) — one finger", origin: "techniques/Tab Dan Tranh _ Glide 1.mov" },
    { id: "tech-glide-2", kind: "video",
      title: "Glide (Á) — two fingers", origin: "techniques/Tab Dan Tranh _ Glide 2.mov" },
    { id: "tech-play-then-bend", kind: "video",
      title: "Play, then bend", origin: "techniques/Tab Dan Tranh _ Play then Bend.mov" },
    { id: "tech-play-after-bend", kind: "video",
      title: "Play after bend", origin: "techniques/Tab Dan Tranh _ Play after Bend.mov" },
    { id: "tech-vibration", kind: "video",
      title: "Vibration", origin: "techniques/Tab Dan Tranh _ Vibration 1.mov" },

    // Mother Ocean
    { id: "mother-ocean-vibrato", kind: "video",
      title: "Mother Ocean — sung, with vibratos",
      origin: "Lesson Materials/Mother Ocean/Mother-Ocean_sung-n-vibratos_01.mp4" },
    { id: "mother-ocean-sung-2", kind: "video",
      title: "Mother Ocean — sung, with vibratos (take 2)",
      origin: "Lesson Materials/Mother Ocean/Mother-Ocean_sung-n-vibratos_02.mp4" },
    { id: "mother-ocean-chords", kind: "video",
      title: "Mother Ocean — chords and vibratos",
      origin: "Lesson Materials/Mother Ocean/Mother-Ocean_chords-and-vibratos_01.mp4" },
    { id: "mother-ocean-octave", kind: "video",
      title: "Mother Ocean — octaves and vibratos",
      origin: "Lesson Materials/Mother Ocean/Mother-Ocean_Octave_and_vibratos.mp4" },

    // One Mother, A Hundred Children — play-alongs
    { id: "one-mother-a", kind: "video",
      title: "One Mother — melody, section A",
      origin: "one-mother/One-Mother_A-Hundred-Children_Melody-Section-A.mp4" },
    { id: "one-mother-b", kind: "video",
      title: "One Mother — melody, section B",
      origin: "one-mother/One-Mother-A-Hundred-Children_Melody_Section-B.mp4" },
    { id: "one-mother-aab", kind: "video",
      title: "One Mother — melody, A-A-B",
      origin: "one-mother/One Mother A Hundred Children Melody Sections A-A-B.mp4" },
    { id: "one-mother-rhythm", kind: "video",
      title: "One Mother — rhythm part",
      origin: "one-mother/One-Mother-A-Hundred-Children_Rhythm.mp4" },
    { id: "one-mother-whole", kind: "video",
      title: "One Mother — whole song: intro, A-A-B, outro",
      origin: "one-mother/One Mother Melody Rhythm Intro AAB Outro.mp4" },

    // ---- YouTube, already online — linked from the old class site
    //      (yeswecanmusic.org/folk.arts/facts, 2022–25). Titles follow the
    //      YouTube titles. Channel @mamltranh unless noted.
    { id: "yt-mo-hop-ca", kind: "youtube", youtube: "oxyfD44m9J4",
      title: "Mother Ocean — tab, with the choir (Hợp Ca)" },
    { id: "yt-mo-hop-ca-only", kind: "youtube", youtube: "UjqxF56eHd4",
      title: "Mother Ocean — the choir (Hợp Ca) only, in C" },
    { id: "yt-mo-loop-a", kind: "youtube", youtube: "L62hhCCochA",
      title: "Mother Ocean — section A, looped practice" },
    { id: "yt-mo-loop-b", kind: "youtube", youtube: "iVqN4V5O0kY",
      title: "Mother Ocean — section B, looped practice" },
    { id: "yt-mo-loop-c", kind: "youtube", youtube: "QaG0R0gp9x4",
      title: "Mother Ocean — section C, looped practice" },
    { id: "yt-mo-loop-end", kind: "youtube", youtube: "UPZHz7Syuc4",
      title: "Mother Ocean — section C ending, looped practice" },
    { id: "yt-tab-explained", kind: "youtube", youtube: "R7m82TP1BBs",
      title: "Đàn tranh tablature explained, with Mother Ocean" },
    { id: "yt-baby-shark-middle", kind: "youtube", youtube: "e2NrLqTQotE",
      title: "Baby Shark — tab, middle part" },
    { id: "yt-baby-shark-full", kind: "youtube", youtube: "L9dsMogwKhM",
      title: "Baby Shark — tab, intro, middle, ending" },
    // other channels — listening, as on the old class site
    { id: "yt-citadel-master", kind: "youtube", youtube: "_df7sHC63yE",
      title: "On Top of the Citadel — Master Hải Phượng (listen)" },
    { id: "yt-when-i-rise", kind: "youtube", youtube: "WTUQrLPPkTA",
      title: "When I Rise — Worldwide Choir, Sangha Songs (listen)" },
    { id: "yt-mo-li-hua", kind: "youtube", youtube: "oK3dEf_lVS4",
      title: "Mò Lì Huā — Dragon Music (listen)" },

    // ---- YouTube — teacher-made class videos (2020) from the MAML archive
    //      drive, uploaded 2026-12-17 (rows 1–11). Empty id = not uploaded yet.
    { id: "yt-replace-string", kind: "youtube", youtube: "n2Q336Hcnkw", upload: 1,
      title: "Changing a broken string — full video" },
    { id: "yt-tuning-2020", kind: "youtube", youtube: "xfOlMYdT5kE", upload: 2,
      title: "Tuning your đàn tranh — edited class video" },
    { id: "yt-carry-1", kind: "youtube", youtube: "Dd9fTlZD0EQ", upload: 3,
      title: "Picking up and carrying your đàn tranh" },
    { id: "yt-carry-2", kind: "youtube", youtube: "039cj2_Ery4", upload: 4,
      title: "Picking up and carrying your đàn tranh (take 2)" },
    { id: "yt-check-at-home-2", kind: "youtube", youtube: "Q8oDerkh82c", upload: 5,
      title: "Checking your đàn tranh at home (take 2)" },
    { id: "yt-pick-fitting-1", kind: "youtube", youtube: "YLZAPIcxvcU", upload: 6,
      title: "Fitting your picks" },
    { id: "yt-pick-fitting-2", kind: "youtube", youtube: "0xIESmA7gi4", upload: 7,
      title: "Fitting your picks (take 2)" },
    { id: "yt-sit-1", kind: "youtube", youtube: "9A5rWrl7NoA", upload: 8,
      title: "Sitting to play" },
    { id: "yt-sit-2", kind: "youtube", youtube: "b1wsPpaoR_8", upload: 9,
      title: "Sitting to play (take 2)" },
    { id: "yt-intro", kind: "youtube", youtube: "alGiV6zevgM", upload: 10,
      title: "A short introduction to the đàn tranh" },
    { id: "yt-rest-stroke", kind: "youtube", youtube: "IfDiZbVSevA", upload: 11,
      title: "Rest strokes in Exercise 1" },

    // ---- Exercise 1, 2020 class videos (upload row 12, uploaded 2026-12-18).
    //      Two shoots of the same drills: the 1080p set has the teacher's
    //      tablature slide on screen; the "another take" set (Group 4 …) is
    //      the plain camera. Shown step by step in the guide "exercise-1".
    //      "All String Up to check tuning" (462WTbwanYY) is byte-identical to
    //      "All String Up Down" — only the latter is used.
    { id: "ex1-check-tuning", kind: "youtube", youtube: "QxZUCW0GmBg", upload: 12,
      title: "Exercise 1 · check your tuning" },
    { id: "ex1-17-up", kind: "youtube", youtube: "2xQTYI_ECYk", upload: 12,
      title: "Exercise 1 · all 17 strings up, index" },
    { id: "ex1-17-down", kind: "youtube", youtube: "3O3qXPJN1ss", upload: 12,
      title: "Exercise 1 · all 17 strings down, thumb" },
    { id: "ex1-all-up-down", kind: "youtube", youtube: "zJfa1K4X7Yo", upload: 12,
      title: "Exercise 1 · all strings up and down (another take)" },
    { id: "ex1-4-up", kind: "youtube", youtube: "9-wH9TDqRxg", upload: 12,
      title: "Exercise 1 · four-string groups up: the path" },
    { id: "ex1-4-up-iiii", kind: "youtube", youtube: "uI2bg7fAHX4", upload: 12,
      title: "Exercise 1 · groups up, i i i i" },
    { id: "ex1-4-up-iiit", kind: "youtube", youtube: "yDJoLP45Qyc", upload: 12,
      title: "Exercise 1 · groups up, i i i t" },
    { id: "ex1-4-up-mmit", kind: "youtube", youtube: "oolR-frgQ0k", upload: 12,
      title: "Exercise 1 · groups up, m m i t" },
    { id: "ex1-4-up-rmit", kind: "youtube", youtube: "EDVFuNqRkDE", upload: 12,
      title: "Exercise 1 · groups up, r m i t" },
    { id: "ex1-4-down", kind: "youtube", youtube: "I42dA-NRSHg", upload: 12,
      title: "Exercise 1 · four-string groups down: the path" },
    { id: "ex1-4-down-tttt", kind: "youtube", youtube: "a7JT8MoFo6k", upload: 12,
      title: "Exercise 1 · groups down, t t t t" },
    { id: "ex1-4-down-ttti", kind: "youtube", youtube: "n_b-CEXbH4Y", upload: 12,
      title: "Exercise 1 · groups down, t t t i" },
    { id: "ex1-4-down-ttim", kind: "youtube", youtube: "Sg-8iJqgvjk", upload: 12,
      title: "Exercise 1 · groups down, t t i m" },
    { id: "ex1-4-down-timr", kind: "youtube", youtube: "jxztIgss8bU", upload: 12,
      title: "Exercise 1 · groups down, t i m r" },
    { id: "ex1-g4-1", kind: "youtube", youtube: "JGbCbhlDLOA", upload: 12,
      title: "Exercise 1 · groups up and down, 1 finger (another take)" },
    { id: "ex1-g4-2-up", kind: "youtube", youtube: "hiaV-laS8g0", upload: 12,
      title: "Exercise 1 · groups up, 2 fingers (another take)" },
    { id: "ex1-g4-3-up", kind: "youtube", youtube: "rizECwVw3VE", upload: 12,
      title: "Exercise 1 · groups up, 3 fingers (another take)" },
    { id: "ex1-g4-4-up", kind: "youtube", youtube: "hfUsSbGJZ4Y", upload: 12,
      title: "Exercise 1 · groups up, 4 fingers (another take)" },
    { id: "ex1-g4-2-down", kind: "youtube", youtube: "wWFOZkVUx0c", upload: 12,
      title: "Exercise 1 · groups down, 2 fingers (another take)" },
    { id: "ex1-g4-3-down", kind: "youtube", youtube: "XN4ZYcRCNxE", upload: 12,
      title: "Exercise 1 · groups down, 3 fingers (another take)" },
    { id: "ex1-g4-4-down", kind: "youtube", youtube: "8ZIQinHBmv4", upload: 12,
      title: "Exercise 1 · groups down, 4 fingers (another take)" },

    // apps
    { id: "tuner", kind: "app", title: "Đàn Tranh Tuner",
      hint: "Open it, allow the microphone, pluck one string at a time.",
      url: "https://anhthuphan.com/DanTranhTab/#tuner" },
    { id: "tab", kind: "app", title: "Đàn Tranh Tab",
      hint: "Pick a song, press play, and follow the strings.",
      url: "https://anhthuphan.com/DanTranhTab/" },
    { id: "freeplay", kind: "app", title: "Free Play",
      hint: "Play freely, with the app listening along.",
      url: "https://anhthuphan.com/DanTranhTab/#freeplay" },
    // tablature in the Đàn Tranh Tab app — ids are the app's ?score= ids
    { id: "tab-exercise-1", kind: "tab", title: "Exercise 1 — play-along tab", score: "Exercise-1_dan-tranh" },
    { id: "tab-exercise-2", kind: "tab", title: "Exercise 2 — play-along tab", score: "Exercise-2_dan-tranh" },
    { id: "tab-sakura", kind: "tab", title: "Sakura — đàn tranh tab", score: "Sakura_folksong_Japanese_Tranh" },
    { id: "tab-sakura-melody", kind: "tab", title: "Sakura — melody tab", score: "Sakura_folksong_Japanese_Melody" },
    // Leveled sets, easiest first (by number of notes). Added to the app
    // Oct 2026 from the FACTS teacher files (DanTranhTab scripts/add-scores.mjs).
    { id: "tab-mother-ocean", kind: "levels", title: "Mother Ocean — tab", levels: [
      { label: "Sung", score: "Me-Trung-Duong_Sung" },
      { label: "Rhythm", score: "Me-Trung-Duong_Rhythm" },
      { label: "Level 1", score: "Me-Trung-Duong_Level-1" },
      { label: "Chords", score: "Me-Trung-Duong_Chords" },
      { label: "Octaves", score: "Me-Trung-Duong_Octaves" },
      { label: "Level 4", score: "Me-Trung-Duong_Level-4" },
    ] },
    { id: "tab-one-mother", kind: "levels", title: "One Mother — tab", levels: [
      { label: "1", score: "Mot-Me-Tram-Con_Level-1" },
      { label: "2", score: "Mot-Me-Tram-Con_Level-2" },
      { label: "3a", score: "Mot-Me-Tram-Con_Level-3a" },
      { label: "3b", score: "Mot-Me-Tram-Con_Level-3b" },
      { label: "4a", score: "Mot-Me-Tram-Con_Level-4a" },
      { label: "4b", score: "Mot-Me-Tram-Con_Level-4b" },
    ] },
    // Khổng Minh Tọa Lầu = "On Top of the Citadel": the octave file's subtitle
    // reads "On Top of the Citadel" (~/Scores/musicxml/Khong-Minh-toa-lau).
    { id: "tab-citadel", kind: "levels", title: "On Top of the Citadel — tab", levels: [
      { label: "1", score: "Khong-Minh-Toa-Lau_Level-1" },
      { label: "2", score: "Khong-Minh-Toa-Lau_Level-2" },
      { label: "3", score: "Khong-Minh-Toa-Lau_Level-3" },
      { label: "Octaves", score: "Khong-Minh-Toa-Lau_Octaves" },
    ] },
    { id: "tab-twinkle", kind: "levels", title: "Twinkle — tab", levels: [
      { label: "1", score: "Twinkle-Twinkle-Little-Star_Level-1" },
      { label: "2", score: "Twinkle-Twinkle-Little-Star_Level-2" },
    ] },

    // Earlier FACTS songs (old class site's repertoire, 2022–25) — tabs in
    // the Đàn Tranh Tab app. Yellow Submarine and Thằng Cuội have no tab there.
    { id: "tab-baby-shark", kind: "tab", title: "Baby Shark — tab", score: "Baby-Shark_Excerpt" },
    { id: "tab-when-i-rise", kind: "tab", title: "When I Rise — tab", score: "When-I-Rise_Dan-Tranh" },
    { id: "tab-mo-li-hua", kind: "levels", title: "Mò Lì Huā — tab", levels: [
      { label: "Level 1", score: "Mo-Li-Hua_Level-1" },
      { label: "Melody", score: "Mo-Li-Hua_Melody" },
      { label: "Đàn tranh", score: "Mo-Li-Hua_Dan-Tranh" },
    ] },
    { id: "tab-gong-xi", kind: "tab", title: "Gong Xi Gong Xi — tab", score: "Gong-Xi-Gong-Xi_Melody" },
    { id: "tab-ngu-diem-mai", kind: "levels", title: "Ngũ Điểm Mai — tab", levels: [
      { label: "1", score: "Ngu-Diem-Mai_Level-1" },
      { label: "2", score: "Ngu-Diem-Mai_Level-2" },
      { label: "Octaves", score: "Ngu-Diem-Mai_Octaves" },
    ] },
    { id: "tab-champa", kind: "levels", title: "Champa Battambang — tab", levels: [
      { label: "Original", score: "Champa-Battambang" },
      { label: "C D E G A", score: "Champa-Battambang_CDEGA" },
    ] },
    { id: "tab-amazing-grace", kind: "levels", title: "Amazing Grace — tab", levels: [
      { label: "Melody", score: "Amazing-Grace_Melody" },
      { label: "Đàn tranh", score: "Amazing-Grace_Dan-Tranh" },
    ] },
    { id: "tab-lcs-bac", kind: "levels", title: "Lý Con Sáo Bắc — tab", levels: [
      { label: "Melody", score: "Ly-Con-Sao-Bac_Melody" },
      { label: "Đàn tranh", score: "Ly-Con-Sao-Bac_Dan-Tranh" },
    ] },
    { id: "tab-lcs-hue", kind: "levels", title: "Lý Con Sáo Huế — tab", levels: [
      { label: "Melody", score: "Ly-Con-Sao-Hue_Melody" },
      { label: "Đàn tranh", score: "Ly-Con-Sao-Hue_Dan-Tranh" },
    ] },
    { id: "tab-lcs-nam", kind: "levels", title: "Lý Con Sáo Nam — tab", levels: [
      { label: "Melody", score: "Ly-Con-Sao-Nam_Melody" },
      { label: "Đàn tranh", score: "Ly-Con-Sao-Nam_Dan-Tranh" },
    ] },
    { id: "tab-ly-tinh-nhu", kind: "tab", title: "Lý Tình Như — tab", score: "Ly-Tinh-Nhu_Excerpt" },
    { id: "tab-tung-quan", kind: "tab", title: "Tùng Quân – Đăng Đàn Cung — tab", score: "Tung-Quan-Dang-Dan-Cung" },
    { id: "tab-el-derecho", kind: "tab", title: "El Derecho de Vivir en Paz — tab", score: "El-Derecho-de-Vivir-en-Paz" },
    { id: "tab-leaves", kind: "tab", title: "Leaves from the Vine — tab", score: "Leaves-from-the-Vine" },
    { id: "tab-bach", kind: "tab", title: "Cello Suite No. 1, phrase 1 — tab", score: "Bach-Cello-Suite-1_Phrase-1" },
    { id: "tab-kia-mia", kind: "tab", title: "Moments for the KIA-MIA — tab", score: "Moments-for-the-KIA-MIA" },
    { id: "tab-sadness", kind: "tab", title: "Sadness and Sorrow — tab", score: "Sadness-and-Sorrow" },

    // MAML Basics pages
    { id: "basics-your-dan-tranh", kind: "page", title: "You and your đàn tranh", path: "basics/your-dan-tranh/" },
    { id: "basics-tuning", kind: "page", title: "Tuning — the 17 strings", path: "basics/tuning/" },
    { id: "basics-tablature", kind: "page", title: "How to read the tablature", path: "basics/tablature-reading/" },
    { id: "page-twinkle", kind: "page", title: "Twinkle — MAML repertoire page", path: "repertoire/twinkle-twinkle/" },
  ],

  // Toolbox strip — "open these before every class".
  tools: ["tuner", "tab", "freeplay", "basics-your-dan-tranh", "basics-tuning", "basics-tablature"],

  // ---- every class ---------------------------------------------------
  // Shown on every session's day card. Source: booklet — "Your đàn tranh
  // should be well tuned before each class and at demos."
  everyClass: {
    text: "Every class: tune first. Your đàn tranh should be well tuned before each class.",
    materials: ["tuner"],
  },

  // ---- lesson plan: session number → material ids --------------------
  // PROPOSED ORDER — for the lead teacher to adjust. Modeled on the old
  // FACTS page ("Dan Tranh Main Page Script", Sep 2020): carrying/sitting
  // → tuning → Exercise 1–2 → songs → pentatonic song → improvisation,
  // and on the 2020 week folders (week 2: sitting, carrying, picks, story;
  // week 3: strings, tuner, nail fitting). The 2020 Trầu Cau story is
  // NOT taught (teacher's call, Oct 2026). Built only from materials that exist:
  //   1–3   getting started
  //   4–6   reading tablature + Exercises 1–2; the pentatonic scale
  //         (McFerrin) — the old page's "pentatonic" step
  //   7–9   the five technique clips (glide, bend, vibration); Twinkle
  //         needs bends for F and B, so it comes right after them
  //   10–13 Mother Ocean (its clips practise vibrato, learned in 9)
  //   14–18 One Mother, A Hundred Children (A, B, A-A-B, rhythm, whole)
  //   19–21 Sakura — promised at the 2026 Showcase for this year
  //   22    the two Showcase-2026 songs together
  //   23–26 On Top of the Citadel (Khổng Minh Tọa Lầu) — Level 1, 2, 3, Octaves
  //   27    the three Showcase songs together · 28 Showcase run-through
  //         (the rice-transplanting song still has no materials)
  //   29    Showcase (May 14) · 30 last class
  // Every song session links the song's tab in all its levels (`levels`):
  // students pick a level, never assigned by grade.
  plan: {
    1: ["guide-welcome", "unpack-and-pack", "basics-your-dan-tranh"],
    2: ["check-at-home", "guide-picks"],
    3: ["tuning", "guide-meet", "basics-tuning", "tuner"],
    4: ["basics-tablature", "guide-exercise-1", "tab-exercise-1"],
    5: ["guide-exercise-1", "tab-exercise-1"],
    6: ["tab-exercise-2", "guide-pentatonic"],
    7: ["tech-glide-1", "tech-glide-2"],
    8: ["tech-play-then-bend", "tech-play-after-bend"],
    9: ["tech-vibration", "tab-twinkle"],
    10: ["mother-ocean-vibrato", "tab-mother-ocean"],
    11: ["mother-ocean-sung-2", "tab-mother-ocean"],
    12: ["mother-ocean-chords", "tab-mother-ocean"],
    13: ["mother-ocean-octave", "tab-mother-ocean"],
    14: ["one-mother-a", "tab-one-mother"],
    15: ["one-mother-b", "tab-one-mother"],
    16: ["one-mother-aab", "tab-one-mother"],
    17: ["one-mother-rhythm", "tab-one-mother"],
    18: ["one-mother-whole", "tab-one-mother"],
    19: ["tab-sakura-melody"],
    20: ["tab-sakura"],
    21: ["tab-sakura"],
    22: ["mother-ocean-vibrato", "one-mother-whole", "tab-mother-ocean", "tab-one-mother"],
    23: ["tab-citadel"],
    24: ["tab-citadel"],
    25: ["tab-citadel"],
    26: ["tab-citadel"],
    27: ["tab-mother-ocean", "tab-one-mother", "tab-citadel"],
    28: ["one-mother-whole", "tab-mother-ocean", "tab-one-mother", "tab-citadel"],
  },

  // ---- songs this year -----------------------------------------------
  // Teaching principle (lead teacher): ONE shared program for grades 5–6
  // and 7–8 — never split by grade. Each song comes in several levels; a
  // younger student may play a hard version, an older one an easy one.
  // When a song has leveled versions, list them under `levels`
  // (future field) — never assign a level by grade.
  songsIntro: "Grades 5–6 and 7–8 play the same songs. Every song comes in several levels — easy to hard. Pick the level that fits you, whatever grade you're in.",

  // Source for every `about` line: SOURCES.showcase2026, which says what
  // the ensemble performed in spring 2026 and what it promised for "next
  // year" (= 2026–27). Nothing here is invented; unknown = left empty.
  // `story` = the song notes of the old class site (SOURCES.oldsite,
  // stories.php), lightly edited; every fix is shown in `edit`.
  songs: [
    {
      id: "warmups",
      title: "Warm-ups",
      about: "Two exercises written for this ensemble — play along in the Tab app.",
      materials: ["tab-exercise-1", "tab-exercise-2", "guide-tablature"],
      story: [
        { text: "Exercise 1. An octave on the piano has 12 black and white keys. An octave on a đàn tranh has 5 strings — a pentatonic scale. From E3 to E4 is an octave: E4 is an octave higher than E3. Phrases 1 and 3 are played with the index finger, phrases 2 and 4 with the thumb, phrase 5 with index and thumb mixed." },
        { text: "Exercise 2 is Exercise 1 with two fingers. Phrase 1: the right index finger, adding the thumb on the third string above. Phrase 2: the thumb, adding the index on the third string below. Phrase 3: index and thumb mixed." },
      ],
    },
    {
      id: "mother-ocean-one-mother",
      title: "Mother Ocean + One Mother, A Hundred Children",
      about: "Two songs played together, retelling how the Vietnamese people began — from the Ocean. Performed at the Spring Showcase 2026.",
      materials: ["tab-mother-ocean", "tab-one-mother",
                  "yt-mo-hop-ca", "yt-mo-hop-ca-only",
                  "yt-mo-loop-a", "yt-mo-loop-b", "yt-mo-loop-c", "yt-mo-loop-end",
                  "mother-ocean-vibrato", "mother-ocean-sung-2", "mother-ocean-chords", "mother-ocean-octave",
                  "one-mother-a", "one-mother-b", "one-mother-aab", "one-mother-rhythm", "one-mother-whole"],
      story: [
        { text: "Mother Ocean. All living beings on earth came from the ocean. Mythology tells that all Vietnamese came from the ocean, their mother, who has been protecting them, giving them fresh food, and nurturing their healthy growth. As children, we have to protect the ocean and the environment." },
        { text: "Playing Mother Ocean: Á — a glide over many strings — starts at the highest string, 17-G6, glides with the thumb, and stops at the written note. Each note is played by two fingers, two strings apart. Vibratos 〰: the left hand softly vibrates (rung) the thumb strings 3-A3, 6-E4, 8-A4, 11-E5 and 13-A5, shadowing the right thumb.",
          edit: "Lightly edited. Original: “Left hand rung softly vibrates thumb strings … left hand shaddowing the right thumb.”" },
        { text: "One Mother, A Hundred Children is a Jarai folk song about the birth of the country. Mother Âu Cơ, a fairy, fell in love with a sea dragon, Lạc Long Quân, who taught the people how to live by the rivers and the sea. She gave birth to a bag of one hundred eggs, which hatched into one hundred children. She chose the eldest child and made him King Hùng, the first king of all the Vietnamese tribes, about 5,000 years ago. That is why the Vietnamese call each other đồng bào — people from the same womb.",
          edit: "Lightly edited for grammar. Original: “Mother Âu Cơ a fairy, fell in love with a sea Dragon … Mother Âu Cơ picked one eldest child and made him King Hùng”." },
        { text: "Playing One Mother: parts of the song are muted (notes marked 𝅄). The left fingers touch the plucked strings very lightly, on top of their swallows — in phrases 1–4, 8, 12 and 15–19 — to mark the background rhythm." },
      ],
    },
    {
      id: "citadel",
      title: "On Top of the Citadel (Khổng Minh Tọa Lầu)",
      about: "A song about bravery for the community. Performed at the Spring Showcase 2026.",
      materials: ["tab-citadel", "yt-citadel-master"],
      story: [
        { text: "Khổng Minh Tọa Lầu is Vietnamese folk music. It retells the story of Khổng Minh (孔明), the master strategist of the Hán dynasty, who was left to defend a citadel without troops. When the enemy came, he climbed up the tower and played music. The enemy got scared and went away." },
        { text: "Level 1, the core version, is played with one finger, using rest strokes. The octave version is played with two or three fingers, picking octaves both as blocks and as arpeggios. The melody is played with left-hand vibratos and taps. Every version shows strength, confidence and a sense of humor.",
          edit: "Lightly edited. Original: “to depict strength, confident, and a sense of humor”." },
      ],
    },
    {
      id: "sakura",
      title: "Sakura Sakura (“Cherry Blossoms”)",
      about: "A Japanese folk song in the “In” scale. Your teacher played it at the 2026 Showcase and promised: we'll learn this song next year — that's now!",
      materials: ["tab-sakura", "tab-sakura-melody"],
      story: [
        { text: "Sakura (Cherry Blossoms) is a popular Japanese folk song of the Edo period (1603–1868), about spring, the season of cherry blossoms. It is often sung around the world as a song that represents Japan." },
        { text: "Retune before you play: all G strings down to F, all C strings down to B, and all D strings down to C. The song uses a pentatonic scale called the In scale: E F A B C (no G, no D)." },
        { text: "The đàn tranh version is for two fingers: one plays the bass harmony, switching between index and thumb. You can add Á — a fast glide from string 17 to the first note of each phrase.",
          edit: "Lightly edited. Original: “one serves as base harmony … fast glidding from string 17”." },
      ],
    },
    {
      id: "twinkle",
      title: "Twinkle, Twinkle, Little Star",
      // Source: "Hooktheory List for Facts 2020-2021" — a student's choice that year.
      about: "Chosen by a FACTS student in 2020–21. Its F and B are not on the open strings — press to bend up to them.",
      materials: ["tab-twinkle", "page-twinkle"],
      story: [
        { text: "Twinkle, Twinkle, Little Star is a popular English lullaby. The words are from an early-19th-century English poem by Jane Taylor, “The Star”, published in 1806 in Rhymes for the Nursery, a collection by Jane and her sister Ann. It is sung to the French melody “Ah! vous dirai-je, maman” (1761), which Mozart and other composers later arranged — Mozart wrote Twelve Variations on it." },
        { text: "One bent string: press and hold string 11 to bend E5 up to F5, play it two times, release back to E5, play two times — in phrases 2, 3, 4 and 6." },
      ],
    },
    {
      id: "rice",
      // The Showcase 2026 script promised "a rice transplanting song";
      // MAML confirmed on 2026-12-18 that it is Ngũ Điểm Mai.
      title: "Ngũ Điểm Mai (“Five-Petal Plum Flower”) — the rice-transplanting song",
      about: "Planned for the 2026 Showcase, but we ran out of time — “come hear us playing this song next year.”",
      materials: ["tab-ngu-diem-mai"],
      story: [
        { text: "Ngũ Điểm Mai – Tọa Ngọc Lầu (“Five-Petal Plum Flower” – “Jade Pavilion”) is a popular pair of Vietnamese folk songs that teaches children how to lift rice seedlings from the nursery beds and transplant them into the open rice field — carefully, so the roots don't break, and quickly, so the young plants don't die.",
          edit: "Corrected — the song notes say “Five Petal Prune Flower — Jade Pavillion”; the 2020–21 class calendar says “Five Petal Plum Flower – Jade Pavillion”. Original: “One has to be careful not do break the roots”." },
        { text: "The sung version is the lead voice. The octave version is played with two fingers, switching between block chords and arpeggios, as background music for the singing — as in Exercise 5 of earlier years. There are many background improvisations." },
      ],
    },
  ],

  // ---- songs from earlier FACTS years ---------------------------------
  // The old class site's repertoire (repertoire.php, 2022–23 / 2023–24 /
  // 2024–25) — extra songs a student may try. `years` = the school years
  // whose song list has it. `about` = its note in stories.php, shortened
  // (never rewritten); no note there = no `about`.
  earlierSongs: [
    { title: "Baby Shark", years: "2022–25", materials: ["tab-baby-shark", "yt-baby-shark-middle", "yt-baby-shark-full"],
      about: "An old campfire song about a family of sharks. Simple on the đàn tranh, with one bent note at the end: E4 is bent up to F♯4." },
    { title: "When I Rise", years: "2024–25", materials: ["tab-when-i-rise", "yt-when-i-rise"],
      about: "A Plum Village song with Thích Nhất Hạnh. Poem by Wendell Berry, music by Wendy Tuck." },
    { title: "Yellow Submarine", years: "2023–25", materials: [],
      about: "The Beatles, mid-1960s. Retune: there is no E4 and there are 18 F4s, so raise string E4 to F4 for this song. The second note of each phrase is bent from A4 up to B4." },
    { title: "Mò Lì Huā 茉莉花 (“Jasmine Flower”)", years: "2022–25", materials: ["tab-mo-li-hua", "yt-mo-li-hua"],
      about: "A popular Chinese folk song from the 18th century. Glissando: the thumb glides down from string 17 — not all the way, only to the first next note, to highlight it." },
    { title: "Gong Xi Gong Xi 恭喜恭喜", years: "2024–25", materials: ["tab-gong-xi"],
      about: "A Lunar New Year song, written in Shanghai in 1945 by Chen Gexin." },
    { title: "Lý Con Sáo (“Song of the Starling”) — north, Huế and south", years: "2022–25", materials: ["tab-lcs-bac", "tab-lcs-hue", "tab-lcs-nam"],
      about: "A famous Vietnamese folk song: “Who brought the starling across the river, and let her break the cage and fly away?” Today, crossing the river means getting married.",
      edit: "Original: “And allowed her to break the case and fly away.”" },
    { title: "Lý Tình Như", years: "2022–25", materials: ["tab-ly-tinh-nhu"] },
    { title: "Tùng Quân – Đăng Đàn Cung", years: "2022–25", materials: ["tab-tung-quan"],
      about: "“Join the Call to Arms of the King” and “Ascending the Heavenly Platform”: two of the ten royal pieces of the court in Huế, played when the king went out in public." },
    { title: "Thằng Cuội (“The Liar on the Moon”)", years: "2022–25", materials: [],
      about: "Composed by Lê Thương in 1943, retelling the folk story of the greatest liar, who ended up on the moon." },
    { title: "Champa Battambang", years: "2022–25", materials: ["tab-champa"],
      about: "A song by Sinn Sisamouth about his hometown, Battambang, in northwestern Cambodia. Retune: lower every C string half a step to B. Played with an arpeggio background and syncopation.",
      edit: "Original spelling: “Sinn Si Samouth”." },
    { title: "Amazing Grace", years: "2022–25", materials: ["tab-amazing-grace"],
      about: "The notes of this hymn gather around C, on the scale C D E G A." },
    { title: "El Derecho de Vivir en Paz (“The Right to Live in Peace”)", years: "2022–25", materials: ["tab-el-derecho"],
      about: "A Chilean peace song, sung by Víctor Jara in 1971 for Vietnam. Retune: lower all G strings to G♭, raise all C strings to D♭; bend A up to B as you play." },
    { title: "Leaves from the Vine", years: "2022–25", materials: ["tab-leaves"],
      about: "From Avatar: The Last Airbender. In the show it is played on a pipa; every B4 and B5 is bent up from A4 and A5, which gives it a twang." },
    { title: "Cello Suite No. 1, Prélude — J. S. Bach", years: "2022–25", materials: ["tab-bach"],
      about: "Composed 1717–23. A challenge on the đàn tranh: arpeggios and bending outside the pentatonic tradition — good practice for Champa Battambang." },
    { title: "Moments for the KIA-MIA — Billy Bang", years: "2022–25", materials: ["tab-kia-mia"],
      about: "A jazz piece by Billy Bang, a Vietnam veteran, written in Japan in 2001 for his friends killed (KIA) or missing (MIA) in Vietnam. Japanese pentatonic scale: retune like Sakura — G down to F, C down to B, D down to C, except D4." },
    { title: "Sadness and Sorrow", years: "2022–25", materials: ["tab-sadness"],
      about: "From Naruto; music by Toshiro Masuda. Play the flute version, the koto version, or just the highest lead notes. Bend E to F♯ and A to B as you play." },
  ],

  // ---- handbook: guides (facts/guide.html?id=<id>) --------------------
  // One page per guide, drawn with BLOCK_KINDS. The main page lists them
  // by `group` (guideGroups) and the plan links them as "guide-<id>".
  // `sources` = keys of guideSources, shown under the guide.
  // Text from the old class site / 2020 video scripts is lightly adapted;
  // a plain mistake is fixed and the original kept in `edit`.
  // Teacher names never appear here — "your teacher".
  guideGroups: [
    { id: "start", title: "Start here" },
    { id: "care", title: "Take care of your đàn tranh" },
    { id: "play", title: "Playing" },
    { id: "about", title: "About the đàn tranh" },
  ],

  guides: [
    {
      id: "welcome", group: "start",
      title: "Welcome to the ensemble",
      summary: "Our pledge, what's in your bag, and your part.",
      sources: ["booklet"],
      blocks: [
        { type: "h3", text: "Our pledge" },
        { type: "list", items: [
          "I am joining the Đàn Tranh to be an active learner.",
          "I will treat my art form and my Teacher with respect – and I will help others to do the same.",
          "I will do my best to fulfill my role within this ensemble and to help those around me fulfill theirs.",
          "I will attend all sessions unless I have an excused absence.",
          "I will be ready to share what I learn with others.",
        ] },
        { type: "h3", text: "What's in your đàn tranh bag" },
        { type: "checklist", key: "bag", items: [
          "One đàn tranh — your đàn tranh number is on the back",
          "Four steel picks, for playing",
          "One tuning peg, for tuning",
          "One spare set of steel strings, for replacement",
          "Your Introduction sheet",
        ] },
        { type: "image", src: "img/guides/dan-tranh-accessories-2020.jpg", alt: "Đàn tranh accessories laid out: spare strings, picks and a tuning key", caption: "The accessories, as handed out in 2020" },
        { type: "h3", text: "Your responsibility" },
        { type: "p", text: "Come to class prepared, with your own picks (well adjusted to your right-hand fingers), your đàn tranh lesson booklet and music sheets. These items are provided in class beforehand. Take care of your đàn tranh at all times. Your đàn tranh should be well tuned before each class and at demos." },
        { type: "mats", items: ["guide-rubrics"] },
      ],
    },
    {
      id: "rubrics", group: "start",
      title: "How you grow: the rubrics",
      summary: "Beginner, Learner, Progressing, Mastery — in technique, story, rhythm and stage presence.",
      sources: ["oldsite"],
      blocks: [
        { type: "p", text: "Your teacher looks at four things. For each one you are at one of four levels:" },
        { type: "list", items: [
          "B — Beginner: working to get the basics (trying to do it OK, any of the time)",
          "L — Learner: has the basics (does it OK, much of the time)",
          "P — Progressing (does it well, most of the time)",
          "M — Mastery (does it very well, all the time)",
        ] },
        { type: "h3", text: "Skill and techniques" },
        { type: "p", text: "Technique = learning the 17 strings and how to make music with them." },
        { type: "list", items: [
          "Keep your đàn tranh ready to play: simple tuning to the song's scale by moving the swallows (and the tuning peg), with a chromatic tuner; replacing strings properly when needed.",
          "The order of the 17 strings: pitch goes from low to high as the right index, middle or ring finger glides toward your body. The pentatonic scale: three groups of the same 5 strings, each an octave higher.",
          "Left hand over the strings, on the left side of the swallows: muting, vibrating, tapping, bending slowly harder, pre-bending and releasing.",
          "Right hand over the strings, on the right side of the swallows: picking with 2 to 4 fingers, using rest strokes.",
          "Fingering: index (i), thumb (p), middle (m), ring (r). Right fingers pick with one, two, three or four fingers; left fingers mute, vibrate, bend and tap.",
          "Tune the đàn tranh by ear (using Mother Ocean and Exercise 1) or with an electronic tuner.",
        ] },
        { type: "edit", text: "Corrected — original: “tune the đàn tranh b years … or by an eletronic tune.”" },
        { type: "h3", text: "The story" },
        { type: "list", items: [
          "Understand where the song comes from and the story behind it.",
          "Tell the story through the song's rhythm and techniques.",
        ] },
        { type: "h3", text: "Rhythm" },
        { type: "list", items: [
          "Play your part in rhythm, with correct timing for each note.",
          "Play with the group, as part of the group.",
          "Listen to the others and keep the ensemble's beat together.",
        ] },
        { type: "h3", text: "Stage presence" },
        { type: "list", items: [
          "Correct posture: sit or stand upright, hands in line with your arms.",
          "Movement: don't rush; glide the right-hand fingers over the strings, using rest strokes, fingers straight, not curling.",
          "Show the audience you enjoy it.",
          "Get on and off the stage with pride.",
        ] },
      ],
    },
    {
      id: "carry", group: "care",
      title: "Carrying, unpacking, putting away",
      summary: "The đàn tranh is delicate. How to carry it, take it out of its bag and put it back.",
      sources: ["scripts2020"],
      blocks: [
        { type: "videos", items: ["unpack-and-pack", "check-at-home", "yt-carry-1", "yt-carry-2", "yt-check-at-home-2"] },
        { type: "h3", text: "Carrying" },
        { type: "list", items: [
          "The đàn tranh is made of soft wood and its strings are very thin. They break easily.",
          "Carry it by the two short straps on its side — or on your back with the two long straps. Adjust them to fit your shoulders.",
          "Don't hug the bag with your arms: you will break the strings inside. Don't pick it up by the top of the bag: it rips the lining.",
          "Don't drop it, bang it, put it face down, or put anything on top of it.",
          "Walking? Wear it on your back so you don't bump into anyone. On a bus or in a car, take it off your back and stand it in front of you.",
          "Standing it up? Lean it against the wall facing out, so you can see its number.",
          "Keep it in a safe place, away from where people walk.",
          "When you get home, check right away whether a string broke. If one did, tell your teacher.",
        ] },
        { type: "h3", text: "Taking it out of the bag" },
        { type: "steps", items: [
          "Put the bag firmly on the table, the floor or two chairs — face up, with the đàn tranh number on top.",
          "Unzip it fully and flip the top open.",
          "Your right hand lifts the big end a little. Your left hand slides under the near edge and finds the hand-grip hole. Only when your left hand has the grip, lift the đàn tranh out.",
          "Zip the empty bag and stand it against the wall, so nobody trips on it.",
        ] },
        { type: "h3", text: "Putting it away" },
        { type: "steps", items: [
          "Set the bag next to the đàn tranh.",
          "Put your lesson sheets, in order, into the front pouch. Put your picks in the small pouch, and the small pouch in the front pouch.",
          "Unzip the bag and flip the top open.",
          "Left hand in the grip hole, right hand on the big end: slide the đàn tranh in, small end first, so it sits squarely in the bag.",
          "Tuck the tassels in. Push the đàn tranh away from you and from the zippers.",
          "Close the top and zip both sides to the middle. Now it can't fall out, and the strings won't break or go out of tune.",
        ] },
      ],
    },
    {
      id: "sit", group: "care",
      title: "Sitting to play",
      summary: "Right shoulder in line with the bridge; the đàn tranh resting firmly.",
      sources: ["mainScript"],
      blocks: [
        { type: "videos", items: ["yt-sit-1", "yt-sit-2"] },
        { type: "steps", items: [
          "Sit next to the đàn tranh. Your right shoulder should be straight and exactly in line with the bridge.",
          "Make sure the đàn tranh rests firmly. If it wobbles, put the nail pouch under the edge, on your left.",
          "On a chair: rest the head on a second chair and the base on your lap. Again, your right shoulder is in line with the bridge.",
        ] },
        { type: "edit", text: "Corrected — original: “If it warbles, put the nail pouch on your left …” · “put the second chair to reat the head”." },
      ],
    },
    {
      id: "tuning", group: "care",
      title: "Tuning",
      summary: "Match each string to the label on its bridge — slide the swallow, or turn the peg.",
      sources: ["oldsite", "scripts2020"],
      blocks: [
        { type: "videos", items: ["tuning", "yt-tuning-2020"] },
        { type: "mats", items: ["tuner", "guide-clip-on-tuner", "basics-tuning"] },
        { type: "h3", text: "The 17 strings" },
        { type: "strings" },
        { type: "images", items: [
          { src: "img/guides/string-names.jpg", alt: "Labels under the strings by the bridge: string number and pitch", caption: "String number, 1 to 17, and pitch name by the bridge, under each string" },
          { src: "img/guides/tuning-key-and-peg.png", alt: "A tuning key and a peg", caption: "The tuning key fits the square head of the peg" },
        ] },
        { type: "p", text: "Tuning means getting each string's pitch, measured by a tuner, to match the label on the bridge under it. “7-G4” reads: string 7, pitch G4." },
        { type: "steps", items: [
          "Open your tuner (the Đàn Tranh Tuner app, or the clip-on tuner) and make sure it is listening — it moves when you play.",
          "Put your picks on.",
          "Look at the chart: string 1 is E3, string 2 is G3, string 3 is A3, string 4 is C4, string 5 is D4, and so on.",
          "Pluck string 1. The needle moves and a note name lights up. String 1 should be E3: the goal is the needle pointing squarely at E3.",
          "Not on E3? Hold the swallow by its neck with your left thumb and index finger, the string between them, and glide it slowly in the direction the needle shows. Don't lift its legs off the soundboard.",
          "No room to move the swallow further? Put the tuning key squarely on the peg, press a little, and turn: counter-clockwise makes the pitch higher, clockwise makes it lower. First make sure the swallow sits between its two neighbours.",
          "Repeat until the needle points at E3.",
          "Do the same on string 2 (G3), string 3 (A3), string 4 (C4) … until all 17 strings are in tune.",
        ] },
        { type: "p", text: "Tuning all 17 strings takes about 5 minutes. Tune before every class." },
        { type: "p", text: "A 250-point question: why do we need to tune the đàn tranh?" },
        { type: "edit", text: "Adapted. The old page named a phone app, “Tuner Ninja”; the class now uses the Đàn Tranh Tuner app or the clip-on tuner." },
      ],
    },
    {
      id: "clip-on-tuner", group: "care",
      title: "The clip-on tuner",
      summary: "How to set the Defabee contact tuner for the đàn tranh: A4 = 440 Hz, “C”.",
      sources: ["oldsite"],
      blocks: [
        { type: "p", text: "The class used a Defabee contact (clip-on) tuner in 2024–25. Correct setting for the đàn tranh: A4 = 440 Hz, and “C” for chromatic." },
        { type: "image", src: "img/guides/defabee-tuner-instructions-version-1.jpg", alt: "The clip-on tuner's buttons, labelled", caption: "Every button, and what it does" },
        { type: "images", items: [
          { src: "img/guides/tuner-modes.png", alt: "Tuner screen in tuning mode and in metronome mode", caption: "Tuning mode and metronome mode" },
          { src: "img/guides/tuner-buttons.jpg", alt: "The tuner's buttons", caption: "Top: on/off. Bottom: switch to tuning mode" },
          { src: "img/guides/tuner-440-c.png", alt: "Tuner set to 440 Hz and C", caption: "Right-edge buttons: A4 = 440 Hz, and “C”" },
          { src: "img/guides/tuner-high-v-low.jpg", alt: "Tuner showing a note too high and too low", caption: "Too low, too high — aim for all green" },
        ] },
      ],
    },
    {
      id: "replace-string", group: "care",
      title: "Changing a broken string",
      summary: "Remove the broken string, thread a new one, lock it in a paper roll, wind it on the peg, tune.",
      sources: ["oldsite", "scripts2020"],
      blocks: [
        { type: "videos", items: ["yt-replace-string", "string-turn-peg", "string-stand-swallow"] },
        { type: "p", text: "Replacing a đàn tranh string is like taming a dragon. The strings are thin, tiny and unruly — but together they sing fantastic tunes under your fingers. You need care at every step to put them in place." },
        { type: "h3", text: "You need" },
        { type: "list", items: [
          "A spare string of the right size: size 30 for strings 1–3, size 25 for strings 4–6, size 20 for the rest.",
          "A small piece of paper — about one sixteenth of a letter-size sheet.",
          "The tuning key.",
          "A safety pin or a paper clip, so the sharp string end doesn't poke you.",
        ] },
        { type: "p", text: "The string runs from the bridge, rests on its swallow, and is tied to a peg at the other end of the instrument." },
        { type: "h3", text: "1 · Remove the broken string" },
        { type: "p", text: "Take out every piece of the broken string. On the bridge side, push the end down through the string hole with the safety pin; it falls inside the đàn tranh — reach in and take it out. On the peg side, loosen the peg with the tuning key, pull the peg up and unwind the string carefully." },
        { type: "images", items: [
          { src: "img/guides/01-broken-string-on-the-bridge-side.jpg", alt: "A broken string end at the bridge", caption: "01 · broken string on the bridge side" },
          { src: "img/guides/02-broken-string-on-the-peg-side.jpg", alt: "A broken string end at the peg", caption: "02 · broken string on the peg side" },
          { src: "img/guides/03-broken-string-piece-under-the-bridge.jpg", alt: "The broken piece under the bridge", caption: "03 · the broken piece under the bridge" },
        ] },
        { type: "h3", text: "2 · Thread the bridge end" },
        { type: "p", text: "Thread one end of the new string into the string hole on the bridge, and pull it out from under the body, inside the sound hole. Don't pull the whole string through — keep about 4 inches out." },
        { type: "images", items: [
          { src: "img/guides/06-thread-the-bridge-side.jpg", alt: "Threading the string into the bridge", caption: "06 · thread the bridge side" },
          { src: "img/guides/07-pull-the-string-out-from-inside-the-bridge.jpg", alt: "Pulling the string out from under the bridge", caption: "07 · pull the string out from inside the bridge" },
          { src: "img/guides/tie-bridge-string-end.jpg", alt: "Drawing: how the bridge end is tied", caption: "How the bridge end is tied" },
        ] },
        { type: "h3", text: "3 · Lock the end in a paper roll" },
        { type: "steps", items: [
          "Fold the piece of paper in three, the long way.",
          "Hide the string tip inside the top of the folded paper.",
          "Roll the paper tightly over the hidden tip — twice.",
          "Bend the string along its length and keep rolling, so the bent part is held tight inside the paper.",
          "Tear off and keep the rest of the paper for the next string.",
          "Bend the paper roll into a V, to lock the string tip. Pull on it to prove the lock holds.",
        ] },
        { type: "images", items: [
          { src: "img/guides/08-fold-a-piece-of-paper-in-3-next-to-the-bridge-string.jpg", alt: "Folding a piece of paper in three", caption: "08 · fold a piece of paper in 3, next to the bridge string" },
          { src: "img/guides/09-hide-the-string-tip-between-the-folded-paper-flap-n-roll-2x.jpg", alt: "Hiding the string tip in the paper", caption: "09 · hide the tip in the folded flap and roll twice" },
          { src: "img/guides/10-bend-the-string-inside-the-paper-and-roll-again-2x.jpg", alt: "Bending the string inside the paper", caption: "10 · bend the string inside the paper and roll again twice" },
          { src: "img/guides/11-discard-extra-paper.jpg", alt: "Tearing off the extra paper", caption: "11 · tear off the extra paper" },
          { src: "img/guides/12-bend-the-paper-to-v-to-lock-the-string-tip.jpg", alt: "Bending the roll into a V", caption: "12 · bend the paper into a V to lock the tip" },
          { src: "img/guides/13-prove-the-v-lock-is-secured.jpg", alt: "Testing the V lock", caption: "13 · prove the V lock holds" },
        ] },
        { type: "h3", text: "4 · Tie a clove hitch" },
        { type: "p", text: "Make two loops, put the second loop on top of the first, slide the paper roll into the crossed loops, and pull the string to tighten them around the paper. Then pull the string up from the top of the instrument, so the paper V goes inside, under the bridge. One end is secured." },
        { type: "images", items: [
          { src: "img/guides/14-lock-the-clove-hitch-at-the-v-bend.jpg", alt: "The clove hitch locked at the V", caption: "14 · lock the clove hitch at the V bend" },
          { src: "img/guides/15-pull-the-string-from-bridge-top-the-v-goes-inside.jpg", alt: "Pulling the string so the V goes inside", caption: "15 · pull from the bridge top — the V goes inside" },
        ] },
        { type: "h3", text: "5 · Wind the other end on the peg" },
        { type: "p", text: "Thread the other end through the hole in the peg. Fold the tip and hide it inside the peg hole, so it won't poke you. Roll the peg counter-clockwise, wrapping the string over itself so it can't slip off. Make sure the string isn't tangled with the others." },
        { type: "images", items: [
          { src: "img/guides/thread-the-peg.jpg", alt: "Drawing: threading the peg", caption: "Threading the peg" },
          { src: "img/guides/04-thread-the-peg-eye.jpg", alt: "Threading the string through the peg", caption: "04 · thread the peg's hole" },
          { src: "img/guides/05-hide-the-string-tip-inside-the-peg-eye.jpg", alt: "Hiding the tip in the peg", caption: "05 · hide the string tip inside the peg's hole" },
          { src: "img/guides/16-make-sure-the-string-unentangled-on-top.jpg", alt: "Checking the string is not tangled", caption: "16 · make sure the string isn't tangled on top" },
          { src: "img/guides/17-straighten-the-string-towards-the-peg.jpg", alt: "Straightening the string toward the peg", caption: "17 · straighten the string toward the peg" },
          { src: "img/guides/18-string-rolled-on-the-far-side-of-the-peg.jpg", alt: "String rolled on the peg", caption: "18 · string rolled on the far side of the peg" },
        ] },
        { type: "h3", text: "6 · Stretch it, raise the swallow, tune" },
        { type: "p", text: "Push the peg into its hole on the soundboard. Turn it counter-clockwise with the tuning key until the string is stretched from the bridge to the peg, then keep turning until it is well stretched and secure. Rest the middle of the string on top of its swallow." },
        { type: "image", src: "img/guides/19-put-the-tuning-peg-on-and-turn-counter-clockwise.jpg", alt: "Turning the peg with the tuning key", caption: "19 · put the tuning key on and turn counter-clockwise" },
        { type: "p", text: "A new string is under strong pressure at both ends. To keep it from breaking, bend it gently with your left hand to spread the tension. Then tune it." },
        { type: "mats", items: ["guide-tuning", "tuner"] },
      ],
    },
    {
      id: "picks", group: "play",
      title: "Picks and the rest stroke",
      summary: "Fit your four picks, then pluck and rest on the next string.",
      sources: ["booklet", "scripts2020"],
      blocks: [
        { type: "videos", items: ["yt-pick-fitting-1", "yt-pick-fitting-2", "yt-rest-stroke"] },
        { type: "images", items: [
          { src: "img/pick-thumb.png", alt: "Thumb pick", caption: "Thumb pick — curly tip" },
          { src: "img/pick-finger.png", alt: "Finger pick", caption: "Index / middle pick" },
          { src: "img/picks-hand.png", alt: "A right hand wearing picks", caption: "Picks perpendicular to the strings" },
        ] },
        { type: "p", text: "Picks are usually made of metal, horn or plastic. They can be adjusted to fit tightly on the thumb, the index, the middle, and sometimes the ring finger. The thumb pick has a curly tip." },
        { type: "h3", text: "Fit your picks" },
        { type: "steps", items: [
          "Take the little pouch out of the front pouch of your bag and put the picks on the table.",
          "The picks are soft metal: bend them to fit your fingers. Needle-nose pliers help if you can't bend one.",
          "Thumb first: open the curly pick and put it on your thumb, facing out, very close to the knuckle. It must fit so well that it doesn't fall off.",
          "Then the index, middle and ring fingers, smooth side facing out.",
          "These picks last the whole year — don't lose any. Missing one? Tell your teacher right away.",
        ] },
        { type: "h3", text: "The rest stroke" },
        { type: "p", text: "Index and middle finger picks pluck so that the finger is straight and perpendicular to the string, using the rest stroke: pluck a string and rest on the next string. The tip of the thumb pick should also be perpendicular to the string, using the rest stroke." },
      ],
    },
    {
      id: "tablature", group: "play",
      title: "Reading tablature + Exercises 1 and 2",
      summary: "The tab shows which of the 17 strings to play. Start with Exercise 1.",
      sources: ["oldsite"],
      blocks: [
        { type: "videos", items: ["yt-tab-explained"] },
        { type: "mats", items: ["guide-exercise-1", "basics-tablature", "tab-exercise-1", "tab-exercise-2", "tab"] },
        { type: "p", text: "Exercise 1. An octave on the piano has 12 black and white keys. An octave on a đàn tranh has 5 strings — a pentatonic scale. From E3 to E4 is an octave: E4 is an octave higher than E3. Phrases 1 and 3 are played with the index finger, phrases 2 and 4 with the thumb, phrase 5 with index and thumb mixed." },
        { type: "p", text: "Exercise 2 is Exercise 1 with two fingers. Phrase 1: the right index finger, adding the thumb on the third string above. Phrase 2: the thumb, adding the index on the third string below. Phrase 3: index and thumb mixed." },
      ],
    },
    {
      id: "exercise-1", group: "play",
      title: "Exercise 1, step by step",
      summary: "14 short steps, easiest first: all 17 strings, then groups of four — up with the index, down with the thumb, one more finger each step.",
      sources: ["slides2020"],
      blocks: [
        { type: "p", text: "Exercise 1 trains your right hand: every string, one at a time, with a rest stroke and an even rhythm. Go through the steps in order. Watch a step, play it along, then tick it — the bar shows how far you are." },
        { type: "drills",
          legend: "t = thumb · i = index · m = middle · r = ring. String 1 (E3) is the top line, string 17 (G6) the bottom line; the red lines are the G strings (2, 7, 12, 17) — use them as landmarks. Up = from string 1 toward 17, down = from 17 back toward 1.",
          items: [
            { title: "Check your tuning",
              text: "Before you start, pluck the strings one by one and listen. Fix any string that sounds wrong (see Tuning).",
              pattern: { from: 1, to: 17 }, videos: ["ex1-check-tuning"] },
            { title: "The rest stroke",
              text: "The secret of Exercise 1: pluck a string and let the finger come to rest on the next string.",
              pattern: { from: 1, to: 4, finger: "i" }, videos: ["yt-rest-stroke"] },
            { title: "All 17 strings, up",
              text: "From string 1 to string 17, one string at a time. Index finger (or middle), rest stroke, even rhythm.",
              pattern: { from: 1, to: 17, finger: "i" }, videos: ["ex1-17-up"], also: ["ex1-all-up-down"] },
            { title: "All 17 strings, down",
              text: "From string 17 back to string 1 with the thumb. Rest stroke, even rhythm.",
              pattern: { from: 17, to: 1, finger: "t" }, videos: ["ex1-17-down"], also: ["ex1-all-up-down"] },
            { title: "Groups of four, up: the path",
              text: "Strings 1-2-3-4, then start one string higher: 2-3-4-5, 3-4-5-6 … up to 9-10-11-12. Keep the rhythm even, especially when you leap back to start the next group.",
              pattern: { from: 1, to: 12, group: 4 }, videos: ["ex1-4-up"] },
            { title: "Up, 1 finger: i i i i",
              text: "The index finger plays all four strings of every group.",
              pattern: { from: 1, to: 12, group: 4, fingers: "iiii" }, videos: ["ex1-4-up-iiii"], also: ["ex1-g4-1"] },
            { title: "Up, 2 fingers: i i i t",
              text: "Index, index, index — then the thumb on the fourth string.",
              pattern: { from: 1, to: 12, group: 4, fingers: "iiit" }, videos: ["ex1-4-up-iiit"], also: ["ex1-g4-2-up"] },
            { title: "Up, 3 fingers: m m i t",
              text: "Middle, middle, index, thumb.",
              pattern: { from: 1, to: 12, group: 4, fingers: "mmit" }, videos: ["ex1-4-up-mmit"], also: ["ex1-g4-3-up"] },
            { title: "Up, 4 fingers: r m i t",
              text: "Ring, middle, index, thumb — one finger for each string.",
              pattern: { from: 1, to: 12, group: 4, fingers: "rmit" }, videos: ["ex1-4-up-rmit"], also: ["ex1-g4-4-up"] },
            { title: "Groups of four, down: the path",
              text: "Start at the bottom line: strings 17-16-15-14, then one string lower in pitch: 16-15-14-13 … down to 8-7-6-5.",
              pattern: { from: 17, to: 5, group: 4 }, videos: ["ex1-4-down"] },
            { title: "Down, 1 finger: t t t t",
              text: "The thumb plays all four strings of every group.",
              pattern: { from: 17, to: 5, group: 4, fingers: "tttt" }, videos: ["ex1-4-down-tttt"], also: ["ex1-g4-1"] },
            { title: "Down, 2 fingers: t t t i",
              text: "Thumb, thumb, thumb — then the index finger on the fourth string.",
              pattern: { from: 17, to: 5, group: 4, fingers: "ttti" }, videos: ["ex1-4-down-ttti"], also: ["ex1-g4-2-down"] },
            { title: "Down, 3 fingers: t t i m",
              text: "Thumb, thumb, index, middle.",
              pattern: { from: 17, to: 5, group: 4, fingers: "ttim" }, videos: ["ex1-4-down-ttim"], also: ["ex1-g4-3-down"] },
            { title: "Down, 4 fingers: t i m r",
              text: "Thumb, index, middle, ring — one finger for each string.",
              pattern: { from: 17, to: 5, group: 4, fingers: "timr" }, videos: ["ex1-4-down-timr"], also: ["ex1-g4-4-down"] },
          ] },
        { type: "mats", items: ["tab-exercise-1", "guide-tuning", "guide-picks", "guide-tablature"] },
      ],
    },
    {
      id: "techniques", group: "play",
      title: "Left hand: glide, bend, vibrate",
      summary: "Five short clips — each shows the tab symbol next to the hand.",
      sources: ["oldsite"],
      blocks: [
        { type: "videos", items: ["tech-glide-1", "tech-glide-2", "tech-play-then-bend", "tech-play-after-bend", "tech-vibration"] },
        { type: "p", text: "Each clip shows the tablature symbol right next to the hand that plays it. Watch the symbol, then the hand." },
        { type: "mats", items: ["basics-tablature"] },
      ],
    },
    {
      id: "meet", group: "about",
      title: "Meet the đàn tranh",
      summary: "Sixteen strings once, seventeen today: swallows, pegs, and the 17 pitches.",
      sources: ["booklet", "lessonPlan"],
      blocks: [
        { type: "videos", items: ["yt-intro"] },
        { type: "image", src: "img/dan-tranh.png", alt: "A đàn tranh seen from the side: tuning pegs on the left, 17 bridges in a diagonal line, strings stretched to the right end" },
        { type: "p", text: "Đàn tranh is also known as đàn thập lục, the sixteen-stringed zither. Today most đàn tranh have 17 strings. The đàn tranh is considered a symbol of the Imperial City of Huế in Vietnam. Bigger đàn tranh can have 19, 21, 22, 24 or 36 strings.",
          edit: "Lightly edited for grammar. Booklet: “Today,most đàn tranh has 17 strings … Bigger đàn tranh’s can have 19, 21, 22, 24 or 36 strings.”" },
        { type: "p", text: "The đàn tranh looks like a bamboo tube sliced in half along its length. Toward the middle of the soundboard there are 17 wooden bridges, called nhạn (“swallows”). At the narrow end of the box are 17 pegs (trục) holding one end of the strings, for tuning. The strings are metal and usually tuned to a pentatonic (five-note) scale. The đàn tranh sits flat, like an autoharp, and is plucked with the fingers — players wear picks to help them pluck.",
          edit: "Lightly edited for grammar. Booklet: “Đàn Tranh resembles a bamboo tube that has been sliced vertically in half … Đàn Tranh sits flat like an auto-harp and is plucked using all four fingers. Players will usually wear picks on their fingers to facilitate plucking.”" },
        { type: "p", text: "It is made of a light, soft wood called ngô đồng (“parasol tree”), curved up to make a sound box shaped like a tube with one large end. A frame of hard rosewood keeps the curved wood in shape. The strings are steel, so they can be bent delicately and strongly.",
          edit: "From the 2020 lesson plan. Original: “Đàn Tranh is made of light wood, call ngô đồng …”." },
        { type: "h3", text: "The 17 strings" },
        { type: "strings" },
        { type: "image", src: "img/staff.jpg", alt: "The 17 open-string pitches written on a treble staff, from E3 up to G6" },
        { type: "mats", items: ["guide-family", "guide-pentatonic"] },
      ],
    },
    {
      id: "family", group: "about",
      title: "The đàn tranh family + Vietnamese music",
      summary: "Its cousins around Asia, and what makes Vietnamese music sound Vietnamese.",
      sources: ["oldsite", "wikipedia"],
      blocks: [
        { type: "h3", text: "Cousins around Asia" },
        { type: "table", head: ["Instrument", "Where", "Strings"], rows: [
          ["Koto", "Japan", "13"],
          ["Gayageum", "Korea", "12", "Booklet spells it “Kayagum” (an older romanization)."],
          ["Yatga", "Mongolia", "12", "✎ corrected — booklet: “Jatac”. The Mongolian zither is spelled yatga in English sources."],
          ["Zheng (guzheng)", "China", "13–16", "✎ corrected — booklet: “Zeng”."],
          ["Kacapi", "Indonesia", "7–24", "✎ corrected — booklet: “Kachap”."],
        ] },
        { type: "images", items: [
          { src: "img/guides/lady-playing-koto.jpg", alt: "A woman playing the koto, Japanese print", caption: "Koto — Japan", credit: "Settei Hasegawa · public domain · Wikimedia Commons" },
          { src: "img/guides/sanjo-gayageum.jpg", alt: "A sanjo gayageum", caption: "Gayageum — Korea", credit: "Sam Stephens · public domain · Wikimedia Commons" },
          { src: "img/guides/kacapi-suling-full.jpg", alt: "Kacapi and suling players", caption: "Kacapi — Indonesia", credit: "DiN · CC BY-SA 3.0 · Wikimedia Commons" },
        ] },
        { type: "list", items: [
          "Kacapi (7–24 strings): a Sundanese zither, the main accompanying instrument of Tembang Sunda (Mamaos Cianjuran) and of kacapi suling, played for pantun story recitation, or added to a Gamelan Degung. In Sundanese, “kacapi” is also the santol tree, whose wood was first used to build it.",
          "Zheng (guzheng, 古箏): a Chinese plucked zither with movable bridges; the modern guzheng usually has 21 strings. Don't confuse it with the guqin, another ancient Chinese zither, which has no movable bridges.",
          "Koto (箏): Japanese, about 180 cm (71 in) long, made of kiri (paulownia) wood. Its 13 strings run over 13 movable bridges; there is also a 17-string koto.",
          "Yatga (雅托葛): Mongolian. The most common yatga today has 21 strings (the “Master Yatga”), 1.62 m long; a 13-string version is the “Hand Yatga”. Strings were made of silk, horse hair or goose gut.",
          "Gayageum (伽倻琴): Korean, 12 strings (some newer ones have 21 or more). Its body is one piece of paulownia wood, hollowed out as a resonator.",
        ] },
        { type: "h3", text: "What makes Vietnamese music Vietnamese" },
        { type: "p", text: "Vietnamese music is built on single, colored notes: each note is a whole entity, called chữ (a “word”). Musicians decorate their sound and bend almost every note. Instruments have always been changed to allow the tone-bending that Vietnamese music needs." },
        { type: "p", text: "Listeners often listen less to a composition than to how a particular musician plays it — a lot like jazz. Musicians often improvise a prelude to check the tension of the strings, to find inspiration, and to set the mood for the listeners." },
        { type: "p", text: "Some traits are closer to South Asia (India) than to East Asia: a closed cycle of beats like the Indian tala; spoken drum syllables (toong, ta-roong, tang, ta-rang, cac, ta-rac, trac, rup, tich, ru) like the bol and theka of Indian music; the trống cơm (“rice drum”), a long two-headed drum with rice paste in the middle of the head, like the South Indian mridangam; syncopation; and a modal system where each mode has its own scale, strong and weak tones, melodic patterns, ornaments, feeling and tempo — like the ragas of South Asia." },
        { type: "p", text: "In an ensemble, everyone plays the same basic melody but adds the ornaments of their own instrument — a heterophonic texture, common across Asia. The repertoire was kept by memory and passed on by practice, so the exact notes vary from teacher to teacher." },
      ],
    },
    {
      id: "pentatonic", group: "about",
      title: "The five-note scale",
      summary: "C D E G A, repeated up the strings — and Bobby McFerrin shows you already know it.",
      sources: ["mcferrin"],
      blocks: [
        { type: "p", text: "Our đàn tranh is tuned to five notes — C D E G A — repeated up the strings. That five-note scale is called pentatonic. Watch Bobby McFerrin show a whole audience that they already know it." },
        { type: "youtube", id: "ne6tB2KiZuk", title: "Bobby McFerrin Demonstrates the Power of the Pentatonic Scale" },
      ],
    },
    {
      id: "lesson-plan", group: "about",
      title: "The ensemble's lesson plan",
      summary: "Goals, what you learn, and how a 45-minute class runs (2020 plan).",
      sources: ["lessonPlan"],
      blocks: [
        { type: "h3", text: "Goal" },
        { type: "p", text: "To know well the sounds and songs of Vietnam, as well as of other cultures." },
        { type: "h3", text: "Knowledge" },
        { type: "list", items: [
          "How to create those sounds.",
          "How the đàn tranh is built, and how to set it up to make those sounds.",
          "Where each song comes from and the story behind it.",
          "How to tell the story through the song's rhythm and the style and techniques of Vietnamese folk song.",
        ] },
        { type: "h3", text: "Skills" },
        { type: "list", items: [
          "Memorize the 17 strings: pitch from low to high (right index finger plays toward the body), from high to low (right thumb plays away from the body); the pentatonic scale as three groups of the same 5 strings.",
          "Left hand over the strings, on the left of the swallows, for bending: vibrating, tapping, bending slowly harder, pre-bending and releasing.",
          "Right hand over the strings, on the right of the swallows, picking with 2 to 4 fingers, using rest strokes.",
          "Fingering: index (i), thumb (p), middle (m), ring (r).",
          "Tune the đàn tranh by ear (with Mother Ocean and Exercise 1) or with an electronic tuner.",
        ] },
        { type: "h3", text: "How we work" },
        { type: "list", items: [
          "Every song has an audio of the original, to get to know it or to play along in class.",
          "Every song comes with how to tune for it, and folk tricks for fingering.",
          "Playing in small groups helps you learn the notes; playing as an ensemble helps you learn the rhythm.",
        ] },
        { type: "h3", text: "A class (45 minutes)" },
        { type: "p", text: "Check-in — greet everyone around (“chào bạn …” — “hi, friend …”) — the day's agenda, Exercises 1 and 2, review of earlier songs, a break, and a new part of a song. Then check out, and sign up to take a đàn tranh home." },
        { type: "p", text: "The class sits at 3 or 4 tables of about 3–4 students; each table is a group. Groups may change — to help learn the notes, the rhythm, or to work on one problem. Playing alone or as a group shows what each player or group needs." },
        { type: "edit", text: "Lightly edited from the lesson plan dated June 22, 2020. Original spellings: “eletronic tuner”, “Plays wih the group”." },
      ],
    },
  ],

  // Where each guide's text comes from (shown under the guide).
  guideSources: {
    booklet: "From the 2026–27 Introduction booklet.",
    oldsite: "From the FACTS class site, 2020–25 (yeswecanmusic.org/folk.arts/facts).",
    scripts2020: "From the scripts of the FACTS class videos, October–November 2020.",
    mainScript: "From “Dan Tranh Main Page Script”, September 15, 2020.",
    lessonPlan: "From the ensemble's lesson plan, June 22, 2020.",
    wikipedia: "Instrument notes adapted from Wikipedia (CC BY-SA), as on the old class site. Photos: Wikimedia Commons; the yatga and zheng photos of the old site are not shown — their source is unknown.",
    mcferrin: "Video: World Science Festival (YouTube). On the old FACTS page as “Natural pentatonic with Bobby McFerrin”.",
    slides2020: "From the teacher's 2020 slides “Đàn Tranh Tablature — Exercise 1” (all strings; four-string grouping, fingering 4 ways) and the 2020 Exercise 1 class videos.",
  },

  // The 17 open strings — from the booklet's string/pitch table.
  strings: ["E3", "G3", "A3", "C4", "D4", "E4", "G4", "A4", "C5", "D5", "E5", "G5", "A5", "C6", "D6", "E6", "G6"],

  // Past FACTS ensembles — filenames in ../photos-thumb/; captions come
  // from ../photos-meta.js (PHOTO_META), never retyped here.
  photos: [
    "2019-dan-tranh-performance-at-folk-arts-charter-school-philadelphia.jpg",
    "2019-dan-tranh-performance-2-at-folk-arts-charter-school-philadelphia.jpg",
    "2019-dan-tranh-performance-at-temple-university-with-folk-arts-charter-schools-students-philadelphia-edited.jpg",
    "2019-dan-tranh-performance-by-folk-arts-charter-schools-students-philadelphia.jpg",
  ],

  // From the booklet's "Special thanks to".
  thanks: [
    "Asian Americans United",
    "Philadelphia Folklore Project",
    "Mekong Arts & Music",
    "Manhattan Academy of Music & Language",
  ],

  glossary: [
    { term: "đàn tranh", meaning: "the Vietnamese zither — our instrument; ours has 17 strings" },
    { term: "đàn thập lục", meaning: "“sixteen-stringed instrument”, an older name for the đàn tranh" },
    { term: "nhạn", meaning: "the wooden bridges under the strings — literally “swallows” (the bird)" },
    { term: "trục", meaning: "the tuning pegs at the narrow end" },
    { term: "Huế", meaning: "the old imperial capital of Vietnam" },
    { term: "Khổng Minh Tọa Lầu", meaning: "the Vietnamese name of On Top of the Citadel — “Khổng Minh sits on the citadel tower”" },
    { term: "Tết", meaning: "Lunar New Year" },
    // song stories, guides and earlier songs (meanings from the old class site's notes)
    { term: "Á", meaning: "a glide over many strings — the tab symbol for gliding" },
    { term: "rung", meaning: "vibrato: the left hand softly shakes the string" },
    { term: "móng", meaning: "the picks you wear on your fingers" },
    { term: "ngô đồng", meaning: "the “parasol tree” — the light, soft wood of the đàn tranh" },
    { term: "chữ", meaning: "a “word” — what a single, decorated note is called in Vietnamese music" },
    { term: "trống cơm", meaning: "the “rice drum”: a long two-headed drum with rice paste on its heads" },
    { term: "Hợp Ca", meaning: "chorus — people singing together" },
    { term: "Âu Cơ", meaning: "the fairy mother of the hundred children in One Mother, A Hundred Children" },
    { term: "Lạc Long Quân", meaning: "the sea dragon, father of the hundred children" },
    { term: "Hùng", meaning: "King Hùng, the first king of all the Vietnamese tribes in the legend" },
    { term: "đồng bào", meaning: "“people from the same womb” — what Vietnamese call each other" },
    { term: "Hán", meaning: "the Han dynasty of China, in the story of On Top of the Citadel" },
    { term: "Hải Phượng", meaning: "a đàn tranh master" },
    { term: "Ngũ Điểm Mai", meaning: "“Five-Petal Plum Flower”, the folk song about transplanting rice seedlings" },
    { term: "Tọa Ngọc Lầu", meaning: "“Jade Pavilion”, the folk song paired with Ngũ Điểm Mai" },
    { term: "Lý Con Sáo", meaning: "“Song of the Starling”, a folk song sung in the north (Bắc), in Huế and in the south (Nam)" },
    { term: "Bắc · Nam", meaning: "north · south" },
    { term: "Lý Tình Như", meaning: "a Vietnamese folk song" },
    { term: "Tùng Quân – Đăng Đàn Cung", meaning: "two royal pieces of the court in Huế: “Join the Call to Arms of the King” and “Ascending the Heavenly Platform”" },
    { term: "Thằng Cuội", meaning: "“The Liar on the Moon”, a song by Lê Thương (1943)" },
    { term: "Lê Thương", meaning: "the composer of Thằng Cuội" },
    { term: "Thích Nhất Hạnh", meaning: "the Zen teacher of Plum Village, where When I Rise is sung" },
    { term: "chào bạn", meaning: "“hi, friend” — how class starts" },
  ],
};
