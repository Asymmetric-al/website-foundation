import {
  getLocalizedRegions,
  getLocalizedSearchOverlay,
  getLocalizedTrips,
} from "../i18n/catalog.ts";
import { formatWholeNumber, getPluralCategory } from "../i18n/format.ts";
import type { SiteLocale } from "../i18n/locales.ts";
import { englishActivityLabels, englishRegionLabels } from "./canonical-ids.ts";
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

interface DayMessageSlice {
  Common: {
    dayCount: string;
  };
}

const dayMessageLoaders: Record<
  SiteLocale,
  () => Promise<{ default: DayMessageSlice }>
> = {
  en: async () =>
    await import("../../messages/en.json", { with: { type: "json" } }),
  zh: async () =>
    await import("../../messages/zh.json", { with: { type: "json" } }),
  de: async () =>
    await import("../../messages/de.json", { with: { type: "json" } }),
  fr: async () =>
    await import("../../messages/fr.json", { with: { type: "json" } }),
  es: async () =>
    await import("../../messages/es.json", { with: { type: "json" } }),
  da: async () =>
    await import("../../messages/da.json", { with: { type: "json" } }),
  sv: async () =>
    await import("../../messages/sv.json", { with: { type: "json" } }),
  fi: async () =>
    await import("../../messages/fi.json", { with: { type: "json" } }),
  pt: async () =>
    await import("../../messages/pt.json", { with: { type: "json" } }),
  ru: async () =>
    await import("../../messages/ru.json", { with: { type: "json" } }),
  ar: async () =>
    await import("../../messages/ar.json", { with: { type: "json" } }),
};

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

export const tripExtraAliases = new Map<string, string[]>([
  ["island-peak", ["Imja Tse"]],
  ["tent-peak", ["Tharpu Chuli"]],
  ["gokyo-lakes", ["Everest Base Camp", "Cho La"]],
  ["three-passes", ["Everest Base Camp", "Kongma La", "Cho La", "Renjo La"]],
  ["abc-via-nar-phu-valley", ["Nar Phu", "Chame", "Kang La"]],
  ["manaslu-circuit", ["Larkya La"]],
  ["annapurna-circuit", ["Thorong La"]],
  ["k2", ["Karakoram", "Baltoro"]],
  ["muztagh-ata", ["Xinjiang", "China"]],
]);

const editorialImages = new Map<string, string>([
  ["/pages/travel-guide", photoPath("map")],
  ["/pages/about", photoPath("boudha")],
  ["/discover/team", photoPath("trek-trail-group")],
  ["/credentials", photoPath("guide-lead")],
  ["/policies", photoPath("trek-briefing")],
  ["/discover/community", photoPath("valley")],
  ["/discover/partnerships", photoPath("trek-briefing")],
  ["/discover/beyond-nepal", photoPath("plateau")],
  ["/discover/planning-notes", photoPath("mustang")],
]);

const uniqueStrings = (values: readonly string[]): string[] => {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const value of values) {
    const trimmed = value.trim();

    if (trimmed !== "" && !seen.has(trimmed)) {
      seen.add(trimmed);
      result.push(trimmed);
    }
  }

  return result;
};

const formatIcuPlural = (
  template: string,
  count: number,
  locale: SiteLocale
): string => {
  const category = getPluralCategory(count, locale);
  const formattedCount = formatWholeNumber(count, locale);
  const exactRegex = new RegExp(`=${count}\\s*\\{(?<text>[^}]*)\\}`, "u");

  const categoryRegex = new RegExp(
    `\\b${category}\\s*\\{(?<text>[^}]*)\\}`,
    "u"
  );

  const otherRegex = /\bother\s*\{(?<text>[^}]*)\}/u;

  const branch =
    exactRegex.exec(template)?.groups?.text ??
    categoryRegex.exec(template)?.groups?.text ??
    otherRegex.exec(template)?.groups?.text ??
    `${formattedCount} d`;

  return branch.replaceAll("#", formattedCount);
};

export const searchGroups: SearchGroup[] = [
  {
    title: "Trips",
    items: trips.map((trip) => ({
      name: trip.name,
      href: tripPath(trip),
      note: `${trip.region} · ${trip.days}${trip.days === 1 ? " day" : " days"}`,
      image: photoPath(trip.image),
      aliases: uniqueStrings([
        trip.region,
        trip.activity,
        trip.landmark,
        trip.elevation.feature,
        trip.angle ?? "",
        trip.slug === "abc-via-nar-phu-valley"
          ? ""
          : trip.source.replaceAll("-", " "),
        ...(tripExtraAliases.get(trip.slug) ?? []),
        ...(ebcSlugs.has(trip.slug) ? ["EBC", "Everest Base Camp"] : []),
        ...(abcSlugs.has(trip.slug) ? ["ABC", "Annapurna Base Camp"] : []),
      ]),
    })),
  },
  {
    title: "Regions",
    items: regionalNotes.map((note) => ({
      name: note.name,
      href: regionPath(note.id),
      note: note.headline,
      image: photoPath(note.image),
      aliases: [
        note.headline,
        ...(note.id === "china" ? ["Xinjiang", "Pamirs", "Kashgar"] : []),
        ...(note.id === "tibet" ? ["Lhasa", "CTMA", "Kerung"] : []),
        ...(note.id === "pakistan" ? ["Karakoram", "Baltoro", "Skardu"] : []),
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

export const buildSearchGroupsForLocale = async (
  locale: SiteLocale,
  publishedCmsSlugs?: ReadonlySet<string>
): Promise<SearchGroup[]> => {
  const [
    localizedTrips,
    localizedRegions,
    localeSearchOverlay,
    englishSearchOverlay,
    dayMessages,
  ] = await Promise.all([
    getLocalizedTrips(locale),
    getLocalizedRegions(locale),
    getLocalizedSearchOverlay(locale),
    getLocalizedSearchOverlay("en"),
    dayMessageLoaders[locale](),
  ]);

  const dayCountTemplate = dayMessages.default.Common.dayCount;

  const englishEditorialAliases = new Map(
    englishSearchOverlay.editorialItems.map((item) => [
      item.href,
      [item.name, ...item.aliases],
    ])
  );

  const tripEntries: SearchEntry[] = localizedTrips.map((trip) => ({
    name: trip.name,
    href: tripPath(trip),
    note: `${trip.region} · ${formatIcuPlural(dayCountTemplate, trip.days, locale)}`,
    image: photoPath(trip.image),
    aliases: uniqueStrings([
      trip.englishName,
      trip.region,
      englishRegionLabels[trip.regionId],
      trip.activity,
      englishActivityLabels[trip.activityId],
      trip.landmark,
      trip.mapQuery,
      trip.elevation.feature,
      trip.angle ?? "",
      trip.slug === "abc-via-nar-phu-valley"
        ? ""
        : trip.source.replaceAll("-", " "),
      ...(tripExtraAliases.get(trip.slug) ?? []),
      ...(ebcSlugs.has(trip.slug) ? ["EBC", "Everest Base Camp"] : []),
      ...(abcSlugs.has(trip.slug) ? ["ABC", "Annapurna Base Camp"] : []),
    ]),
  }));

  const regionEntries: SearchEntry[] = localizedRegions.map((region) => ({
    name: region.name,
    href: regionPath(region.id),
    note: region.headline,
    image: photoPath(region.image),
    aliases: uniqueStrings([
      englishRegionLabels[region.id],
      region.locationLabel,
      region.headline,
      ...(localeSearchOverlay.regionExtraAliases[region.id] ?? []),
      ...(englishSearchOverlay.regionExtraAliases[region.id] ?? []),
    ]),
  }));

  const editorialEntries: SearchEntry[] =
    localeSearchOverlay.editorialItems.flatMap((item) => {
      if (publishedCmsSlugs !== undefined && item.href.startsWith("/pages/")) {
        const slug = item.href.slice("/pages/".length);

        if (!publishedCmsSlugs.has(slug)) {
          return [];
        }
      }

      return [
        {
          name: item.name,
          href: item.href,
          note: item.note,
          image: editorialImages.get(item.href) ?? photoPath("map"),
          aliases: uniqueStrings([
            ...item.aliases,
            ...(englishEditorialAliases.get(item.href) ?? []),
          ]),
        },
      ];
    });

  return [
    {
      title: localeSearchOverlay.groupTitles.trips,
      items: tripEntries,
    },
    {
      title: localeSearchOverlay.groupTitles.regions,
      items: regionEntries,
    },
    {
      title: localeSearchOverlay.groupTitles.editorial,
      items: editorialEntries,
    },
  ];
};
