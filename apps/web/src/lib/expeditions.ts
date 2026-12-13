import type { RawTrip } from "./trip-model.ts";

export const expeditions: RawTrip[] = [
  {
    slug: "everest-expedition",
    name: "Everest Expedition",
    source: "mt-everest-expedition.html",
    region: "Everest",
    activity: "Expedition",
    days: 59,
    elevation: { kind: "Summit", feature: "Everest", metres: 8848.86 },
    grade: "Difficult",
    angle: "Nepal South Col route · bespoke 8,000 m enquiry",
    variants: ["lhotse", "ama-dablam", "manaslu"],
    landmark: "Mount Everest",
    question:
      "Which previous expeditions would you like to review, and what support is available beyond base camp?",
    image: "everest",
    summary:
      "Follow the classic Khumbu trail past Tengboche monastery to Everest Base Camp on the Khumbu Glacier—the launching point for six weeks of acclimatisation rotations and a South Col ascent.",
    stages: [
      [
        "Lukla to Namche Bazaar",
        "Cross the Dudh Koshi suspension bridges and climb to Namche Bazaar, with an acclimatisation day in the Sherpa capital.",
      ],
      [
        "Tengboche to Gorak Shep",
        "Continue past Tengboche monastery, Pheriche and Lobuche along the rocky moraine of the Khumbu Glacier.",
      ],
      [
        "Everest Base Camp and South Col climbing window",
        "Settle into tented base camp inside Sagarmatha National Park. Days 11 to 52 are reserved for Khumbu Icefall rotations, high camps and weather windows before walking out to Lukla.",
      ],
    ],
    preparation:
      "Before planning an Everest climb together, we review extensive climbing experience above 7,000 m. Include dates, routes and roles from prior climbs, and let us know whether you want full guided support or base-camp logistics only.",
    includes: [
      "Return flights between Kathmandu and Lukla",
      "Climbing permit and route fees",
      "An individual base camp tent and a climbing Sherpa per member",
    ],
    excludes: [
      "International flights",
      "Personal climbing kit and insurance",
      "Staff tips and summit bonus",
    ],
    caveat:
      "Services such as supplemental oxygen schedules, extra bottles, base-camp Wi-Fi, high-altitude rescue cover and summit bonuses are itemised in writing before you confirm.",
  },
  {
    slug: "cho-oyu",
    name: "Cho Oyu",
    source: "mount-cho-oyu-expedition.html",
    region: "Tibet",
    activity: "Expedition",
    days: 44,
    elevation: { kind: "Summit", feature: "Cho Oyu", metres: 8188 },
    grade: "Difficult",
    angle: "Tibet plateau approach via Lhasa · CTMA permit",
    variants: ["shisha-pangma", "manaslu", "everest-expedition"],
    landmark: "Cho Oyu",
    question:
      "Does the quote include the flight from Kathmandu to Lhasa and the overland journey back to Nepal?",
    image: "ridge",
    summary:
      "Approach the world’s sixth-highest mountain from Tibet (China)—acclimatising culturally in Lhasa before driving west past Shigatse across the plateau to Xegar and Cho Oyu’s road-accessible Chinese Base Camp.",
    stages: [
      [
        "Lhasa acclimatisation",
        "Spend two days at ~3,650 m visiting cultural sites such as Potala Palace and Jokhang Temple before gaining plateau elevation.",
      ],
      [
        "Xegar to Chinese and Advanced Base Camp",
        "Drive west along the Yarlung Tsangpo corridor to Xegar, separating lower Chinese Base Camp from Advanced Base Camp with staged yak-supported moves.",
      ],
      [
        "Cho Oyu climbing period and return",
        "Twenty-five days are reserved for rotations and summit windows on the northwest flank before returning overland towards Kathmandu.",
      ],
    ],
    preparation:
      "We review climbing experience above 7,000 m and verify current China Tibet Mountaineering Association (CTMA) seasonal openings, Tibet permits and local partner logistics before booking flights.",
    includes: [
      "Climbing permit and Tibet entry fee",
      "Yak and porter transport between camps on the approach",
      "An individual tent at base camp",
    ],
    excludes: [
      "International airfare",
      "Nepal visa fees",
      "Personal climbing kit and insurance",
    ],
    caveat:
      "Tibet climbing permits open by seasonal administrative decision—we confirm current access, who books the Kathmandu–Lhasa flight, overland return routing and refund/pivot terms in writing.",
  },
  {
    slug: "gasherbrum-i",
    name: "Gasherbrum I",
    source: "mt-gasherbrum-i.html",
    region: "Pakistan",
    activity: "Expedition",
    days: 50,
    elevation: { kind: "Summit", feature: "Gasherbrum I", metres: 8068 },
    grade: "Difficult",
    angle: "Karakoram Baltoro approach · Hidden Peak (K5)",
    variants: ["gasherbrum-ii", "broad-peak", "k2"],
    landmark: "Gasherbrum I",
    question:
      "Which permit and climbing support are specific to Gasherbrum I, and what does the quote cover in Skardu?",
    image: "alpine",
    summary:
      "Traverse the vast 63-kilometre Baltoro Glacier through Central Karakoram National Park to the Gasherbrum group at the head of the Abruzzi Glacier, with nearly a month set aside for Hidden Peak (K5).",
    stages: [
      [
        "Islamabad, Skardu and the Braldu Valley",
        "Travel from Islamabad to Balti hub Skardu and by jeep to Askole, starting the tented glacier walk through Jhola and Paiju.",
      ],
      [
        "Goro II to Gasherbrum Base Camp",
        "Continue past Urdukas, Goro II and Shagharing to Gasherbrum Base Camp, reserving days 13 to 41 for climbing rotations and weather windows.",
      ],
      [
        "Return via Askole and Skardu",
        "Clear base camp and retrace the Baltoro through Goro II and Khuburtze to Askole, Skardu and Islamabad.",
      ],
    ],
    preparation:
      "Gasherbrum I and II share the 50-day Baltoro approach. Share your prior 7,000–8,000 m history and confirm whether you want base-camp logistics only or full guided support with our Pakistani ground partner.",
    includes: [
      "Climbing permit and park fees",
      "Porter support to and from base camp",
      "A climbing Sherpa per member",
    ],
    excludes: [
      "Pakistan visa fees",
      "Lunch and dinner at hotels in Pakistan",
      "Personal insurance and evacuation costs",
    ],
    caveat:
      "Pakistan’s official Gilgit-Baltistan brochure lists 8,068 m while international surveys cite 8,080 m. We confirm your Gasherbrum I-specific permit, local Pakistani handling agency and Skardu hotel/flight contingencies in writing.",
  },
  {
    slug: "broad-peak",
    name: "Broad Peak",
    source: "broad-peak.html",
    region: "Pakistan",
    activity: "Expedition",
    days: 50,
    elevation: { kind: "Summit", feature: "Broad Peak", metres: 8051 },
    grade: "Difficult",
    angle: "Baltoro Glacier 8,000er beside K2 & Concordia",
    variants: ["k2", "gasherbrum-ii", "gasherbrum-i"],
    landmark: "Broad Peak",
    question:
      "How do we travel from Askole back to Skardu, and which hotel nights does the quote cover?",
    image: "ridge",
    summary:
      "Rising directly across the Godwin-Austen Glacier from K2 and Gasherbrum IV, Broad Peak (Falchan Kangri) shares the iconic Baltoro Glacier trek to Concordia before turning into its own base camp.",
    stages: [
      [
        "Askole to Paiju",
        "Travel through Skardu to Askole and trek through Jhola to Paiju, taking a rest day ahead of the Baltoro moraine.",
      ],
      [
        "Urdukas, Concordia and Broad Peak Base Camp",
        "Cross the glacier through Urdukas and Goro II to base camp beneath Broad Peak, with 29 days set aside for high-camp rotations.",
      ],
      [
        "Return to Askole and Skardu",
        "Clear camp and walk out via Khuburtze and Mundung to Askole, continuing by road to Skardu and onwards to Islamabad.",
      ],
    ],
    preparation:
      "Share your prior 7,000–8,000 m background and allow flexibility around weather-sensitive Skardu flights versus Karakoram Highway drives.",
    includes: [
      "Broad Peak permit and park fees",
      "Porters to and from base camp",
      "Hotel accommodation with breakfast in Islamabad and Skardu",
    ],
    excludes: [
      "Lunch and dinner at hotels in Pakistan",
      "Pakistan visa fees",
      "Personal insurance and evacuation costs",
    ],
    caveat:
      "Broad Peak’s Main Summit stands at 8,051 m under modern international surveys (older Pakistan brochures print 8,047 m [PTDC] or 8,057 m [Gilgit-Baltistan]). Climbs must also distinguish the exposed ridge traverse from the Foresummit / Rocky Summit (~8,028–8,030 m) to the true Main Summit—we confirm target objective, DTS-licensed Pakistani ground partner, current Gilgit-Baltistan individual royalty fees and Askole–Skardu vehicle transfers in writing.",
  },
  {
    slug: "shisha-pangma",
    name: "Shishapangma",
    source: "mt-shisha-pangma.html",
    region: "Tibet",
    activity: "Expedition",
    days: 37,
    elevation: { kind: "Summit", feature: "Shishapangma", metres: 8027 },
    grade: "Difficult",
    angle: "Overland Tibet 8,000er via Rasuwagadhi–Kerung",
    variants: ["cho-oyu", "manaslu", "everest-expedition"],
    landmark: "Shishapangma",
    question:
      "Which border crossing and entry arrangements are in the current plan, and which summit does the permit cover?",
    image: "plateau",
    summary:
      "The only 8,000-metre peak wholly inside China (Tibet), approached overland north of Kathmandu through Rasuwagadhi–Kerung and Old Tingri to road-accessible Chinese Base Camp and yak-supported Advanced Base Camp.",
    stages: [
      [
        "Kathmandu to Old Tingri",
        "Complete Tibet paperwork in Kathmandu before driving north via Timure and Kerung (Gyirong) onto the plateau, pausing to acclimatise at Old Tingri.",
      ],
      [
        "Chinese and Advanced Base Camp",
        "Drive to lower Chinese Base Camp (~5,000 m), then walk with yaks to Advanced Base Camp for a 20-day climbing window.",
      ],
      [
        "Overland return to Kathmandu",
        "Retrace the plateau highway through Tingri and Kerung back into Nepal, with a debrief day in Kathmandu.",
      ],
    ],
    preparation:
      "Shishapangma’s northwest route reaches the Central Summit (~8,008 m) before an exposed ridge traverse to the true Main Summit (8,027 m). Share your prior 7,000 m+ experience and ask for current CTMA access confirmation.",
    includes: [
      "Climbing permit and Tibet entry fee",
      "Yak and porter transport between base camps",
      "Meals on the trek and expedition",
    ],
    excludes: [
      "International flights",
      "Nepal entry and re-entry fees",
      "Personal climbing kit and insurance",
    ],
    caveat:
      "We confirm active border ports (Rasuwagadhi–Kerung), seasonal CTMA permit opening, Central vs. Main Summit objective and China/Tibet partner terms in writing before you book.",
  },
  {
    slug: "annapurna-i",
    name: "Annapurna I",
    source: "mt-annapurna-i.html",
    region: "Annapurna",
    activity: "Expedition",
    days: 41,
    elevation: { kind: "Summit", feature: "Annapurna I", metres: 8091 },
    grade: "Difficult",
    angle: "North Base Camp (Miristi Khola) · heli approach",
    variants: ["dhaulagiri", "manaslu", "annapurna-iii"],
    landmark: "Annapurna I",
    question:
      "Does the quote cover both helicopter transfers between Tatopani and base camp, including any change of dates?",
    image: "annapurna",
    summary:
      "Climb the historic north side of the first 8,000-metre mountain ever summited—approaching Annapurna I North Base Camp in the Miristi Khola (distinct from the southern trekking Sanctuary) via Pokhara, Myagdi’s Tatopani and helicopter.",
    stages: [
      [
        "Pokhara to Tatopani (Myagdi)",
        "Fly from Kathmandu to Pokhara and drive up the Kali Gandaki corridor to Tatopani in Myagdi district ahead of the mountain flight.",
      ],
      [
        "Annapurna I North Base Camp",
        "Transfer by helicopter into Annapurna I North Base Camp (~4,050–4,190 m, Miristi Khola), reserving days 6 to 37 for acclimatisation and north-face climbing rotations.",
      ],
      [
        "Return via Pokhara",
        "Fly out by helicopter to Tatopani, drive to Pokhara and return to Kathmandu with a final buffer day.",
      ],
    ],
    preparation:
      "Annapurna I’s north face carries serious objective avalanche exposure and demands verified 7,000–8,000 m climbing history. Because helicopter insertion accelerates elevation gain, we plan careful acclimatisation time at North Base Camp.",
    includes: [
      "Return flights between Kathmandu and Pokhara",
      "Expedition permit and park fees",
      "An individual base camp tent and a climbing Sherpa per member",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal climbing equipment and insurance",
      "Summit bonus",
    ],
    caveat:
      "We confirm the exact Myagdi Tatopani pickup point, whether both helicopter legs are included in your quote, and high-camp support ratios in writing.",
  },
  {
    slug: "k2",
    name: "K2",
    source: "mount-k2.html",
    region: "Pakistan",
    activity: "Expedition",
    days: 62,
    elevation: { kind: "Summit", feature: "K2", metres: 8611 },
    grade: "Difficult",
    angle: "Baltoro & Concordia to K2 · summer Karakoram",
    variants: ["broad-peak", "gasherbrum-i", "gasherbrum-ii"],
    landmark: "K2",
    question:
      "How much flexibility is there for the journey back from Skardu and the international flight home?",
    image: "alpine",
    summary:
      "Follow Central Karakoram National Park’s 63-kilometre Baltoro Glacier to Concordia and up the Godwin-Austen Glacier past Broad Peak Base Camp for six weeks beneath the world’s second-highest peak.",
    stages: [
      [
        "Islamabad, Skardu and Askole",
        "Travel through Skardu to Askole and begin the Baltoro approach through Jhola and Paiju.",
      ],
      [
        "Urdukas, Concordia and Godwin-Austen Glacier",
        "Pause at Urdukas before crossing Goro II to Concordia (~4,600 m), turning north up the Godwin-Austen Glacier past Broad Peak Base Camp.",
      ],
      [
        "K2 Base Camp and climbing window",
        "Days 15 to 55 are set aside for acclimatisation, rotations and weather windows on the mountain before retracing the glacier to Skardu.",
      ],
    ],
    preparation:
      "K2 requires proven prior 8,000 m technical mountaineering experience. Share your climbing resume and ask us to detail our Pakistani ground partner, Sherpa/HAP ratio, oxygen systems and hotel allowances in Skardu and Islamabad.",
    includes: [
      "K2 permit and park entry",
      "Porters for the walk to and from base camp",
      "Hotel stays with breakfast in Islamabad and Skardu",
    ],
    excludes: [
      "Lunch and dinner in Islamabad and Skardu",
      "Pakistan visa fees and personal insurance",
      "Summit bonus",
    ],
    caveat:
      "Skardu–Islamabad flights frequently cancel in mountain weather—we confirm exact hotel night allowances and Karakoram Highway drive contingencies before you book international airfare.",
  },
  {
    slug: "kanchenjunga",
    name: "Kanchenjunga",
    source: "mount-kanchenjunga-expedition.html",
    region: "Kanchenjunga",
    activity: "Expedition",
    days: 48,
    elevation: { kind: "Summit", feature: "Kanchenjunga", metres: 8586 },
    grade: "Difficult",
    angle: "Far-eastern 8,000er · confirm North vs. South base camp",
    variants: ["kanchenjunga-circuit", "makalu", "everest-expedition"],
    landmark: "Kanchenjunga",
    question:
      "Which side of Kanchenjunga would we climb from, and how does the approach to Pangpema fit that plan?",
    image: "ridge",
    summary:
      "A major far-eastern Himalayan expedition to the world’s third-highest peak inside the Kanchenjunga Conservation Area—reaching the upper glaciers beyond Ghunsa and Kambachen beneath the north wall of Jannu.",
    stages: [
      [
        "Eastern Nepal gateway",
        "Fly to Bhadrapur and continue overland through Ilam and Taplejung/Suketar to Tapethok where the walking stages begin.",
      ],
      [
        "Ghunsa and Kambachen",
        "Pause to acclimatise in Sherpa village Ghunsa, then climb to Kambachen beneath the towering north face of Jannu (Kumbhakarna, 7,710 m).",
      ],
      [
        "Lhonak and base camp approach",
        "Follow the Kanchenjunga Glacier through Lhonak to Pangpema, returning via Kambachen and Ghunsa after the climbing window.",
      ],
    ],
    preparation:
      "Kanchenjunga is a long, remote, high-commitment 8,000 m climb demanding extensive prior high-altitude experience. Write with your expedition resume for a confirmed route map, experience threshold and base-camp plan.",
    includes: [
      "Expedition permit and park fees",
      "Base camp kitchen and porter team",
      "An individual tent at base camp",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal climbing equipment and insurance",
      "Summit bonus",
    ],
    caveat:
      "Most modern Nepal ascents climb the Southwest Face from Yalung (South) Base Camp while this day plan approaches Pangpema (North)—we confirm the exact climbing face, base camp and difficulty briefing in writing.",
  },
  {
    slug: "lhotse",
    name: "Lhotse",
    source: "mount-lhotse-expedition.html",
    region: "Everest",
    activity: "Expedition",
    days: 50,
    elevation: { kind: "Summit", feature: "Lhotse", metres: 8516 },
    grade: "Difficult",
    angle: "Shared Khumbu Icefall & Lhotse Couloir · 8,516 m",
    variants: ["everest-expedition", "nuptse", "ama-dablam"],
    landmark: "Lhotse",
    question:
      "Where does the Lhotse plan diverge from the Everest expedition, and what support is specific to Lhotse?",
    image: "khumbu",
    summary:
      "Include an acclimatisation detour up the Bhote Koshi to Thame before ascending the Khumbu to shared Everest Base Camp—climbing the Khumbu Icefall, Western Cwm and blue-ice Lhotse Face into the steep Lhotse Couloir.",
    stages: [
      [
        "Namche and Thame acclimatisation",
        "Acclimatise with an out-and-back walk from Namche Bazaar to historic Thame monastery, then continue through Deboche to Dingboche.",
      ],
      [
        "Lobuche to shared Base Camp",
        "After resting in Dingboche, follow the Khumbu Glacier past Lobuche and Gorak Shep into the shared Everest–Lhotse base camp.",
      ],
      [
        "The Lhotse climbing period",
        "Days 13 to 44 are reserved for Icefall rotations, the Lhotse Face and the narrow summit couloir before returning through Pangboche and Namche to Lukla.",
      ],
    ],
    preparation:
      "Share your prior 7,000–8,000 m climbs. We clarify Lhotse-specific high-camp support, oxygen allocation, Icefall fees and shared base-camp facilities in your written proposal.",
    includes: [
      "Return flights between Kathmandu and Lukla",
      "Climbing permit and porters to and from base camp",
      "A climbing Sherpa per member",
    ],
    excludes: [
      "International flights",
      "Personal climbing equipment and insurance",
      "Staff tips and summit bonus",
    ],
  },
  {
    slug: "makalu",
    name: "Makalu",
    source: "mount-makalu-expedition.html",
    region: "Makalu",
    activity: "Expedition",
    days: 51,
    elevation: { kind: "Summit", feature: "Makalu", metres: 8485 },
    grade: "Difficult",
    angle: "Barun Valley & remote pyramid · 8,485 m",
    variants: ["makalu-base-camp", "baruntse", "kanchenjunga"],
    landmark: "Makalu",
    question:
      "Could you send the current Makalu route with the pass crossings, camp heights and experience requirements?",
    image: "ridge",
    summary:
      "Journey into remote Makalu Barun National Park from Tumlingtar across misty hill passes into the upper Barun Valley, dedicating a month to the world’s fifth-highest peak and its dramatic pyramid.",
    stages: [
      [
        "Tumlingtar to Tashigaon",
        "Fly east from Kathmandu to Tumlingtar and travel via Khandbari, Chichila, Num and Seduwa to Sherpa village Tashigaon.",
      ],
      [
        "The passes to Mumbuk",
        "Cross Kauma La, Tutu La and Keke La towards Mumbuk, where high ridges open onto dramatic views of Baruntse and Makalu.",
      ],
      [
        "Upper Barun and Base Camp",
        "Continue through Shersong to Makalu Base Camp (~4,870 m) and Advanced Base Camp for the climbing window, returning via Mumbuk and Tashigaon to Tumlingtar.",
      ],
    ],
    preparation:
      "We review technical climbing experience and prior summits in the 6,000 to 7,000 m+ range. Share your climbing history so we can send the current Makalu pass profile, Advanced Base Camp logistics and oxygen/Sherpa plan.",
    includes: [
      "Return flights between Kathmandu and Tumlingtar",
      "Climbing permit and route fees",
      "Porters and an individual tent at base camp",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal insurance",
      "Summit bonus",
    ],
    caveat:
      "We send a verified Makalu route map with base camp, Advanced Base Camp and high-camp elevations confirmed in writing before booking.",
  },
  {
    slug: "dhaulagiri",
    name: "Dhaulagiri",
    source: "mount-dhaulagiri-expedition.html",
    region: "Dhaulagiri",
    activity: "Expedition",
    days: 41,
    elevation: { kind: "Summit", feature: "Dhaulagiri I", metres: 8167 },
    grade: "Difficult",
    angle: "Marpha & Hidden Valley approach · 8,167 m",
    variants: ["dhaulagiri-circuit", "annapurna-i", "manaslu"],
    landmark: "Dhaulagiri I",
    question:
      "Would we travel to Pokhara by road or by air, and could you confirm the camp heights beyond Hidden Valley?",
    image: "alpine",
    summary:
      "Approach Dhaulagiri I—the highest mountain lying wholly inside Nepal—from the Thakali apple-orchard town of Marpha, climbing over Dhampus Pass into stark, barren Hidden Valley and across French Pass to Base Camp.",
    stages: [
      [
        "Beni to Marpha",
        "Travel from Pokhara up the Kali Gandaki through Beni and Tatopani (Myagdi) with an acclimatisation day in whitewashed Marpha before walking.",
      ],
      [
        "Yak Kharka, Dhampus Pass and Hidden Valley",
        "Climb through forest to the summer grazing pastures of Yak Kharka (~3,680 m), cross Dhampus Pass (Thapa Pass, ~5,244 m) into the barren rock-and-snow bowl of Hidden Valley, then cross French Pass (~5,360 m) onto the glacier below Base Camp.",
      ],
      [
        "Climbing window and return to Marpha",
        "After the climbing period on the mountain and camp clearance, retrace French Pass, Hidden Valley and Dhampus Pass back down to Marpha.",
      ],
    ],
    preparation:
      "Dhaulagiri’s Northeast Ridge demands serious prior high-altitude mountaineering experience and cold-wind resilience. We confirm exact daily camp heights, pass support and Pokhara transport in writing.",
    includes: [
      "Climbing permit and route fees",
      "Porters to and from base camp",
      "An individual tent at base camp",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal insurance",
      "Summit bonus",
    ],
    caveat:
      "We provide a verified camp-elevation table (base camp through high camps) and confirm whether Kathmandu–Pokhara legs are by road or flight before you confirm.",
  },
  {
    slug: "manaslu",
    name: "Manaslu Expedition",
    source: "mount-manaslu-expedition.html",
    region: "Manaslu",
    activity: "Expedition",
    days: 44,
    elevation: { kind: "Summit", feature: "Manaslu", metres: 8163 },
    grade: "Difficult",
    angle: "Autumn 8,000er + Larkya La circuit finish",
    variants: ["manaslu-circuit", "cho-oyu", "dhaulagiri"],
    question:
      "Does our Manaslu plan finish over Larkya La or return down the Budhi Gandaki, and what high-altitude Sherpa and oxygen support are quoted?",
    landmark: "Manaslu",
    image: "manaslu",
    summary:
      "Leave the Budhi Gandaki trail at Samagaon for 25 days on Manaslu’s classic northeast face—often chosen as a first autumn 8,000-metre expedition—then rejoin the circuit to cross Larkya La down to the Marsyangdi.",
    stages: [
      [
        "Up the Budhi Gandaki",
        "Start overland from Kathmandu to the Budhi Gandaki trailhead and walk past Jagat, Deng and Namrung into Nubri country.",
      ],
      [
        "Samagaon and Manaslu Base Camp",
        "Pause in Samagaon before climbing moraine trails to Manaslu Base Camp (~4,800 m), reserving 25 days for rotations and summit windows.",
      ],
      [
        "Over Larkya La to exit",
        "Return to Samagaon, continue past Samdo across Larkya La (5,160 m) and descend through Bimthang and Dharapani to the Marsyangdi roadhead.",
      ],
    ],
    preparation:
      "Share your prior 6,000–7,000 m climbs. We confirm true-summit ridge planning, oxygen/Sherpa ratios, recovery time before crossing Larkya La, and overland exit transfers to Kathmandu.",
    includes: [
      "Climbing permit and route fees",
      "Base camp cook and porters",
      "An individual tent at base camp",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal insurance",
      "Summit bonus",
    ],
    caveat:
      "We confirm exact Budhi Gandaki and Marsyangdi roadheads and overland transfer logistics in your written quote.",
  },
  {
    slug: "gasherbrum-ii",
    name: "Gasherbrum II",
    source: "mt-gasherbrum-ii.html",
    region: "Pakistan",
    activity: "Expedition",
    days: 50,
    elevation: { kind: "Summit", feature: "Gasherbrum II", metres: 8035 },
    grade: "Difficult",
    angle: "Karakoram Baltoro 8,000er · K4 (8,035 m)",
    variants: ["gasherbrum-i", "broad-peak", "k2"],
    landmark: "Gasherbrum II",
    question:
      "Which climbing services are included specifically for Gasherbrum II, and what would count as a separate summit bonus?",
    image: "ridge",
    summary:
      "Walk the Baltoro Glacier past views of Baltoro Kangri and Mitre Peak to Gasherbrum Base Camp for a summer Karakoram ascent of Gasherbrum II (K4)—sharing the first eleven approach days with Gasherbrum I.",
    stages: [
      [
        "Islamabad, Skardu and Askole",
        "Fly or drive to Skardu, pause for briefing and supplies, then drive to Askole to begin walking to Jhola.",
      ],
      [
        "Across the Baltoro",
        "Rest at Paiju before traversing the glacier past Urdukas, Goro II and Shagharing to Gasherbrum Base Camp.",
      ],
      [
        "Climbing window and walk out",
        "Nearly a month is reserved on the mountain (classic Southwest/Banana Ridge corridor) before clearing camp and retracing the glacier to Askole and Skardu.",
      ],
    ],
    preparation:
      "We review alpine and high-altitude climbing history before confirming a Gasherbrum II plan—detailing Pakistani ground handling, Gasherbrum II-specific permits, camp ratios and summit bonus guidelines.",
    includes: [
      "Climbing permit and park fees",
      "Porter support and a tent per member at base camp",
      "A climbing Sherpa per member",
    ],
    excludes: [
      "Pakistan visa fees",
      "Lunch and dinner at hotels in Pakistan",
      "Personal insurance and evacuation costs",
    ],
    caveat:
      "Your written proposal specifies the Gasherbrum II permit, Pakistani ground operator and Skardu hotel/transport contingencies.",
  },
  {
    slug: "nanga-parbat",
    name: "Nanga Parbat",
    source: "mount-nanga-parbat-expedition-940.html",
    region: "Pakistan",
    activity: "Expedition",
    days: 44,
    elevation: { kind: "Summit", feature: "Nanga Parbat", metres: 8126 },
    grade: "Difficult",
    angle: "Western Himalaya · Diamir Face via Kutgali",
    variants: ["k2", "broad-peak", "gasherbrum-i"],
    landmark: "Nanga Parbat",
    question:
      "Where does the walk to Diamir Base Camp start, and which transport and porter costs are covered from Islamabad?",
    image: "alpine",
    summary:
      "Travel up the Karakoram Highway to Chilas and into the Shina-speaking valleys beneath the vast Diamir (western) face of Nanga Parbat—the western anchor of the entire Himalayan chain—with a short walk-in leaving a full month on the mountain.",
    stages: [
      [
        "Islamabad to Chilas and Halala Bridge",
        "Drive north along the Karakoram Highway to Chilas, continuing by jeep through Bunar Das to the trailhead at Halala Bridge.",
      ],
      [
        "Zangot and Kutgali to Diamir Base Camp",
        "Trek just two to three days through Zangot and Kutgali to reach grassy Diamir Base Camp (~4,200 m) beneath the Kinshofer Route.",
      ],
      [
        "Climbing period and return",
        "Days 7 to 38 are set aside for rotations and summit windows on the Diamir flank before returning via Kutgali, Halala Bridge and Chilas to Islamabad.",
      ],
    ],
    preparation:
      "Nanga Parbat is a serious, technically demanding 8,000er requiring proven high-altitude experience. We confirm the Diamir trailhead schedule, Pakistani partner logistics and Islamabad debrief days in writing.",
    includes: [
      "Climbing permit and park fees",
      "Transport in Pakistan for the expedition",
      "Porters and base camp kitchen staff",
    ],
    excludes: [
      "Pakistan visa fees",
      "Lunch and dinner at hotels in Pakistan",
      "Personal insurance and evacuation costs",
    ],
  },
  {
    slug: "ama-dablam",
    name: "Ama Dablam",
    source: "mt-ama-dablam.html",
    region: "Everest",
    activity: "Expedition",
    days: 30,
    elevation: { kind: "Summit", feature: "Ama Dablam", metres: 6814 },
    grade: "Difficult",
    angle: "Technical Khumbu rock & ice pyramid · 6,814 m",
    variants: ["baruntse", "pumori", "lobuche-east"],
    landmark: "Ama Dablam",
    question:
      "What recent climbs would you want to discuss before a southwest ridge attempt?",
    image: "ama-dablam",
    summary:
      "Known in Sherpa as “Mother’s Necklace” for its outstretched ridges and hanging glacier, Ama Dablam leaves the Everest trail near Pangboche for one of the Himalaya’s most celebrated technical alpine climbs.",
    stages: [
      [
        "Lukla, Namche and Tengboche",
        "Follow the Dudh Koshi through Phakding and acclimatise in Namche Bazaar before climbing to Tengboche monastery with Ama Dablam dominating the skyline.",
      ],
      [
        "Pangboche to Ama Dablam Base Camp",
        "Turn off the main Khumbu trail across the Imja Khola onto open grassy slopes at Ama Dablam Base Camp (~4,600 m), pausing to prepare gear and camps.",
      ],
      [
        "Technical rock and ice above base camp",
        "Days 9 to 25 are reserved for steep granite, exposed ridges and mixed ice rotations before returning through Namche and Lukla.",
      ],
    ],
    preparation:
      "Ama Dablam is far more technical than a 6,000 m trekking peak—demanding confident fixed-line movement on steep exposed granite and ice. Share recent rock, ice and 6,000 m climbs so we can confirm the proposed ridge line and Sherpa ratio.",
    includes: [
      "Return flights between Kathmandu and Lukla",
      "Climbing permit and park fees",
      "A tent at base camp and a climbing Sherpa per member",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal kit and insurance",
      "Sherpa bonus",
    ],
  },
  {
    slug: "pumori",
    name: "Pumori",
    source: "mount-pumori-expedition.html",
    region: "Everest",
    activity: "Expedition",
    days: 31,
    elevation: { kind: "Summit", feature: "Pumori", metres: 7161 },
    grade: "Difficult",
    angle: "7,161 m Khumbu pyramid behind Kala Patthar",
    variants: ["ama-dablam", "baruntse", "nuptse"],
    landmark: "Pumori",
    question:
      "How are the visits to Everest Base Camp and Kala Patthar spaced out before the move to Pumori?",
    image: "khumbu",
    summary:
      "Rising directly behind Kala Patthar above Gorak Shep, Pumori (“Mountain Daughter”) pairs classic Khumbu acclimatisation at Everest Base Camp and Kala Patthar with a symmetrical 7,000-metre alpine objective.",
    stages: [
      [
        "Namche to Lobuche",
        "Follow the Khumbu trail from Lukla with acclimatisation pauses in Namche Bazaar and Dingboche past Tengboche monastery.",
      ],
      [
        "Base camp and Kala Patthar acclimatisation",
        "Use Gorak Shep for visits to Everest Base Camp and an early climb of Kala Patthar before moving into Pumori Base Camp (~5,300 m).",
      ],
      [
        "Pumori climbing window",
        "Days 11 to 25 are set aside for snow, ice and serac-aware rotations on Pumori before walking back through Dingboche and Namche to Lukla.",
      ],
    ],
    preparation:
      "Pumori requires solid 6,000 m+ snow/ice skills and careful seasonal avalanche assessment. Share your recent climbs so we can confirm approach elevations and guide support.",
    includes: [
      "Return flights between Kathmandu and Lukla",
      "Climbing permit and park fees",
      "Porters and a climbing Sherpa per member",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal kit and insurance",
      "Sherpa bonus",
    ],
    caveat:
      "We confirm exact approach sleeping elevations around Lobuche, Kala Patthar and Pumori Base Camp in your written daily plan.",
  },
  {
    slug: "nuptse",
    name: "Nuptse",
    source: "mount-nuptse-expedition.html",
    region: "Everest",
    activity: "Expedition",
    days: 44,
    elevation: { kind: "Summit", feature: "Nuptse I", metres: 7861 },
    grade: "Difficult",
    angle: "Technical Khumbu wall · Nuptse I & ridge peaks",
    variants: ["lhotse", "everest-expedition", "pumori"],
    landmark: "Nuptse",
    question:
      "Which summit along the Nuptse ridge is the objective, and where would we establish base camp?",
    image: "alpine",
    summary:
      "Nuptse forms the immense seven-kilometre serrated wall guarding the Western Cwm above the Khumbu Glacier—a steep, highly technical alpine climb where the first step is confirming which of its distinct summits your team targets.",
    stages: [
      [
        "Up the Imja Valley",
        "Trek from Lukla through Namche Bazaar, Tengboche and Pangboche to a rest day at Dingboche.",
      ],
      [
        "Khumbu Glacier base camp",
        "Ascend via Lobuche to the Khumbu Glacier base camp shared with Everest teams, taking a preparation day before entering the mountain.",
      ],
      [
        "Nuptse climbing window and return",
        "Twenty-five days are set aside for high-altitude technical climbing before returning via Lobuche, Pangboche and Namche to Lukla.",
      ],
    ],
    preparation:
      "Nuptse is an advanced technical climb—not a standard trekking peak. Share your alpine and 6,000–7,000 m resume so we can confirm the target summit along the ridge, base-camp site and shared Icefall arrangements.",
    includes: [
      "Return flights between Kathmandu and Lukla",
      "Climbing permit and park fees",
      "An individual tent at base camp",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal kit and insurance",
      "Sherpa bonus",
    ],
    caveat:
      "Nuptse I (Main Summit) is widely listed at 7,861 m (Nepal’s Department of Tourism register records 7,855 m and The Himalayan Database records 7,864 m). Because the seven-kilometre ridge also holds lower sub-peaks—including Nuptse II (7,827 m), Nuptse East I (7,795–7,804 m) and Nuptse West II (7,732 m)—we confirm exact summit coordinates, permit peak and climbing line in writing.",
  },
  {
    slug: "baruntse",
    name: "Baruntse",
    source: "mt-baruntse.html",
    region: "Everest",
    activity: "Expedition",
    days: 35,
    elevation: { kind: "Summit", feature: "Baruntse", metres: 7129 },
    grade: "Difficult",
    angle: "7,129 m stepping-stone peak · Hinku & Hongu valleys",
    variants: ["ama-dablam", "mera-peak", "makalu"],
    landmark: "Baruntse",
    question:
      "Could you break down the walk over Mera La and the return to Lukla into daily stages with overnight stops?",
    image: "ridge",
    summary:
      "Approached from Lukla through the quiet Hinku Valley and over Mera La into the wild Hongu basin of Makalu Barun National Park, Baruntse (7,129 m) is a classic four-ridged stepping stone to 8,000-metre mountaineering.",
    stages: [
      [
        "Through the Hinku Valley",
        "Fly to Lukla and trek away from the main Khumbu villages up the Hinku Valley inside Makalu Barun National Park towards Mera La (~5,415 m).",
      ],
      [
        "Hongu basin and Baruntse Base Camp",
        "Cross Mera La past Seto Pokhari into tented Baruntse Base Camp (~5,300 m) with sweeping views of Mera Peak, Chamlang and Makalu, reserving days 11 to 28 for climbing.",
      ],
      [
        "Return to Lukla",
        "Retrace the valley over four days back to Lukla ahead of the return flight and a Kathmandu buffer day.",
      ],
    ],
    preparation:
      "Baruntse’s classic Southeast Ridge involves steep snow/ice sections and cold expedition camping throughout the Hongu Valley. Share your prior 6,000 m climbs so we can send daily camp heights on both sides of Mera La.",
    includes: [
      "Return flights between Kathmandu and Lukla",
      "Climbing permit and park fees",
      "Porters and an individual tent at base camp",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal kit and insurance",
      "Sherpa bonus",
    ],
    caveat:
      "We send a complete day-by-day camp and elevation schedule covering the week-long approach, Mera La crossing and return to Lukla before booking.",
  },
  {
    slug: "annapurna-iii",
    name: "Annapurna III",
    source: "mt-annapurna-iii.html",
    region: "Annapurna",
    activity: "Expedition",
    days: 39,
    elevation: { kind: "Summit", feature: "Annapurna III", metres: 7555 },
    grade: "Difficult",
    angle: "Manang north approach via Sabche Khola · 7,555 m",
    variants: ["annapurna-i", "chulu-west", "pisang-peak"],
    landmark: "Annapurna III",
    question:
      "How does the route from Manang to Beni fit the schedule, and which stretches would we cover on foot?",
    image: "annapurna",
    summary:
      "Branch off the Annapurna Circuit near Pisang into the dramatic Sabche Khola cirque—following the historic 1961 northern approach to Annapurna III (7,555 m) before exiting west through Manang and Muktinath to the Kali Gandaki.",
    stages: [
      [
        "Besisahar to Pisang and Sabche Khola",
        "Follow the Marsyangdi through Jagat, Tal, Chame and Pisang, then turn south into the Sabche Khola glacial cirque to Annapurna III Base Camp.",
      ],
      [
        "Climbing window",
        "Days 11 to 29 are reserved for high-camp rotations on Annapurna III before rejoining the Manang trail.",
      ],
      [
        "Western exit via Thorong La",
        "Continue from Thorong Phedi over Thorong La to Muktinath, descending through Jomsom, Kalopani and Tatopani to the road at Beni.",
      ],
    ],
    preparation:
      "Annapurna III is a serious 7,500 m Himalayan expedition requiring extensive snow and ice experience. Share your climbing history so we can map the northern climbing plan and the long post-climb exit.",
    includes: [
      "Expedition permit and park fees",
      "An individual tent at base camp",
      "A climbing Sherpa per member",
    ],
    excludes: [
      "International flights and Nepal visa fees",
      "Personal climbing equipment and insurance",
      "Summit bonus",
    ],
    caveat:
      "We confirm the Annapurna III permit objective, exact daily walking vs. vehicle stages after Manang, and whether Pokhara flights are included in your written quote.",
  },
  {
    slug: "muztagh-ata",
    name: "Muztagh Ata",
    source: "mount-muztagh-ata-expedition.html",
    region: "China",
    activity: "Expedition",
    days: 25,
    elevation: { kind: "Summit", feature: "Muztagh Ata", metres: 7546 },
    grade: "Moderate",
    angle: "Eastern Pamirs 7,546 m dome · Bishkek & Kashgar",
    variants: ["cho-oyu", "shisha-pangma", "baruntse"],
    landmark: "Muztagh Ata",
    question:
      "Who runs the expedition on each side of Torugart, and which transfers and baggage services does the quote cover?",
    image: "plateau",
    summary:
      "Travel overland from Bishkek, Kyrgyzstan across Torugart Pass to Silk Road Kashgar in Xinjiang, China, then along the Karakoram Highway past Karakul Lake to Subashi—the camel-supported approach to the broad glaciated dome of Muztagh Ata (7,546 m).",
    stages: [
      [
        "Bishkek across Torugart Pass to Kashgar",
        "Drive past Balykchy and Naryn across the 3,752 m Torugart Pass border into Xinjiang, pausing in historic Uyghur Silk Road city Kashgar.",
      ],
      [
        "Subashi and Base Camp",
        "Follow the Karakoram Highway to Kyrgyz pastures at Subashi and walk with camel baggage support to Base Camp (~4,450 m) for two preparation days ahead of a fortnight on the mountain.",
      ],
      [
        "Return via Kashgar and Bishkek",
        "Spend time in Kashgar before crossing Torugart Pass again through Naryn back to Bishkek.",
      ],
    ],
    preparation:
      "Although its gradual snow slopes make it a well-known 7,500 m ski-mountaineering or snowshoe objective, severe Pamir cold and altitude above 7,000 m demand proven high-altitude experience.",
    includes: [
      "Climbing permits",
      "Camel transport for supplies between Subashi and base camp",
      "An individual base camp tent and shared tents higher up",
    ],
    excludes: [
      "Flights and entry visa fees",
      "Personal climbing or ski equipment",
      "Porters for personal loads between base camp and Camp 1",
    ],
    caveat:
      "Because this route crosses Kyrgyzstan and Xinjiang (China), we confirm the exact local partner on each side of Torugart Pass, visas, Xinjiang permits and personal high-camp porterage in writing.",
  },
];
