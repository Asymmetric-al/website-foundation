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
import Link from "next/link";

import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import { contact } from "@/lib/contact";
import { routeMetadata } from "@/lib/page-metadata";
import {
  atAGlance,
  cancellationFormula,
  cancellationTiers,
  changeAndRefundClauses,
  confirmationSteps,
  disruptionClauses,
  evacuationStages,
  insuranceTiers,
  insuranceVerificationNote,
  operationalLimits,
  paymentMethods,
  paymentTerms,
  policyAnchors,
  policyPageMeta,
  pricingBands,
  pricingBasisPoints,
  rescueIntegrityNote,
  responsePolicy,
  shortNoticePaymentNote,
  standardExclusions,
  standardInclusions,
  statutoryRightsNote,
  trailCashGuide,
  workedExamples,
} from "@/lib/policies";

export const generateMetadata = async (
  _props: Record<string, never>,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const { metadataBase } = await parent;

  return routeMetadata(
    policyPageMeta.path,
    policyPageMeta.title,
    policyPageMeta.description,
    metadataBase !== null
  );
};

export default function PoliciesPage() {
  return (
    <PageTurn>
      <article className="site-width policy-page">
        <PageSchema
          path={policyPageMeta.path}
          name={policyPageMeta.title}
          description={policyPageMeta.description}
        />

        <header className="policy-hero">
          <p className="eyebrow">{policyPageMeta.eyebrow}</p>
          <h1>
            Pricing, booking &amp;{" "}
            <em className="field-voice">safety policies</em>
          </h1>
          <p className="policy-lede">{policyPageMeta.intro}</p>
          <div className="detail-actions">
            <Link
              className="cta cta-accent"
              transitionTypes={["nav-forward"]}
              href="/plan"
            >
              Request an itemised quote{" "}
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link
              className="cta cta-outline"
              transitionTypes={["reading"]}
              href="/trips"
            >
              Browse 54 trips <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </header>

        <section className="policy-glance" aria-labelledby="glance-heading">
          <div className="policy-glance-head">
            <h2 id="glance-heading">At a glance</h2>
            <p>
              Six practical commitments across every trek, peak climb,
              expedition, helicopter trip and cross-border journey we plan from
              Kathmandu.
            </p>
          </div>
          <div className="policy-glance-grid">
            {atAGlance.map((item) => (
              <a
                className="policy-glance-card"
                href={item.href}
                key={item.href}
              >
                <span className="policy-tag">{item.topic}</span>
                <h3>{item.summary}</h3>
                <p>{item.detail}</p>
                <span className="policy-glance-more">
                  Read full terms <ArrowRight aria-hidden="true" size={16} />
                </span>
              </a>
            ))}
          </div>
        </section>

        <nav className="trail-index" aria-label="Policy sections">
          {policyAnchors.map((anchor) => (
            <a href={`#${anchor.id}`} key={anchor.id}>
              {anchor.label}
            </a>
          ))}
        </nav>

        <section className="policy-section" id="pricing">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">01 · Indicative pricing</p>
              <h2>
                Indicative pricing bands <em className="field-voice">(USD)</em>
              </h2>
            </div>
            <p>
              Every journey is quoted in writing for your exact dates, group
              size, permits and support style. Use these USD planning bands to
              budget realistically before requesting an itemised proposal.
            </p>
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
                <p className="policy-price">{band.bandUsd}</p>
                <dl className="policy-dl">
                  <div>
                    <dt>Typical routes</dt>
                    <dd>{band.examples}</dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>{band.duration}</dd>
                  </div>
                  <div>
                    <dt>Pricing basis</dt>
                    <dd>{band.basis}</dd>
                  </div>
                  <div>
                    <dt>Key assumptions</dt>
                    <dd>{band.assumptions}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="cost-pair">
            <div>
              <h3>Typically included in our written quotes</h3>
              <ul>
                {standardInclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Usually excluded (budget separately)</h3>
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
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="policy-section" id="booking">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">02 · Booking &amp; payments</p>
              <h2>
                Deposits, deadlines &amp;{" "}
                <em className="field-voice">payment fees</em>
              </h2>
            </div>
            <p>
              Deposit percentages and final balance dates reflect when Nepali
              and neighbouring authorities require permits, climbing royalties,
              flights and local crews to be funded.
            </p>
          </div>

          <div className="policy-basis-grid">
            {confirmationSteps.map((step) => (
              <div className="policy-card" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>

          <h3 className="policy-subhead">
            Deposit &amp; final balance schedule by trip category
          </h3>
          <div className="policy-schedule-grid">
            {paymentTerms.map((term) => (
              <div className="policy-card" key={term.category}>
                <h4>{term.category}</h4>
                <dl className="policy-dl">
                  <div>
                    <dt>Deposit to confirm</dt>
                    <dd>{term.deposit}</dd>
                  </div>
                  <div>
                    <dt>Final balance due</dt>
                    <dd>{term.balanceDue}</dd>
                  </div>
                  <div>
                    <dt>Why timing differs</dt>
                    <dd>{term.rationale}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="trip-caveat">{shortNoticePaymentNote}</p>

          <h3 className="policy-subhead">
            Accepted payment methods &amp; fee allocation
          </h3>
          <div className="policy-method-grid">
            {paymentMethods.map((method) => (
              <div className="policy-card" key={method.name}>
                <h4>{method.name}</h4>
                <dl className="policy-dl">
                  <div>
                    <dt>Availability</dt>
                    <dd>{method.availability}</dd>
                  </div>
                  <div>
                    <dt>Bank &amp; card fees</dt>
                    <dd>{method.fees}</dd>
                  </div>
                  <div>
                    <dt>Important check</dt>
                    <dd>{method.notes}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section className="policy-section" id="cancellations">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">03 · Cancellations &amp; refunds</p>
              <h2>
                Cancellations, changes &amp;{" "}
                <em className="field-voice">refund calculation</em>
              </h2>
            </div>
            <p>
              When plans change, you deserve arithmetic you can check yourself—
              never double-charged permits, and clear options to postpone or
              transfer your trip where permits allow.
            </p>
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
                      {tier.category} cancellation schedule
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Written notice received</th>
                        <th scope="col">Fee on remaining land fee (L)</th>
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

          <h3 className="policy-subhead">
            Worked examples (showing zero double-counting)
          </h3>
          <div className="policy-examples-grid">
            {workedExamples.map((example) => (
              <div className="policy-card" key={example.title}>
                <h4>{example.title}</h4>
                <p>{example.scenario}</p>
                <ul className="policy-callout-list">
                  {example.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
                <p className="policy-example-outcome">{example.outcome}</p>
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
              <p className="eyebrow">04 · Weather &amp; disruptions</p>
              <h2>
                Flights, route changes &amp;{" "}
                <em className="field-voice">force majeure</em>
              </h2>
            </div>
            <p>
              Himalayan travel runs on weather windows, narrow mountain
              airstrips and seasonal government clearances. Here is how we
              handle changes before and during your journey.
            </p>
          </div>

          <div className="policy-clause-stack">
            {disruptionClauses.map((clause) => (
              <div className="policy-card" key={clause.title}>
                <h3>{clause.title}</h3>
                <p>{clause.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="policy-section" id="safety">
          <div className="policy-section-head">
            <div>
              <p className="eyebrow">05 · Insurance &amp; evacuation</p>
              <h2>
                Mandatory insurance &amp;{" "}
                <em className="field-voice">evacuation reality</em>
              </h2>
            </div>
            <p>
              Good mountain safety starts with unhurried acclimatisation and
              early honesty—not marketing promises about helicopters. Every
              traveller must carry policy cover matched to their route height
              and technical tier.
            </p>
          </div>

          <div className="policy-insurance-grid">
            {insuranceTiers.map((tier) => (
              <div className="policy-card" key={tier.tier}>
                <span className="policy-tag">{tier.elevation}</span>
                <h3>{tier.tier}</h3>
                <dl className="policy-dl">
                  <div>
                    <dt>Applies to</dt>
                    <dd>{tier.examples}</dd>
                  </div>
                  <div>
                    <dt>Medical cover</dt>
                    <dd>{tier.medicalMinimum}</dd>
                  </div>
                  <div>
                    <dt>Evacuation &amp; SAR</dt>
                    <dd>{tier.evacuationMinimum}</dd>
                  </div>
                  <div>
                    <dt>Required wording</dt>
                    <dd>{tier.policyWording}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="trip-caveat">{insuranceVerificationNote}</p>

          <h3 className="policy-subhead">
            How emergency care &amp; evacuation actually work (4 stages)
          </h3>
          <ol className="policy-stages">
            {evacuationStages.map((stage) => (
              <li className="policy-card" key={stage.step}>
                <span className="step-num" aria-hidden="true">
                  {stage.step}
                </span>
                <h4>{stage.title}</h4>
                <p>{stage.body}</p>
              </li>
            ))}
          </ol>

          <div className="policy-callout">
            <h3>
              <ShieldAlert aria-hidden="true" size={20} /> Rescue integrity
              &amp; real-world operational limits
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
              <p className="eyebrow">06 · Reply times &amp; contact</p>
              <h2>
                When you will hear <em className="field-voice">from Boudha</em>
              </h2>
            </div>
            <p>
              Your enquiry is read by our office team and senior guides in
              Kathmandu—never an automated bot or overseas call centre.
            </p>
          </div>

          <div className="policy-response-card">
            <div>
              <dl className="policy-dl policy-response-meta">
                <div>
                  <dt>
                    <Clock aria-hidden="true" size={16} /> Enquiry reply target
                  </dt>
                  <dd>{responsePolicy.target}</dd>
                </div>
                <div>
                  <dt>Kathmandu office hours</dt>
                  <dd>{responsePolicy.hours}</dd>
                </div>
              </dl>
              <p>{responsePolicy.closedNote}</p>
              <p>{responsePolicy.complexNote}</p>
            </div>
            <div className="policy-response-direct">
              <h3>Urgent pre-departure or on-trip questions</h3>
              <p>{responsePolicy.urgentNote}</p>
              <address className="policy-contact-list">
                <a href={`mailto:${contact.email}`}>
                  <Mail aria-hidden="true" size={18} />
                  {contact.email}
                </a>
                <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
                  <Phone aria-hidden="true" size={18} />
                  {contact.phone}
                </a>
                <span>
                  <MapPin aria-hidden="true" size={18} />
                  {contact.address}
                </span>
              </address>
            </div>
          </div>
        </section>

        <section className="policy-next-band" aria-labelledby="next-steps-head">
          <div>
            <p className="eyebrow">Ready to check your route &amp; quote?</p>
            <h2 id="next-steps-head">
              Ask our Kathmandu team for a written proposal
            </h2>
            <p>
              Share your rough dates, group size and experience—we reply with a
              day-by-day plan, sleeping elevations, inclusions, exclusions and
              confirmed payment terms before you book a flight.
            </p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                transitionTypes={["nav-forward"]}
                href="/plan"
              >
                Plan a trip <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
              <a
                className="cta cta-outline"
                href="/planning-brief.pdf"
                download
              >
                <FileDown aria-hidden="true" size={18} /> Group planning sheet
                (PDF)
              </a>
            </div>
            <nav aria-label="Related guides" className="article-links">
              <Link transitionTypes={["reading"]} href="/trips">
                Browse 54 trips
              </Link>
              <Link transitionTypes={["reading"]} href="/credentials">
                Credentials &amp; operational standards
              </Link>
              <Link transitionTypes={["reading"]} href="/pages/travel-guide">
                Nepal travel guide
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/partnerships">
                Group &amp; agency partnerships
              </Link>
            </nav>
          </div>
        </section>
      </article>
    </PageTurn>
  );
}
