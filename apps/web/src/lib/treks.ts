import type { Trip } from "./trip-model.ts";

// Only share examples where each operator listing names the same costs.
const basicExtras = [
  "International flights and Nepal visa",
  "Personal insurance and walking kit",
  "Lunch and dinner in Kathmandu",
];

const standardExtras = [...basicExtras, "Staff tips"];

const cityExtras = [
  "International flights and Nepal visa",
  "Personal insurance and walking kit",
  "Lunch and dinner in Kathmandu and Pokhara",
  "Staff tips",
];

const khumbuCosts = [
  "Return Lukla flights",
  "Guides, porters and trek meals",
  "Trekking and park fees",
];

const annapurnaLodges = [
  "Teahouse stays and trek meals",
  "Guides and porter support",
  "Trekking permits",
];

const mustangCosts = [
  "Flight from Jomsom to Pokhara",
  "Teahouse stays and trek meals",
  "Special permits, guides and porter support",
];

const langtangCosts = [
  "Three nights in Kathmandu with breakfast",
  "Guides, porters and trek meals",
  "Trekking and park fees",
];

export const treks: Trip[] = [
  {
    slug: "everest-base-camp",
    name: "Everest Base Camp",
    source: "everest-base-camp.html",
    region: "Everest",
    activity: "Trekking",
    days: 15,
    elevation: { kind: "Viewpoint", feature: "Kala Patthar", metres: 5545 },
    grade: "Moderate",
    question:
      "How do you split the walk from Namche to base camp, and is there time for Kala Patthar?",
    landmark: "Everest Base Camp, Khumbu",
    image: "khumbu",
    summary:
      "Follow the Dudh Koshi from the footbridges below Lukla to the Khumbu Glacier. The walk to base camp ends on the ice’s edge, but the wide view of Everest comes from Kala Patthar.",
    stages: [
      [
        "Lukla to Namche Bazaar",
        "The river keeps disappearing below the trail as you cross from bank to bank. Namche’s stone lanes climb in a horseshoe above the gorge.",
      ],
      [
        "Tengboche and Dingboche",
        "Prayer wheels line the way to Tengboche monastery. Beyond the last of the trees, stone walls mark fields at the foot of Ama Dablam.",
      ],
      [
        "The glacier and Kala Patthar",
        "Walk beside the broken grey ice of the Khumbu to base camp. The walk to the Kala Patthar viewpoint climbs from Gorak Shep.",
      ],
    ],
    preparation:
      "Ask for the nights at Namche and Dingboche to be marked on your itinerary. Check how much time you have in Kathmandu after the Lukla flight.",
    includes: [
      "Return Lukla flights",
      "Two nights in Kathmandu with breakfast",
      "Lodges and meals on trek",
    ],
    excludes: standardExtras,
    caveat:
      "The trip is listed as 15 days, but the itinerary ends on day 14. Ask for arrival and departure dates before booking flights.",
  },
  {
    slug: "annapurna-base-camp",
    name: "Annapurna Base Camp",
    source: "annapurna-base-camp-abc.html",
    region: "Annapurna",
    activity: "Trekking",
    days: 12,
    elevation: {
      kind: "Base camp",
      feature: "Annapurna Base Camp",
      metres: 4130,
    },
    grade: "Moderate",
    question:
      "How many nights would we spend inside the sanctuary, and where does the walk start?",
    landmark: "Annapurna Base Camp",
    image: "sanctuary",
    heroImage: "sanctuary-wide",
    summary:
      "From the terraces above Pokhara, trace the Modi Khola into a bowl of snow and rock. At the head of the valley, Annapurna’s south face fills the skyline.",
    stages: [
      [
        "Ghorepani and Tadapani",
        "The approach from Pokhara winds between terraces and wooded ridges, with views of Annapurna South from Tadapani.",
      ],
      [
        "Through the gorge",
        "From Chhomrong the path drops towards the river. Bamboo gives way to an open valley as the trail climbs into the sanctuary.",
      ],
      [
        "Inside the sanctuary",
        "Walk into the amphitheatre beneath Annapurna I. On the way out, look back for a different angle on the twin points of Machapuchare.",
      ],
    ],
    preparation:
      "The route passes through Ghorepani. If you want the sunrise walk to Poon Hill, compare the 13-day version, which sets aside time for it.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "The outline gives a choice of driving or flying to Pokhara. Check which transfers the quote covers.",
  },
  {
    slug: "manaslu-circuit",
    name: "Manaslu Circuit",
    source: "manaslu-round-trek.html",
    region: "Manaslu",
    activity: "Trekking",
    days: 17,
    elevation: { kind: "Pass", feature: "Larkya La", metres: 5160 },
    grade: "Moderate",
    question:
      "Where would we stay before Larkya La, and how long is the crossing day?",
    landmark: "Samagaon",
    image: "manaslu",
    summary:
      "The roar of the Budhi Gandaki follows you through the lower gorge. Beyond the villages of the upper valley, Larkya La connects the two sides of the Manaslu range.",
    stages: [
      [
        "Along the Budhi Gandaki",
        "Footbridges and cliffside trails follow the river past waterfalls and the stone streets of Jagat.",
      ],
      [
        "Lho to Samdo",
        "Monasteries rise above the valley floor. The path reaches Samagaon, with Manaslu’s east face above the rooftops, then follows open pastures to Samdo.",
      ],
      [
        "Larkya La",
        "The pass leads over glacial moraine into the wide bowl of Bimthang. The way down winds through rhododendrons towards the Marsyangdi valley.",
      ],
    ],
    preparation:
      "Allow for a long day between Dharmashala and Bimthang. Ask for walking times and where the vehicle will meet you after the pass.",
    includes: [
      "Special and conservation area permits",
      "Guides and porter support",
      "Meals on trek",
    ],
    excludes: basicExtras,
    caveat: "Ask for the planned overnight stops on both sides of Larkya La.",
  },
  {
    slug: "gokyo-lakes",
    name: "Gokyo Lakes & Everest",
    source: "everest-base-camp-via-gokyo-lake.html",
    region: "Everest",
    activity: "Trekking",
    days: 17,
    elevation: { kind: "Viewpoint", feature: "Kala Patthar", metres: 5545 },
    grade: "Difficult",
    question:
      "How many extra days does the route through Gokyo and Cho La add to the base camp walk?",
    landmark: "Gokyo Lakes",
    image: "gokyo",
    summary:
      "Take the western fork beyond Namche to the lakes of Gokyo. The route links two glacier valleys and crosses Cho La on the way to Everest Base Camp.",
    stages: [
      [
        "The fork at Namche",
        "Follow the Dudh Koshi north through Dole and Machhermo. Cho Oyu begins to fill the head of the valley.",
      ],
      [
        "Gokyo’s lakes",
        "A string of blue lakes sits between the ridge and the rubble of the Ngozumpa Glacier. A lakeside village forms the centre of this stretch.",
      ],
      [
        "Across Cho La",
        "The pass connects the Gokyo side to the upper Khumbu. Rejoin the trail through Lobuche to Gorak Shep for base camp and the Kala Patthar walk.",
      ],
    ],
    preparation:
      "Check the overnight stops on both sides of Cho La. Ask whether you’ll sleep in tents or lodges at the lakes and how much time there is for Gokyo Ri.",
    includes: khumbuCosts,
    excludes: standardExtras,
    caveat:
      "Confirm whether the walks above Gokyo and Gorak Shep are both included.",
  },
  {
    slug: "upper-mustang",
    name: "Upper Mustang",
    source: "upper-mustang-trek.html",
    region: "Mustang",
    activity: "Trekking",
    days: 16,
    elevation: null,
    grade: "Moderate",
    question:
      "Which stretches to Lo Manthang are on foot, and how are permits arranged?",
    landmark: "Lo Manthang",
    image: "mustang",
    heroImage: "mustang-wide",
    summary:
      "Walk beyond the apple orchards of the Kali Gandaki into Nepal’s rain shadow. The ochre cliffs here have whole rows of doorways cut into them.",
    stages: [
      [
        "The riverbed",
        "The broad gravel bed of the Kali Gandaki leads north from Jomsom to Kagbeni, where narrow lanes wind between mud-brick walls.",
      ],
      [
        "The red cliffs",
        "The landscape turns dry and open. Stone cairns mark the ridges between clusters of irrigated fields.",
      ],
      [
        "Lo Manthang",
        "Enter the walled town through its lanes and courtyards. Ask locally before visiting monasteries or photographing interiors.",
      ],
    ],
    preparation:
      "Ask for a map of the walking sections around Ghami and Tsarang and details of the return via Drakmar. Check how much time you’ll have in Lo Manthang.",
    includes: mustangCosts,
    excludes: cityExtras,
    caveat:
      "The itinerary lists day eight twice. Ask for a dated plan showing the nights in Lo Manthang and check whether the quote covers both Jomsom flights.",
  },
  {
    slug: "annapurna-circuit",
    name: "Annapurna Circuit",
    source: "annapurna-circuit-trek.html",
    region: "Annapurna",
    activity: "Trekking",
    days: 20,
    elevation: { kind: "Pass", feature: "Thorong La", metres: 5416 },
    grade: "Moderate",
    question:
      "Where do we join the trail, and how much time is set aside before Thorong La?",
    landmark: "Thorong La",
    image: "annapurna",
    summary:
      "Follow the Marsyangdi upstream through pine and apple country. The far side of Thorong La feels like another world, all bare rock and open sky above Mustang.",
    stages: [
      [
        "The Marsyangdi",
        "A valley of farms and waterfalls gradually closes in. Above Chame, the trail opens into the pine woods near Pisang.",
      ],
      [
        "Manang",
        "Stone-built villages line the northern side of the range. See the glacial lake below Gangapurna and the high meadows towards Yak Kharka.",
      ],
      [
        "Over Thorong La",
        "The western descent leads to the temples of Muktinath and then to the broad floor of the Kali Gandaki.",
      ],
      [
        "Beyond Marpha",
        "The longer walking finish takes in Tatopani and Ghorepani, then climbs to Poon Hill before turning towards Pokhara.",
      ],
    ],
    preparation:
      "Compare the walking days after Muktinath with any shorter version you’ve seen. The full outline continues into the foothills beyond the high pass.",
    includes: [
      "Conservation area permit",
      "Guides, porters and trek meals",
      "Breakfast with hotel stays in Kathmandu and Pokhara",
    ],
    excludes: standardExtras,
    caveat:
      "The cost list mentions a flight from Jomsom. Confirm whether you’ll fly or continue on foot towards Poon Hill.",
  },
  {
    slug: "langtang-valley",
    name: "Langtang Valley",
    source: "langtang-valley-trek.html",
    region: "Langtang",
    activity: "Trekking",
    days: 10,
    elevation: null,
    grade: "Moderate",
    question:
      "Could we spend an extra day walking from Kyanjin, and what would it add to the cost?",
    landmark: "Kyanjin Gompa",
    image: "langtang",
    summary:
      "A river path north of Kathmandu leads from a wooded gorge to the open pastures of Kyanjin. White summits rise directly above the village roofs.",
    stages: [
      [
        "Syabrubesi",
        "Enter the valley on foot along the Langtang Khola. The forest follows the bends in the river.",
      ],
      [
        "Langtang village",
        "The trees thin above the river and the path passes long mani walls and grazing grounds.",
      ],
      [
        "Kyanjin Gompa",
        "Explore the head of the valley, with views of the ice beneath Langtang Lirung, before retracing the river path.",
      ],
    ],
    preparation:
      "The outline allows a day at Kyanjin for a walk towards Tserko Ri. Discuss the viewpoint and the return to Lama Hotel before deciding on extra nights.",
    includes: langtangCosts,
    excludes: standardExtras,
  },
  {
    slug: "poon-hill",
    name: "Poon Hill",
    source: "poon-hill-trek.html",
    region: "Annapurna",
    activity: "Trekking",
    days: 10,
    elevation: { kind: "Viewpoint", feature: "Poon Hill", metres: 3210 },
    grade: "Moderate",
    question:
      "Where do we stay before the sunrise walk, and how early do we leave Ghorepani?",
    landmark: "Poon Hill",
    image: "poon-hill",
    summary:
      "A foothill walk through stone villages and rhododendron woods. The first sunlight on Dhaulagiri is the reason to get up early in Ghorepani.",
    stages: [
      [
        "From Pokhara",
        "Leave the lake behind for the stepped paths above the valley. Terraces wrap the steep slopes near Ulleri.",
      ],
      [
        "Ghorepani",
        "The trail runs through stands of old rhododendron to the lodges tucked below the ridge.",
      ],
      [
        "The lookout",
        "Look across to the Annapurna and Dhaulagiri ranges from Poon Hill. Continue through forest to the stone courtyards of Ghandruk.",
      ],
    ],
    preparation:
      "The ten days include time in Kathmandu and Pokhara. Check the length of the climb to Ghorepani and how the group returns from Ghandruk.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "Ask where to stay in Ghorepani and when to leave for the viewpoint.",
  },
  {
    slug: "three-passes",
    name: "Everest Three Passes",
    source: "three-passes-trekking.html",
    region: "Everest",
    activity: "Trekking",
    days: 18,
    elevation: { kind: "Viewpoint", feature: "Kala Patthar", metres: 5545 },
    grade: "Moderate",
    question:
      "Which way round would we walk the three passes, and what happens if we miss a crossing?",
    landmark: "Kongma La",
    image: "lakes",
    summary:
      "A wide loop takes in the walled fields of Chhukung, the ice beside Everest Base Camp and the blue lakes of Gokyo. Each of the three passes leads into a different valley.",
    stages: [
      [
        "Kongma La",
        "Beyond Dingboche the path bends towards Chhukung. The first pass brings the route round to Lobuche and the Khumbu Glacier.",
      ],
      [
        "Base camp and Cho La",
        "From Gorak Shep, the route visits base camp and Kala Patthar before turning west over Cho La towards the lakes.",
      ],
      [
        "Gokyo and Renjo La",
        "Look back across the lakes from Gokyo Ri. The last crossing takes the walk back towards Namche by a different valley.",
      ],
    ],
    preparation:
      "Share your experience of consecutive long days at altitude. Ask where the group rests between crossings and which walks can be left out.",
    includes: khumbuCosts,
    excludes: standardExtras,
    caveat:
      "The Moderate grade covers three high passes. Ask for walking times on each crossing and where the walk up Kala Patthar turns around.",
  },
  {
    slug: "vip-everest-base-camp",
    name: "VIP Everest Base Camp",
    source: "vip-everest-base-camp-trek.html",
    region: "Everest",
    activity: "Trekking",
    days: 11,
    elevation: { kind: "Viewpoint", feature: "Kala Patthar", metres: 5545 },
    grade: "Moderate",
    question:
      "Where does the shared helicopter collect us, and what is the alternative if it cannot fly?",
    landmark: "Gorak Shep",
    image: "khumbu",
    summary:
      "Walk up the Khumbu through Namche and Dingboche, with a shared helicopter planned for part of the return to Lukla. The shorter schedule leaves fewer days on the trail.",
    stages: [
      [
        "The walk in",
        "The route follows the river from Phakding to Namche and climbs past Tengboche. The outline allows a day at Dingboche before the walk to Lobuche.",
      ],
      [
        "Gorak Shep",
        "Base camp and the viewpoint above Gorak Shep are separate walks. The plan puts Kala Patthar on the morning after the base camp visit.",
      ],
      [
        "Return to Lukla",
        "The cost notes name Pheriche as the helicopter pick-up point. Ask for the walking stages between the viewpoint and the flight.",
      ],
    ],
    preparation:
      "Check the rest days against the longer Everest walk. Ask which rooms are shared, what the helicopter fare covers and how you’ll get back to Kathmandu.",
    includes: [
      "Shared helicopter from Pheriche to Lukla",
      "Shared hotel room in Kathmandu with breakfast",
      "Trek meals and permits",
    ],
    excludes: standardExtras,
    caveat:
      "Confirm the Kala Patthar walk and which flight takes you on from Lukla.",
  },
  {
    slug: "annapurna-base-camp-via-poon-hill",
    name: "Annapurna Base Camp via Poon Hill",
    source: "annapurna-base-camp-via-poonhill.html",
    region: "Annapurna",
    activity: "Trekking",
    days: 13,
    elevation: {
      kind: "Base camp",
      feature: "Annapurna Base Camp",
      metres: 4130,
    },
    grade: "Difficult",
    question:
      "Where do we stay after the Poon Hill sunrise walk, and do we sleep at both base camps?",
    landmark: "Ghorepani",
    image: "poon-hill",
    summary:
      "See the Annapurna range twice, first from the ridge above Ghorepani at sunrise and then from inside the sanctuary. The approach links the two walks through the woods of Tadapani.",
    stages: [
      [
        "Ghorepani and Poon Hill",
        "The trail climbs from Tikhedhunga to Ghorepani. After the early walk to the lookout, the day continues through rhododendrons to Tadapani.",
      ],
      [
        "Two base camps",
        "From Chhomrong the path runs through Dovan to Machapuchare Base Camp. Annapurna Base Camp lies higher in the same valley.",
      ],
      [
        "Bamboo and Jhinu Danda",
        "The walk out follows the valley down to Bamboo, then turns towards Jhinu Danda and the road back to Pokhara.",
      ],
    ],
    preparation:
      "Compare the early start and onward walk to Tadapani with the 12-day route. Check the arrival night in Kathmandu as the first listed day starts with the drive to Pokhara.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "The daily plan describes road transfers to and from Pokhara, while the cost list names flights. Confirm which you’ll use.",
  },
  {
    slug: "nar-phu-valley",
    name: "Nar Phu Valley",
    source: "nar-phu-valley-trek.html",
    region: "Annapurna",
    activity: "Trekking",
    days: 19,
    elevation: { kind: "Pass", feature: "Thorong La", metres: 5416 },
    grade: "Moderate",
    question:
      "How much time do we spend in Phu and Nar before Kang La, and does this route also cross Thorong La?",
    landmark: "Kang La",
    image: "annapurna",
    summary:
      "Leave the Annapurna Circuit at Koto to explore Phu and Nar. Kang La leads back to the Manang side, with a second crossing at Thorong La on the way into Mustang.",
    stages: [
      [
        "Koto to Phu",
        "The path branches towards Meta and climbs to Phu. The itinerary sets aside a day in the village, with Tashi Lhakhang monastery nearby.",
      ],
      [
        "Nar and Kang La",
        "After a pause at Nar, cross the pass towards Ngawal and pick up the main trail to Manang.",
      ],
      [
        "Thorong La",
        "From Yak Kharka and Thorong Phedi, the route crosses into the valley of Muktinath and continues to Jomsom.",
      ],
    ],
    preparation:
      "Ask how the two pass days compare and where the group will camp. Confirm the permits for the Nar Phu section and the road connections at either end.",
    includes: [
      "Camping equipment",
      "Teahouse stays and trek meals",
      "Guides, porters and permits",
    ],
    excludes: cityExtras,
    caveat:
      "The schedule mentions flying from Jomsom to Pokhara, but the cost list names a different flight. Check both legs through Pokhara.",
  },
  {
    slug: "abc-via-nar-phu-valley",
    name: "Nar Phu Valley via Chame",
    source: "abc-via-nar-phu-valley-trek.html",
    region: "Annapurna",
    activity: "Trekking",
    days: 19,
    elevation: null,
    grade: "Moderate",
    question:
      "The trip title mentions Annapurna Base Camp. Does this route return through Chame, or is there a separate extension into the sanctuary?",
    landmark: "Nar Phedi",
    image: "canyon",
    summary:
      "A second approach to Nar and Phu loops back to Chame. The published walking stages trace a route from Koto through Khyang to Phu, then south through Nar Phedi.",
    stages: [
      [
        "Along the Marsyangdi",
        "The approach starts near Besisahar and follows the valley past Chamje and Bagarchhap towards Koto.",
      ],
      [
        "Phu and Nar",
        "Beyond Khyang the route reaches Phu. Nar Phedi breaks up the walk between the two high villages.",
      ],
      [
        "Back through Chame",
        "The stages lead from Kang La Phedi towards Ngawal, then back through Chame and Tal to the road for Besisahar.",
      ],
    ],
    preparation:
      "Ask for a route map showing the high crossing and all overnight stops. If the sanctuary is your priority, compare the two routes that explicitly visit Annapurna Base Camp.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "Frontier lists this as “ABC via Nar Phu Valley”, but the daily plan has no Annapurna Base Camp visit. Several heights and a flight from Jomsom also need checking.",
  },
  {
    slug: "lower-mustang",
    name: "Lower Mustang",
    source: "lower-mustang-trek.html",
    region: "Mustang",
    activity: "Trekking",
    days: 12,
    elevation: null,
    grade: "Moderate",
    question:
      "How much time is set aside for Muktinath, and which flights through Pokhara are in the quote?",
    landmark: "Muktinath",
    image: "canyon",
    summary:
      "The Kali Gandaki runs wide and grey beneath the slopes of Nilgiri. From Kagbeni, the path leaves the river for Jharkot and the pilgrimage site of Muktinath.",
    stages: [
      [
        "Marpha and Kagbeni",
        "The walking notes begin with a trip from Jomsom to Marpha. Follow the gravel valley north to the red monastery at the meeting of two rivers.",
      ],
      [
        "Muktinath",
        "Climb through Jharkot to a grove of trees sheltering a temple and Buddhist shrines. The outline allows a day here before the walk back to Jomsom.",
      ],
    ],
    preparation:
      "Ask which visits are possible at the shrines and how to plan around local worship. Check where the walking starts before arranging transport.",
    includes: mustangCosts,
    excludes: cityExtras,
    caveat:
      "The introduction names Nayapul, while the daily plan starts walking in Jomsom. Only the flight from Jomsom to Pokhara is clear in the cost list.",
  },
  {
    slug: "manaslu-tsum-valley",
    name: "Manaslu and Tsum Valley",
    source: "trek-to-manaslu-.html",
    region: "Manaslu",
    activity: "Trekking",
    days: 21,
    elevation: { kind: "Pass", feature: "Larkya La", metres: 5160 },
    grade: "Moderate",
    question:
      "Does the longer Manaslu route include both Tsum Valley and the walk to Ganesh Himal Base Camp, and what should we budget for meals?",
    landmark: "Mu Gompa",
    image: "manaslu",
    summary:
      "Take the fork beyond Philim into the Tsum Valley. A line of monasteries and a side walk towards Ganesh Himal fill the first half of this longer route around Manaslu.",
    stages: [
      [
        "Into Tsum",
        "The trail cuts through millet and rice fields to Chumling. Higher up the valley it runs through Nile towards Mu Gompa.",
      ],
      [
        "Ganesh Himal",
        "Rachen Gompa and Gumba Lungdang mark the way to a day walk towards Ganesh Himal Base Camp. The return leads through Lokpa.",
      ],
      [
        "Back on the circuit",
        "Rejoin the main route through Lho and Samagaon. Above Samdo, the track climbs to Larkya La and drops towards Bimthang.",
      ],
    ],
    preparation:
      "Compare meal costs with the shorter circuit and ask how the guide and porter roles work. Confirm the permits for both valleys in writing.",
    includes: [
      "Teahouse stays",
      "A combined guide and porter service",
      "Trekking permits",
    ],
    excludes: [
      "Meals on trek",
      "Extra nights in Kathmandu",
      "Personal insurance and excess baggage",
    ],
    caveat:
      "Allow for a possible 22nd day. The cost notes name another operator. Ask who will run your trek and confirm the return date in writing.",
  },
  {
    slug: "makalu-base-camp",
    name: "Makalu Base Camp",
    source: "makalu-base-camp-trek.html",
    region: "Makalu",
    activity: "Trekking",
    days: 22,
    elevation: {
      kind: "Base camp",
      feature: "Makalu Base Camp",
      metres: 4870,
      approximate: true,
    },
    grade: "Moderate",
    question:
      "Where would we camp in the Barun Valley, and does the quote cover both flights through Tumlingtar?",
    landmark: "Barun Glacier",
    image: "valley",
    summary:
      "The approach from Num climbs through the villages of Seduwa and Tashigaon, then crosses into the Barun Valley. At base camp the rocky ground lies directly below Makalu’s south face.",
    stages: [
      [
        "Khongma",
        "Above Tashigaon the route pauses at Khongma before crossing the ridge towards Dobato.",
      ],
      [
        "The upper Barun",
        "Follow the valley through Yangri Kharka and Langmale Kharka. The final stretch opens onto the glacier beneath Makalu.",
      ],
      [
        "Back through Num",
        "The return retraces the path through the high pastures and forest to the road back to Tumlingtar.",
      ],
    ],
    preparation:
      "Check the number of nights in shared tents and ask what sleeping equipment to bring. For a route that continues into the Khumbu, look at the Sherpani Col crossing.",
    includes: [
      "Kathmandu to Tumlingtar flight",
      "Shared tents and mattresses",
      "Meals, cook and trekking team",
    ],
    excludes: standardExtras,
    caveat:
      "Only the outward flight appears in the included costs. Check the fare back to Kathmandu and where the exploration walk above base camp ends.",
  },
  {
    slug: "makalu-sherpani-col",
    name: "Makalu and Sherpani Col",
    source: "makalu-sherpani-col-trek.html",
    region: "Makalu",
    activity: "Trekking",
    days: 26,
    elevation: null,
    grade: "Difficult",
    question:
      "What experience and equipment would you want to review before the crossing from Makalu into the Khumbu?",
    landmark: "Sherpani Col",
    image: "ridge",
    summary:
      "From the Arun approaches, a long traverse links Makalu Base Camp to Chhukung. The return follows the Khumbu through Tengboche and Namche to Lukla.",
    stages: [
      [
        "Tumlingtar to Makalu",
        "The approach runs through Khadbari, Num and Tashigaon. Beyond Khongma the route climbs towards the camps below Makalu.",
      ],
      [
        "Sherpani Col and West Col",
        "The itinerary links two high cols with the crossing of Amphu Laptsa before descending to Chhukung.",
      ],
      [
        "Out through the Khumbu",
        "The trail rejoins the Everest villages at Tengboche and Namche. The flight back leaves from Lukla.",
      ],
    ],
    preparation:
      "Send a record of previous high crossings and ask for a guide’s assessment. Request a written list of the technical equipment and camping arrangements covered.",
    includes: [
      "Flights into Tumlingtar and out of Lukla",
      "Campsite reservations and meals",
      "Guides, cook and porters",
    ],
    excludes: cityExtras,
    caveat:
      "The overview and stage notes give different elevations for all three crossings. Confirm the high point and the demands of each stage with the team.",
  },
  {
    slug: "dhaulagiri-circuit",
    name: "Dhaulagiri Circuit",
    source: "dhaulagiri-circuit-trek.html",
    region: "Dhaulagiri",
    activity: "Trekking",
    days: 19,
    elevation: {
      kind: "Pass",
      feature: "French Pass",
      metres: 5360,
      approximate: true,
    },
    grade: "Difficult",
    question:
      "How many nights are spent in tents between Italian Base Camp and Marpha, and what experience do you expect for the crossings?",
    landmark: "Hidden Valley",
    image: "alpine",
    summary:
      "The track from Darbang climbs past a succession of camps below Dhaulagiri. On the far side of French Pass lies Hidden Valley, high above the orchards of Marpha.",
    stages: [
      [
        "Darbang to Muri",
        "The walking starts beyond Pokhara, linking Dharapani and Muri before turning up the valley towards Dobhan.",
      ],
      [
        "Beneath Dhaulagiri",
        "A pause at Italian Base Camp breaks the climb. The route continues past Japanese Base Camp to the ice and rock below Dhaulagiri.",
      ],
      [
        "Hidden Valley to Marpha",
        "Cross French Pass into Hidden Valley. The way out leads towards Yak Kharka, then down to Marpha and the Kali Gandaki.",
      ],
    ],
    preparation:
      "Discuss previous glacier travel with the team and request a breakdown of group equipment, personal kit and support on the pass days.",
    includes: [
      "Shared tents and mattresses",
      "Cook and camp support",
      "Permits, guides and porters",
    ],
    excludes: standardExtras,
    caveat:
      "Ask for a route profile for both pass crossings, including the planned camps and walking times.",
  },
  {
    slug: "langtang-gosaikunda-helambu",
    name: "Langtang, Gosaikunda and Helambu",
    source: "langtang-gosaikunda-helambu-trek.html",
    region: "Langtang",
    activity: "Trekking",
    days: 16,
    elevation: null,
    grade: "Moderate",
    question:
      "Which high walks are planned from Kyanjin before we turn towards the lakes and cross into Helambu?",
    landmark: "Gosaikunda",
    image: "walking",
    summary:
      "Follow the Langtang river to Kyanjin, then turn south towards the sacred lake of Gosaikunda. The walk ends among the villages of Helambu, with a different road back to Kathmandu.",
    stages: [
      [
        "Above Kyanjin",
        "The route climbs through Mundu to the upper valley. The outline names walks above Kyanjin before the descent to Lama Hotel.",
      ],
      [
        "Thulo Syabru to the lake",
        "Leave the river valley and climb through Thulo Syabru and Sing Gompa towards Gosaikunda.",
      ],
      [
        "Across to Helambu",
        "The pass beyond the lake leads to Ghopte. Walk through Tarkeghyang and Shermathang towards Melamchi Bazaar.",
      ],
    ],
    preparation:
      "Compare the extra walking days with the shorter Langtang Valley trip. Check which viewpoints are optional and where the return drive begins.",
    includes: langtangCosts,
    excludes: standardExtras,
    caveat:
      "The published height describes the pass beyond the lake. The walks above Kyanjin reach higher in the daily plan.",
  },
  {
    slug: "dolpo",
    name: "Dolpo",
    source: "dolpo-trek.html",
    region: "Dolpo",
    activity: "Trekking",
    days: 24,
    elevation: { kind: "Pass", feature: "Kang La", metres: 5350 },
    grade: "Difficult",
    question:
      "Where are the camping nights between Phoksundo and Dho Tarap, and which permits are included?",
    landmark: "Phoksundo Lake",
    image: "plateau",
    summary:
      "A long circuit from Juphal links the shore of Phoksundo Lake with Shey Gompa and the settlements of the Tarap Valley. The way home follows the river back towards Dunai.",
    stages: [
      [
        "Phoksundo Lake",
        "From Dunai the path leads through Ankhe and Renja to the water. The itinerary allows a day by the lake before following the Phoksundo Khola.",
      ],
      [
        "Shey Gompa and Saldang",
        "Cross Kang La to Shey Gompa, then continue towards the villages around Saldang.",
      ],
      [
        "Jeng La to Dho Tarap",
        "Look for Dhaulagiri on the horizon from Jeng La. The descent leads through Tokyu and Dho Tarap before the long walk back to Dunai.",
      ],
    ],
    preparation:
      "Check how the team divides the route between tents and teahouses. Ask for the flight connections through Nepalgunj and how extra nights would affect the quote.",
    includes: [
      "Domestic flights via Nepalgunj",
      "Special permits and park fees",
      "Trek meals, teahouses and camp equipment",
    ],
    excludes: standardExtras,
    caveat:
      "Ask how the group will acclimatise before Kang La and where it will camp before crossing Jeng La.",
  },
  {
    slug: "kanchenjunga-circuit",
    name: "Kanchenjunga Circuit",
    source: "kanchenjunga-circuit-trek.html",
    region: "Kanchenjunga",
    activity: "Trekking",
    days: 23,
    elevation: null,
    grade: "Difficult",
    question:
      "How are the visits to the north and south base camps split, and where do we sleep between them?",
    landmark: "Ghunsa",
    image: "walking",
    summary:
      "Approach Kanchenjunga from two sides. The northern trail runs through Ghunsa and Lhonak. Back in Ghunsa, turn towards Sele Le for the southern approach from Cheram.",
    stages: [
      [
        "Taplejung to Ghunsa",
        "The approach from the east passes through Ilam and Taplejung. The walk climbs from Chirwa through Lelep and Gyabla into Ghunsa.",
      ],
      [
        "The northern glacier",
        "A pause at Kambachen breaks the walk to Lhonak. The route follows the glacier towards the north base camp before returning to Ghunsa.",
      ],
      [
        "Sele Le and Cheram",
        "Cross towards Cheram for the walk via Ramche to the south side of the mountain. The path then drops through Torongding.",
      ],
    ],
    preparation:
      "Ask how many nights are spent at Ghunsa and Kambachen and what the day walks from Lhonak and Cheram involve. Check the transfer back to Bhadrapur.",
    includes: [
      "Return Bhadrapur flights",
      "Special permits and park fees",
      "Guides, porters and trek meals",
    ],
    excludes: standardExtras,
    caveat:
      "The southern pass is higher than the advertised maximum. Check its elevation and ask where you’ll sleep in tents and where you’ll stay in teahouses.",
  },
];
