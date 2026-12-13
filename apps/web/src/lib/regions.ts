import type { RegionId } from "./canonical-ids.ts";

export interface RegionalNote {
  id: RegionId;
  name: string;
  image: string;
  headline: string;
  intro: string;
  choice: string;
  question: string;
}

export const regionalNotes: RegionalNote[] = [
  {
    id: "everest",
    name: "Everest",
    image: "gokyo",
    headline: "Two valleys above Namche",
    intro:
      "Inside UNESCO-listed Sagarmatha National Park, the trails divide above Sherpa market town Namche Bazaar. The eastern fork climbs past Tengboche monastery along the Imja Khola towards Everest Base Camp; the western fork follows the Dudh Koshi to the turquoise Ramsar-protected lakes of Gokyo.",
    choice:
      "Choose the classic base camp trail for Tengboche monastery, Khumbu Glacier and the wide Everest panorama from Kala Patthar. Allow extra days for Gokyo’s glacial lakes and Cho La, or link all three valleys over Kongma La, Cho La and Renjo La. If you’re stepping up to a 6,000 m peak—including Mera Peak or Baruntse in neighbouring Makalu Barun National Park—start by sharing your snow and glacier experience, and allow buffer days for weather-sensitive Lukla flights (often routed through Manthali/Ramechhap in peak seasons).",
    question:
      "How much time would the Gokyo detour add, and where would we sleep on either side of Cho La?",
  },
  {
    id: "annapurna",
    name: "Annapurna",
    image: "poon-hill",
    headline: "A ridge, a sanctuary or a circuit",
    intro:
      "Spanning Nepal’s largest protected area, the Annapurna Conservation Area moves from terraced Gurung and Magar foothills into high glacial basins and arid trans-Himalayan valleys. From Ghorepani’s ridge you look across at Dhaulagiri and the Annapurnas; in the sanctuary you walk inside the amphitheatre itself; on the circuit you cross Thorong La into Mustang.",
    choice:
      "Poon Hill suits a shorter 10-day foothill journey with classic stone villages and spring rhododendrons. Annapurna Base Camp follows the Modi Khola straight into the glacial bowl beneath Annapurna I. The full circuit crosses Thorong La (5,416 m), while the restricted-permit side valleys of Nar and Phu explore remote Tibetan-influenced stone villages before rejoining Manang. Because roads now reach parts of both the Marsyangdi and Kali Gandaki valleys, ask us which stages follow off-road trails.",
    question:
      "Could we include a night in Ghandruk, and which days involve the longest flights of stone steps?",
  },
  {
    id: "langtang",
    name: "Langtang",
    image: "langtang",
    headline: "A river walk into open pasture",
    intro:
      "Directly north of Kathmandu inside Langtang National Park—Nepal’s first Himalayan national park—the trail follows the Langtang Khola from forested gorges into Tamang villages, stone-walled yak pastures and the glacial walls of Langtang Lirung above Kyanjin Gompa.",
    choice:
      "Because the trailhead at Syabrubesi is reached by road from Kathmandu with no domestic flights, Langtang is well suited to tighter schedules and avoids mountain-flight delays. On the 10-day trek you retrace the river valley with time to linger at Kyanjin’s historic yak-cheese dairy and viewpoints. For a longer loop without retracing your steps, continue south past the sacred Ramsar-listed alpine lakes of Gosaikunda and across Lauribina La into the Hyolmo villages of Helambu.",
    question:
      "Can we spend an extra morning in Kyanjin, and how would that change our return to Kathmandu?",
  },
  {
    id: "manaslu",
    name: "Manaslu",
    image: "manaslu",
    headline: "From river gorge to high pass",
    intro:
      "Following the deep Budhi Gandaki gorge through the Manaslu Conservation Area, the trail climbs from Gurung foothills and suspension bridges into the Tibetan-influenced Nubri villages of Lho, Samagaon and Samdo before swinging west across Larkya La into the Marsyangdi valley.",
    choice:
      "Manaslu offers a quieter, less road-affected high-pass circuit than the lower Annapurna Circuit, requiring a Restricted Area Permit and licensed guide arranged through a registered Kathmandu agency. The longer 21-day route branches east beyond Philim into the sacred Tsum Valley—home to Tsumba monasteries and a living non-violence tradition—before rejoining the main circuit for Larkya La.",
    question:
      "Which villages would we stay in before Larkya La, and where does the walking end for our dates?",
  },
  {
    id: "mustang",
    name: "Mustang",
    image: "mustang",
    headline: "Beyond the orchards of Jomsom",
    intro:
      "Sheltered in the trans-Himalayan rain shadow of both the Annapurna and Dhaulagiri ranges, the upper Kali Gandaki turns from Thakali apple orchards at Marpha and Jomsom into wind-cut ochre cliffs, ancient sky caves and irrigated oasis villages.",
    choice:
      "In Lower Mustang, turn east from Kagbeni up the Jhong Khola to the Hindu and Buddhist pilgrimage shrines of Muktinath—requiring only a standard conservation permit. Upper Mustang continues north under a Restricted Area Permit into Loba Tibetan-Buddhist territory and the medieval walled town of Lo Manthang (a UNESCO World Heritage Tentative Site). Because dry skies make Mustang viable even during summer monsoon and a motor road now runs up the valley, ask us how we route walking days along quieter off-road trails.",
    question:
      "Can we plan more time on foot off the main road, and how do you arrange permits for Lo Manthang?",
  },
  {
    id: "makalu",
    name: "Makalu",
    image: "valley",
    headline: "The long approach up the Barun",
    intro:
      "Makalu Barun National Park spans an extraordinary vertical sweep—over 8,000 metres from the subtropical Arun River forests of Rai and Limbu foothills through Sherpa Tashigaon and misty ridge passes into the glacial Barun Valley beneath Makalu.",
    choice:
      "Accessed via Tumlingtar flights and hill roads through Khandbari and Num, the Barun Valley rewards trekkers prepared for remote trails and basic seasonal lodges or tented camps. The 22-day base camp trek returns through the Barun, while the 26-day Sherpani Col traverse continues across glaciated 6,000 m cols into the Khumbu and requires full technical camping support. For a summit attempt on Makalu itself, choose the 51-day expedition.",
    question:
      "How do the equipment, camping and experience requirements differ between Makalu Base Camp and Sherpani Col?",
  },
  {
    id: "dolpo",
    name: "Dolpo",
    image: "plateau",
    headline: "A lake among bare hills",
    intro:
      "Inside Shey Phoksundo National Park—Nepal’s largest and only trans-Himalayan national park—the deep turquoise Ramsar-listed waters of Phoksundo Lake (Nepal’s deepest lake) sit beneath pale limestone cliffs, opening onto Dolpo-pa villages and one of the last living strongholds of pre-Buddhist Bon heritage.",
    choice:
      "Reaching Dolpo involves two weather-sensitive domestic flights via Nepalgunj and Juphal, plus both Lower and Upper Dolpo Restricted Area Permits arranged through Kathmandu. Beyond Phoksundo, the 24-day circuit crosses Dolpo’s Kang La (Ngadra La) to Shey Gompa and Saldang, then Jeng La into Dho Tarap—requiring expedition-style camping support and careful buffer planning.",
    question:
      "Which parts of Dolpo would our permits cover, where do we camp, and how many buffer days should we allow for flights?",
  },
  {
    id: "kanchenjunga",
    name: "Kanchenjunga",
    image: "valley",
    headline: "Two faces of the eastern range",
    intro:
      "In Nepal’s far-eastern Taplejung district, the community-managed Kanchenjunga Conservation Area climbs from Limbu and Rai river valleys into Tibetan-Buddhist Sherpa and Walungpa settlements like Ghunsa beneath the dramatic north wall of Jannu (Kumbhakarna).",
    choice:
      "Approached via Bhadrapur flights and scenic drives through Ilam’s tea hills, the 23-day circuit explores both sides of the world’s third-highest mountain: north from Ghunsa through Kambachen and Lhonak towards Pangpema, then over the Sele Le passes to Cheram and the southern Yalung Glacier views. Both the trek and the 48-day expedition require Restricted Area Permits and careful advance logistics.",
    question:
      "Does the proposed circuit visit both the north and south viewpoints of Kanchenjunga, and where are the longest walking days?",
  },
  {
    id: "dhaulagiri",
    name: "Dhaulagiri",
    image: "ridge",
    headline: "A circuit through Hidden Valley",
    intro:
      "West of the Kali Gandaki Gorge, the Dhaulagiri trails climb out of Magar farming villages in the Myagdi Khola valley onto the raw Chonbardan Glacier beneath Dhaulagiri I—Nepal’s highest peak lying wholly inside the country—before crossing French Pass into barren Hidden Valley.",
    choice:
      "Unlike teahouse corridors, the Dhaulagiri Circuit is a full high-altitude camping trek crossing two 5,000 m passes—French Pass (~5,360 m) and Dhampus Pass (~5,244 m)—before descending into the Thakali apple-orchard town of Marpha. Compare the 19-day circuit with the 41-day summit expedition, which enters from the Marpha side over Dhampus and French passes.",
    question:
      "What camping arrangements and prior glacier or high-pass experience do you recommend for the Dhaulagiri Circuit?",
  },
  {
    id: "pakistan",
    name: "Pakistan",
    image: "alpine",
    headline: "From the Baltoro to Nanga Parbat",
    intro:
      "Gilgit-Baltistan spans two distinct mountain worlds: the vast Karakoram glaciers of Central Karakoram National Park—where the 63-kilometre Baltoro Glacier leads through Balti country to Concordia beneath K2, Broad Peak and the Gasherbrums—and Nanga Parbat anchoring the western Himalaya across the Indus Gorge.",
    choice:
      "These 8,000 m listings are bespoke high-altitude expedition enquiries coordinated through DTS-licensed Pakistani ground partners. Under Gilgit-Baltistan’s updated individual per-climber royalty structure, expeditions also require a Pakistan Mountaineering and Trekking visa, a mandatory government Liaison Officer, Central Karakoram National Park waste fees, and schedule buffers for weather-sensitive Skardu flights versus the two-day Karakoram Highway drive. Start with your target peak and prior 7,000–8,000 m history so we can confirm current season fees, ground partners and support above base camp.",
    question:
      "Which local partner and lead team handle the expedition in Pakistan, and what support is included above base camp?",
  },
  {
    id: "tibet",
    name: "Tibet",
    image: "plateau",
    headline: "Expeditions from the Tibetan plateau",
    intro:
      "Across the Himalayan crest in the Tibet Autonomous Region of China, the northern approaches to Cho Oyu and Shishapangma cross the high arid plateau above 4,000 metres—either via cultural acclimatisation in Lhasa and Shigatse or overland from Nepal through the Rasuwagadhi–Kerung (Gyirong) border.",
    choice:
      "Tibet climbing permits (CTMA), Tibet Travel Permits, Aliens’ Travel Permits and overland border crossings (Gyirong/Kerung or Zhangmu/Kodari) open, close and shift by administrative and weather decision—and foreign permits for Cho Oyu and Shishapangma have seen strict recent seasonal closures. Entering from Nepal also requires a China Group Visa processed in Kathmandu (which requires physical passports, in-person biometrics, several working days and group-size compliance, and cancels any existing Chinese visa). Treat these listings as bespoke seasonal enquiries: write early with your climbing resume so we can verify current access and local reception before you book flights.",
    question:
      "Which Tibetan peaks are open for permit applications in our target season, and how is the border and base-camp access arranged?",
  },
  {
    id: "china",
    name: "China",
    image: "plateau",
    headline: "The Pamir peaks of Xinjiang",
    intro:
      "In far-western Xinjiang, China, the glaciated dome of Muztagh Ata rises above Karakul Lake and Kyrgyz pastoral grasslands in the Eastern Pamirs—distinct in geography, culture and logistics from the Tibetan plateau.",
    choice:
      "Our Muztagh Ata itinerary starts overland in Bishkek, Kyrgyzstan, crosses Torugart Pass into Kashgar, and follows the Karakoram Highway to Subashi. Foreign climbs require official Xinjiang Mountaineering Association (XMA/CMA) approval applied for at least two to three months ahead, an individual Chinese visa, a Kashgar border-area pass for the Pamir highway checkpoints, and pre-arranged licensed vehicle handovers on both sides of Torugart Pass. Enquire early so we can confirm current seasonal access, local operators on each side of the border, and high-camp support.",
    question:
      "How are the Kyrgyzstan-to-Kashgar border handover, local operators and high-camp logistics arranged for Muztagh Ata?",
  },
];

export {
  activities,
  durations,
  isAbroad,
  locationName,
  regionAnchor,
  regionPath,
  regions,
} from "./region-constants.ts";
