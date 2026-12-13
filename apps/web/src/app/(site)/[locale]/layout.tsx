import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { MotionBody } from "@/components/motion-input";
import { RouteSearch } from "@/components/route-search";
import { SavedFeedback } from "@/components/saved-trips";
import { SiteNavigation, Wordmark } from "@/components/site-navigation";
import { getLocaleFontClassName } from "@/i18n/fonts";
import { getLocaleConfig, siteLocales } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { pickMessages } from "@/i18n/pick-messages";
import { routing } from "@/i18n/routing";
import { contact } from "@/lib/contact";
import {
  getReviewMetadataBase,
  noIndexMetadata,
  socialImage,
} from "@/lib/page-metadata";
import { canIndexSite, getSiteOrigin } from "@/lib/site";

import "../site.css";
import "../field-guide.css";
import "../journeys.css";
import "../transitions.css";

export const generateStaticParams = () =>
  siteLocales.map((locale) => ({ locale }));

const renderEmphasis = (chunks: ReactNode) => <em>{chunks}</em>;

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return { robots: noIndexMetadata };
  }

  const t = await getTranslations({ locale, namespace: "Layout" });
  const siteOrigin = getSiteOrigin();

  let metadataBase = siteOrigin === null ? null : new URL(siteOrigin);

  if (metadataBase === null) {
    const requestHeaders = await headers();
    metadataBase = getReviewMetadataBase(requestHeaders.get("host"));
  }

  return {
    title: {
      default: "Frontier Treks",
      template: "%s | Frontier Treks",
    },
    description: t("siteDescription"),
    metadataBase,
    robots: canIndexSite() ? { index: true, follow: true } : noIndexMetadata,
    openGraph: metadataBase === null ? undefined : { images: [socialImage] },
    twitter:
      metadataBase === null
        ? undefined
        : { card: "summary_large_image", images: [socialImage] },
  };
};

export default async function SiteLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const localeConfig = getLocaleConfig(locale);
  const messages = await getMessages();
  const t = await getTranslations("Layout");
  const clientMessages = pickMessages(messages, ["Layout", "Error"]);

  return (
    <html
      className={getLocaleFontClassName(locale)}
      dir={localeConfig.dir}
      lang={localeConfig.bcp47}
    >
      <MotionBody>
        <NextIntlClientProvider messages={clientMessages}>
          <a className="skip-link" href="#main-content">
            {t("skipToContent")}
          </a>
          <SiteNavigation search={<RouteSearch />} />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <div className="site-width footer-invite">
              <div className="footer-invite-copy">
                <h2>
                  {t.rich("footerInviteHeading", {
                    em: renderEmphasis,
                  })}
                </h2>
                <p>{t("footerInviteBody")}</p>
              </div>
              <Link
                className="cta"
                href="/plan"
                transitionTypes={["nav-forward"]}
              >
                {t("planATrip")}{" "}
                <span aria-hidden="true" data-mirror="">
                  ↗
                </span>
              </Link>
            </div>
            <div className="site-width">
              <div className="footer-columns">
                <div>
                  <Wordmark />
                  <p>
                    <bdi dir="ltr">
                      Frontier Treks &amp; Expedition Pvt. Ltd.
                    </bdi>
                    <br />
                    <bdi dir="ltr">{contact.address}</bdi>
                  </p>
                </div>
                <nav aria-label={t("exploreNavLabel")}>
                  <Link href="/trips" transitionTypes={["reading"]}>
                    {t("navAllTrips")}
                  </Link>
                  <Link href="/#regions" transitionTypes={["reading"]}>
                    {t("navRegions")}
                  </Link>
                  <Link href="/saved">{t("navSaved")}</Link>
                  <Link
                    href="/pages/travel-guide"
                    transitionTypes={["reading"]}
                  >
                    {t("navTravelGuide")}
                  </Link>
                  <Link href="/pages/about" transitionTypes={["reading"]}>
                    {t("navAbout")}
                  </Link>
                  <Link href="/discover/team" transitionTypes={["reading"]}>
                    {t("navTeam")}
                  </Link>
                  <Link href="/credentials" transitionTypes={["reading"]}>
                    {t("navCredentials")}
                  </Link>
                  <Link href="/policies" transitionTypes={["reading"]}>
                    {t("navPolicies")}
                  </Link>
                  <Link
                    href="/discover/community"
                    transitionTypes={["reading"]}
                  >
                    {t("navCommunity")}
                  </Link>
                  <Link
                    href="/discover/beyond-nepal"
                    transitionTypes={["reading"]}
                  >
                    {t("navBeyondNepal")}
                  </Link>
                </nav>
                <div>
                  <Link
                    href="/discover/planning-notes"
                    transitionTypes={["reading"]}
                  >
                    {t("navCustomItineraries")}
                  </Link>
                  <a download href="/planning-brief.pdf">
                    {t("navPlanningSheet")}
                  </a>
                  <a href={`mailto:${contact.email}`}>
                    <bdi dir="ltr">{contact.email}</bdi>
                  </a>
                  <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
                    <bdi dir="ltr">{contact.phone}</bdi>
                  </a>
                </div>
              </div>
              <div className="fine-print">
                <span>© Frontier Treks</span>
                <Link
                  href="/discover/partnerships"
                  transitionTypes={["reading"]}
                >
                  {t("navPartnerships")}{" "}
                  <span aria-hidden="true" data-mirror="">
                    ↗
                  </span>
                </Link>
              </div>
            </div>
          </footer>
          <SavedFeedback />
        </NextIntlClientProvider>
      </MotionBody>
    </html>
  );
}
