import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ExternalLink,
  FileCheck2,
  FileText,
  Info,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BdiLtr, IsolatedLtrTokens } from "@/components/bdi-ltr";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import {
  getLocalizedCollateral,
  getLocalizedCredentials,
} from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import {
  canShowAffiliationBadge,
  countVerifiedAffiliations,
  countVerifiedStatutoryRecords,
  formatCredentialValue,
} from "@/lib/credentials";
import type {
  GuideListSlot,
  RecordStatus,
  StatutoryRecord,
} from "@/lib/credentials";
import { routeMetadata } from "@/lib/page-metadata";

const renderStrong = (chunks: ReactNode) => <strong>{chunks}</strong>;

const renderRatio = (
  text: string,
  verified: number,
  total: number
): ReactNode => {
  const ratio = `${verified} / ${total}`;
  const index = text.indexOf(ratio);

  if (index === -1) {
    return text;
  }

  return (
    <>
      {text.slice(0, index)}
      <BdiLtr>{ratio}</BdiLtr>
      {text.slice(index + ratio.length)}
    </>
  );
};

interface CredentialsProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = async (
  { params }: CredentialsProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ locale: rawLocale }, { metadataBase }] = await Promise.all([
    params,
    parent,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [t, collateral] = await Promise.all([
    getTranslations({ locale: rawLocale, namespace: "Credentials" }),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    "/credentials",
    t("metaTitle"),
    t("metaDescription"),
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

const statusClass = (status: RecordStatus | "published"): string => {
  if (status === "verified" || status === "published") {
    return "cred-status cred-status-verified";
  }

  if (status === "not-applicable") {
    return "cred-status cred-status-neutral";
  }

  return "cred-status cred-status-pending";
};

const formatListSlot = (slot: GuideListSlot): string => {
  if (slot.items.length > 0) {
    return slot.items.join(", ");
  }

  return slot.statusLabel;
};

interface StatutoryLabels {
  legalBasis: string;
  recordNumber: string;
  issuedValidThrough: string;
  issueDatePending: string;
  renewalDatePending: string;
}

const StatutoryRecordCard = ({
  record,
  labels,
}: {
  record: StatutoryRecord;
  labels: StatutoryLabels;
}) => (
  <article className="cred-card">
    <div className="cred-card-head">
      <div>
        <p className="cred-kicker">{record.authority}</p>
        <h3>
          <IsolatedLtrTokens text={record.title} />
        </h3>
      </div>
      <span className={statusClass(record.status)}>{record.statusLabel}</span>
    </div>
    <p className="cred-parent">{record.parentBody}</p>
    <p className="cred-body">
      <IsolatedLtrTokens text={record.scopeSummary} />
    </p>
    <dl className="cred-meta">
      <div>
        <dt>{labels.legalBasis}</dt>
        <dd>{record.legalBasis}</dd>
      </div>
      <div>
        <dt>{labels.recordNumber}</dt>
        <dd className="cred-tabular">
          {formatCredentialValue(record.recordNumber, record.statusLabel)}
        </dd>
      </div>
      <div>
        <dt>{labels.issuedValidThrough}</dt>
        <dd className="cred-tabular">
          {record.issuedOn !== null || record.validThrough !== null
            ? [
                record.issuedOn ?? labels.issueDatePending,
                record.validThrough ?? labels.renewalDatePending,
              ].join(" — ")
            : record.statusLabel}
        </dd>
      </div>
    </dl>
    <p className="cred-hint">
      <IsolatedLtrTokens text={record.verificationHint} />
    </p>
    <a
      className="cred-ext-link"
      href={record.authorityUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      {record.authorityLinkLabel}
      <ExternalLink aria-hidden="true" data-mirror="" size={15} />
    </a>
  </article>
);

export default async function CredentialsPage({ params }: CredentialsProps) {
  const { locale: rawLocale } = await params;

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [catalog, t] = await Promise.all([
    getLocalizedCredentials(rawLocale),
    getTranslations({ locale: rawLocale, namespace: "Credentials" }),
  ]);

  const {
    pendingRecordLabel,
    companyIdentity,
    legalRegistrations,
    operatingLicences,
    tourismBoardRecord,
    industryAffiliations,
    documentVaultSlots,
    guideCredentials,
    verificationSteps,
  } = catalog;

  const verifiedLegal = countVerifiedStatutoryRecords(legalRegistrations);
  const verifiedLicences = countVerifiedStatutoryRecords(operatingLicences);
  const verifiedAffiliations = countVerifiedAffiliations(industryAffiliations);

  const publishedDocuments = documentVaultSlots.filter(
    (slot) => slot.status === "published" && slot.documentUrl !== null
  ).length;

  const statutoryLabels: StatutoryLabels = {
    legalBasis: t("legalBasis"),
    recordNumber: t("recordNumber"),
    issuedValidThrough: t("issuedValidThrough"),
    issueDatePending: t("issueDatePending"),
    renewalDatePending: t("renewalDatePending"),
  };

  return (
    <PageTurn>
      <article className="site-width credentials-page">
        <PageSchema
          description={t("metaDescription")}
          locale={rawLocale}
          name={t("metaTitle")}
          path="/credentials"
        />

        <header className="cred-hero">
          <div className="cred-hero-main">
            <p className="eyebrow">{t("heroEyebrow")}</p>
            <h1>{t("metaTitle")}</h1>
            <p className="cred-lede">
              <IsolatedLtrTokens text={t("heroLede")} />
            </p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                href="/plan?purpose=partner"
                transitionTypes={["nav-forward"]}
              >
                {t("requestPack")}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
              <Link
                className="cta cta-outline"
                href="/plan?purpose=guide"
                transitionTypes={["nav-forward"]}
              >
                {t("askGuide")}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
            </div>
          </div>

          <aside
            aria-label={t("verificationStandardAria")}
            className="cred-truth-note"
          >
            <div className="cred-truth-head">
              <ShieldCheck aria-hidden="true" size={20} />
              <h2>{t("truthNoteHeading")}</h2>
            </div>
            <p>
              {t.rich("truthNoteBody", {
                pendingLabel: pendingRecordLabel,
                strong: renderStrong,
              })}
            </p>
            <dl className="cred-counters">
              <div>
                <dt>{t("counterLegal")}</dt>
                <dd className="cred-tabular">
                  {renderRatio(
                    t("publishedRatio", {
                      verified: verifiedLegal,
                      total: legalRegistrations.length,
                    }),
                    verifiedLegal,
                    legalRegistrations.length
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("counterLicences")}</dt>
                <dd className="cred-tabular">
                  {renderRatio(
                    t("publishedRatio", {
                      verified: verifiedLicences,
                      total: operatingLicences.length,
                    }),
                    verifiedLicences,
                    operatingLicences.length
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("counterAffiliations")}</dt>
                <dd className="cred-tabular">
                  {renderRatio(
                    t("publishedRatio", {
                      verified: verifiedAffiliations,
                      total: industryAffiliations.length,
                    }),
                    verifiedAffiliations,
                    industryAffiliations.length
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("counterVault")}</dt>
                <dd className="cred-tabular">
                  {renderRatio(
                    t("uploadedRatio", {
                      verified: publishedDocuments,
                      total: documentVaultSlots.length,
                    }),
                    publishedDocuments,
                    documentVaultSlots.length
                  )}
                </dd>
              </div>
            </dl>
          </aside>
        </header>

        <nav aria-label={t("onThisPageAria")} className="trail-index">
          <a href="#company-profile">{t("navProfile")}</a>
          <a href="#legal-registration">{t("navLegal")}</a>
          <a href="#operating-licences">{t("navLicences")}</a>
          <a href="#affiliations">{t("navAffiliations")}</a>
          <a href="#document-vault">{t("navVault")}</a>
          <a href="#guide-credentials">{t("navGuides")}</a>
        </nav>

        <section
          aria-labelledby="company-profile-heading"
          className="cred-section"
          id="company-profile"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">{t("profileEyebrow")}</p>
              <h2 id="company-profile-heading">{t("profileHeading")}</h2>
            </div>
            <p>
              <IsolatedLtrTokens text={t("profileIntro")} />
            </p>
          </div>

          <div className="cred-profile-layout">
            <div className="cred-profile-card">
              <div className="cred-card-head">
                <div>
                  <p className="cred-kicker">
                    <Building2 aria-hidden="true" size={15} />{" "}
                    {t("registeredEntity")}
                  </p>
                  <h3>
                    <BdiLtr>{companyIdentity.legalName}</BdiLtr>
                  </h3>
                </div>
                <span className="cred-status cred-status-verified">
                  {t("confirmedOfficeRecord")}
                </span>
              </div>

              <dl className="plan-facts cred-profile-facts">
                <div>
                  <dt>{t("publicTradingName")}</dt>
                  <dd>
                    <BdiLtr>{companyIdentity.tradingName}</BdiLtr>
                  </dd>
                </div>
                <div>
                  <dt>{t("kathmanduOffice")}</dt>
                  <dd>
                    <span className="cred-inline-icon">
                      <MapPin aria-hidden="true" size={15} />
                      <BdiLtr>{companyIdentity.officeAddress}</BdiLtr>
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>{t("directEmail")}</dt>
                  <dd>
                    <a
                      className="cred-inline-link"
                      href={`mailto:${companyIdentity.email}`}
                    >
                      <Mail aria-hidden="true" size={15} />
                      <BdiLtr>{companyIdentity.email}</BdiLtr>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{t("officeTelephone")}</dt>
                  <dd className="cred-tabular">
                    <a
                      className="cred-inline-link"
                      href={`tel:${companyIdentity.phone.replaceAll(" ", "")}`}
                    >
                      <Phone aria-hidden="true" size={15} />
                      <BdiLtr>{companyIdentity.phone}</BdiLtr>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{t("guidingRoots")}</dt>
                  <dd>{companyIdentity.guidingRootsNote}</dd>
                </div>
                <div>
                  <dt>{t("incorporationDate")}</dt>
                  <dd className="cred-tabular">
                    {formatCredentialValue(
                      companyIdentity.incorporationDate,
                      companyIdentity.incorporationStatusLabel
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <aside
              aria-labelledby="sister-org-heading"
              className="cred-boundary-card"
            >
              <p className="eyebrow">{t("institutionalSeparation")}</p>
              <h3 id="sister-org-heading">
                {t("separateFrom", {
                  name: companyIdentity.sisterOrganisation.name,
                })}
              </h3>
              <p>
                <IsolatedLtrTokens
                  text={companyIdentity.sisterOrganisation.relationshipNote}
                />
              </p>
              <p>
                <IsolatedLtrTokens
                  text={
                    companyIdentity.sisterOrganisation.financialBoundaryNote
                  }
                />
              </p>
              <p className="cred-boundary-place">
                {t("communityBase", {
                  location: companyIdentity.sisterOrganisation.location,
                })}
              </p>
              <Link
                className="text-link"
                href="/discover/community"
                transitionTypes={["reading"]}
              >
                {t("readCommunity")}
                <ArrowRight aria-hidden="true" data-mirror="" size={17} />
              </Link>
            </aside>
          </div>
        </section>

        <section
          aria-labelledby="legal-registration-heading"
          className="cred-section"
          id="legal-registration"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">{t("layer1Eyebrow")}</p>
              <h2 id="legal-registration-heading">{t("layer1Heading")}</h2>
            </div>
            <p>{t("layer1Intro")}</p>
          </div>
          <div className="cred-grid">
            {legalRegistrations.map((record) => (
              <StatutoryRecordCard
                key={record.id}
                labels={statutoryLabels}
                record={record}
              />
            ))}
          </div>
        </section>

        <section
          aria-labelledby="operating-licences-heading"
          className="cred-section"
          id="operating-licences"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">{t("layer2Eyebrow")}</p>
              <h2 id="operating-licences-heading">{t("layer2Heading")}</h2>
            </div>
            <p>{t("layer2Intro")}</p>
          </div>
          <div className="cred-grid">
            {operatingLicences.map((record) => (
              <StatutoryRecordCard
                key={record.id}
                labels={statutoryLabels}
                record={record}
              />
            ))}
          </div>
          <div className="cred-steps-panel">
            <h3>{t("ntbSubheading")}</h3>
            <StatutoryRecordCard
              labels={statutoryLabels}
              record={tourismBoardRecord}
            />
          </div>
        </section>

        <section
          aria-labelledby="affiliations-heading"
          className="cred-section"
          id="affiliations"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">{t("layer3Eyebrow")}</p>
              <h2 id="affiliations-heading">{t("layer3Heading")}</h2>
            </div>
            <p>{t("layer3Intro")}</p>
          </div>

          <div className="cred-distinction-banner" role="note">
            <Info aria-hidden="true" size={20} />
            <p>{t.rich("noUnverifiedBadges", { strong: renderStrong })}</p>
          </div>

          <div className="cred-affiliation-grid">
            {industryAffiliations.map((affiliation) => {
              const showBadge = canShowAffiliationBadge(affiliation);

              return (
                <article className="cred-card" key={affiliation.id}>
                  <div className="cred-card-head">
                    <div>
                      <p className="cred-kicker">
                        <BdiLtr>{affiliation.acronym}</BdiLtr>
                      </p>
                      <h3>{affiliation.name}</h3>
                    </div>
                    <span className={statusClass(affiliation.status)}>
                      {affiliation.statusLabel}
                    </span>
                  </div>
                  <p className="cred-parent">{affiliation.bodyType}</p>
                  <p className="cred-body">{affiliation.whatItDoes}</p>
                  <p className="cred-hint">{affiliation.whyItMatters}</p>
                  <dl className="cred-meta">
                    <div>
                      <dt>{t("regulatoryClassification")}</dt>
                      <dd>{t("nonGovernmentalValue")}</dd>
                    </div>
                    <div>
                      <dt>{t("membershipId")}</dt>
                      <dd className="cred-tabular">
                        {formatCredentialValue(
                          affiliation.membershipId,
                          affiliation.statusLabel
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>{t("validThrough")}</dt>
                      <dd className="cred-tabular">
                        {formatCredentialValue(
                          affiliation.validThrough,
                          affiliation.statusLabel
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>{t("officialBadge")}</dt>
                      <dd>
                        {showBadge ? t("badgeActive") : t("badgePending")}
                      </dd>
                    </div>
                  </dl>
                  <a
                    className="cred-ext-link"
                    href={affiliation.officialUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {affiliation.officialLinkLabel}
                    <ExternalLink aria-hidden="true" data-mirror="" size={15} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="document-vault-heading"
          className="cred-section"
          id="document-vault"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">{t("layer4Eyebrow")}</p>
              <h2 id="document-vault-heading">{t("layer4Heading")}</h2>
            </div>
            <p>{t("layer4Intro")}</p>
          </div>

          <ol className="cred-vault-list">
            {documentVaultSlots.map((slot) => (
              <li className="cred-vault-item" key={slot.id}>
                <div className="cred-vault-main">
                  <div className="cred-vault-title-row">
                    <span className="cred-vault-cat">{slot.category}</span>
                    <h3>
                      <FileText aria-hidden="true" size={18} />
                      {slot.title}
                    </h3>
                  </div>
                  <p className="cred-parent">{slot.issuingBody}</p>
                  <p className="cred-body">
                    <IsolatedLtrTokens text={slot.purposeForReviewers} />
                  </p>
                  <p className="cred-vault-format">
                    {t("expectedFormat", { format: slot.expectedFormat })}
                  </p>
                </div>
                <div className="cred-vault-action">
                  <span className={statusClass(slot.status)}>
                    {slot.statusLabel}
                  </span>
                  {slot.status === "published" && slot.documentUrl !== null ? (
                    <a
                      className="text-link"
                      href={slot.documentUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <FileCheck2 aria-hidden="true" size={17} />
                      {t("viewVerifiedPdf")}
                    </a>
                  ) : (
                    <Link
                      className="text-link"
                      href="/plan?purpose=partner"
                      transitionTypes={["nav-forward"]}
                    >
                      {t("requestCopyWithQuote")}
                      <ArrowUpRight
                        aria-hidden="true"
                        data-mirror=""
                        size={17}
                      />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="guide-credentials-heading"
          className="cred-section"
          id="guide-credentials"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">{t("layer5Eyebrow")}</p>
              <h2 id="guide-credentials-heading">{t("layer5Heading")}</h2>
            </div>
            <p>{t("layer5Intro")}</p>
          </div>

          <div className="cred-guide-grid">
            {guideCredentials.map((guide) => (
              <article className="cred-card cred-guide-card" key={guide.id}>
                <div className="cred-card-head">
                  <div>
                    <p className="cred-kicker">
                      <UserCheck aria-hidden="true" size={15} />
                      {guide.role}
                    </p>
                    <h3>{guide.name}</h3>
                  </div>
                </div>
                <p className="cred-parent">{guide.baseRegion}</p>
                <p className="cred-body">{guide.confirmedSummary}</p>

                <ul
                  aria-label={t("confirmedBackgroundAria")}
                  className="cred-focus-list"
                >
                  {guide.confirmedFocus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <dl className="cred-meta">
                  <div>
                    <dt>{t("dotTrekkingLicence")}</dt>
                    <dd className="cred-tabular">
                      {formatCredentialValue(
                        guide.dotTrekkingLicence.licenceNumber,
                        guide.dotTrekkingLicence.statusLabel
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>{t("climbingCertifications")}</dt>
                    <dd>
                      {formatListSlot(guide.alpineAndClimbingCredentials)}
                    </dd>
                  </div>
                  <div>
                    <dt>{t("firstAidSafety")}</dt>
                    <dd>{formatListSlot(guide.firstAidAndSafetyTraining)}</dd>
                  </div>
                  <div>
                    <dt>{t("confirmedLanguages")}</dt>
                    <dd>{formatListSlot(guide.spokenLanguages)}</dd>
                  </div>
                </dl>

                <p className="cred-hint">{guide.confirmationNote}</p>
              </article>
            ))}
          </div>

          <div className="cred-steps-panel">
            <h3>{t("howToVerify")}</h3>
            <ol className="cred-steps-grid">
              {verificationSteps.map((step) => (
                <li key={step.title}>
                  <h4>{step.title}</h4>
                  <p>
                    <IsolatedLtrTokens text={step.body} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="credentials-next-heading"
          className="cred-footer-band"
        >
          <div className="cred-footer-copy">
            <p className="eyebrow">{t("footerEyebrow")}</p>
            <h2 id="credentials-next-heading">{t("footerHeading")}</h2>
            <p>{t("footerBody")}</p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                href="/plan?purpose=partner"
                transitionTypes={["nav-forward"]}
              >
                {t("requestPack")}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
              <Link
                className="cta cta-outline"
                href="/plan?purpose=guide"
                transitionTypes={["nav-forward"]}
              >
                {t("askGuidesLanguages")}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
            </div>
          </div>

          <nav aria-label={t("relatedPagesAria")} className="cred-related">
            <h3>{t("continueReading")}</h3>
            <div className="article-links">
              <Link href="/pages/about" transitionTypes={["reading"]}>
                {t("aboutFrontierTreks")}
              </Link>
              <Link href="/discover/team" transitionTypes={["reading"]}>
                {t("meetTheTeam")}
              </Link>
              <Link href="/policies" transitionTypes={["reading"]}>
                {t("policiesLink")}
              </Link>
              <Link href="/discover/partnerships" transitionTypes={["reading"]}>
                {t("partnershipsLink")}
              </Link>
              <Link href="/discover/community" transitionTypes={["reading"]}>
                {t("communityLink")}
              </Link>
            </div>
          </nav>
        </section>
      </article>
    </PageTurn>
  );
}
