import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  FileDown,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BdiLtr, IsolatedLtrTokens } from "@/components/bdi-ltr";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import { getLocalizedCollateral, getLocalizedPolicies } from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { contact } from "@/lib/contact";
import { planningBriefPath } from "@/lib/i18n/alternates";
import { routeMetadata } from "@/lib/page-metadata";
import { trips } from "@/lib/trips";

const renderFieldVoice = (chunks: ReactNode) => (
  <em className="field-voice">{chunks}</em>
);

interface PoliciesProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = async (
  { params }: PoliciesProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ locale: rawLocale }, { metadataBase }] = await Promise.all([
    params,
    parent,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [catalog, collateral] = await Promise.all([
    getLocalizedPolicies(rawLocale),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    catalog.policyPageMeta.path,
    catalog.policyPageMeta.title,
    catalog.policyPageMeta.description,
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function PoliciesPage({ params }: PoliciesProps) {
  const { locale: rawLocale } = await params;

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [catalog, t] = await Promise.all([
    getLocalizedPolicies(rawLocale),
    getTranslations({ locale: rawLocale, namespace: "Policies" }),
  ]);

  const {
    policyPageMeta,
    policyAnchors,
    atAGlance,
    pricingBasisPoints,
    pricingBands,
    standardInclusions,
    standardExclusions,
    trailCashGuide,
    confirmationSteps,
    paymentTerms,
    shortNoticePaymentNote,
    paymentMethods,
    cancellationFormula,
    cancellationTiers,
    workedExamples,
    changeAndRefundClauses,
    statutoryRightsNote,
    disruptionClauses,
    insuranceTiers,
    insuranceVerificationNote,
    rescueIntegrityNote,
    evacuationStages,
    operationalLimits,
    responsePolicy,
  } = catalog;

  return (
    <PageTurn>
      <article className="site-width policy-page">
        <PageSchema
          description={policyPageMeta.description}
          locale={rawLocale}
          name={policyPageMeta.title}
          path={policyPageMeta.path}
        />

        <header className="policy-hero">
          <p className="eyebrow">{policyPageMeta.eyebrow}</p>
          <h1>{t.rich("heroHeading", { em: renderFieldVoice })}</h1>
          <p className="policy-lede">{policyPageMeta.intro}</p>
          <div className="detail-actions">
            <Link
              className="cta cta-accent"
              href="/plan"
              transitionTypes={["nav-forward"]}
            >
              {t("requestQuote")}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
            <Link
              className="cta cta-outline"
              href="/trips"
              transitionTypes={["reading"]}
            >
              {t("browseTrips", { count: trips.length })}{" "}
              <ArrowRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
          </div>
        </header>

        <section aria-labelledby="glance-heading" className="policy-glance">
          <div className="policy-glance-head">
            <h2 id="glance-heading">{t("atAGlanceHeading")}</h2>
            <p>{t("atAGlanceIntro")}</p>
          </div>
          <div className="policy-glance-grid">
            {atAGlance.map((item) => (
              <a
                className="policy-glance-card"
                href={item.href}
                key={item.href}
              >
                <span className="policy-tag">{item.topic}</span>
                <h3>
                  <IsolatedLtrTokens text={item.summary} />
                </h3>
                <p>
                  <IsolatedLtrTokens text={item.detail} />
                </p>
                <span className="policy-glance-more">
                  {t("readFullTerms")}{" "}
                  <ArrowRight aria-hidden="true" data-mirror="" size={16} />
                </span>
              </a>
            ))}
          </div>
        </section>

        <nav aria-label={t("policySectionsAria")} className="trail-index">
          {policyAnchors.map((anchor) => (
            <a href={`#${anchor.id}`} key={anchor.id}>
              {anchor.label}
            </a>
          ))}
        </nav>

        <section className="policy-section" id="pricing">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">{t("s1Eyebrow")}</p>
              <h2>{t.rich("s1Heading", { em: renderFieldVoice })}</h2>
            </div>
            <p>{t("s1Intro")}</p>
          </div>

          <div className="policy-basis-grid">
            {pricingBasisPoints.map((point) => (
              <div className="policy-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            ))}
          </div>

          <div className="policy-band-list">
            {pricingBands.map((band) => (
              <article className="policy-band-card" key={band.tier}>
                <span className="policy-tag">{band.category}</span>
                <h3>{band.tier}</h3>
                <p className="policy-price">
                  <IsolatedLtrTokens text={band.bandUsd} />
                </p>
                <dl className="policy-dl">
                  <div>
                    <dt>{t("typicalRoutes")}</dt>
                    <dd>{band.examples}</dd>
                  </div>
                  <div>
                    <dt>{t("duration")}</dt>
                    <dd>{band.duration}</dd>
                  </div>
                  <div>
                    <dt>{t("pricingBasis")}</dt>
                    <dd>{band.basis}</dd>
                  </div>
                  <div>
                    <dt>{t("keyAssumptions")}</dt>
                    <dd>
                      <IsolatedLtrTokens text={band.assumptions} />
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="cost-pair">
            <div>
              <h3>{t("includedHeading")}</h3>
              <ul>
                {standardInclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{t("excludedHeading")}</h3>
              <ul>
                {standardExclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="policy-callout">
            <h3>{trailCashGuide.title}</h3>
            <p>{trailCashGuide.summary}</p>
            <ul className="policy-callout-list">
              {trailCashGuide.items.map((item) => (
                <li key={item}>
                  <IsolatedLtrTokens text={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="policy-section" id="booking">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">{t("s2Eyebrow")}</p>
              <h2>{t.rich("s2Heading", { em: renderFieldVoice })}</h2>
            </div>
            <p>{t("s2Intro")}</p>
          </div>

          <div className="policy-basis-grid">
            {confirmationSteps.map((step) => (
              <div className="policy-card" key={step.title}>
                <h3>{step.title}</h3>
                <p>
                  <IsolatedLtrTokens text={step.body} />
                </p>
              </div>
            ))}
          </div>

          <h3 className="policy-subhead">{t("depositScheduleHeading")}</h3>
          <div className="policy-schedule-grid">
            {paymentTerms.map((term) => (
              <div className="policy-card" key={term.category}>
                <h4>{term.category}</h4>
                <dl className="policy-dl">
                  <div>
                    <dt>{t("depositToConfirm")}</dt>
                    <dd>{term.deposit}</dd>
                  </div>
                  <div>
                    <dt>{t("finalBalanceDue")}</dt>
                    <dd>{term.balanceDue}</dd>
                  </div>
                  <div>
                    <dt>{t("whyTimingDiffers")}</dt>
                    <dd>
                      <IsolatedLtrTokens text={term.rationale} />
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="trip-caveat">{shortNoticePaymentNote}</p>

          <h3 className="policy-subhead">{t("paymentMethodsHeading")}</h3>
          <div className="policy-method-grid">
            {paymentMethods.map((method) => (
              <div className="policy-card" key={method.name}>
                <h4>{method.name}</h4>
                <dl className="policy-dl">
                  <div>
                    <dt>{t("availability")}</dt>
                    <dd>{method.availability}</dd>
                  </div>
                  <div>
                    <dt>{t("bankCardFees")}</dt>
                    <dd>{method.fees}</dd>
                  </div>
                  <div>
                    <dt>{t("importantCheck")}</dt>
                    <dd>
                      <IsolatedLtrTokens text={method.notes} />
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section className="policy-section" id="cancellations">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">{t("s3Eyebrow")}</p>
              <h2>{t.rich("s3Heading", { em: renderFieldVoice })}</h2>
            </div>
            <p>{t("s3Intro")}</p>
          </div>

          <div className="policy-callout">
            <h3>{cancellationFormula.headline}</h3>
            <p>{cancellationFormula.intro}</p>
            <ol className="policy-callout-list policy-callout-numbered">
              {cancellationFormula.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="policy-cancel-grid">
            {cancellationTiers.map((tier) => (
              <div className="policy-card" key={tier.category}>
                <h3>{tier.category}</h3>
                <p className="policy-tier-sub">{tier.subtitle}</p>
                <div className="policy-table-wrap">
                  <table className="policy-table">
                    <caption className="sr-only">
                      {t("tableCaption", { category: tier.category })}
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">{t("tableColNotice")}</th>
                        <th scope="col">{t("tableColFee")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tier.windows.map((window) => (
                        <tr key={window.notice}>
                          <th scope="row">{window.notice}</th>
                          <td>{window.fee}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <h3 className="policy-subhead">{t("workedExamplesHeading")}</h3>
          <div className="policy-examples-grid">
            {workedExamples.map((example) => (
              <div className="policy-card" key={example.title}>
                <h4>{example.title}</h4>
                <p>
                  <IsolatedLtrTokens text={example.scenario} />
                </p>
                <ul className="policy-callout-list">
                  {example.steps.map((step) => (
                    <li key={step}>
                      <IsolatedLtrTokens text={step} />
                    </li>
                  ))}
                </ul>
                <p className="policy-example-outcome">
                  <IsolatedLtrTokens text={example.outcome} />
                </p>
              </div>
            ))}
          </div>

          <div className="policy-clause-grid">
            {changeAndRefundClauses.map((clause) => (
              <div className="policy-card" key={clause.title}>
                <h3>{clause.title}</h3>
                <p>{clause.body}</p>
              </div>
            ))}
          </div>

          <p className="trip-caveat">{statutoryRightsNote}</p>
        </section>

        <section className="policy-section" id="disruptions">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">{t("s4Eyebrow")}</p>
              <h2>{t.rich("s4Heading", { em: renderFieldVoice })}</h2>
            </div>
            <p>{t("s4Intro")}</p>
          </div>

          <div className="policy-clause-stack">
            {disruptionClauses.map((clause) => (
              <div className="policy-card" key={clause.title}>
                <h3>{clause.title}</h3>
                <p>
                  <IsolatedLtrTokens text={clause.body} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="policy-section" id="safety">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">{t("s5Eyebrow")}</p>
              <h2>{t.rich("s5Heading", { em: renderFieldVoice })}</h2>
            </div>
            <p>{t("s5Intro")}</p>
          </div>

          <div className="policy-insurance-grid">
            {insuranceTiers.map((tier) => (
              <div className="policy-card" key={tier.tier}>
                <span className="policy-tag">{tier.elevation}</span>
                <h3>{tier.tier}</h3>
                <dl className="policy-dl">
                  <div>
                    <dt>{t("appliesTo")}</dt>
                    <dd>{tier.examples}</dd>
                  </div>
                  <div>
                    <dt>{t("medicalCover")}</dt>
                    <dd>
                      <IsolatedLtrTokens text={tier.medicalMinimum} />
                    </dd>
                  </div>
                  <div>
                    <dt>{t("evacuationSar")}</dt>
                    <dd>
                      <IsolatedLtrTokens text={tier.evacuationMinimum} />
                    </dd>
                  </div>
                  <div>
                    <dt>{t("requiredWording")}</dt>
                    <dd>{tier.policyWording}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="trip-caveat">{insuranceVerificationNote}</p>

          <h3 className="policy-subhead">{t("stagesHeading")}</h3>
          <ol className="policy-stages">
            {evacuationStages.map((stage) => (
              <li className="policy-card" key={stage.step}>
                <span aria-hidden="true" className="step-num">
                  {stage.step}
                </span>
                <h4>{stage.title}</h4>
                <p>{stage.body}</p>
              </li>
            ))}
          </ol>

          <div className="policy-callout">
            <h3>
              <ShieldAlert aria-hidden="true" size={20} />{" "}
              {t("rescueIntegrityHeading")}
            </h3>
            <p>{rescueIntegrityNote}</p>
            <ul className="policy-callout-list">
              {operationalLimits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="policy-section" id="response">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">{t("s6Eyebrow")}</p>
              <h2>{t.rich("s6Heading", { em: renderFieldVoice })}</h2>
            </div>
            <p>{t("s6Intro")}</p>
          </div>

          <div className="policy-response-card">
            <div>
              <dl className="policy-dl policy-response-meta">
                <div>
                  <dt>
                    <Clock aria-hidden="true" size={16} />{" "}
                    {t("replyTargetLabel")}
                  </dt>
                  <dd>{responsePolicy.target}</dd>
                </div>
                <div>
                  <dt>{t("officeHoursLabel")}</dt>
                  <dd>{responsePolicy.hours}</dd>
                </div>
              </dl>
              <p>{responsePolicy.closedNote}</p>
              <p>{responsePolicy.complexNote}</p>
            </div>
            <div className="policy-response-direct">
              <h3>{t("urgentHeading")}</h3>
              <p>{responsePolicy.urgentNote}</p>
              <address className="policy-contact-list">
                <a href={`mailto:${contact.email}`}>
                  <Mail aria-hidden="true" size={18} />
                  <BdiLtr>{contact.email}</BdiLtr>
                </a>
                <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
                  <Phone aria-hidden="true" size={18} />
                  <BdiLtr>{contact.phone}</BdiLtr>
                </a>
                <span>
                  <MapPin aria-hidden="true" size={18} />
                  <BdiLtr>{contact.address}</BdiLtr>
                </span>
              </address>
            </div>
          </div>
        </section>

        <section aria-labelledby="next-steps-head" className="policy-next-band">
          <div>
            <p className="eyebrow">{t("nextEyebrow")}</p>
            <h2 id="next-steps-head">{t("nextHeading")}</h2>
            <p>{t("nextBody")}</p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                href="/plan"
                transitionTypes={["nav-forward"]}
              >
                {t("planATrip")}{" "}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
              <a
                className="cta cta-outline"
                download
                href={planningBriefPath(rawLocale)}
              >
                <FileDown aria-hidden="true" size={18} />{" "}
                {t("planningSheetPdf")}
              </a>
            </div>
            <nav aria-label={t("relatedGuidesAria")} className="article-links">
              <Link href="/trips" transitionTypes={["reading"]}>
                {t("browseTrips", { count: trips.length })}
              </Link>
              <Link href="/credentials" transitionTypes={["reading"]}>
                {t("credentialsLink")}
              </Link>
              <Link href="/pages/travel-guide" transitionTypes={["reading"]}>
                {t("travelGuideLink")}
              </Link>
              <Link href="/discover/partnerships" transitionTypes={["reading"]}>
                {t("partnershipsLink")}
              </Link>
            </nav>
          </div>
        </section>
      </article>
    </PageTurn>
  );
}
