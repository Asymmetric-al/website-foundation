import type { RawTrip } from "./trip-model.ts";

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

const lowerMustangCosts = [
  "Flight from Jomsom to Pokhara",
  "Teahouse stays and trek meals",
  "Conservation area permit, guides and porter support",
];

const langtangCosts = [
  "Three nights in Kathmandu with breakfast",
  "Guides, porters and trek meals",
  "Trekking and park fees",
];

export const treks: RawTrip[] = [
  {
    slug: "everest-base-camp",
    name: "Everest Base Camp",
    source: "everest-base-camp.html",
    region: "Everest",
    activity: "Trekking",
    days: 15,
    elevation: { kind: "Viewpoint", feature: "Kala Patthar", metres: 5545 },
    grade: "Moderate",
    angle: "Classic teahouse trail · Tengboche & Kala Patthar",
    variants: ["gokyo-lakes", "three-passes", "vip-everest-base-camp"],
    question:
      "How do you split the walk from Namche to base camp, and is there time for Kala Patthar?",
    landmark: "Everest Base Camp, Khumbu",
    image: "khumbu",
    summary:
      "Follow the Dudh Koshi and Imja Khola valleys through UNESCO-listed Sagarmatha National Park to the edge of the Khumbu Glacier. Base camp sits right beside the ice, while the wide panorama of Everest comes from the climb up Kala Patthar.",
    stages: [
      [
        "Lukla to Namche Bazaar",
        "Cross high suspension bridges above the Dudh Koshi before climbing into Namche Bazaar, the amphitheatre-shaped Sherpa market town that anchors your first acclimatisation pause.",
      ],
      [
        "Tengboche and Dingboche",
        "Climb to Tengboche monastery beneath Ama Dablam, then follow the Imja Khola beyond the treeline into the stone-walled fields of Dingboche for a second rest day.",
      ],
      [
        "Khumbu Glacier and Kala Patthar",
        "Trace the Lobuche Khola along the broken grey ice of the Khumbu Glacier to Everest Base Camp, with a separate morning ascent from Gorak Shep up Kala Patthar for the classic summit view.",
      ],
    ],
    preparation:
      "We mark acclimatisation nights at Namche and Dingboche on your daily schedule and plan Kathmandu buffer time around weather-sensitive Lukla flights (often routed through Manthali/Ramechhap in peak seasons).",
    includes: [
      "Return Lukla flights",
      "Two nights in Kathmandu with breakfast",
      "Lodges and meals on trek",
    ],
    excludes: standardExtras,
    caveat:
      "Outline schedules vary by Kathmandu arrival and flight-buffer days—we confirm exact day-by-day dates and permit/porter details in writing before you book international flights.",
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
    angle: "Teahouse trail into the glacial Sanctuary bowl",
    variants: [
      "annapurna-base-camp-via-poon-hill",
      "poon-hill",
      "annapurna-circuit",
    ],
    question:
      "How many nights would we spend inside the sanctuary, and where does the walk start?",
    landmark: "Annapurna Base Camp",
    image: "sanctuary",
    heroImage: "sanctuary-wide",
    summary:
      "From the terraced hillsides above Pokhara inside the Annapurna Conservation Area, follow the Modi Khola through Gurung and Magar country into a 360-degree glacial bowl beneath Annapurna I’s immense south face.",
    stages: [
      [
        "Ghorepani and Tadapani",
        "Wind between terraced slopes and mossy rhododendron ridges from the Pokhara side, opening onto views of Annapurna South and Hiunchuli at Tadapani.",
      ],
      [
        "Through the Modi Khola gorge",
        "From stone-built Chhomrong, descend and climb the famous flights of stone steps into the river gorge, where bamboo forest gives way to open alpine valley.",
      ],
      [
        "Inside the Annapurna Sanctuary",
        "Walk past Machhapuchhre Base Camp into the snow-walled amphitheatre beneath Annapurna I. Looking back on the way out gives a striking angle on Machhapuchhre’s twin fishtail peaks.",
      ],
    ],
    preparation:
      "Expect steady stone staircases along the lower ridges and gorge. This 12-day route passes through Ghorepani; if you want a dedicated sunrise climb up Poon Hill, compare our 13-day version.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "Kathmandu–Pokhara transfers can be arranged by road or domestic flight—we confirm which option your written quote covers.",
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
    angle: "Quieter restricted-area pass circuit · teahouses",
    variants: ["manaslu-tsum-valley", "annapurna-circuit", "nar-phu-valley"],
    question:
      "Where would we stay before Larkya La, and how long is the crossing day?",
    landmark: "Samagaon",
    image: "manaslu",
    summary:
      "Trace the dramatic Budhi Gandaki gorge through the Manaslu Conservation Area into Tibetan-influenced Nubri villages, then cross Larkya La from the shadows of Manaslu into the wide Marsyangdi valley.",
    stages: [
      [
        "Along the Budhi Gandaki",
        "Suspension bridges and cliff-cut trails follow the river past waterfalls, Gurung foothills and the stone-paved streets of Jagat.",
      ],
      [
        "Lho to Samdo",
        "Hilltop monasteries mark your entry into Nubri culture. At Samagaon, Manaslu’s monumental northeast face and glacier rise above the rooftops before open pastures lead to Samdo.",
      ],
      [
        "Over Larkya La",
        "Cross glacial moraine over Larkya La into the wide amphitheatre of Bimthang, then descend through rhododendron forest towards the Marsyangdi valley and Annapurna Conservation Area.",
      ],
    ],
    preparation:
      "Manaslu requires a Restricted Area Permit and licensed guide arranged through our Kathmandu office. Plan for a long crossing day between Dharmashala and Bimthang—we’ll share walking hours and roadhead pickup points upfront.",
    includes: [
      "Special and conservation area permits",
      "Guides and porter support",
      "Meals on trek",
    ],
    excludes: basicExtras,
    caveat:
      "We confirm exact overnight villages on both sides of Larkya La and whether your exit vehicle meets you at Dharapani or Besisahar.",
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
    angle: "Turquoise Ramsar lakes, Cho La pass & EBC",
    variants: ["everest-base-camp", "three-passes", "lobuche-east-gokyo"],
    question:
      "How many extra days does the route through Gokyo and Cho La add to the base camp walk?",
    landmark: "Gokyo Lakes",
    image: "gokyo",
    summary:
      "Take the quieter western branch above Namche Bazaar to the Ramsar-protected glacial lakes of Gokyo, then cross glaciated Cho La to join the upper Khumbu for Everest Base Camp and Kala Patthar.",
    stages: [
      [
        "The western fork at Namche",
        "Follow the Dudh Koshi north through Dole and Machhermo as the massive wall of Cho Oyu rises at the head of the valley.",
      ],
      [
        "Gokyo’s glacial lakes",
        "Six turquoise lakes sit beside the rubble of the Ngozumpa Glacier—Nepal’s longest glacier—with lakeside teahouses beneath the panoramic ridge of Gokyo Ri.",
      ],
      [
        "Across Cho La to the Khumbu",
        "Cross rocky and glaciated Cho La into the upper Khumbu, rejoining the trail through Lobuche to Gorak Shep for Everest Base Camp and the Kala Patthar viewpoint.",
      ],
    ],
    preparation:
      "Cho La involves steep rock and seasonal snow or ice where microspikes are often useful. We confirm overnight stops on either side of the pass, whether lodges or tents are planned at Gokyo, and time for both Gokyo Ri and Kala Patthar.",
    includes: khumbuCosts,
    excludes: standardExtras,
    caveat:
      "We confirm in writing whether both Gokyo Ri and Kala Patthar ascents are scheduled, along with Lukla flight buffer days.",
  },
  {
    slug: "upper-mustang",
    name: "Upper Mustang",
    source: "upper-mustang-trek.html",
    region: "Mustang",
    activity: "Trekking",
    days: 16,
    elevation: {
      kind: "Pass",
      feature: "Chogo La (Marang La)",
      metres: 4280,
      approximate: true,
    },
    grade: "Moderate",
    angle: "Rain-shadow walled city of Lo Manthang · RAP",
    variants: ["lower-mustang", "annapurna-circuit", "dolpo"],
    question:
      "Which stretches to Lo Manthang are on foot, and how are permits arranged?",
    landmark: "Lo Manthang",
    image: "mustang",
    heroImage: "mustang-wide",
    summary:
      "Walk north of the Kali Gandaki’s apple orchards into the rain shadow of both Annapurna and Dhaulagiri—passing Loba villages, wind-carved ochre cliffs and ancient sky caves to the walled town of Lo Manthang.",
    stages: [
      [
        "The Kali Gandaki riverbed",
        "Follow the wide gravel valley north from Jomsom to Kagbeni, where mud-brick lanes and a red monastery mark the restricted-area gateway.",
      ],
      [
        "Red cliffs and high ridges",
        "Enter arid trans-Himalayan country where cairned passes connect green irrigated oases around Ghami, Tsarang and Drakmar’s iron-red cliffs.",
      ],
      [
        "Lo Manthang",
        "Explore the medieval earthen walled city—on Nepal’s UNESCO World Heritage Tentative List—and its centuries-old Sakya monasteries, following local guidance before entering or photographing interiors.",
      ],
    ],
    preparation:
      "Upper Mustang requires a Restricted Area Permit and licensed guide arranged from Kathmandu, and its rain-shadow climate makes it viable even during summer monsoon. Because roads now reach Lo Manthang, we map quieter off-road footpaths around Ghami, Tsarang and Drakmar.",
    includes: mustangCosts,
    excludes: cityExtras,
    caveat:
      "Chogo La / Marang La (~4,230–4,280 m) is the highest pass on the Lo Manthang–Ghar Gompa–Drakmar walking loop, while outbound Nyi La sits around 4,010 m and Lo Manthang itself lies near 3,806–3,840 m. Exact pass crossings depend on your foot-versus-jeep routing; we send a dated day-by-day plan confirming nights in Lo Manthang and whether both Jomsom flights are included.",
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
    angle: "Full Marsyangdi-to-Kali Gandaki pass classic",
    variants: ["nar-phu-valley", "manaslu-circuit", "annapurna-base-camp"],
    question:
      "Where do we join the trail, and how much time is set aside before Thorong La?",
    landmark: "Thorong La",
    image: "annapurna",
    summary:
      "Walk around the Annapurna massif from subtropical Marsyangdi waterfalls through pine forests and Manangi stone villages over Thorong La (5,416 m) into arid Mustang and the deep Kali Gandaki Gorge.",
    stages: [
      [
        "Up the Marsyangdi Valley",
        "Climb past terraced farms and waterfalls beyond Chame into the blue-pine woods and upper-route trails around Pisang.",
      ],
      [
        "Manang and acclimatisation",
        "Pause among Manang’s stone villages beneath the glacial lake of Gangapurna before ascending open alpine meadows towards Yak Kharka.",
      ],
      [
        "Over Thorong La to Muktinath",
        "Cross Thorong La on a crisp early start, descending into the arid hills above the sacred Hindu and Buddhist shrines of Muktinath and the Kali Gandaki valley.",
      ],
      [
        "Marpha to the foothills",
        "The full 20-day walking finish continues through Thakali apple-orchard Marpha, Tatopani hot springs, Ghorepani and Poon Hill towards Pokhara.",
      ],
    ],
    preparation:
      "Because roads now run along sections of both valleys, we use quieter upper footpaths where available and compare this full 20-day finish with shorter Jomsom-exit options depending on your time.",
    includes: [
      "Conservation area permit",
      "Guides, porters and trek meals",
      "Breakfast with hotel stays in Kathmandu and Pokhara",
    ],
    excludes: standardExtras,
    caveat:
      "We confirm in writing whether your trip finishes on foot via Tatopani and Poon Hill or ends earlier with a road transfer or flight from Jomsom.",
  },
  {
    slug: "langtang-valley",
    name: "Langtang Valley",
    source: "langtang-valley-trek.html",
    region: "Langtang",
    activity: "Trekking",
    days: 10,
    elevation: {
      kind: "Viewpoint",
      feature: "Tserko Ri",
      metres: 4985,
      approximate: true,
    },
    grade: "Moderate",
    angle: "No domestic flights · Tamang valley & Kyanjin",
    variants: ["langtang-gosaikunda-helambu", "poon-hill", "yala-peak"],
    question:
      "Could we spend an extra day walking from Kyanjin, and what would it add to the cost?",
    landmark: "Kyanjin Gompa",
    image: "langtang",
    summary:
      "Reached directly by road north of Kathmandu inside Langtang National Park, this 10-day teahouse walk climbs forested river gorges to rebuilt Tamang villages, stone yak pastures and the hanging glaciers of Langtang Lirung.",
    stages: [
      [
        "Syabrubesi and the river gorge",
        "Drive overland from Kathmandu to Syabrubesi and enter the valley on foot along the Langtang Khola beneath oak, maple and rhododendron forest.",
      ],
      [
        "Langtang village",
        "The trees thin above the river as the valley widens past carved mani walls and rebuilt Tamang stone settlements.",
      ],
      [
        "Kyanjin Gompa",
        "Reach Kyanjin’s monastery, historic yak-cheese dairy and alpine pastures beneath Langtang Lirung (7,227 m) for day walks before retracing the valley.",
      ],
    ],
    preparation:
      "With no mountain flights required, Langtang is an ideal 10-day Nepal journey. We allow an exploration day at Kyanjin for a ridge walk towards Kyanjin Ri or Tserko Ri—tell us if you’d like an extra morning here.",
    includes: langtangCosts,
    excludes: standardExtras,
    caveat:
      "Tserko Ri’s main cairn viewpoint sits near 4,985 m (with higher ridge surveys citing up to 5,033 m), while the shorter Kyanjin Ri ridge above Kyanjin Gompa (~3,870 m) reaches ~4,773 m. Your exact Day 6 turnaround depends on pace and weather; we confirm trek lodges and Kathmandu hotel nights in writing.",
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
    angle: "Accessible foothill teahouses & sunrise ridge",
    variants: [
      "annapurna-base-camp-via-poon-hill",
      "annapurna-base-camp",
      "langtang-valley",
    ],
    question:
      "Where do we stay before the sunrise walk, and how early do we leave Ghorepani?",
    landmark: "Poon Hill",
    image: "poon-hill",
    summary:
      "A rewarding lower-altitude teahouse walk through Magar and Gurung stone villages and old-growth rhododendron forest—culminating in first light sweeping across Dhaulagiri I, Annapurna South and Machhapuchhre from Poon Hill.",
    stages: [
      [
        "From Pokhara into the foothills",
        "Leave Phewa Lake behind for terraced hillsides and the famous stone staircases climbing through Magar village Ulleri.",
      ],
      [
        "Ghorepani",
        "Follow mossy stands of rhododendron—ablaze with crimson and pink blooms in spring—to the teahouses tucked just beneath the ridge.",
      ],
      [
        "Poon Hill and Ghandruk",
        "Climb early to the 3,210 m lookout for sweeping views of Dhaulagiri and the Annapurnas, then walk through forest to the slate-roofed Gurung courtyards of Ghandruk.",
      ],
    ],
    preparation:
      "Ten days leave unhurried room for Kathmandu and Pokhara alongside the trail. While elevations stay well below high-pass treks, the stone staircases up to Ulleri and down towards Ghandruk make trekking poles and steady pacing worthwhile.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "We confirm your Kathmandu–Pokhara road or flight transfers, trailhead access and overnight lodges at Ghorepani and Ghandruk.",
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
    angle: "Full Khumbu loop · Kongma La, Cho La & Renjo La",
    variants: ["gokyo-lakes", "everest-base-camp", "island-peak-kongma-la"],
    question:
      "Which way round would we walk the three passes, and what happens if we miss a crossing?",
    landmark: "Kongma La",
    image: "lakes",
    summary:
      "The complete high-altitude loop across all four upper Khumbu valleys inside Sagarmatha National Park—linking Chhukung, Everest Base Camp, Kala Patthar, the Gokyo Ramsar lakes and Thame over three passes above 5,300 metres.",
    stages: [
      [
        "Kongma La",
        "Beyond Dingboche, turn east to the walled pastures of Chhukung before climbing steep moraine over Kongma La (~5,535 m) to Lobuche and the Khumbu Glacier.",
      ],
      [
        "Base camp and Cho La",
        "From Gorak Shep, visit Everest Base Camp and Kala Patthar, then head west over glaciated Cho La (~5,420 m) down to Gokyo’s turquoise lakes.",
      ],
      [
        "Gokyo Ri and Renjo La",
        "Climb Gokyo Ri for wide Everest and Cho Oyu views, then cross Renjo La (~5,360 m) into the quiet Sherpa valley of Thame and back to Namche.",
      ],
    ],
    preparation:
      "Three consecutive crossings above 5,300 m demand strong multi-day mountain stamina and comfort on long high-altitude days. Share your prior altitude experience so we can build smart rest days and valley bypass options.",
    includes: khumbuCosts,
    excludes: standardExtras,
    caveat:
      "Weather or snow can close any high pass—we confirm crossing direction, rest days, valley detours and Lukla buffer days in your written plan.",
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
    angle: "Walk in to EBC · shared helicopter return",
    variants: ["everest-base-camp", "everest-helicopter", "gokyo-lakes"],
    question:
      "Where does the shared helicopter collect us, and what is the alternative if it cannot fly?",
    landmark: "Gorak Shep",
    image: "khumbu",
    summary:
      "Trek up the classic Khumbu trail through Namche Bazaar, Tengboche and Dingboche to Everest Base Camp and Kala Patthar, then save several walking days with a planned shared helicopter flight back down to Lukla.",
    stages: [
      [
        "The walk up the Khumbu",
        "Follow the Dudh Koshi and Imja Khola through Phakding, Namche Bazaar and Tengboche, pausing at Dingboche before ascending towards Lobuche.",
      ],
      [
        "Base camp and Kala Patthar",
        "Reach Gorak Shep for the walk beside the Khumbu Glacier to Everest Base Camp, followed by an early morning climb up Kala Patthar.",
      ],
      [
        "Helicopter return to Lukla",
        "Descend towards Pheriche—the planned pick-up point for the shared helicopter back to Lukla—before connecting onwards to Kathmandu.",
      ],
    ],
    preparation:
      "Compare the tighter acclimatisation schedule against our 15-day classic Everest trek. We confirm room standards, what the shared helicopter covers, and our overland walking fallback if mountain weather grounds flights.",
    includes: [
      "Shared helicopter from Pheriche to Lukla",
      "Shared hotel room in Kathmandu with breakfast",
      "Trek meals and permits",
    ],
    excludes: standardExtras,
    caveat:
      "Helicopter operations in Khumbu depend on weather, payload limits and civil aviation rules—we confirm Kala Patthar timing, pickup point and onward Lukla–Kathmandu flight details in writing.",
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
    angle: "Combines Poon Hill sunrise & Sanctuary bowl",
    variants: ["annapurna-base-camp", "poon-hill", "tent-peak"],
    question:
      "Where do we stay after the Poon Hill sunrise walk, and do we sleep at both base camps?",
    landmark: "Ghorepani",
    image: "poon-hill",
    summary:
      "Experience the Annapurna massif from two angles: first from the ridge at Poon Hill (3,210 m) at sunrise, then deep inside the glacial amphitheatre of Annapurna Base Camp, finishing past the hot springs of Jhinu Danda.",
    stages: [
      [
        "Ghorepani and Poon Hill",
        "Climb the stone steps from Tikhedhunga to Ghorepani, wake early for sunrise on Poon Hill, then continue across forested ridges to Tadapani.",
      ],
      [
        "Into the Sanctuary",
        "Cross Chhomrong and follow the Modi Khola past Dovan to Machhapuchhre Base Camp before climbing into Annapurna Base Camp.",
      ],
      [
        "Bamboo and Jhinu Danda",
        "Retrace the lush river valley through Bamboo to the riverside natural hot springs at Jhinu Danda and the drive back to Pokhara.",
      ],
    ],
    preparation:
      "The early sunrise climb followed by the rolling forest march to Tadapani makes day four a full walking day. Tell us your arrival date in Kathmandu so we can confirm pre-trek hotel nights and Pokhara transfers.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "We confirm your Kathmandu arrival night and whether Kathmandu–Pokhara legs are by road or domestic flight in your written quote.",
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
    angle: "Restricted medieval valleys · Kang La & Thorong La",
    variants: ["abc-via-nar-phu-valley", "annapurna-circuit", "chulu-east"],
    question:
      "How much time do we spend in Phu and Nar before Kang La, and does this route also cross Thorong La?",
    landmark: "Kang La",
    image: "annapurna",
    summary:
      "Branch off the Annapurna Circuit at Koto into the restricted trans-Himalayan canyons of Phu and Nar—ancient Tibetan-influenced stone villages—before crossing both Kang La and Thorong La into Mustang.",
    stages: [
      [
        "Koto to Phu",
        "Leave the main Marsyangdi trail through steep canyon trails past Meta to Phu (~4,080 m), with an acclimatisation day to visit historic Tashi Lhakhang monastery.",
      ],
      [
        "Nar and Kang La",
        "Pause in the clustered stone village of Nar before crossing high, panoramic Kang La (~5,320 m) down to Ngawal and the main trail to Manang.",
      ],
      [
        "Thorong La to Jomsom",
        "Continue past Yak Kharka and Thorong Phedi over Thorong La (5,416 m) into Muktinath and down the Kali Gandaki to Jomsom.",
      ],
    ],
    preparation:
      "Requires both an ACAP permit and a Restricted Area Permit (RAP) with a licensed guide. Expect basic lodges or mixed camping in Nar and Phu and two demanding 5,300 m+ pass days.",
    includes: [
      "Camping equipment",
      "Teahouse stays and trek meals",
      "Guides, porters and permits",
    ],
    excludes: cityExtras,
    caveat:
      "We confirm exact lodge vs. camping nights in Nar and Phu, roadhead transfers, and which Pokhara–Jomsom flight legs are covered in your quote.",
  },
  {
    slug: "abc-via-nar-phu-valley",
    name: "Nar Phu Valley via Chame",
    source: "abc-via-nar-phu-valley-trek.html",
    region: "Annapurna",
    activity: "Trekking",
    days: 19,
    elevation: {
      kind: "Pass",
      feature: "Kang La",
      metres: 5320,
      approximate: true,
    },
    grade: "Moderate",
    angle: "Nar & Phu restricted loop returning via Chame",
    variants: ["nar-phu-valley", "annapurna-base-camp", "annapurna-circuit"],
    question:
      "Does this Nar Phu loop return directly through Chame, or can it be paired with an Annapurna Sanctuary extension?",
    landmark: "Nar Phedi",
    image: "canyon",
    summary:
      "A quieter restricted-area loop focused on the medieval villages of Phu and Nar—climbing from Koto via Khyang, pausing at Nar Phedi monastery, crossing Kang La towards Ngawal, and returning down the Marsyangdi through Chame.",
    stages: [
      [
        "Along the Marsyangdi",
        "Begin near Besisahar and climb the forested gorge through Chamje and Bagarchhap to the restricted-area checkpoint at Koto.",
      ],
      [
        "Phu and Nar Phedi",
        "Follow the narrow canyon via Khyang to Phu, then visit the cliffside monastery stop at Nar Phedi between Phu and Nar.",
      ],
      [
        "Kang La and return via Chame",
        "Cross Kang La towards Ngawal, then descend back through Chame and Tal to the roadhead at Besisahar rather than continuing over Thorong La.",
      ],
    ],
    preparation:
      "Requires a Nar Phu Restricted Area Permit and licensed guide. If walking into Annapurna Base Camp (Sanctuary) is your main goal, compare our dedicated Annapurna Base Camp routes—or ask us about linking both.",
    includes: annapurnaLodges,
    excludes: cityExtras,
    caveat:
      "This walking loop crosses Manang’s Kang La (~5,306–5,320 m, distinct from Dolpo’s Kang La) and returns via Chame without visiting Annapurna Base Camp. We send a verified stage map with pass heights and roadhead transfers before booking.",
  },
  {
    slug: "lower-mustang",
    name: "Lower Mustang",
    source: "lower-mustang-trek.html",
    region: "Mustang",
    activity: "Trekking",
    days: 12,
    elevation: {
      kind: "Temple stop",
      feature: "Muktinath",
      metres: 3800,
      approximate: true,
    },
    grade: "Moderate",
    angle: "Thakali orchards, Kagbeni & Muktinath · no RAP",
    variants: ["upper-mustang", "annapurna-circuit", "poon-hill"],
    question:
      "How much time is set aside for Muktinath, and which flights through Pokhara are in the quote?",
    landmark: "Muktinath",
    image: "canyon",
    summary:
      "Experience the dramatic trans-Himalayan landscapes of the lower Kali Gandaki without needing Upper Mustang’s restricted permit—linking whitewashed Thakali Marpha, medieval Kagbeni and the sacred shrines of Muktinath beneath Nilgiri and Dhaulagiri.",
    stages: [
      [
        "Marpha and Kagbeni",
        "Start from Jomsom with a visit to Marpha’s apple orchards and stone alleys, then follow the gravel valley north to Kagbeni’s red Sakya monastery at the meeting of the Kali Gandaki and Jhong Khola.",
      ],
      [
        "Jharkot and Muktinath",
        "Climb east past Jharkot to the poplar groves, temples and 108 water spouts of Muktinath—revered by both Hindus and Buddhists—with an unhurried day to explore before returning to Jomsom.",
      ],
    ],
    preparation:
      "Lower Mustang sits inside the Annapurna Conservation Area and is accessible even in shoulder or drier summer windows. Because motor roads run along the valley floor, ask us how we weave quieter village trails into your days.",
    includes: lowerMustangCosts,
    excludes: cityExtras,
    caveat:
      "Muktinath’s temple precinct sits near 3,760–3,800 m (with Ranipauwa village just below at ~3,710 m). We confirm your exact starting point (Jomsom fly-in vs. Nayapul overland), village footpaths off the motor road, and which Pokhara flights are covered in writing.",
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
    angle: "Sacred Tsum monasteries + full Manaslu Circuit",
    variants: ["manaslu-circuit", "nar-phu-valley", "annapurna-circuit"],
    question:
      "Does the longer Manaslu route include both Tsum Valley and the walk to Ganesh Himal Base Camp, and what should we budget for meals?",
    landmark: "Mu Gompa",
    image: "manaslu",
    summary:
      "Branch east beyond Philim into the hidden Tibetan-Buddhist Tsum Valley—where Tsumba communities uphold a centuries-old non-violence vow—before rejoining the full Manaslu Circuit across Larkya La.",
    stages: [
      [
        "Into the Tsum Valley",
        "Leave the lower Budhi Gandaki rice terraces behind and climb past terraced barley, buckwheat and millet fields towards Chumling, continuing through Nile to high-valley Mu Gompa.",
      ],
      [
        "Rachen Gompa and Ganesh Himal",
        "Visit Rachen Gompa and hilltop Gumba Lungdang, with an optional day walk towards Ganesh Himal Base Camp before exiting back through Lokpa.",
      ],
      [
        "Rejoining Manaslu and Larkya La",
        "Follow the main Nubri trail through Lho and Samagaon beneath Manaslu’s northeast face, then cross Larkya La down towards Bimthang.",
      ],
    ],
    preparation:
      "This extended route requires both Manaslu and Tsum Valley Restricted Area Permits plus MCAP and ACAP. Compare meal inclusions and guide/porter structure against our 17-day Manaslu Circuit so you know total trip cost upfront.",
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
      "Allow for a possible 22nd day depending on roadheads and side walks—we confirm your exact return date, dedicated Kathmandu guiding team, and whether you want trek meals bundled into your quote.",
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
    angle: "Remote Barun Valley · lodges or camping",
    variants: ["makalu-sherpani-col", "makalu", "kanchenjunga-circuit"],
    question:
      "Where would we camp in the Barun Valley, and does the quote cover both flights through Tumlingtar?",
    landmark: "Barun Glacier",
    image: "valley",
    summary:
      "Journey through Makalu Barun National Park—the world’s only protected area rising over 8,000 vertical metres—from Rai and Limbu foothills and Sherpa Tashigaon across misty ridges into the wild Barun Valley directly beneath Makalu’s south and west faces.",
    stages: [
      [
        "Num, Tashigaon and Khongma",
        "Climb from the Arun slopes through Seduwa to Tashigaon—the last permanent village—then pause at Khongma before crossing the Shipton La and Keke La ridges towards Dobato.",
      ],
      [
        "The upper Barun Valley",
        "Follow the glaciated Barun Valley past waterfalls and seasonal pastures at Yangri Kharka and Langmale Kharka onto the moraine of Makalu Base Camp.",
      ],
      [
        "Return through the Barun",
        "Spend an exploration day below Makalu before retracing the ridge passes and forests back to Num and the transfer to Tumlingtar.",
      ],
    ],
    preparation:
      "Remote trails and basic seasonal lodges mean tented nights and a full kitchen team remain part of many departures. If you want to continue west over glaciated cols into Khumbu, compare our 26-day Sherpani Col traverse.",
    includes: [
      "Kathmandu to Tumlingtar flight",
      "Shared tents and mattresses",
      "Meals, cook and trekking team",
    ],
    excludes: standardExtras,
    caveat:
      "We confirm both outward and return Tumlingtar flights, the mix of tents versus basic teahouses, and the exact upper exploration turnaround above base camp in writing.",
  },
  {
    slug: "makalu-sherpani-col",
    name: "Makalu and Sherpani Col",
    source: "makalu-sherpani-col-trek.html",
    region: "Makalu",
    activity: "Trekking",
    days: 26,
    elevation: {
      kind: "Pass",
      feature: "West Col",
      metres: 6135,
      approximate: true,
    },
    grade: "Difficult",
    angle: "Technical glacier traverse · Makalu to Khumbu",
    variants: ["makalu-base-camp", "three-passes", "baruntse"],
    question:
      "What experience and equipment would you want to review before the crossing from Makalu into the Khumbu?",
    landmark: "Sherpani Col",
    image: "ridge",
    summary:
      "One of Nepal’s great expedition-grade traverses—linking Makalu Barun National Park across three glaciated high cols (Sherpani Col, West Col and Amphu Laptsa) through the uninhabited Hongu Valley into Sagarmatha National Park.",
    stages: [
      [
        "Tumlingtar to Makalu Base Camp",
        "Travel through Khandbari, Num and Tashigaon across the Khongma ridge passes into the upper Barun Valley beneath Makalu.",
      ],
      [
        "Sherpani Col, West Col and Amphu Laptsa",
        "Move onto high glaciated terrain requiring fixed lines, crampons and expedition camps across Sherpani Col and West Col into the Hongu basin, then over Amphu Laptsa down to Chhukung.",
      ],
      [
        "Out through the Khumbu",
        "Rejoin Sherpa villages at Tengboche and Namche Bazaar, finishing with the mountain flight out of Lukla.",
      ],
    ],
    preparation:
      "Despite sitting in the Trekking category, this is a serious high-altitude mountaineering traverse requiring crampons, harness, fixed-line competence and cold-camp endurance. Send your prior high-pass and snow experience so our guides can assess readiness.",
    includes: [
      "Flights into Tumlingtar and out of Lukla",
      "Campsite reservations and meals",
      "Guides, cook and porters",
    ],
    excludes: cityExtras,
    caveat:
      "West Col (~6,135–6,143 m) and neighbouring Sherpani Col (~6,110–6,146 m; historical East Col ~6,180 m) are twin glaciated crossings above the Barun–Hongu plateau, followed by steeper Amphu Laptsa (~5,845 m). Exact crossing points, fixed-line rope support and full mountaineering gear lists are confirmed in writing.",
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
    angle: "Full tented glacier circuit · French & Dhampus passes",
    variants: ["dhaulagiri", "dolpo", "makalu-base-camp"],
    question:
      "How many nights are spent in tents between Italian Base Camp and Marpha, and what experience do you expect for the crossings?",
    landmark: "Hidden Valley",
    image: "alpine",
    summary:
      "A true expedition-style camping circuit around Dhaulagiri I (8,167 m)—climbing from Magar villages along the Myagdi Khola onto the Chonbardan Glacier, crossing French Pass into barren Hidden Valley, and exiting over Dhampus Pass to Marpha.",
    stages: [
      [
        "Darbang to Muri",
        "Start west of Pokhara in Myagdi district, linking Magar villages through Dharapani (Myagdi) and Muri before climbing forested river cliffs towards Dobang.",
      ],
      [
        "Chonbardan Glacier and Base Camp",
        "Acclimatise at Italian Base Camp beneath Dhaulagiri’s soaring west wall, then move onto glacier moraine past Japanese Base Camp to Dhaulagiri Base Camp.",
      ],
      [
        "French Pass, Hidden Valley and Dhampus Pass",
        "Cross French Pass (~5,360 m) into the stark, high-alpine bowl of Hidden Valley, then cross Dhampus Pass (Thapa Pass, ~5,244 m) to descend past Yak Kharka above Marpha into the Kali Gandaki.",
      ],
    ],
    preparation:
      "There are no permanent lodges between Dobang and the descent to Marpha, with several consecutive tent nights above 4,700 m. Share your prior high-altitude and snow-travel background so we can detail group gear, personal kit and pass support.",
    includes: [
      "Shared tents and mattresses",
      "Cook and camp support",
      "Permits, guides and porters",
    ],
    excludes: standardExtras,
    caveat:
      "We provide a full camp-by-camp elevation profile for both French Pass and Dhampus Pass, plus confirmed road or air transfers from Mustang back to Pokhara.",
  },
  {
    slug: "langtang-gosaikunda-helambu",
    name: "Langtang, Gosaikunda and Helambu",
    source: "langtang-gosaikunda-helambu-trek.html",
    region: "Langtang",
    activity: "Trekking",
    days: 16,
    elevation: { kind: "Pass", feature: "Lauribina La", metres: 4610 },
    grade: "Moderate",
    angle: "No flights · Langtang, sacred lakes & Helambu",
    variants: ["langtang-valley", "manaslu-circuit", "naya-kanga"],
    question:
      "Which high walks are planned from Kyanjin before we turn towards the lakes and cross into Helambu?",
    landmark: "Gosaikunda",
    image: "walking",
    summary:
      "Link three distinct Himalayan landscapes directly north of Kathmandu without a domestic flight: the glacial Tamang valley of Langtang, the sacred Ramsar-listed alpine lakes of Gosaikunda, and the ridge-top Hyolmo Buddhist villages of Helambu.",
    stages: [
      [
        "Langtang Valley and Kyanjin",
        "Climb from Syabrubesi through Mundu to Kyanjin Gompa with side-walk options beneath Langtang Lirung before descending to Lama Hotel.",
      ],
      [
        "Thulo Syabru to Gosaikunda",
        "Leave the river gorge for Thulo Syabru and Sing Gompa, ascending open ridges to the sacred Hindu and Buddhist lakes of Gosaikunda (~4,380 m).",
      ],
      [
        "Lauribina La into Helambu",
        "Cross Lauribina La (4,610 m) down to Ghopte, then traverse Hyolmo monastery villages Tarkeghyang and Shermathang towards Melamchi Bazaar for the road back to Kathmandu.",
      ],
    ],
    preparation:
      "Compare these six extra walking days against the 10-day Langtang Valley trek. Because optional viewpoints above Kyanjin (Kyanjin Ri or Tserko Ri) reach higher than Lauribina La, we confirm which side walks fit your pace.",
    includes: langtangCosts,
    excludes: standardExtras,
    caveat:
      "Lauribina La (4,610 m) is the mandatory pass crossing between Gosaikunda and Helambu; optional acclimatisation walks above Kyanjin Gompa reach higher—Kyanjin Ri (~4,773 m) or Tserko Ri (~4,985 m)—if included. We confirm your chosen side walks, lodges and Melamchi exit transfer in writing.",
  },
  {
    slug: "dolpo",
    name: "Dolpo",
    source: "dolpo-trek.html",
    region: "Dolpo",
    activity: "Trekking",
    days: 24,
    elevation: { kind: "Pass", feature: "Kang La (Ngadra La)", metres: 5350 },
    grade: "Difficult",
    angle: "Trans-Himalayan camping · Phoksundo & Shey Gompa",
    variants: ["upper-mustang", "dhaulagiri-circuit", "kanchenjunga-circuit"],
    question:
      "Where are the camping nights between Phoksundo and Dho Tarap, and which permits are included?",
    landmark: "Phoksundo Lake",
    image: "plateau",
    summary:
      "Traverse Shey Phoksundo National Park—Nepal’s largest and only trans-Himalayan park—from the vivid Ramsar waters of Phoksundo Lake over Dolpo’s Kang La (Ngadra La) to Shey Gompa, Bon villages and the high Tarap Valley.",
    stages: [
      [
        "Juphal to Phoksundo Lake",
        "Fly via Nepalgunj to Juphal and trek from Dunai past Ankhe and Renje (Renja) to turquoise Phoksundo Lake—Nepal’s deepest lake—pausing by Ringmo village before following the Phoksundo Khola.",
      ],
      [
        "Kang La (Ngadra La), Shey Gompa and Saldang",
        "Cross Dolpo’s Kang La (also called Ngadra La, 5,350 m—distinct from Nar Phu’s pass) to Shey Gompa beneath Crystal Mountain, then continue across barren ridges to the Dolpo-pa villages around Saldang.",
      ],
      [
        "Jeng La to Dho Tarap",
        "Cross Jeng La (~5,110 m) with distant views of the Dhaulagiri massif, descending through Tokyu and Dho Tarap along the river gorge back towards Dunai.",
      ],
    ],
    preparation:
      "Upper Dolpo requires Lower and Upper Restricted Area Permits, a national park permit and expedition-style camping support across most upper stages. Build buffer days around weather-sensitive Nepalgunj–Juphal flights.",
    includes: [
      "Domestic flights via Nepalgunj",
      "Special permits and park fees",
      "Trek meals, teahouses and camp equipment",
    ],
    excludes: standardExtras,
    caveat:
      "We confirm your exact acclimatisation rhythm before Kang La (Ngadra La), campsites around Jeng La, and how flight-delay buffer nights are handled.",
  },
  {
    slug: "kanchenjunga-circuit",
    name: "Kanchenjunga Circuit",
    source: "kanchenjunga-circuit-trek.html",
    region: "Kanchenjunga",
    activity: "Trekking",
    days: 23,
    elevation: {
      kind: "Base camp",
      feature: "Pangpema North Base Camp",
      metres: 5143,
      approximate: true,
    },
    grade: "Difficult",
    angle: "Far-eastern RAP circuit · North & South faces",
    variants: ["kanchenjunga", "makalu-base-camp", "dolpo"],
    question:
      "How are the visits to the north and south base camps split, and where do we sleep between them?",
    landmark: "Ghunsa",
    image: "walking",
    summary:
      "Explore both sides of the world’s third-highest mountain inside the community-managed Kanchenjunga Conservation Area—walking from Limbu and Rai valleys to Sherpa Ghunsa, the northern Kanchenjunga Glacier, and over Sele Le to the southern Yalung face.",
    stages: [
      [
        "Ilam, Taplejung and Ghunsa",
        "Fly to Bhadrapur and drive through Ilam’s tea hills to Taplejung, then trek through Chirwa, Lelep and Gyabla into the Tibetan-Buddhist village of Ghunsa.",
      ],
      [
        "Kambachen, Lhonak and the northern glacier",
        "Acclimatise at Kambachen beneath the dramatic north wall of Jannu (Kumbhakarna), then follow the glacier through Lhonak towards Pangpema North Base Camp before returning to Ghunsa.",
      ],
      [
        "Sele Le and the southern Yalung side",
        "Cross the Sele Le pass complex towards Cheram and Ramche for viewpoints of Kanchenjunga’s south wall (Oktang), then descend through Torongding.",
      ],
    ],
    preparation:
      "Requires both a Kanchenjunga Conservation Area Permit and a Restricted Area Permit with a licensed guide. Expect long road transfers via Ilam and rustic seasonal teahouses supplemented by camps where needed.",
    includes: [
      "Return Bhadrapur flights",
      "Special permits and park fees",
      "Guides, porters and trek meals",
    ],
    excludes: standardExtras,
    caveat:
      "Pangpema North Base Camp (~5,143 m, visited from Lhonak ~4,780 m) is the circuit’s highest point, ahead of the Sele Le / Sinelapche pass complex (~4,480–4,660 m) and the southern Oktang viewpoint (~4,730 m above Ramche ~4,580 m). We confirm exact turnarounds, lodge vs. tent nights and Kathmandu hotel nights in writing.",
  },
];
