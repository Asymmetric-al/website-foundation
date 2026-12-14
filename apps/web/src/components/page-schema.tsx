import {
  getLocaleConfig,
  stripLocalePrefix,
  toLocalePath,
} from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { contact } from "@/lib/contact";
import { toAbsoluteCanonicalUrl } from "@/lib/i18n/alternates";
import { canIndexSite, getSiteOrigin } from "@/lib/site";

interface TripSchemaInput {
  name: string;
  description: string;
  activity: string;
  stages: [string, string][];
}

interface SchemaProps {
  path: string;
  name: string;
  description: string;
  locale?: SiteLocale;
  type?: "ContactPage" | "TravelAgency" | "WebPage";
  trip?: TripSchemaInput;
}

const buildSchema = ({
  origin,
  path,
  name,
  description,
  locale = "en",
  type,
  trip,
}: SchemaProps & { origin: string }) => {
  const unprefixed = stripLocalePrefix(path).pathname;
  const schemaType = type ?? (unprefixed === "/" ? "TravelAgency" : "WebPage");
  const inLanguage = getLocaleConfig(locale).bcp47;

  const localizedUrl = toAbsoluteCanonicalUrl(
    toLocalePath(unprefixed, locale),
    origin
  );

  const homeUrl = toAbsoluteCanonicalUrl(toLocalePath("/", locale), origin);

  const agencySummary = {
    "@type": "TravelAgency",
    name: "Frontier Treks",
    url: homeUrl,
  };

  const page = {
    "@context": "https://schema.org",
    "@type": schemaType,
    url: localizedUrl,
    inLanguage,
    name,
    description,
  };

  if (schemaType === "TravelAgency") {
    return {
      ...page,
      telephone: contact.phone,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Boudha-6",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
    };
  }

  if (trip !== undefined) {
    return {
      ...page,
      publisher: agencySummary,
      mainEntity: {
        "@type": "TouristTrip",
        name: trip.name,
        description: trip.description,
        inLanguage,
        touristType: trip.activity,
        provider: agencySummary,
        itinerary: {
          "@type": "ItemList",
          numberOfItems: trip.stages.length,
          itemListElement: trip.stages.map(([stage], index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: stage,
          })),
        },
      },
    };
  }

  return {
    ...page,
    publisher: agencySummary,
  };
};

export const PageSchema = (props: SchemaProps) => {
  const origin = getSiteOrigin();

  if (origin === null || !canIndexSite()) {
    return null;
  }

  const data = buildSchema({ ...props, origin });

  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replaceAll("<", "\\u003c")}
    </script>
  );
};
