import type { Trip } from "./trip-model.ts";

export const climbs: Trip[] = [
  {
    slug: "lobuche-east",
    name: "Lobuche East",
    source: "lobuche-east-peak-climb.html",
    region: "Everest",
    activity: "Peak climbing",
    days: 17,
    elevation: { kind: "Summit", feature: "Lobuche East", metres: 6090 },
    grade: "Difficult",
    image: "ridge",
    landmark: "Lobuche East",
    summary:
      "A climb above the Khumbu Glacier with a direct approach through Tengboche and a return through Pangboche.",
    stages: [
      [
        "Namche to Lobuche",
        "The path follows the Dudh Koshi to Namche, then climbs past Tengboche towards the moraine.",
      ],
      [
        "Above the glacier",
        "The itinerary leaves the village for base camp and high camp before a summit attempt. The return follows the main valley.",
      ],
    ],
    question: "How much time do we have at Lobuche before moving to high camp?",
    preparation:
      "Tell the team about your recent climbs on snow. Ask what the training day covers and which kit to bring. The suggested months are March to May and September to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
    caveat: "Ask which point on the summit ridge the proposed climb reaches.",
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
    image: "lakes",
    landmark: "Lobuche East",
    summary:
      "Take five days longer than the direct route to Lobuche East. Walk beside the Gokyo lakes, cross Cho La and visit Everest Base Camp before the climb.",
    stages: [
      [
        "The western fork",
        "Beyond Namche the trail heads north through Dole and Machhermo to the lakes. The crossing leads towards Dzongla.",
      ],
      [
        "From base camp to a climb",
        "After visiting Everest Base Camp, turn back towards Lobuche for the climbing camps and summit attempt.",
      ],
    ],
    question:
      "Can we see the plan for Cho La and the days between Everest Base Camp and the climb?",
    preparation:
      "Discuss your previous high passes and ask which parts of the crossing depend on conditions. The suggested months are March to May and September to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
    caveat: "Ask which point on the summit ridge the proposed climb reaches.",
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
    image: "island-peak",
    landmark: "Island Peak",
    summary:
      "From Dingboche, head into the Imja Valley for a climb of Imja Tse. This approach leaves the Everest Base Camp trail early.",
    stages: [
      [
        "Dingboche and Chhukung",
        "Beyond the monastery at Tengboche, follow the valley to the small settlement of Chhukung.",
      ],
      [
        "The Imja basin",
        "A practice session at base camp precedes the climb. The route back passes through Pangboche.",
      ],
    ],
    question:
      "What experience do I need before the practice day at Island Peak?",
    preparation:
      "Tell the team which climbing equipment you have used and what you would need to hire. The suggested months are March to May and September to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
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
    image: "mera",
    heroImage: "mera-wide",
    landmark: "Mera Peak",
    summary:
      "The Hinku Valley leads to a glaciated summit with views across the high ranges of eastern Nepal.",
    stages: [
      [
        "Lukla to Thagnag",
        "The approach turns away from the busy Khumbu villages and passes through Chutanga towards the pastures of the Hinku.",
      ],
      [
        "Khare and high camp",
        "The team sets aside time in the upper valley before the summit attempt. The return leads through Gothey to Lukla.",
      ],
    ],
    question:
      "How much time is set aside at Khare and which climbing equipment can I hire?",
    preparation:
      "Share your recent experience on glaciers and ask how the team handles a change of summit date. The suggested months are March to April and October to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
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
    image: "khumbu",
    landmark: "Island Peak",
    summary:
      "Take the longer way to Imja Tse, visiting Everest Base Camp and Kala Patthar before crossing into the Imja Valley.",
    stages: [
      [
        "The Khumbu approach",
        "Pass Pheriche and Lobuche on the way to Gorak Shep, the starting point for the walk to base camp.",
      ],
      [
        "Across Kongma La",
        "The pass links the two valleys. Chhukung is the last village before practice at Island Peak Base Camp and the climb.",
      ],
    ],
    question:
      "How would a change of plan at Kongma La affect the days available for Island Peak?",
    preparation:
      "Discuss experience on consecutive high walking days as well as the requirements for the climb. The suggested months are March to May and September to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Return flights to Lukla and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Visa, personal climbing kit and travel insurance",
    ],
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
    image: "sanctuary",
    landmark: "Tent Peak",
    summary:
      "A walk into the Annapurna Sanctuary becomes a climb of Tharpu Chuli, also called Tent Peak.",
    stages: [
      [
        "Above Chhomrong",
        "Follow the Modi Khola up towards Annapurna Base Camp, beneath the southern wall of the range.",
      ],
      [
        "Tharpu Chuli",
        "The climb adds a separate high camp to the sanctuary walk. The return goes back down the valley through Dovan.",
      ],
    ],
    question: "Where does the lodge walk end and the camping section begin?",
    preparation:
      "Ask about nights under canvas, porter allowances and what to bring for the climb. The suggested months are March to May and September to November.",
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
    elevation: null,
    grade: "Difficult",
    image: "ridge",
    landmark: "Chulu East",
    summary:
      "Walk through the villages of Nar and Phu on the way to Chulu East. The return route takes you past Tilicho Lake and over Mesokanto La.",
    stages: [
      [
        "The Nar Phu side",
        "Leave the main circuit at the eastern end of the range. The trail from Nar approaches the camps over Kang La.",
      ],
      [
        "The return via Tilicho Lake",
        "The proposed return passes Tilicho Lake and crosses Mesokanto La on the way to Jomsom.",
      ],
    ],
    question:
      "Which permits cover Nar Phu and what is the alternative if Mesokanto La is closed?",
    preparation:
      "Discuss previous high crossings and confirm the proposed exit before arranging onward travel. The suggested months are March to May and September to November.",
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
    slug: "chulu-west",
    name: "Chulu West",
    source: "chulu-west-peak-climb.html",
    region: "Annapurna",
    activity: "Peak climbing",
    days: 20,
    elevation: { kind: "Summit", feature: "Chulu West", metres: 6419 },
    grade: "Difficult",
    image: "annapurna",
    landmark: "Chulu West",
    summary:
      "Approach the western summit through Manang and continue over Thorong La after the climb.",
    stages: [
      [
        "Manang Valley",
        "Follow the Marsyangdi towards the open valley near Manang, then leave the circuit for the Chulu camps.",
      ],
      [
        "A pass after the peak",
        "The walk continues to Muktinath over Thorong La. The itinerary returns through Jomsom and Pokhara.",
      ],
    ],
    question:
      "How much time do we have between the Chulu West climb and Thorong La?",
    preparation:
      "Ask about the days reserved for rest and the timing of the flight out of Jomsom. The suggested months are March to May and September to November.",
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
    image: "langtang",
    landmark: "Naya Kanga",
    summary:
      "Walk through forest to the upper Langtang Valley, then turn towards the climbing camps of Naya Kanga.",
    stages: [
      [
        "Along the Langtang Khola",
        "The trail passes Lama Hotel on its way to Kyanjin. The itinerary includes a walk towards Tserko Ri.",
      ],
      [
        "Beyond the pastures",
        "The climb returns to Nyengang Kharka. Lower down, the route heads towards Thulo Syabru.",
      ],
    ],
    question:
      "Which camp would we use for Naya Kanga and where does the return walk finish?",
    preparation:
      "Describe your recent climbs and ask how high you’ll sleep each night above Kyanjin. The suggested months are March to April and October to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Approach transport and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
    caveat:
      "Ask for the overnight elevations between Kyanjin and the Naya Kanga summit.",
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
    image: "ridge",
    landmark: "Pisang Peak",
    summary:
      "Climb above Pisang on the eastern side of the Annapurna Circuit, then walk west into Mustang.",
    stages: [
      [
        "Above Pisang",
        "From Dharapani the trail climbs towards Pisang, where the route turns off for the mountain camps.",
      ],
      [
        "Back to the circuit",
        "The second half includes Thorong La and the descent to Muktinath before the flight from Jomsom to Pokhara.",
      ],
    ],
    question:
      "How do the days above Pisang fit into the rest of the Annapurna Circuit?",
    preparation:
      "Ask how the schedule allows for a delayed climb or a change to the flight from Jomsom. The suggested months are March to May and September to November.",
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
    elevation: null,
    grade: "Moderate",
    image: "walking",
    landmark: "Yala Peak",
    summary:
      "A two-week journey from Kathmandu to the head of the Langtang Valley, with a night at Yala Base Camp.",
    stages: [
      [
        "Kyanjin",
        "Follow the forest trail through Lama Hotel to Kyanjin, where a day is set aside to explore the valley.",
      ],
      [
        "Yala Base Camp",
        "The approach to camp and the climb take separate days. The return includes time in the Kathmandu Valley.",
      ],
    ],
    question:
      "What experience is expected for Yala and what will we carry to camp?",
    preparation:
      "Ask what skills you’ll need above Yala Base Camp and which kit to bring for your dates. The suggested months are March to May and September to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Approach transport and climbing permit",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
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
    image: "ridge",
    landmark: "Singu Chuli",
    summary:
      "A climb deep in the Annapurna Sanctuary, reached by way of Poon Hill and the Modi Khola.",
    stages: [
      [
        "Ridge to river",
        "After the lookout at Poon Hill, cross to Chhomrong and head upstream to Annapurna Base Camp.",
      ],
      [
        "Inside the sanctuary",
        "The route continues beyond the trekking lodges towards high camp. The return crosses back through the Tent Peak camp area.",
      ],
    ],
    question:
      "How does the Singu Chuli climb differ from the Tent Peak option?",
    preparation:
      "Ask about technical experience, camp arrangements and the time needed above Annapurna Base Camp. The suggested months are March to April and October to November.",
    includes: [
      "Airport transfers and three nights in Kathmandu with breakfast",
      "Two nights in Pokhara and a flight back to Kathmandu",
    ],
    excludes: [
      "Lunch and dinner in Kathmandu",
      "Laundry, showers and battery charging",
    ],
    caveat:
      "Ask where the route leaves the Tent Peak camp area for the Singu Chuli climb.",
  },
  {
    slug: "everest-helicopter",
    name: "Everest by helicopter",
    activity: "Helicopter tour",
    region: "Everest",
    days: 1,
    source: "everest-heli-tours.html",
    grade: "By air",
    image: "everest",
    elevation: null,
    landmark: "Lukla",
    summary:
      "Fly from Kathmandu via Lukla for a view of the Khumbu in a single day. Ask how much time you’d spend in the air and on the ground.",
    stages: [
      [
        "Into the Khumbu",
        "The proposed flight follows the valley towards Pheriche, with views towards the Everest range.",
      ],
      [
        "The return to Kathmandu",
        "The outline includes a break near Syangboche and a return through Lukla. Ask which meals and stops are covered.",
      ],
    ],
    question:
      "What flight path and stops are currently permitted, and what happens if the flight cannot go ahead?",
    preparation:
      "Share the number of passengers, your available dates and any access needs. Ask for baggage limits and the weather cancellation terms in writing.",
    includes: [],
    excludes: [
      "International flights, visas and personal insurance",
      "Lunch and dinner in Kathmandu",
    ],
    caveat:
      "Flight routes and landing permissions can change. No landing at Kala Patthar or base camp is guaranteed.",
  },
];
