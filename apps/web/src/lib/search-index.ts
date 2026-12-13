import { regionPath, regionalNotes } from "./regions.ts";
import { photoPath, tripPath } from "./trip-paths.ts";
import { trips } from "./trips.ts";

export interface SearchEntry {
  href: string;
  name: string;
  note: string;
  image: string;
  aliases: string[];
}

export interface SearchGroup {
  title: string;
  items: SearchEntry[];
}

const ebcSlugs = new Set([
  "everest-base-camp",
  "vip-everest-base-camp",
  "gokyo-lakes",
  "three-passes",
  "island-peak-kongma-la",
  "lobuche-east-gokyo",
]);

const abcSlugs = new Set([
  "annapurna-base-camp",
  "annapurna-base-camp-via-poon-hill",
]);

export const searchGroups: SearchGroup[] = [
  {
    title: "Trips",
    items: trips.map((trip) => ({
      name: trip.name,
      href: tripPath(trip),
      note: `${trip.region} · ${trip.days}${trip.days === 1 ? " day" : " days"}`,
      image: photoPath(trip.image),
      aliases: [
        trip.region,
        trip.activity,
        trip.landmark,
        trip.elevation.feature,
        trip.angle ?? "",
        trip.slug === "abc-via-nar-phu-valley"
          ? ""
          : trip.source.replaceAll("-", " "),
        ...(ebcSlugs.has(trip.slug) ? ["EBC", "Everest Base Camp"] : []),
        ...(abcSlugs.has(trip.slug) ? ["ABC", "Annapurna Base Camp"] : []),
      ].filter(Boolean),
    })),
  },
  {
    title: "Regions",
    items: regionalNotes.map((note) => ({
      name: note.name,
      href: regionPath(note.name),
      note: note.headline,
      image: photoPath(note.image),
      aliases: [
        note.headline,
        ...(note.name === "China" ? ["Xinjiang", "Pamirs", "Kashgar"] : []),
        ...(note.name === "Tibet" ? ["Lhasa", "CTMA", "Kerung"] : []),
        ...(note.name === "Pakistan" ? ["Karakoram", "Baltoro", "Skardu"] : []),
      ],
    })),
  },
  {
    title: "Travel and team",
    items: [
      {
        name: "Travel guide",
        href: "/pages/travel-guide",
        note: "Seasons, Lukla flights, grades and quotes",
        image: photoPath("map"),
        aliases: [
          "Planning and preparation",
          "Lukla",
          "Ramechhap",
          "Manthali",
          "acclimatisation",
          "acclimatization",
          "grades",
          "seasons",
          "permits",
          "porter",
        ],
      },
      {
        name: "About Frontier Treks",
        href: "/pages/about",
        note: "Our Kathmandu office and approach",
        image: photoPath("boudha"),
        aliases: ["Our story in Kathmandu", "Boudha", "Business As Mission"],
      },
      {
        name: "Our team",
        href: "/discover/team",
        note: "Meet the guides in Kathmandu",
        image: photoPath("trek-trail-group"),
        aliases: [
          "Meet the guides",
          "Phurpu",
          "Phurpu AB",
          "Jenjen",
          "Jenjen Lama",
          "Dawa",
          "Dawa Phinjo Bhote",
        ],
      },
      {
        name: "Credentials & licences",
        href: "/credentials",
        note: "Company registration, licences, affiliations and guide records",
        image: photoPath("guide-lead"),
        aliases: [
          "registration",
          "licence",
          "license",
          "OCR",
          "DoT",
          "TAAN",
          "NMA",
          "KEEP",
          "HRA",
          "IFMGA",
          "NNMGA",
          "PAN",
          "VAT",
          "legal documents",
          "verification",
        ],
      },
      {
        name: "Pricing, booking & safety policies",
        href: "/policies",
        note: "USD bands, deposits, cancellations, insurance and evacuation",
        image: photoPath("trek-briefing"),
        aliases: [
          "pricing",
          "cost",
          "USD",
          "deposit",
          "payment",
          "cancellation",
          "refund",
          "postponement",
          "transfer",
          "insurance",
          "evacuation",
          "helicopter rescue",
          "Lukla delay",
          "force majeure",
          "response time",
          "terms",
        ],
      },
      {
        name: "Community work",
        href: "/discover/community",
        note: "Business As Mission & Reaching Himalayas Center",
        image: photoPath("valley"),
        aliases: [
          "Faith and local projects",
          "RHC",
          "Reaching Himalayas Center",
          "Business As Mission",
          "Bhotkhola",
          "Linggam",
          "fellowship",
          "church",
        ],
      },
      {
        name: "Partnerships",
        href: "/discover/partnerships",
        note: "For agencies, walking clubs and groups",
        image: photoPath("trek-briefing"),
        aliases: [
          "For agencies and groups",
          "club",
          "DMC",
          "fellowship",
          "church",
        ],
      },
      {
        name: "Beyond Nepal",
        href: "/discover/beyond-nepal",
        note: "India, Tibet, Bhutan, Pakistan and Xinjiang enquiries",
        image: photoPath("plateau"),
        aliases: [
          "India",
          "Tibet",
          "Bhutan",
          "Pakistan",
          "Xinjiang",
          "outbound",
        ],
      },
      {
        name: "Homestays and tours",
        href: "/discover/planning-notes",
        note: "Custom trips, Mardi Himal, Bhotkhola & safaris",
        image: photoPath("mustang"),
        aliases: [
          "Build a custom trip",
          "Mardi Himal",
          "Bhotkhola",
          "safari",
          "wildlife",
          "homestay",
          "Kathmandu Valley",
          "day hike",
        ],
      },
    ],
  },
];
