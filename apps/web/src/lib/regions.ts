export const regionalNotes = [
  {
    name: "Everest",
    image: "gokyo",
    headline: "Two valleys above Namche",
    intro:
      "Above Namche Bazaar the paths divide. One leads towards Everest Base Camp. The other climbs beside the Dudh Koshi to the blue lakes of Gokyo.",
    choice:
      "Choose the base camp walk for the monastery at Tengboche and the glacier at Gorak Shep. Allow longer for Gokyo and the crossing of Cho La. If climbing is the reason for your visit, start with your experience on snow and ice.",
    question:
      "How much time would the Gokyo detour add, and where would we sleep on either side of Cho La?",
  },
  {
    name: "Annapurna",
    image: "poon-hill",
    headline: "A ridge, a sanctuary or a circuit",
    intro:
      "From the wooded steps of Ghorepani you look across at the range. On the sanctuary trail you walk right into it. The circuit takes you around the other side.",
    choice:
      "Poon Hill suits a shorter visit with time in the foothills. The base camp route follows the river into a high basin. The circuit crosses Thorong La, linking the pine woods near Pisang with the dry hills above Muktinath.",
    question:
      "Could we include a night in Ghandruk, and which days involve the longest flights of stone steps?",
  },
  {
    name: "Langtang",
    image: "langtang",
    headline: "A river walk into open pasture",
    intro:
      "North of Kathmandu the trail follows the Langtang Khola. The valley narrows under the trees, then opens to stone walls, yak pastures and the ice above Kyanjin.",
    choice:
      "On the ten-day trek you retrace your steps along the river, with another chance to stop in the villages you passed on the way up. For a different way home, follow the longer route past Gosaikunda into Helambu.",
    question:
      "Can we spend an extra morning in Kyanjin, and how would that change our return to Kathmandu?",
  },
  {
    name: "Manaslu",
    image: "manaslu",
    headline: "From river gorge to high pass",
    intro:
      "The Budhi Gandaki runs through a gorge crossed by suspension bridges. At Samagaon the view opens to Manaslu. Beyond Samdo, the trail bends west towards Larkya La.",
    choice:
      "The longer circuit takes a detour beyond Philim to the monasteries of the Tsum Valley. Ask how many extra days you’ll need and which permits cover both valleys.",
    question:
      "Which villages would we stay in before the pass, and where does the walking end for these dates?",
  },
  {
    name: "Mustang",
    image: "mustang",
    headline: "Beyond the orchards of Jomsom",
    intro:
      "Above the Kali Gandaki, green fields trace the course of each irrigation channel. Behind them rise the wind-cut cliffs and ochre walls of Upper Mustang.",
    choice:
      "In Lower Mustang, turn east from Kagbeni towards the shrines of Muktinath. The Upper Mustang route continues north to the walled town of Lo Manthang. Ask when monasteries welcome visitors and which stretches follow roads.",
    question:
      "Can we plan more time on foot between villages, and what permissions do we need for Lo Manthang?",
  },
  {
    name: "Makalu",
    image: "valley",
    headline: "The long approach up the Barun",
    intro:
      "The base camp walk follows the Barun Valley to a close view of Makalu. The Sherpani Col route continues over high glaciated ground towards the Khumbu.",
    choice:
      "Ask how many nights you’ll spend in tents and how the return journey works. If your goal is the summit, look for the expedition rather than the base camp trek.",
    question:
      "How do the equipment and experience requirements differ between the base camp walk and Sherpani Col?",
  },
  {
    name: "Dolpo",
    image: "plateau",
    headline: "A lake among bare hills",
    intro:
      "The blue water of Phoksundo stands out against the pale cliffs. The circuit pauses for a day by the lake, then heads towards Shey Gompa and the villages around Saldang.",
    choice:
      "Discuss access through Juphal, the time needed for permits and which sections involve camping before settling on dates.",
    question:
      "Which parts of Dolpo would our permits cover and how much time should we allow for transfers?",
  },
  {
    name: "Kanchenjunga",
    image: "valley",
    headline: "Two faces of the eastern range",
    intro:
      "Ghunsa is the turning point on the circuit. Follow the glacier approach from Lhonak to the north, then return to Ghunsa and cross towards Cheram for the southern view.",
    choice:
      "For the trek, compare the day walks from Lhonak and Cheram. For a summit attempt, ask which side of the mountain the expedition would approach and how long you’d spend at altitude.",
    question:
      "Does the proposed circuit visit both sides of Kanchenjunga and where are the longer walking days?",
  },
  {
    name: "Dhaulagiri",
    image: "ridge",
    headline: "A circuit through Hidden Valley",
    intro:
      "West of the Kali Gandaki, the route climbs out of the Myagdi valley into a world of moraine, high camps and passes.",
    choice:
      "Compare the camping circuit with a summit expedition. Ask about the crossing of French Pass, where the team camps and how the walk finishes in Mustang.",
    question:
      "What camping arrangements and prior experience do you expect for the Dhaulagiri circuit?",
  },
  {
    name: "Pakistan",
    image: "alpine",
    headline: "From the Baltoro to Nanga Parbat",
    intro:
      "K2, Broad Peak and the Gasherbrums share an approach through the Karakoram. Nanga Parbat stands apart in the western Himalaya.",
    choice:
      "Start with the mountain you want to climb and your previous expedition experience. Ask who arranges permits, local transport and support on the mountain.",
    question:
      "Who would lead the proposed expedition in Pakistan and what support is included above base camp?",
  },
  {
    name: "Tibet",
    image: "plateau",
    headline: "Expeditions from the plateau",
    intro:
      "The northern approaches to Cho Oyu and Shisha Pangma begin on the Tibetan plateau. These routes depend on access decisions as well as the season.",
    choice:
      "Ask for current permit and border arrangements before making travel plans. The listings describe routes to discuss and do not confirm open departures.",
    question:
      "Which routes can accept applications for our dates and how would we reach base camp?",
  },
  {
    name: "China",
    image: "plateau",
    headline: "The Pamir mountains of Xinjiang",
    intro:
      "Muztagh Ata rises above the lakes and open grassland of the eastern Pamirs. Its approach through western China is distinct from the routes in Tibet.",
    choice:
      "Start by asking about the meeting point, access from Kashgar and what equipment the team expects at the higher camps.",
    question:
      "Where does the Muztagh Ata itinerary start and which transfers and permits would the team arrange?",
  },
];

export const regionAnchor = (name: string) => `region-${name.toLowerCase()}`;

export const regionPath = (name: string) => `/regions/${name.toLowerCase()}`;

export const regions = regionalNotes.map(({ name }) => name);

export const activities = [
  "Trekking",
  "Peak climbing",
  "Expedition",
  "Helicopter tour",
];

export const durations = [
  "Up to 12 days",
  "13–17 days",
  "18–24 days",
  "25+ days",
];

export const isAbroad = (region: string) =>
  ["Tibet", "Pakistan", "China"].includes(region);

export const locationName = (region: string) =>
  isAbroad(region) ? region : `${region}, Nepal`;
