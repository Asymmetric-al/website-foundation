import type { RawTrip } from "./trip-model.ts";

export const climbs: RawTrip[] = [
  {
    slug: "lobuche-east",
    name: "Lobuche East",
    source: "lobuche-east-peak-climb.html",
    region: "Everest",
    activity: "Peak climbing",
    days: 17,
    elevation: { kind: "Summit", feature: "Lobuche East", metres: 6090 },
    grade: "Difficult",
    angle: "Direct Khumbu ridge climb · technical step-up",
    seasons: "March–May, September–November",
    variants: ["lobuche-east-gokyo", "island-peak", "mera-peak"],
    image: "ridge",
    landmark: "Lobuche East",
    summary:
      "A rewarding, steeper 6,000 m peak above the Khumbu Glacier in Sagarmatha National Park—approached directly via Tengboche for climbers ready for rock scrambling, crampons and fixed-line ridge travel.",
    stages: [
      [
        "Namche to Lobuche",
        "Follow the classic Khumbu trail through Namche Bazaar and Tengboche monastery to acclimatise steadily towards Lobuche village above the glacier moraine.",
      ],
      [
        "Base camp, high camp and summit ridge",
        "Move from village lodges into tented base camp and high camp for rope practice and a pre-dawn summit push overlooking Everest, Lhotse, Nuptse and Ama Dablam, returning via Pangboche.",
      ],
    ],
    question: "How much time do we have at Lobuche before moving to high camp?",
    preparation:
      "Lobuche East involves crampons, ice axe, fixed-line ascenders and steeper snow/rock ridge terrain. Share your recent snow or alpine climbs—we’ll outline the training day, climbing Sherpa ratio and personal kit you can bring or hire.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
    caveat:
      "Most guided climbs finish at the prominent Lobuche East ridge high point (6,090 m) rather than traversing the exposed gap to the 6,119 m true summit—we confirm your exact ridge objective in writing.",
  },
  {
    slug: "lobuche-east-gokyo",
    name: "Lobuche East via Gokyo & Cho La",
    source: "lobuhche-east-peak-climb-with-ebc-cholo-pass.html",
    region: "Everest",
    activity: "Peak climbing",
    days: 22,
    elevation: { kind: "Summit", feature: "Lobuche East", metres: 6090 },
    grade: "Difficult",
    angle: "Adds Gokyo Lakes, Cho La & EBC acclimatisation",
    seasons: "March–May, September–November",
    variants: ["lobuche-east", "island-peak-kongma-la", "gokyo-lakes"],
    image: "lakes",
    landmark: "Lobuche East",
    summary:
      "Give yourself five extra days over the direct route for deeper acclimatisation—walking beside the Ramsar-protected Gokyo Lakes, crossing Cho La and visiting Everest Base Camp before turning to climb Lobuche East.",
    stages: [
      [
        "The western fork to Gokyo and Cho La",
        "Follow the Dudh Koshi north from Namche through Dole and Machhermo to Gokyo’s glacial lakes, then cross Cho La (~5,420 m) to Dzongla.",
      ],
      [
        "Everest Base Camp to Lobuche climb",
        "Visit Everest Base Camp well-acclimatised, then move to Lobuche’s climbing camps for fixed-line practice and the summit bid.",
      ],
    ],
    question:
      "Can we see the plan for Cho La and the days between Everest Base Camp and the climb?",
    preparation:
      "Tell us about your prior high passes and snow/crampon skills. We’ll map rest days between Cho La, base camp and high camp, plus a valley bypass if pass snow slows conditions.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
    caveat:
      "We confirm in writing whether your objective is the standard Lobuche East ridge high point (6,090 m) or the exposed true summit, plus Lukla flight buffer days.",
  },
  {
    slug: "island-peak",
    name: "Island Peak",
    source: "island-peak-climbing.html",
    region: "Everest",
    activity: "Peak climbing",
    days: 16,
    elevation: { kind: "Summit", feature: "Imja Tse", metres: 6160 },
    grade: "Difficult",
    angle: "Direct Imja Valley approach · glacier & fixed-line wall",
    seasons: "March–May, September–November",
    variants: ["island-peak-kongma-la", "mera-peak", "lobuche-east"],
    image: "island-peak",
    landmark: "Island Peak",
    summary:
      "Leave the busy Everest trail at Dingboche and head up the Imja Valley to climb Imja Tse (Island Peak)—rising like an island in a sea of ice directly beneath Lhotse’s immense south face.",
    stages: [
      [
        "Dingboche and Chhukung",
        "Acclimatise through Namche Bazaar and Tengboche monastery before turning east past Dingboche to the stone lodges of Chhukung.",
      ],
      [
        "Imja basin, base camp and summit",
        "Move to tented Island Peak Base Camp for crampon, ladder and fixed-line practice ahead of the glacier approach and steep snow/ice headwall, returning through Pangboche.",
      ],
    ],
    question:
      "What experience do I need before the practice day at Island Peak?",
    preparation:
      "Even though NMA classifies Island Peak as a trekking peak, summit day requires double boots, 12-point crampons, seasonal crevasse ladders and fixed-rope ascender work. Tell us what equipment you have used and what you’d like to hire in Kathmandu or Chhukung.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
    caveat:
      "We confirm practice-day training, climbing Sherpa ratio, weather contingency and Lukla flight buffer days in writing.",
  },
  {
    slug: "mera-peak",
    name: "Mera Peak",
    source: "mera-peak-climbing.html",
    region: "Everest",
    activity: "Peak climbing",
    days: 17,
    elevation: { kind: "Summit", feature: "Mera Peak", metres: 6470 },
    grade: "Difficult",
    angle: "Classic 6,470 m glacier climb · Hinku Valley endurance",
    seasons: "March–April, October–November",
    variants: ["island-peak", "lobuche-east", "baruntse"],
    image: "mera",
    heroImage: "mera-wide",
    landmark: "Mera Peak",
    summary:
      "Accessed from Lukla yet tucked inside quieter Makalu Barun National Park, the Hinku Valley leads to one of Nepal’s highest classic glacier trekking peaks—a steady climb rewarded with views of five 8,000-metre peaks.",
    stages: [
      [
        "Lukla, Zatrwa La and the Hinku Valley",
        "Turn away from the main Khumbu trails through Chutanga and over Zatrwa La (~4,610 m) into the wooded Hinku Valley past Kothe (Gothey) and Thangnak (Thagnag).",
      ],
      [
        "Khare, Mera La and high camp",
        "Pause for acclimatisation and glacier skills at Khare (~5,000 m), climb past Mera La onto the broad Mera Glacier to high camp, and return via Kothe to Lukla.",
      ],
    ],
    question:
      "How much time is set aside at Khare and which climbing equipment can I hire?",
    preparation:
      "Mera Peak is less steep technically than Island Peak or Lobuche East, yet demands strong endurance above 6,000 m in cold pre-dawn glacier conditions. Share your high-altitude background and ask about double-boot rental options in Kathmandu or Khare.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
    caveat:
      "Mera has three distinct tops—Mera Central (6,461 m, the standard commercial summit), Mera North (6,476 m) and Mera South (6,065 m)—while the NMA register lists 6,470 m. We confirm which summit and weather contingency days your plan targets.",
  },
  {
    slug: "island-peak-kongma-la",
    name: "Island Peak via Everest Base Camp & Kongma La",
    source: "island-peak-climbing-with-everest-base-camp-kongma-la-pass.html",
    region: "Everest",
    activity: "Peak climbing",
    days: 19,
    elevation: { kind: "Summit", feature: "Imja Tse", metres: 6160 },
    grade: "Difficult",
    angle: "Adds EBC, Kala Patthar & Kongma La crossing",
    seasons: "March–May, September–November",
    variants: ["island-peak", "lobuche-east-gokyo", "three-passes"],
    image: "khumbu",
    landmark: "Island Peak",
    summary:
      "Pair the iconic Khumbu approach—visiting Everest Base Camp and Kala Patthar—with a high-pass crossing over Kongma La (~5,535 m) straight into Chhukung and the Imja Valley to climb Imja Tse (Island Peak).",
    stages: [
      [
        "Everest Base Camp and Kala Patthar",
        "Acclimatise through Namche, Pheriche and Lobuche to Gorak Shep for walks to the Khumbu Glacier and Kala Patthar viewpoint.",
      ],
      [
        "Kongma La into the Imja Valley",
        "Cross rugged Kongma La directly to Chhukung—the final lodge stop before glacier practice at Island Peak Base Camp and the fixed-line climb.",
      ],
    ],
    question:
      "How would a change of plan at Kongma La affect the days available for Island Peak?",
    preparation:
      "Combining consecutive 5,500 m trekking days with a glaciated 6,000 m peak demands strong aerobic conditioning and fixed-line readiness. We always plan a lower valley bypass via Dingboche if Kongma La is snowbound.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
    caveat:
      "We confirm contingency days for Kongma La, summit weather and Lukla flights in your written schedule.",
  },
  {
    slug: "tent-peak",
    name: "Tent Peak",
    source: "tent-peak-climb.html",
    region: "Annapurna",
    activity: "Peak climbing",
    days: 21,
    elevation: { kind: "Summit", feature: "Tharpu Chuli", metres: 5663 },
    grade: "Difficult",
    angle: "Annapurna Sanctuary snow peak · Tharpu Chuli",
    seasons: "March–May, September–November",
    variants: ["singu-chuli", "annapurna-base-camp", "pisang-peak"],
    image: "sanctuary",
    landmark: "Tharpu Chuli (Tent Peak)",
    summary:
      "Extend the classic Annapurna Sanctuary trail into a climb of Tharpu Chuli (Tent Peak)—rising right in the centre of the glacial amphitheatre surrounded by Annapurna I, Machhapuchhre and Hiunchuli.",
    stages: [
      [
        "Up the Modi Khola to the Sanctuary",
        "Follow teahouse trails above Chhomrong into Annapurna Base Camp beneath the colossal south face of Annapurna I.",
      ],
      [
        "Tharpu Chuli base and high camp",
        "Leave the trekking lodges for tented base camp and high camp on the mountain’s flanks for the snow-ridge climb, descending back down the Modi Khola via Dovan.",
      ],
    ],
    question: "Where does the lodge walk end and the camping section begin?",
    preparation:
      "Share your prior snow and crampon experience. We detail the transition from teahouses to tents above ABC, porter allowances, current NMA permit requirements for sub-5,800 m peaks, and technical gear hire.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Two nights in Pokhara and a flight back to Kathmandu",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal kit and travel insurance",
    ],
  },
  {
    slug: "chulu-east",
    name: "Chulu East",
    source: "chulu-east-peak-climb.html",
    region: "Annapurna",
    activity: "Peak climbing",
    days: 22,
    elevation: { kind: "Summit", feature: "Chulu East", metres: 6584 },
    grade: "Difficult",
    angle: "Remote Damodar climb · Nar Phu & Tilicho exit",
    seasons: "March–May, September–November",
    variants: ["chulu-west", "pisang-peak", "nar-phu-valley"],
    image: "ridge",
    landmark: "Chulu East",
    summary:
      "A remote trans-Himalayan climbing circuit through the restricted valleys of Nar and Phu onto the Chulu massif, returning past high-altitude Tilicho Lake and rugged Mesokanto La towards Jomsom.",
    stages: [
      [
        "Nar, Phu and Kang La",
        "Leave the Annapurna Circuit at Koto to walk through Nar and Phu under a Restricted Area Permit, crossing Kang La towards the Chulu climbing camps.",
      ],
      [
        "Climb and Tilicho Lake exit",
        "After the summit bid on the Chulu massif, the proposed return skirts Tilicho Lake (~4,919 m) and crosses technical Mesokanto La down to Jomsom.",
      ],
    ],
    question:
      "Which permits cover Nar Phu and what is the alternative if Mesokanto La is closed?",
    preparation:
      "Requires solid snow/ice climbing skills, Nar Phu restricted permits and flexibility for Mesokanto La, which is frequently closed by deep snow (with Thorong La serving as the established alternate exit).",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Flights from Jomsom to Pokhara and on to Kathmandu",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
    caveat:
      "NMA and Nepal Department of Tourism permit registers list Chulu East at 6,584 m (labelled Chulu Central in The Himalayan Database), while some maps label the 6,429 m southeast point as Chulu East and Chulu Far East sits separately at 6,038–6,059 m. We confirm exact summit coordinates, NMA permit peak and the Thorong La fallback if Mesokanto La is snowbound.",
  },
  {
    slug: "chulu-west",
    name: "Chulu West",
    source: "chulu-west-peak-climb.html",
    region: "Annapurna",
    activity: "Peak climbing",
    days: 20,
    elevation: { kind: "Summit", feature: "Chulu West", metres: 6419 },
    grade: "Difficult",
    angle: "Manang glacier peak + Thorong La circuit finish",
    seasons: "March–May, September–November",
    variants: ["chulu-east", "pisang-peak", "annapurna-circuit"],
    image: "annapurna",
    landmark: "Chulu West",
    summary:
      "Approach the western snow slopes of the Damodar Himal through the dry rain-shadow valley of Manang, climb Chulu West (6,419 m), then rejoin the Annapurna Circuit over Thorong La into Mustang.",
    stages: [
      [
        "Manang Valley and Chulu camps",
        "Acclimatise up the Marsyangdi to Manang, then turn north off the main circuit into tented base and high camps on Chulu West’s glaciated flank.",
      ],
      [
        "Thorong La to Jomsom",
        "After descending from the climb, cross Thorong La (5,416 m) down to Muktinath and return via Jomsom and Pokhara.",
      ],
    ],
    question:
      "How much time do we have between the Chulu West climb and Thorong La?",
    preparation:
      "Chulu West is a sustained, physically demanding 6,400 m snow climb followed by a 5,400 m pass crossing. We outline recovery days between peak and pass plus wind-sensitive Jomsom flight buffers.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Flights from Jomsom to Pokhara and on to Kathmandu",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
  },
  {
    slug: "naya-kanga",
    name: "Naya Kanga",
    source: "naya-kanga-peak-climb.html",
    region: "Langtang",
    activity: "Peak climbing",
    days: 15,
    elevation: { kind: "Summit", feature: "Naya Kanga", metres: 5863 },
    grade: "Difficult",
    angle: "Road-accessed Langtang snow peak · no flights",
    seasons: "March–April, October–November",
    variants: ["yala-peak", "langtang-valley", "langtang-gosaikunda-helambu"],
    image: "langtang",
    landmark: "Naya Kanga",
    summary:
      "Climb a sharp, scenic snow-and-ice summit rising directly on the southern wall of Langtang National Park above Ganja La—accessed by road from Kathmandu with views stretching across to Shishapangma in Tibet.",
    stages: [
      [
        "Along the Langtang Khola",
        "Trek through forest via Lama Hotel to Kyanjin Gompa, using an acclimatisation walk towards Tserko Ri before moving south.",
      ],
      [
        "Nyengang Kharka and summit climb",
        "Cross the river towards tented camps above Nyengang Kharka for the technical ascent of Naya Kanga (Ganja La Chuli), descending out towards Thulo Syabru.",
      ],
    ],
    question:
      "Which camp would we use for Naya Kanga and where does the return walk finish?",
    preparation:
      "Naya Kanga involves steep snow and ice slopes requiring crampons, ice axe and rope competence. Share your recent climbs so we can confirm camp elevations above Kyanjin and exit road transfers.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Approach transport and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
    caveat:
      "We confirm exact camp heights between Kyanjin, Nyengang Kharka and high camp in your written daily itinerary.",
  },
  {
    slug: "pisang-peak",
    name: "Pisang Peak",
    source: "pisang-peak-climb.html",
    region: "Annapurna",
    activity: "Peak climbing",
    days: 19,
    elevation: { kind: "Summit", feature: "Pisang Peak", metres: 6091 },
    grade: "Difficult",
    angle: "Annapurna Circuit pyramid + Thorong La crossing",
    seasons: "March–May, September–November",
    variants: ["chulu-west", "chulu-east", "annapurna-circuit"],
    image: "ridge",
    landmark: "Pisang Peak",
    summary:
      "Climb the striking snow pyramid towering directly above Upper Pisang village facing Annapurna II, III and IV, then continue west through Manang and over Thorong La into Mustang.",
    stages: [
      [
        "Above Upper Pisang",
        "Follow the Marsyangdi from Dharapani to Pisang, leaving the main trail for pine-fringed base camp and high camp on Pisang Peak’s western shoulder.",
      ],
      [
        "Rejoining the circuit over Thorong La",
        "Return to the circuit trail past Manang to cross Thorong La (5,416 m) into Muktinath, flying out from Jomsom via Pokhara.",
      ],
    ],
    question:
      "How do the days above Pisang fit into the rest of the Annapurna Circuit?",
    preparation:
      "Pisang Peak features an exposed, steady snow-and-ice summit ridge requiring crampon and fixed-line confidence. We build weather buffer days between the climb, Thorong La and the Jomsom flight.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Flights from Jomsom to Pokhara and on to Kathmandu",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
  },
  {
    slug: "yala-peak",
    name: "Yala Peak",
    source: "yala-peak-climb.html",
    region: "Langtang",
    activity: "Peak climbing",
    days: 14,
    elevation: { kind: "Summit", feature: "Yala Peak", metres: 5732 },
    grade: "Moderate",
    angle: "Introductory Langtang snow peak · no flights",
    seasons: "March–May, September–November",
    variants: ["naya-kanga", "langtang-valley", "mera-peak"],
    image: "walking",
    landmark: "Yala Peak",
    summary:
      "A two-week overland journey into Langtang National Park—widely chosen as a first Himalayan snow climb above Kyanjin Gompa, with panoramic views of Langtang Lirung and Shishapangma.",
    stages: [
      [
        "Up the Langtang Valley to Kyanjin",
        "Drive to Syabrubesi and walk through forested gorges via Lama Hotel to Kyanjin Gompa with an acclimatisation day in the upper valley.",
      ],
      [
        "Yala Base Camp and climb",
        "Ascend to tented Yala Base Camp for a separate summit day above the glacier, returning down the valley with time in Kathmandu.",
      ],
    ],
    question:
      "What experience is expected for Yala and what will we carry to camp?",
    preparation:
      "Yala Peak is an approachable step onto Himalayan snow for fit trekkers, though steep final rock/snow pitches still require crampons, harness and guide instruction. We confirm current seasonal permit rules for sub-5,800 m peaks.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Approach transport and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
    caveat:
      "Nepal’s official Department of Tourism register lists Yala Peak at 5,732 m (28°14′24″N, 85°37′33″E), while many commercial climbs turn around on a lower southern trekking top near 5,500–5,520 m. We confirm your exact target summit, technical kit list and current sub-5,800 m permit and garbage-deposit rules in writing.",
  },
  {
    slug: "singu-chuli",
    name: "Singu Chuli",
    source: "singu-chuli-climb.html",
    region: "Annapurna",
    activity: "Peak climbing",
    days: 21,
    elevation: { kind: "Summit", feature: "Singu Chuli", metres: 6501 },
    grade: "Difficult",
    angle: "Steep fluted 6,500 m peak deep in Annapurna Sanctuary",
    seasons: "March–April, October–November",
    variants: ["tent-peak", "chulu-west", "annapurna-base-camp-via-poon-hill"],
    image: "ridge",
    landmark: "Singu Chuli",
    summary:
      "Known as Fluted Peak, Singu Chuli is a steep, committing 6,500 m alpine objective rising deep inside the Annapurna Sanctuary—reached via Poon Hill and the Modi Khola.",
    stages: [
      [
        "Poon Hill to Annapurna Base Camp",
        "Warm up across the Ghorepani ridge and Poon Hill lookout, cross through Chhomrong and follow the Modi Khola into the Sanctuary lodges.",
      ],
      [
        "High camps on Fluted Peak",
        "Move beyond the trekking lodges into expedition-style base and high camps above the glacier for the technical ascent, descending back past the Tent Peak camp area.",
      ],
    ],
    question:
      "How does the Singu Chuli climb differ from the Tent Peak option?",
    preparation:
      "Singu Chuli is substantially steeper and more technical than neighbouring Tharpu Chuli (Tent Peak). Share your previous steep snow, ice and multi-camp climbing experience so we can confirm camp structure and climbing guide ratios.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Two nights in Pokhara and a flight back to Kathmandu",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
    caveat:
      "We confirm where the climbing approach branches from the Tharpu Chuli camp area, high-camp logistics and weather buffer days in writing.",
  },
  {
    slug: "everest-helicopter",
    name: "Everest by helicopter",
    activity: "Helicopter tour",
    region: "Everest",
    days: 1,
    source: "everest-heli-tours.html",
    grade: "By air",
    angle: "Single-day scenic Khumbu flight from Kathmandu",
    variants: ["vip-everest-base-camp", "everest-base-camp"],
    image: "everest",
    elevation: {
      kind: "Scenic overflight",
      feature: "EBC & Kala Patthar",
      metres: 5400,
      approximate: true,
    },
    landmark: "Lukla",
    summary:
      "Fly from Kathmandu via Lukla into the Khumbu Valley for close aerial views of the Everest range in a single day—without multi-week trekking.",
    stages: [
      [
        "Kathmandu into the upper Khumbu",
        "Depart Kathmandu via Lukla (~2,860 m) and follow the Dudh Koshi and Imja valleys past Pheriche (~4,371 m, used for passenger shuttles when weight limits apply) for a scenic aerial overflight (~5,300–5,500 m) above the Khumbu Glacier, Everest Base Camp and Kala Patthar.",
      ],
      [
        "Syangboche stop and return",
        "Descend for a planned viewing or breakfast break near Syangboche / Hotel Everest View (~3,880 m) before return refuelling at Lukla and flight back to Kathmandu, subject to VFR weather and CAAN rules.",
      ],
    ],
    question:
      "What flight path and stops are currently permitted, and what happens if the flight cannot go ahead?",
    preparation:
      "Share your passenger count, flexible date window and any mobility or access needs. We confirm passenger weight/baggage limits, private vs. shared charter terms, permitted stops and written weather-cancellation policies before booking.",
    includes: [
      "Kathmandu airport transfers",
      "Aviation taxes and government VAT",
    ],
    excludes: [
      "International flights, visas and personal insurance",
      "Lunch and dinner in Kathmandu",
    ],
    caveat:
      "Sightseeing landings directly at Everest Base Camp are prohibited; scenic flights overfly EBC and Kala Patthar (~5,300–5,500 m) while landings at Syangboche (~3,880 m), Pheriche (~4,371 m) or regulated Kala Patthar shuttles depend on VFR weather, payload limits and current CAAN regulations. No specific landing or maximum flight ceiling is guaranteed.",
  },
];
