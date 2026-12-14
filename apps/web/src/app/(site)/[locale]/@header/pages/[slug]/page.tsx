import { getPagePublishedLocales } from "@/cms/pages";
import { SiteHeader } from "@/components/site-header";
import { isSiteLocale } from "@/i18n/locales";

export const dynamic = "force-dynamic";

export default async function CmsPageHeaderSlot({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isSiteLocale(locale)) {
    return <SiteHeader />;
  }

  let availableLocales: Awaited<ReturnType<typeof getPagePublishedLocales>> =
    [];

  try {
    availableLocales = await getPagePublishedLocales(slug);
  } catch (error: unknown) {
    console.error("Failed to read CMS page locales for header slot:", error);
  }

  return (
    <SiteHeader
      availableLocales={
        availableLocales.length > 0 ? availableLocales : undefined
      }
    />
  );
}
