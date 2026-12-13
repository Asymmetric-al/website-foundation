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
import Link from "next/link";

import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import {
  canShowAffiliationBadge,
  companyIdentity,
  countVerifiedAffiliations,
  countVerifiedStatutoryRecords,
  documentVaultSlots,
  formatCredentialValue,
  guideCredentials,
  industryAffiliations,
  legalRegistrations,
  operatingLicences,
  tourismBoardRecord,
  verificationSteps,
} from "@/lib/credentials";
import type {
  GuideListSlot,
  RecordStatus,
  StatutoryRecord,
} from "@/lib/credentials";
import { routeMetadata } from "@/lib/page-metadata";

const pageTitle = "Company credentials, licences & guide records";

const pageDescription =
  "Company legal registration, Nepal Department of Tourism licences, industry affiliations, document verification slots and guide credentials for Frontier Treks & Expedition Pvt. Ltd. in Boudha-6, Kathmandu.";

export const generateMetadata = async (
  _props: Record<string, never>,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const { metadataBase } = await parent;

  return routeMetadata(
    "/credentials",
    pageTitle,
    pageDescription,
    metadataBase !== null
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

const StatutoryRecordCard = ({ record }: { record: StatutoryRecord }) => (
  <article className="cred-card">
    <div className="cred-card-head">
      <div>
        <p className="cred-kicker">{record.authority}</p>
        <h3>{record.title}</h3>
      </div>
      <span className={statusClass(record.status)}>{record.statusLabel}</span>
    </div>
    <p className="cred-parent">{record.parentBody}</p>
    <p className="cred-body">{record.scopeSummary}</p>
    <dl className="cred-meta">
      <div>
        <dt>Legal basis</dt>
        <dd>{record.legalBasis}</dd>
      </div>
      <div>
        <dt>Record / licence number</dt>
        <dd className="cred-tabular">
          {formatCredentialValue(record.recordNumber, record.statusLabel)}
        </dd>
      </div>
      <div>
        <dt>Issued / valid through</dt>
        <dd className="cred-tabular">
          {record.issuedOn !== null || record.validThrough !== null
            ? [
                record.issuedOn ?? "Issue date pending",
                record.validThrough ?? "Renewal date pending",
              ].join(" — ")
            : record.statusLabel}
        </dd>
      </div>
    </dl>
    <p className="cred-hint">{record.verificationHint}</p>
    <a
      className="cred-ext-link"
      href={record.authorityUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {record.authorityLinkLabel}
      <ExternalLink size={15} aria-hidden="true" />
    </a>
  </article>
);

export default function CredentialsPage() {
  const verifiedLegal = countVerifiedStatutoryRecords(legalRegistrations);
  const verifiedLicences = countVerifiedStatutoryRecords(operatingLicences);
  const verifiedAffiliations = countVerifiedAffiliations(industryAffiliations);

  const publishedDocuments = documentVaultSlots.filter(
    (slot) => slot.status === "published" && slot.documentUrl !== null
  ).length;

  return (
    <PageTurn>
      <article className="site-width credentials-page">
        <PageSchema
          path="/credentials"
          name={pageTitle}
          description={pageDescription}
        />

        <header className="cred-hero">
          <div className="cred-hero-main">
            <p className="eyebrow">
              Boudha-6, Kathmandu · Public Verification Register
            </p>
            <h1>{pageTitle}</h1>
            <p className="cred-lede">
              Choosing a Himalayan operator from abroad should never require
              guesswork. We publish our corporate registration framework, Nepal
              government operating licences, non-governmental industry
              affiliations, document vault slots and guide credential structure
              separately and openly—so you can see exactly what is verified here
              and what we send from our Boudha office before you commit.
            </p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                transitionTypes={["nav-forward"]}
                href="/plan?purpose=partner"
              >
                Request verification pack
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link
                className="cta cta-outline"
                transitionTypes={["nav-forward"]}
                href="/plan?purpose=guide"
              >
                Ask about your guide
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="cred-truth-note" aria-label="Verification standard">
            <div className="cred-truth-head">
              <ShieldCheck size={20} aria-hidden="true" />
              <h2>Our verification rule</h2>
            </div>
            <p>
              Every record slot below stays marked{" "}
              <strong>Pending Kathmandu record</strong> until our Boudha office
              attaches the primary certificate number, renewal date and scan. We
              never invent licence numbers, copy association logos without
              written permission, or blend government licences with voluntary
              memberships.
            </p>
            <dl className="cred-counters">
              <div>
                <dt>Legal records</dt>
                <dd className="cred-tabular">
                  {verifiedLegal} / {legalRegistrations.length} published
                </dd>
              </div>
              <div>
                <dt>Operating licences</dt>
                <dd className="cred-tabular">
                  {verifiedLicences} / {operatingLicences.length} published
                </dd>
              </div>
              <div>
                <dt>Affiliations</dt>
                <dd className="cred-tabular">
                  {verifiedAffiliations} / {industryAffiliations.length}{" "}
                  published
                </dd>
              </div>
              <div>
                <dt>Vault PDFs</dt>
                <dd className="cred-tabular">
                  {publishedDocuments} / {documentVaultSlots.length} uploaded
                </dd>
              </div>
            </dl>
          </aside>
        </header>

        <nav className="trail-index" aria-label="On this page">
          <a href="#company-profile">Company profile</a>
          <a href="#legal-registration">Legal registration</a>
          <a href="#operating-licences">Operating licences</a>
          <a href="#affiliations">Industry affiliations</a>
          <a href="#document-vault">Verification pack</a>
          <a href="#guide-credentials">Guide records</a>
        </nav>

        <section
          className="cred-section"
          id="company-profile"
          aria-labelledby="company-profile-heading"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">Confirmed office identity</p>
              <h2 id="company-profile-heading">
                Verified company &amp; office profile
              </h2>
            </div>
            <p>
              Use these confirmed details to verify that your written proposal,
              booking agreement and corporate invoice all name the same
              Kathmandu business.
            </p>
          </div>

          <div className="cred-profile-layout">
            <div className="cred-profile-card">
              <div className="cred-card-head">
                <div>
                  <p className="cred-kicker">
                    <Building2 size={15} aria-hidden="true" /> Registered
                    commercial entity
                  </p>
                  <h3>{companyIdentity.legalName}</h3>
                </div>
                <span className="cred-status cred-status-verified">
                  Confirmed office record
                </span>
              </div>

              <dl className="plan-facts cred-profile-facts">
                <div>
                  <dt>Public trading name</dt>
                  <dd>{companyIdentity.tradingName}</dd>
                </div>
                <div>
                  <dt>Kathmandu office</dt>
                  <dd>
                    <span className="cred-inline-icon">
                      <MapPin size={15} aria-hidden="true" />
                      {companyIdentity.officeAddress}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Direct email</dt>
                  <dd>
                    <a
                      className="cred-inline-link"
                      href={`mailto:${companyIdentity.email}`}
                    >
                      <Mail size={15} aria-hidden="true" />
                      {companyIdentity.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Office telephone</dt>
                  <dd className="cred-tabular">
                    <a
                      className="cred-inline-link"
                      href={`tel:${companyIdentity.phone.replaceAll(" ", "")}`}
                    >
                      <Phone size={15} aria-hidden="true" />
                      {companyIdentity.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Guiding roots</dt>
                  <dd>{companyIdentity.guidingRootsNote}</dd>
                </div>
                <div>
                  <dt>OCR incorporation date</dt>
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
              className="cred-boundary-card"
              aria-labelledby="sister-org-heading"
            >
              <p className="eyebrow">Institutional separation</p>
              <h3 id="sister-org-heading">
                Separate from {companyIdentity.sisterOrganisation.name}
              </h3>
              <p>{companyIdentity.sisterOrganisation.relationshipNote}</p>
              <p>{companyIdentity.sisterOrganisation.financialBoundaryNote}</p>
              <p className="cred-boundary-place">
                Community base: {companyIdentity.sisterOrganisation.location}
              </p>
              <Link
                className="text-link"
                transitionTypes={["reading"]}
                href="/discover/community"
              >
                Read about community work &amp; RHC
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </section>

        <section
          className="cred-section"
          id="legal-registration"
          aria-labelledby="legal-registration-heading"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">Layer 1 · Corporate &amp; tax standing</p>
              <h2 id="legal-registration-heading">Legal registration</h2>
            </div>
            <p>
              In Nepal, a commercial trekking agency must first incorporate as a
              legal company with the Office of the Company Registrar (OCR),
              register for tax with the Inland Revenue Department (IRD) and hold
              local service and banking clearances.
            </p>
          </div>
          <div className="cred-grid">
            {legalRegistrations.map((record) => (
              <StatutoryRecordCard key={record.id} record={record} />
            ))}
          </div>
        </section>

        <section
          className="cred-section"
          id="operating-licences"
          aria-labelledby="operating-licences-heading"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">Layer 2 · Statutory tourism authority</p>
              <h2 id="operating-licences-heading">
                Government operating licences
              </h2>
            </div>
            <p>
              Company incorporation alone does not authorise commercial trekking
              or mountaineering. Operating licences are issued and enforced by
              the Department of Tourism (DoT) and provincial tourism offices
              under the Ministry of Culture, Tourism and Civil Aviation—separate
              from the Nepal Tourism Board’s promotional mandate.
            </p>
          </div>
          <div className="cred-grid">
            {operatingLicences.map((record) => (
              <StatutoryRecordCard key={record.id} record={record} />
            ))}
          </div>
          <div className="cred-steps-panel">
            <h3>
              Destination promotion &amp; TIMS coordination (non-licensing
              statutory body)
            </h3>
            <StatutoryRecordCard record={tourismBoardRecord} />
          </div>
        </section>

        <section
          className="cred-section"
          id="affiliations"
          aria-labelledby="affiliations-heading"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">
                Layer 3 · Trade, alpine &amp; conservation bodies
              </p>
              <h2 id="affiliations-heading">
                Industry &amp; conservation affiliations
              </h2>
            </div>
            <p>
              Associations and NGOs play vital roles in Nepal’s mountain
              community—from NMA trekking-peak permits to HRA high-altitude aid
              posts—but they are strictly distinct from government operating
              licences.
            </p>
          </div>

          <div className="cred-distinction-banner" role="note">
            <Info size={20} aria-hidden="true" />
            <p>
              <strong>No unverified badges displayed:</strong> Official marks
              for TAAN, NMA, KEEP, HRA or NNMGA/IFMGA remain hidden on this site
              until our Kathmandu office attaches a current membership ID,
              renewal date and written permission to display the mark.
            </p>
          </div>

          <div className="cred-affiliation-grid">
            {industryAffiliations.map((affiliation) => {
              const showBadge = canShowAffiliationBadge(affiliation);

              return (
                <article className="cred-card" key={affiliation.id}>
                  <div className="cred-card-head">
                    <div>
                      <p className="cred-kicker">{affiliation.acronym}</p>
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
                      <dt>Regulatory classification</dt>
                      <dd>
                        Non-governmental / voluntary (not a government licence)
                      </dd>
                    </div>
                    <div>
                      <dt>Membership / directory ID</dt>
                      <dd className="cred-tabular">
                        {formatCredentialValue(
                          affiliation.membershipId,
                          affiliation.statusLabel
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>Valid through</dt>
                      <dd className="cred-tabular">
                        {formatCredentialValue(
                          affiliation.validThrough,
                          affiliation.statusLabel
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>Official mark / badge</dt>
                      <dd>
                        {showBadge
                          ? "Verified mark active"
                          : "Text record only until evidence attached"}
                      </dd>
                    </div>
                  </dl>
                  <a
                    className="cred-ext-link"
                    href={affiliation.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {affiliation.officialLinkLabel}
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="cred-section"
          id="document-vault"
          aria-labelledby="document-vault-heading"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">
                Layer 4 · Verification pack &amp; document slots
              </p>
              <h2 id="document-vault-heading">Document verification pack</h2>
            </div>
            <p>
              Whether you are booking privately or completing vendor governance
              for a walking club, school, agency or fellowship, tell us which
              records your review requires and we will include current copies
              with your written proposal. The structured slots below are ready
              for direct PDF downloads once uploaded by our Kathmandu office.
            </p>
          </div>

          <ol className="cred-vault-list">
            {documentVaultSlots.map((slot) => (
              <li className="cred-vault-item" key={slot.id}>
                <div className="cred-vault-main">
                  <div className="cred-vault-title-row">
                    <span className="cred-vault-cat">{slot.category}</span>
                    <h3>
                      <FileText size={18} aria-hidden="true" />
                      {slot.title}
                    </h3>
                  </div>
                  <p className="cred-parent">{slot.issuingBody}</p>
                  <p className="cred-body">{slot.purposeForReviewers}</p>
                  <p className="cred-vault-format">
                    Expected format: {slot.expectedFormat}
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
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileCheck2 size={17} aria-hidden="true" />
                      View verified PDF
                    </a>
                  ) : (
                    <Link
                      className="text-link"
                      transitionTypes={["nav-forward"]}
                      href="/plan?purpose=partner"
                    >
                      Request copy with quote
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="cred-section"
          id="guide-credentials"
          aria-labelledby="guide-credentials-heading"
        >
          <div className="cred-section-head">
            <div>
              <p className="eyebrow">
                Layer 5 · Field leadership &amp; languages
              </p>
              <h2 id="guide-credentials-heading">
                Guide credentials &amp; languages directory
              </h2>
            </div>
            <p>
              In Nepal, commercial trekking guides train through NATHM or the
              Nepal Mountain Academy and hold renewable Department of Tourism
              guide ID cards; 6,000 m trekking peaks require NMA-certified
              climbing guides; and individual IFMGA/UIAGM guides are certified
              through NNMGA and verifiable at ifmga.info. Below are our named
              team accounts alongside structured credential slots ready for
              verified licence IDs and spoken languages.
            </p>
          </div>

          <div className="cred-guide-grid">
            {guideCredentials.map((guide) => (
              <article className="cred-card cred-guide-card" key={guide.id}>
                <div className="cred-card-head">
                  <div>
                    <p className="cred-kicker">
                      <UserCheck size={15} aria-hidden="true" />
                      {guide.role}
                    </p>
                    <h3>{guide.name}</h3>
                  </div>
                </div>
                <p className="cred-parent">{guide.baseRegion}</p>
                <p className="cred-body">{guide.confirmedSummary}</p>

                <ul
                  className="cred-focus-list"
                  aria-label="Confirmed background"
                >
                  {guide.confirmedFocus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <dl className="cred-meta">
                  <div>
                    <dt>DoT / NATHM Trekking Guide licence</dt>
                    <dd className="cred-tabular">
                      {formatCredentialValue(
                        guide.dotTrekkingLicence.licenceNumber,
                        guide.dotTrekkingLicence.statusLabel
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>Climbing &amp; alpine certifications</dt>
                    <dd>
                      {formatListSlot(guide.alpineAndClimbingCredentials)}
                    </dd>
                  </div>
                  <div>
                    <dt>Wilderness first aid &amp; safety</dt>
                    <dd>{formatListSlot(guide.firstAidAndSafetyTraining)}</dd>
                  </div>
                  <div>
                    <dt>Confirmed spoken languages</dt>
                    <dd>{formatListSlot(guide.spokenLanguages)}</dd>
                  </div>
                </dl>

                <p className="cred-hint">{guide.confirmationNote}</p>
              </article>
            ))}
          </div>

          <div className="cred-steps-panel">
            <h3>How to verify before you book</h3>
            <ol className="cred-steps-grid">
              {verificationSteps.map((step) => (
                <li key={step.title}>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="cred-footer-band"
          aria-labelledby="credentials-next-heading"
        >
          <div className="cred-footer-copy">
            <p className="eyebrow">Direct from Boudha, Kathmandu</p>
            <h2 id="credentials-next-heading">
              Need registration copies or guide details for your group?
            </h2>
            <p>
              Tell our office your travel dates, route and any due-diligence
              checklist your club, school, agency or insurer requires. We will
              reply directly with current company documentation, proposed guide
              credentials and an itemised written quote.
            </p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                transitionTypes={["nav-forward"]}
                href="/plan?purpose=partner"
              >
                Request verification pack
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link
                className="cta cta-outline"
                transitionTypes={["nav-forward"]}
                href="/plan?purpose=guide"
              >
                Ask about guides &amp; languages
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <nav className="cred-related" aria-label="Related pages">
            <h3>Continue reading</h3>
            <div className="article-links">
              <Link transitionTypes={["reading"]} href="/pages/about">
                About Frontier Treks
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/team">
                Meet the team
              </Link>
              <Link transitionTypes={["reading"]} href="/policies">
                Booking, safety &amp; operational policies
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/partnerships">
                Travel partnerships
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/community">
                Community work &amp; RHC
              </Link>
            </div>
          </nav>
        </section>
      </article>
    </PageTurn>
  );
}
