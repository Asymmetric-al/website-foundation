import { regionalNotes } from "./regions";

export const regions = regionalNotes.map(({ name }) => name);

export const activities = ["Trekking", "Peak climbing", "Expedition"];

export const durations = [
  "Up to 12 days",
  "13–17 days",
  "18–24 days",
  "25+ days",
];

export interface Trip {
  slug: string;
  name: string;
  region: string;
  activity: string;
  days: number;
  altitude: string;
  grade: string;
  landmark: string;
  question: string;
  image: string;
  heroImage?: string;
  summary: string;
  stages: [string, string][];
}

export const trips: Trip[] = [
  {
    slug: "everest-base-camp",
    name: "Everest Base Camp",
    region: "Everest",
    activity: "Trekking",
    days: 15,
    altitude: "5,545 m",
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
        "Walk beside the broken grey ice of the Khumbu to base camp. Above Gorak Shep, the viewpoint on Kala Patthar gives the route its high point before the return to Lukla.",
      ],
    ],
  },
  {
    slug: "annapurna-base-camp",
    name: "Annapurna Base Camp",
    region: "Annapurna",
    activity: "Trekking",
    days: 12,
    altitude: "4,130 m",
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
        "The foothills",
        "Stone paths and long flights of steps join hillside settlements. From Chhomrong the trail drops toward the river.",
      ],
      [
        "Through the gorge",
        "Bamboo gives way to an open valley as the path climbs toward Machapuchare Base Camp.",
      ],
      [
        "Inside the sanctuary",
        "Walk into the amphitheatre beneath Annapurna I. On the way out, look back for a different angle on the twin points of Machapuchare.",
      ],
    ],
  },
  {
    slug: "mera-peak",
    name: "Mera Peak",
    region: "Everest",
    activity: "Peak climbing",
    days: 17,
    altitude: "6,476 m",
    grade: "Difficult",
    question:
      "What glacier experience do you expect for Mera, and which equipment is included?",
    landmark: "Mera Peak",
    image: "mera",
    heroImage: "mera-wide",
    summary:
      "The Hinku Valley takes you away from the busier Everest trail. Beyond the last stone lodges, the route turns to a glacier climb under a skyline stretching from Everest to Makalu.",
    stages: [
      [
        "Into the Hinku",
        "The approach threads forest and pasture before reaching the settlements along the Hinku Khola.",
      ],
      [
        "Khare and the glacier",
        "Khare sits beneath the ice. This is where the journey shifts from walking between villages to travelling with a climbing team.",
      ],
      [
        "Mera Peak",
        "The broad snowfields above Mera La open toward the highest summits in eastern Nepal. Conditions determine the summit plan and return.",
      ],
    ],
  },
  {
    slug: "manaslu-circuit",
    name: "Manaslu Circuit",
    region: "Manaslu",
    activity: "Trekking",
    days: 17,
    altitude: "5,160 m",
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
        "The pass leads over glacial moraine into the wide bowl of Bimthang. The way down winds through rhododendrons toward the Marsyangdi valley.",
      ],
    ],
  },
  {
    slug: "gokyo-lakes",
    name: "Gokyo Lakes & Everest",
    region: "Everest",
    activity: "Trekking",
    days: 17,
    altitude: "5,368 m",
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
        "The pass connects the Gokyo side to the upper Khumbu. Rejoin the trail through Lobuche to Gorak Shep and base camp.",
      ],
    ],
  },
  {
    slug: "upper-mustang",
    name: "Upper Mustang",
    region: "Mustang",
    activity: "Trekking",
    days: 16,
    altitude: "3,806 m",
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
  },
  {
    slug: "ama-dablam",
    name: "Ama Dablam",
    region: "Everest",
    activity: "Expedition",
    days: 30,
    altitude: "6,812 m",
    grade: "Difficult",
    question:
      "What recent climbs would you want to discuss before a southwest ridge attempt?",
    landmark: "Ama Dablam",
    image: "ama-dablam",
    summary:
      "For much of the walk through the Khumbu, Ama Dablam stands apart from the rest of the skyline. This expedition turns off the valley trail toward its southwest ridge.",
    stages: [
      [
        "The Khumbu approach",
        "Walk through Namche and past Tengboche. As the valley bends, the mountain’s hanging glacier comes into view.",
      ],
      [
        "Base camp",
        "Leave the busy Everest corridor near Pangboche and follow open hillside to the expedition camp.",
      ],
      [
        "The southwest ridge",
        "Rock, ice and a narrow skyline define the upper mountain. The climbing team plans rotations and a possible summit window around conditions.",
      ],
    ],
  },
  {
    slug: "annapurna-circuit",
    name: "Annapurna Circuit",
    region: "Annapurna",
    activity: "Trekking",
    days: 20,
    altitude: "5,416 m",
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
        "Stone-built villages line the northern side of the range. See the glacial lake below Gangapurna and the high meadows toward Yak Kharka.",
      ],
      [
        "Over Thorong La",
        "The western descent leads to the temples of Muktinath and then to the broad floor of the Kali Gandaki.",
      ],
    ],
  },
  {
    slug: "langtang-valley",
    name: "Langtang Valley",
    region: "Langtang",
    activity: "Trekking",
    days: 10,
    altitude: "5,000 m",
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
  },
  {
    slug: "island-peak",
    name: "Island Peak",
    region: "Everest",
    activity: "Peak climbing",
    days: 16,
    altitude: "6,189 m",
    grade: "Difficult",
    question:
      "What training and equipment would I need before the climb from the Imja Valley?",
    landmark: "Imja Tse",
    image: "island-peak",
    summary:
      "Island Peak, or Imja Tse, rises from a sea of broken ice. Its approach follows the Imja Valley east from the main Everest route.",
    stages: [
      [
        "Namche and Tengboche",
        "Share the first stretch of the walk with trekkers heading toward Everest Base Camp.",
      ],
      [
        "Into the Imja Valley",
        "Beyond Dingboche, head toward Chhukung and the vast south face of Lhotse.",
      ],
      [
        "Imja Tse",
        "The upper mountain combines glacier travel with a narrow crest. Discuss previous climbing experience and the summit plan with the guide team.",
      ],
    ],
  },
  {
    slug: "poon-hill",
    name: "Poon Hill",
    region: "Annapurna",
    activity: "Trekking",
    days: 10,
    altitude: "3,210 m",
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
  },
  {
    slug: "everest-expedition",
    name: "Everest Expedition",
    region: "Everest",
    activity: "Expedition",
    days: 59,
    altitude: "8,849 m",
    grade: "Difficult",
    question:
      "Which previous expeditions would you like to review, and how is support at base camp arranged?",
    landmark: "Mount Everest",
    image: "everest",
    summary:
      "A long expedition on the Nepal side of Everest, with a walk through the Khumbu followed by weeks based on the glacier. Designed for experienced high-altitude climbers.",
    stages: [
      [
        "The approach",
        "From Lukla, the expedition follows the valleys and villages of the Khumbu to the moraine beyond Gorak Shep.",
      ],
      [
        "Life at base camp",
        "Base camp becomes home between rotations. The team coordinates logistics and monitors conditions on the mountain.",
      ],
      [
        "The upper mountain",
        "A summit attempt depends on the weather, the route and the team. Ask about the climbing record required before making plans.",
      ],
    ],
  },
];

export const tripPath = (trip: Trip) => `/trips/${trip.slug}`;
export const photoPath = (image: string) => `/images/${image}.webp`;

export const findTrip = (slug: string | undefined) =>
  trips.find((trip) => trip.slug === slug);

export const planPath = (trip: Trip) => `/plan?trip=${trip.slug}`;

export const tripDuration = (days: number) => {
  if (days <= 12) {
    return durations[0];
  }

  if (days <= 17) {
    return durations[1];
  }

  if (days <= 24) {
    return durations[2];
  }

  return durations[3];
};
