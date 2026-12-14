import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { noIndexMetadata } from "@/lib/page-metadata";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("NotFound");

  return {
    title: t("title"),
    robots: noIndexMetadata,
  };
};

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <section className="site-width article-page">
      <h1>{t("title")}</h1>
      <p>{t("body")}</p>
      <Link className="text-link" href="/trips" transitionTypes={["reading"]}>
        {t("exploreTrips")}
      </Link>
    </section>
  );
}
