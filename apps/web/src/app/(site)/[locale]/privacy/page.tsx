import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { BdiLtr } from "@/components/bdi-ltr";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import { getLocalizedCollateral } from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { contact } from "@/lib/contact";
import { routeMetadata } from "@/lib/page-metadata";

interface PrivacyProps {
  params: Promise<{ locale: string }>;
}

const privacyCopy = async ({ params }: PrivacyProps) => {
  const { locale } = await params;

  if (!isSiteLocale(locale)) {
    notFound();
  }

  const [t, common] = await Promise.all([
    getTranslations({ locale, namespace: "Privacy" }),
    getTranslations({ locale, namespace: "Common" }),
  ]);

  return { locale, t, title: common("privacy") };
};

export const generateMetadata = async (
  props: PrivacyProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const { locale, t, title } = await privacyCopy(props);

  const [collateral, { metadataBase }] = await Promise.all([
    getLocalizedCollateral(locale),
    parent,
  ]);

  return routeMetadata(
    "/privacy",
    title,
    t("intro"),
    metadataBase !== null,
    locale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function PrivacyPage(props: PrivacyProps) {
  const { locale, t, title } = await privacyCopy(props);

  return (
    <PageTurn>
      <article className="site-width policy-page privacy-page">
        <PageSchema
          description={t("intro")}
          locale={locale}
          name={title}
          path="/privacy"
        />
        <header className="policy-hero">
          <p className="eyebrow">
            <BdiLtr>Frontier Treks</BdiLtr>
          </p>
          <h1>{title}</h1>
          <p className="policy-lede">{t("intro")}</p>
        </header>
        <section>
          <h2>{t("savedTitle")}</h2>
          <div>
            <p>{t("saved")}</p>
            <Link
              className="text-link"
              href="/saved"
              transitionTypes={["reading"]}
            >
              {t("manage")}
            </Link>
          </div>
        </section>
        <section>
          <h2>{t("enquiryTitle")}</h2>
          <div>
            <p>{t("draft")}</p>
            <p>{t("enquiry")}</p>
          </div>
        </section>
        <section>
          <h2>{t("requestsTitle")}</h2>
          <p>{t("requests")}</p>
        </section>
        <section>
          <h2>{t("rightsTitle")}</h2>
          <div>
            <p>{t("rights")}</p>
            <address>
              <strong>{t("controller")}</strong>
              <BdiLtr>Frontier Treks &amp; Expedition Pvt. Ltd.</BdiLtr>
              <BdiLtr>{contact.address}</BdiLtr>
              <a className="text-link" href={`mailto:${contact.email}`}>
                <BdiLtr>{contact.email}</BdiLtr>
              </a>
            </address>
          </div>
        </section>
      </article>
    </PageTurn>
  );
}
