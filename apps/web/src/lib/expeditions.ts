import type { Trip } from "./trip-model.ts";

export const expeditions: Trip[] = [
  {
    slug: "everest-expedition",
    name: "Everest Expedition",
    source: "mt-everest-expedition.html",
    region: "Everest",
    activity: "Expedition",
    days: 59,
    elevation: { kind: "Summit", feature: "Everest", metres: 8848.86 },
    grade: "Difficult",
    landmark: "Mount Everest",
    question:
      "Which previous expeditions would you like to review, and what support is available beyond base camp?",
    image: "everest",
    summary:
      "The approach through the Khumbu takes you past Tengboche monastery to the edge of the glacier. For an Everest climbing team, reaching base camp marks the start of six weeks on the mountain.",
    stages: [
      [
        "The Dudh Koshi",
        "From Lukla, the trail crosses the river on suspension bridges before climbing to Namche Bazaar. The schedule leaves a day to explore here.",
      ],
      [
        "Tengboche to Gorak Shep",
        "Beyond the monastery, the route passes Pheriche and Lobuche. The last stretch follows the rocky margin of the Khumbu Glacier.",
      ],
      [
        "Everest Base Camp",
        "A tented camp replaces the village lodges. The outline sets aside days 11 to 52 for climbing before the walk back to Lukla.",
      ],
    ],
    preparation:
      "Frontier asks about extensive climbing experience above 7,000 m. Include the dates, routes and roles you took on previous expeditions.",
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
      "Some services at base camp carry separate charges, including internet access. Ask for an itemised quote.",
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
    landmark: "Cho Oyu",
    question:
      "Does the quote include the flight from Kathmandu to Lhasa and the overland journey back to Nepal?",
    image: "ridge",
    summary:
      "Cho Oyu’s Tibetan approach starts with time in Lhasa. The journey west follows the river towards Shigatse before the road crosses the plateau to Xegar.",
    stages: [
      [
        "Lhasa",
        "Two days in the city allow time for visits such as the Potala Palace and Jokhang Temple.",
      ],
      [
        "From Xegar to the mountain",
        "The itinerary separates the first camp from the higher Cho Oyu camp, with several days for the move between them.",
      ],
      [
        "Cho Oyu and the return",
        "The programme allows 25 days for climbing. The return leads back to the road for the journey to Kathmandu.",
      ],
    ],
    preparation:
      "The expedition description asks for experience above 7,000 m. Share your climbing history and the time you can allow for the approach through Tibet.",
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
      "Check who books and pays for the flight to Lhasa. The itinerary starts with this flight, but the price excludes international fares.",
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
    landmark: "Gasherbrum I",
    question:
      "Which permit and climbing support are specific to Gasherbrum I, and what does the quote cover in Skardu?",
    image: "alpine",
    summary:
      "A long approach across the Baltoro leads to the Gasherbrum group at the far end of the glacier. This itinerary sets aside nearly a month for the attempt on Gasherbrum I.",
    stages: [
      [
        "Skardu and the Braldu valley",
        "The journey from Islamabad pauses in Skardu before the road to Askole. The first camps on foot are Jhola and Paiju.",
      ],
      [
        "Beyond Goro II",
        "The approach continues through Shagharing to the camp for Gasherbrum I. The programme reserves days 13 to 41 for climbing.",
      ],
      [
        "Back to Askole",
        "A day for clearing camp precedes the return via Goro II and Khuburtze. The route then leads back to Skardu.",
      ],
    ],
    preparation:
      "Both Gasherbrum proposals run for 50 days and use many of the same camps. Specify the peak in your enquiry and request a separate list of services for it.",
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
  },
  {
    slug: "broad-peak",
    name: "Broad Peak",
    source: "broad-peak.html",
    region: "Pakistan",
    activity: "Expedition",
    days: 50,
    elevation: null,
    grade: "Difficult",
    landmark: "Broad Peak",
    question:
      "How do we travel from Askole back to Skardu, and which hotel nights does the quote cover?",
    image: "ridge",
    summary:
      "Broad Peak stands between K2 and Gasherbrum IV. Its approach shares the Baltoro trail with other Karakoram expeditions, then leads from Goro II to a camp beneath Broad Peak.",
    stages: [
      [
        "Paiju",
        "The first days on foot link Askole, Jhola and Paiju. A full day at Paiju breaks up the approach.",
      ],
      [
        "Urdukas to base camp",
        "The route crosses the glacier landscape via Urdukas and Goro II. The outline allows 29 days for climbing.",
      ],
      [
        "The walk out",
        "After clearing camp, the return runs through Khuburtze and Mundung to Askole, with a further stop in Skardu.",
      ],
    ],
    preparation:
      "Allow for the approach and return when comparing this trip with K2. Ask which days the team can move if travel to Skardu changes.",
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
      "The published heights disagree. Ask for the summit elevation and a revised travel plan for the return from Askole.",
  },
  {
    slug: "shisha-pangma",
    name: "Shisha Pangma",
    source: "mt-shisha-pangma.html",
    region: "Tibet",
    activity: "Expedition",
    days: 37,
    elevation: { kind: "Summit", feature: "Shishapangma", metres: 8027 },
    grade: "Difficult",
    landmark: "Shishapangma",
    question:
      "Which border crossing and entry arrangements are in the current plan, and which summit does the permit cover?",
    image: "plateau",
    summary:
      "The overland approach from Kathmandu passes through Kerung and Old Tingri. On the plateau, the road gives way to a short walk between the two base camps below Shisha Pangma.",
    stages: [
      [
        "Kathmandu to Old Tingri",
        "The schedule sets aside time in Kathmandu for paperwork before the drive through Timure and Kerung. There is another pause in Old Tingri.",
      ],
      [
        "Two base camps",
        "A road journey leads to the first camp. The team then moves on foot to advanced base camp for a 20-day climbing period.",
      ],
      [
        "Return to Nepal",
        "The route returns through Tingri and Kerung, with a day in Kathmandu before departure.",
      ],
    ],
    preparation:
      "Ask the team for a current outline of the border formalities in both directions and a breakdown of the fees included in the expedition.",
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
      "The route and the visa notes name different border locations. Confirm the crossing with the operator.",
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
    landmark: "Annapurna I",
    question:
      "Does the quote cover both helicopter transfers between Tatopani and base camp, including any change of dates?",
    image: "annapurna",
    summary:
      "On this proposal the approach to Annapurna I is largely by air and road. A helicopter links Tatopani with base camp, leaving most of the 41 days for the mountain.",
    stages: [
      [
        "Pokhara to Tatopani",
        "The journey starts with a flight from Kathmandu to Pokhara. The plan then names Tatopani as the overnight stop before the helicopter transfer.",
      ],
      [
        "Annapurna I Base Camp",
        "The team flies in from Tatopani. Days 6 to 37 form a single climbing period before the proposed flight back down.",
      ],
      [
        "Back through Pokhara",
        "After the drive from Tatopani, the schedule pairs a flight to Kathmandu with a final free day in the capital.",
      ],
    ],
    preparation:
      "Ask how the team assesses previous expedition experience for this short approach. Request a breakdown of time at base camp before climbing begins.",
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
      "Check the exact Tatopani pickup point. The list of transport costs also leaves both helicopter legs unspecified.",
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
    landmark: "K2",
    question:
      "How much flexibility is there for the journey back from Skardu and the international flight home?",
    image: "alpine",
    summary:
      "Follow the Baltoro to the meeting of the glaciers at Concordia. From Broad Peak Base Camp, look across the ice towards K2.",
    stages: [
      [
        "The road to Askole",
        "From Islamabad, the journey runs through Skardu to the start of the walk. Paiju offers an early view of the Baltoro Glacier.",
      ],
      [
        "Urdukas and Concordia",
        "A rest day at Urdukas breaks up the approach. The trail continues past Goro II to Concordia and the Godwin Austen Glacier.",
      ],
      [
        "Beyond Broad Peak",
        "The approach takes in Broad Peak Base Camp before reaching K2. The outline reserves days 15 to 55 for time on the mountain.",
      ],
    ],
    preparation:
      "Share your experience on long expeditions. Ask for the return schedule from K2 Base Camp and check how many hotel nights the quote covers in Skardu and Islamabad.",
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
      "The programme allows for a drive or a flight back to Islamabad. Check how each option affects the departure date.",
  },
  {
    slug: "kanchenjunga",
    name: "Kanchenjunga",
    source: "mount-kanchenjunga-expedition.html",
    region: "Kanchenjunga",
    activity: "Expedition",
    days: 48,
    elevation: { kind: "Summit", feature: "Kanchenjunga", metres: 8586 },
    grade: "Confirm",
    landmark: "Kangchenjunga",
    question:
      "Which side of Kanchenjunga would we climb from, and how does the approach to Pangpema fit that plan?",
    image: "ridge",
    summary:
      "Frontier’s outline follows the Ghunsa valley into the far east of Nepal. It describes a walk beneath Jannu to the glacier at Pangpema, but the climbing approach needs clarification.",
    stages: [
      [
        "Eastern Nepal",
        "The journey runs through Bhadrapur and Suketar to Tapethok, where the walking stages begin.",
      ],
      [
        "Ghunsa and Khambachen",
        "A pause in Ghunsa precedes the walk towards Khambachen, with views of Jannu above the valley.",
      ],
      [
        "Lhonak and Pangpema",
        "The last approach in the day plan runs alongside the Kanchenjunga Glacier. The return visits Khambachen and Ghunsa again.",
      ],
    ],
    preparation:
      "Request a route map and a written assessment of the climbing experience the team expects. The listing gives no difficulty grade.",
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
      "The day plan names Pangpema to the north. The overview also describes a southern approach from the Yalung Glacier. Confirm the base camp before comparing itineraries.",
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
    landmark: "Lhotse",
    question:
      "Where does the Lhotse plan diverge from the Everest expedition, and what support is specific to Lhotse?",
    image: "khumbu",
    summary:
      "A side trip to Thame takes this expedition west from Namche before it turns up the Khumbu. The route shares Everest Base Camp, with Lhotse as its climbing objective.",
    stages: [
      [
        "Thame from Namche",
        "The out-and-back walk to Thame includes its monastery. The next stretch leads through Deboche towards Dingboche.",
      ],
      [
        "Lobuche and Gorak Shep",
        "After a day in Dingboche, the approach continues to the Khumbu Glacier and the camp shared with Everest teams.",
      ],
      [
        "The Lhotse expedition",
        "Days 13 to 44 are set aside for climbing. On the way back to Lukla, the route calls at Pangboche and Namche.",
      ],
    ],
    preparation:
      "Ask for the proposed climbing dates and a list of services at the shared camp. Clarify which costs apply separately on the Lhotse route.",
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
    landmark: "Makalu",
    question:
      "Could you send the current Makalu route with the pass crossings, camp heights and experience requirements?",
    image: "ridge",
    summary:
      "Makalu’s pyramid comes into view on the passes beyond Tashigaon. The approach links the hills above Tumlingtar with the upper Barun valley and a month at the mountain.",
    stages: [
      [
        "Tumlingtar to Tashigaon",
        "Fly east from Kathmandu and continue to Khadbari. The walk links Chichira, Num and Seduwa on the way to Tashigaon.",
      ],
      [
        "The passes to Mumbuk",
        "The published route crosses Kauma La, Tutu La and Keke La on the way to Mumbuk. The view from Kauma La takes in Baruntse and Makalu.",
      ],
      [
        "Upper Barun valley",
        "The walk continues through Shersong to Makalu Base Camp. The return passes Mumbuk and Tashigaon on the way back to Tumlingtar.",
      ],
    ],
    preparation:
      "Frontier asks about technical climbing and previous summits in the 6,000 to 7,000 m range. Include details of your recent climbs in the enquiry.",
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
      "The route notes also mention Manaslu. Ask for a map and a climbing plan that confirm the Makalu approach and camps.",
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
    landmark: "Dhaulagiri I",
    question:
      "Would we travel to Pokhara by road or by air, and could you confirm the camp heights beyond Hidden Valley?",
    image: "alpine",
    summary:
      "On the Marpha side of Dhaulagiri, the path rises from forest into the open pastures of Hidden Valley. French Pass stands between the valley and the glacier below base camp.",
    stages: [
      [
        "Beni to Marpha",
        "The road from Pokhara runs through Beni and Tatopani. The schedule gives the team a day in Marpha before the walk begins.",
      ],
      [
        "Hidden Valley",
        "From Yak Kharka, the trail leads into summer grazing country. Beyond French Pass the landscape turns to ice and moraine.",
      ],
      [
        "Back over the pass",
        "After the climbing period and a day to clear camp, the return follows Hidden Valley and Yak Kharka down to Marpha.",
      ],
    ],
    preparation:
      "Request a revised list of overnight stops and elevations. The listed high camp sits below the stated base camp height.",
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
      "The route shows a drive between Kathmandu and Pokhara, but the cost breakdown lists flights. Ask which journey to allow time for.",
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
    landmark: "Manaslu",
    question:
      "How much time would we have between leaving base camp and crossing Larkya La, and where does the road journey begin?",
    image: "manaslu",
    summary:
      "The Manaslu expedition leaves the circuit at Samagaon for several weeks at the mountain. It rejoins the village trail for a crossing of Larkya La and a walk down the other side of the range.",
    stages: [
      [
        "Up the Budhi Gandaki",
        "The walk starts from Soti Khola. Jagat, Deng and Namrung mark the way to the upper valley.",
      ],
      [
        "Samagaon and Manaslu",
        "After time in Samagaon, a separate trail climbs over glacial debris to base camp. The programme sets aside 25 days for climbing and the return to camp.",
      ],
      [
        "The circuit resumes",
        "From Samagaon the route turns towards Samdo and Larkya La. The descent passes Bimthang and Dharapani on the way to Syange.",
      ],
    ],
    preparation:
      "Describe your technical climbing experience and ask for a schedule covering the pass crossing as well as the expedition. Check the transport from Syange to Kathmandu.",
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
      "The quote outline mentions Pokhara flights that do not appear in the day plan. Ask which transport it covers.",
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
    landmark: "Gasherbrum II",
    question:
      "Which climbing services are included specifically for Gasherbrum II, and what would count as a separate summit bonus?",
    image: "ridge",
    summary:
      "The approach to Gasherbrum II opens onto views of Baltoro Kangri and Mitra Peak. The published route shares the first eleven days of the Gasherbrum I journey from Islamabad.",
    stages: [
      [
        "Into the Karakoram",
        "After the flight to Skardu and a day in town, the journey continues by road to Askole and on foot to Jhola.",
      ],
      [
        "Across the Baltoro",
        "Paiju breaks up the walk to Goro II. The trail continues to Shagharing and the camp for Gasherbrum II.",
      ],
      [
        "Time at the mountain",
        "Nearly a month separates the arrival at base camp from the day set aside to clear it. The return leads back to Askole and Skardu.",
      ],
    ],
    preparation:
      "The description asks for alpine climbing skills. Include the terrain and altitude of your previous trips, and ask what the team expects for the proposed route.",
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
      "Ask for a written proposal that identifies Gasherbrum II and the permit for that summit.",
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
    landmark: "Nanga Parbat",
    question:
      "Where does the walk to Diamir Base Camp start, and which transport and porter costs are covered from Islamabad?",
    image: "alpine",
    summary:
      "The Karakoram Highway leads to Chilas on the way to the Diamir side of Nanga Parbat. The walk to base camp is short compared with the month the team plans to spend on the mountain.",
    stages: [
      [
        "Islamabad to Chilas",
        "The road journey north begins after a day in Islamabad. From Chilas it continues through Bunar Das to Halala Bridge.",
      ],
      [
        "Zangot and Kutgali",
        "The first camps on foot lead towards the western face of Nanga Parbat. The outline reaches Diamir Base Camp on day six.",
      ],
      [
        "The Diamir side",
        "The expedition allows days 7 to 38 for climbing. The walk back follows Kutgali and Zangot to Halala Bridge.",
      ],
    ],
    preparation:
      "Request the daily approach plan from Chilas and a list of services at Diamir Base Camp. Ask which days account for the return drive and reporting in Islamabad.",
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
    landmark: "Ama Dablam",
    question:
      "What recent climbs would you want to discuss before a southwest ridge attempt?",
    image: "ama-dablam",
    summary:
      "Ama Dablam’s hanging glacier stands out above the walk through the Khumbu. Near Pangboche, the expedition leaves the Everest trail and crosses open slopes towards its own base camp.",
    stages: [
      [
        "Lukla to Namche",
        "The approach follows the Dudh Koshi through Phakding. A day in Namche breaks up the walk to the monastery at Tengboche.",
      ],
      [
        "The turn at Pangboche",
        "The main valley trail continues towards Everest. The side route leads to Ama Dablam Base Camp, with a day set aside there for preparation.",
      ],
      [
        "Above base camp",
        "Rock and ice define the mountain’s narrow skyline. The programme allows days 9 to 25 for climbing before the return via Namche and Lukla.",
      ],
    ],
    preparation:
      "Share examples of recent climbs on rock and ice. Ask which ridge the team proposes, what equipment you supply and how the climbing support is arranged.",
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
    landmark: "Pumori",
    question:
      "How are the visits to Everest Base Camp and Kala Patthar spaced out before the move to Pumori?",
    image: "khumbu",
    summary:
      "From the Everest trail, Pumori rises behind Kala Patthar. This expedition visits both Everest Base Camp and the viewpoint before the team settles into camp below Pumori.",
    stages: [
      [
        "Namche to Lobuche",
        "The approach from Lukla pauses in Namche, then follows the monastery trail through Tengboche and on to Dingboche.",
      ],
      [
        "Two views of the Khumbu",
        "Gorak Shep is the starting point for the visit to Everest Base Camp. An early walk up Kala Patthar comes before the move to Pumori Base Camp.",
      ],
      [
        "Pumori",
        "The climbing period spans days 11 to 25. The walk back to Lukla runs through Dingboche, Tengboche and Namche.",
      ],
    ],
    preparation:
      "Ask for the walking times and overnight elevations for the last few days of the approach. Include previous climbing experience when discussing the time on Pumori.",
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
      "The published heights for Kala Patthar vary. Request a revised approach plan before comparing daily climbs.",
  },
  {
    slug: "nuptse",
    name: "Nuptse",
    source: "mount-nuptse-expedition.html",
    region: "Everest",
    activity: "Expedition",
    days: 44,
    elevation: null,
    grade: "Difficult",
    landmark: "Nuptse",
    question:
      "Which summit along the Nuptse ridge is the objective, and where would we establish base camp?",
    image: "alpine",
    summary:
      "Nuptse forms a long wall above the Khumbu Glacier. Several distinct summits rise along that wall, so the first question for the climbing team is which one the expedition targets.",
    stages: [
      [
        "The Imja valley",
        "The approach from Lukla passes through Namche and Tengboche. Beyond Pangboche, the route continues to Dingboche for a rest day.",
      ],
      [
        "The Khumbu Glacier",
        "The day plan names Everest Base Camp after Lobuche. It leaves a preparation day before the climbing period.",
      ],
      [
        "Nuptse and the walk out",
        "The proposal allows 25 days for the ascent. The return passes through Lobuche and Pangboche on the way to Namche and Lukla.",
      ],
    ],
    preparation:
      "Request a map identifying the intended peak, the proposed camp and the section shared with Everest teams. Ask what experience the team wants to see for that route.",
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
      "The listing gives several different elevations for Nuptse. The named summit and its height need confirmation.",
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
    landmark: "Baruntse",
    question:
      "Could you break down the walk over Mera La and the return to Lukla into daily stages with overnight stops?",
    image: "ridge",
    summary:
      "The Hinku valley and Mera La form the approach to Baruntse. The view from the pass brings Mera Peak, Chamlang and Makalu into the same sweep of mountains.",
    stages: [
      [
        "Into the Hinku",
        "The first walking stage begins after the flight to Lukla. The approach heads towards Mera La through the Hinku valley.",
      ],
      [
        "Mera La to Baruntse",
        "Beyond the pass, the team continues to Baruntse Base Camp. The outline reserves days 11 to 28 for climbing.",
      ],
      [
        "Return to Lukla",
        "Four days cover the walk back to the airstrip. The plan leaves a day in Kathmandu after the flight.",
      ],
    ],
    preparation:
      "Ask which camps the team uses on either side of Mera La, how long each walking day takes and how the outward and return routes differ.",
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
      "The plan allows a week for the approach and four days for the return. Ask for each overnight stop and its elevation.",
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
    landmark: "Annapurna III",
    question:
      "How does the route from Manang to Beni fit the schedule, and which stretches would we cover on foot?",
    image: "annapurna",
    summary:
      "The walk to Annapurna III leaves the circuit near Pisang for Sabji Khola. After the climbing period the proposed route continues west through Manang and Muktinath to the Kali Gandaki.",
    stages: [
      [
        "Besisahar to Pisang",
        "The approach links Jagat and Tal with Chame and Pisang. The trail then turns towards Sabji Khola and Annapurna III Base Camp.",
      ],
      [
        "The climbing period",
        "The plan sets aside days 11 to 29 for Annapurna III. Manang marks the return to the circuit.",
      ],
      [
        "The western exit",
        "The outline leads from Thorong Phedi to Muktinath, then through Jomsom, Kalopani and Tatopani before the drive from Beni.",
      ],
    ],
    preparation:
      "Request a day plan for the long exit after climbing, with the walking times, overnight stops and road transfers marked separately.",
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
      "The closing note names Annapurna II and the cost list includes Pokhara flights absent from the route. Confirm the peak and travel plan in writing.",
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
    landmark: "Muztagh Ata",
    question:
      "Who runs the expedition on each side of Torugart, and which transfers and baggage services does the quote cover?",
    image: "plateau",
    summary:
      "This expedition starts in Bishkek, Kyrgyzstan, and crosses the Torugart Pass to Kashgar in western China. The journey continues along the Karakoram Highway to Subashi below Muztagh Ata.",
    stages: [
      [
        "Bishkek to Kashgar",
        "The route passes Balykchy and Naryn before the crossing into China. Kashgar is the last city stop on the way to the mountain.",
      ],
      [
        "Subashi and base camp",
        "The walk from Subashi leads to a tented camp. Two days at camp precede the proposed fortnight of climbing.",
      ],
      [
        "Back through Kashgar",
        "The return includes time to explore Kashgar before crossing Torugart again for the journey through Naryn to Bishkek.",
      ],
    ],
    preparation:
      "The operator labels this trip Moderate. Ask how that grade applies to an expedition above 7,000 m and which climbing experience the team expects.",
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
      "The page gives two summit heights and mentions another provider in the inclusions. Confirm the local operator and the transport plan.",
  },
];
