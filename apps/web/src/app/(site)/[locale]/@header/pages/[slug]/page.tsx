import { getPagePublishedLocales } from "@/cms/pages";
import { SiteHeader } from "@/components/site-header";

export const dynamic = "force-dynamic";

export default async function CmsPageHeaderSlot({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const availableLocales = await getPagePublishedLocales(slug);

  return (
    <SiteHeader
      availableLocales={availableLocales.length > 0 ? availableLocales : ["en"]}
    />
  );
}
