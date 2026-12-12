export const regionalNotes = [
  {
    name: "Everest",
    image: "gokyo",
    headline: "Two valleys above Namche",
    intro:
      "From Namche Bazaar the paths divide. One follows the Khumbu toward base camp. The other climbs beside the Dudh Koshi to the blue lakes of Gokyo.",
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
      "This is a good route to discuss if you would like to stay in one valley. Walking back along the same river gives you a second chance to stop in a village you passed on the way up. Ask which high viewpoints are optional.",
    question:
      "Can we spend an extra morning in Kyanjin, and how would that change our return to Kathmandu?",
  },
  {
    name: "Manaslu",
    image: "manaslu",
    headline: "From river gorge to high pass",
    intro:
      "The Budhi Gandaki runs through a gorge crossed by suspension bridges. At Samagaon the view opens to Manaslu. Beyond Samdo, the trail bends west toward Larkya La.",
    choice:
      "Consider this circuit if you want a continuous walk between two valleys. The approach through the villages is a large part of the journey. Ask the team how the access roads, permits and timing of the crossing shape your dates.",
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
      "Ask about this journey if villages and architecture are what bring you to Nepal. Leave room to learn which courtyards are private and when visitors are welcome in monasteries. Check how much of the route follows roads.",
    question:
      "Can we plan more time on foot between villages, and what permissions do we need for Lo Manthang?",
  },
];

export const regionPath = (name: string) => `/regions/${name.toLowerCase()}`;
