import { contact } from "@/lib/contact";
import { canIndexSite, getSiteOrigin } from "@/lib/site";

interface SchemaProps {
  path: string;
  name: string;
  description: string;
}

export const PageSchema = ({ path, name, description }: SchemaProps) => {
  const origin = getSiteOrigin();

  if (origin === null || !canIndexSite()) {
    return null;
  }

  const page = {
    "@context": "https://schema.org",
    "@type": path === "/" ? "TravelAgency" : "WebPage",
    url: new URL(path, origin).href,
    name,
    description,
  };

  const data =
    path === "/"
      ? {
          ...page,
          telephone: contact.phone,
          email: contact.email,
          address: contact.address,
        }
      : page;

  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replaceAll("<", "\\u003c")}
    </script>
  );
};
