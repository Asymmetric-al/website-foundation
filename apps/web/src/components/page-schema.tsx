import { contact } from "@/lib/contact";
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
  type?: "ContactPage" | "TravelAgency" | "WebPage";
  trip?: TripSchemaInput;
}

const buildSchema = ({
  origin,
  path,
  name,
  description,
  type,
  trip,
}: SchemaProps & { origin: string }) => {
  const schemaType = type ?? (path === "/" ? "TravelAgency" : "WebPage");

  const page = {
    "@context": "https://schema.org",
    "@type": schemaType,
    url: new URL(path, origin).href,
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
      mainEntity: {
        "@type": "TouristTrip",
        name: trip.name,
        description: trip.description,
        touristType: trip.activity,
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

  return page;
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
