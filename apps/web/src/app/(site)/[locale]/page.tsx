import { ArrowRight, ArrowUpRight, Check, FileDown } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";

import { JourneyPrints } from "@/components/journey-prints";
import { PageSchema } from "@/components/page-schema";
import {
  PageTurn,
  RegionCaption,
  SharedLandscape,
} from "@/components/page-turn";
import { RegionIndex } from "@/components/region-index";
import { HomeTripFinder } from "@/components/trip-finder";
import { TripHero } from "@/components/trip-hero";
import { Link } from "@/i18n/navigation";
import { routeMetadata } from "@/lib/page-metadata";
import { regionPath, regionalNotes, regionAnchor } from "@/lib/regions";
import { trips, tripFacets, photoPath } from "@/lib/trips";

export const generateMetadata = async (
  _props: Record<string, never>,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const { metadataBase } = await parent;

  return routeMetadata(
    "/",
    "Frontier Treks | Guided Himalayan treks, climbs & expeditions",
    "Plan a guided trek, 6,000 m peak climb or Himalayan expedition directly with our Kathmandu team. Compare 54 routes across Nepal and beyond and request an itemised written quote.",
    metadataBase !== null
  );
};

const pillars = [
  {
    title: "Boudha direct, no middleman",
    body: "You plan straight with Phurpu AB and our Kathmandu office—the people organising your permits, lodges and guiding team, not an overseas sales desk handing you off on arrival.",
  },
  {
    title: "Paced around your group",
    body: "Every route is a starting point. We adjust walking days, acclimatisation nights and weather buffer days for Lukla flights to suit your experience and schedule.",
  },
  {
    title: "Itemised written quotes",
    body: "Before you commit, we put permits, domestic flights, guide and porter arrangements and expected trail-cash extras in writing so there are no surprises at the trailhead.",
  },
];

const planningSteps = [
  {
    number: "01",
    title: "Share your dates and group",
    body: "Tell us where you are thinking of walking or climbing, roughly when you can travel and who is coming—even if you are still deciding between two routes.",
  },
  {
    number: "02",
    title: "Review a tailored itinerary & quote",
    body: "Our Kathmandu team replies within two Kathmandu business days with a day-by-day schedule matched to your pace, guide options and a clear written quote showing what is included and what stays extra.",
  },
  {
    number: "03",
    title: "Refine together and arrive prepared",
    body: "Adjust rest days, lodges or extensions until the plan fits, then meet your guides in Kathmandu for a pre-trip briefing before heading into the mountains.",
  },
];

const commitments = [
  "Direct conversation with our Boudha, Kathmandu office",
  "Realistic acclimatisation and contingency days discussed upfront",
  "Clear written breakdown of permits, staffing and likely trail extras",
  "No online payment or account needed to ask questions or request a quote",
];

export default function HomePage() {
  const features = [
    "everest-base-camp",
    "annapurna-base-camp",
    "mera-peak",
    "upper-mustang",
  ].flatMap((slug) =>
    trips
      .filter((trip) => trip.slug === slug)
      .map(
        ({
          activity,
          activityId,
          days,
          elevation,
          elevationKindId,
          grade,
          gradeId,
          heroImage,
          image,
          name,
          region,
          regionId,
          slug: tripSlug,
          summary,
        }) => ({
          activity,
          activityId,
          days,
          elevation,
          elevationKindId,
          grade,
          gradeId,
          heroImage,
          image,
          name,
          region,
          regionId,
          slug: tripSlug,
          summary,
        })
      )
  );

  return (
    <PageTurn>
      <div className="home">
        <PageSchema
          name="Frontier Treks"
          description="Guided treks, peak climbs and expeditions across Nepal and the wider Himalayas with a team based in Boudha, Kathmandu."
          path="/"
        />
        <TripHero slides={features} />
        <div className="site-width finder-home">
          <HomeTripFinder facets={tripFacets} />
        </div>
        <section className="site-width value-band">
          <div className="value-intro">
            <div>
              <p className="eyebrow">Why plan directly with Kathmandu</p>
              <h2>
                A route name never tells <em>the whole story</em>
              </h2>
            </div>
            <p>
              Comparing Himalayan operators from abroad is harder than it looks.
              Broad difficulty labels, hidden flight or permit exclusions and
              rushed acclimatisation schedules often sit behind identical route
              titles. We plan directly with you in Boudha so your trip fits your
              group before you book flights.
            </p>
          </div>
          <div className="value-pillars">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="value-pillar">
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="site-width featured">
          <div className="section-heading">
            <h2>
              Three ways into the <em>Himalayas</em>
            </h2>
            <Link
              transitionTypes={["nav-forward"]}
              href="/trips"
              className="text-link"
            >
              View all 54 trips <ArrowRight size={18} />
            </Link>
          </div>
          <JourneyPrints />
        </section>
        <RegionIndex>
          <div className="site-width">
            <div className="regions-title">
              <div>
                <h2>
                  Choose your <em>region</em>
                </h2>
              </div>
              <p>
                Explore twelve Himalayan regions—from accessible foothill trails
                and high-altitude sanctuaries in Nepal to cross-border journeys
                in Tibet, Pakistan and Xinjiang.
              </p>
            </div>
            <div className="region-shelf">
              {regionalNotes.slice(0, 5).map((note) => (
                <SharedLandscape key={note.id} name={`region-${note.id}`}>
                  <Link
                    id={regionAnchor(note.id)}
                    transitionTypes={["nav-forward", `region-${note.id}`]}
                    href={regionPath(note.id)}
                  >
                    <Image
                      src={photoPath(note.image)}
                      alt=""
                      fill
                      sizes="(max-width:900px) 85vw, 43vw"
                    />
                    <span className="panel-spine" aria-hidden="true">
                      {note.name}
                    </span>
                    <RegionCaption region={note.id}>
                      <span>
                        <span className="panel-label">
                          {note.name}
                          <ArrowUpRight size={20} />
                        </span>
                        <span className="panel-caption">{note.headline}</span>
                      </span>
                    </RegionCaption>
                  </Link>
                </SharedLandscape>
              ))}
            </div>
            <div className="more-places">
              {regionalNotes.slice(5).map((note) => (
                <Link
                  key={note.id}
                  id={regionAnchor(note.id)}
                  transitionTypes={["nav-forward"]}
                  href={regionPath(note.id)}
                >
                  {note.name}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
              <Link transitionTypes={["reading"]} href="/discover/beyond-nepal">
                Beyond Nepal <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </RegionIndex>
        <section className="process-band">
          <div className="site-width">
            <div className="process-head">
              <div>
                <p className="eyebrow">How planning works</p>
                <h2>
                  Three steps from idea to <em>trailhead</em>
                </h2>
              </div>
              <p>
                We quote every trip around your actual dates, group size and
                preferred pace rather than forcing you onto a fixed bus
                schedule.
              </p>
            </div>
            <ol className="process-steps">
              {planningSteps.map((step) => (
                <li key={step.number}>
                  <span className="step-num" aria-hidden="true">
                    {step.number}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="process-overview">
              <div>
                <ul className="commitments">
                  {commitments.map((item) => (
                    <li key={item}>
                      <Check size={17} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="detail-actions process-actions">
                  <Link
                    transitionTypes={["nav-forward"]}
                    className="cta cta-accent"
                    href="/plan"
                  >
                    Plan a trip <ArrowUpRight size={19} />
                  </Link>
                  <Link
                    transitionTypes={["reading"]}
                    className="cta cta-outline"
                    href="/policies"
                  >
                    Pricing &amp; policies <ArrowRight size={18} />
                  </Link>
                  <a className="text-link" href="/planning-brief.pdf" download>
                    <FileDown size={19} /> Download group planning sheet (PDF, 1
                    page)
                  </a>
                </div>
              </div>
              <div className="process-photo">
                <Image
                  src="/images/trek-briefing.webp"
                  alt="A Nepali mountain guide and two trekkers seated around a weathered wooden teahouse terrace table with mugs of tea, reviewing a folded topographic map with terraced foothills and distant Himalayan peaks behind"
                  fill
                  sizes="(max-width: 860px) 92vw, 38vw"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="base-story site-width">
          <div className="story-image">
            <Image
              src="/images/boudha.webp"
              alt="The white dome and prayer flags of Boudhanath in Kathmandu"
              fill
              sizes="(max-width: 720px) 92vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">Your guides in Boudha</p>
            <h2>
              Meet us in <em>Kathmandu</em>
            </h2>
            <p>
              Whether you are planning a first teahouse trek, a first
              6,000-metre peak or a multi-week expedition, we talk plainly about
              walking hours, sleeping heights and where an extra rest day makes
              the whole journey stronger.
            </p>
            <p>
              Our founder, Phurpu AB, has guided across Nepal since first
              climbing Island Peak in 1989. Alongside our guiding company, our
              team supports education and community training in remote Bhotkhola
              through our sister organisation, Reaching Himalayas Center—an
              approach we call “Business As Mission.” Travellers of all
              backgrounds are welcome on every trip.
            </p>
            <div className="detail-actions">
              <Link
                transitionTypes={["nav-forward"]}
                className="cta"
                href="/plan"
              >
                Plan a trip <ArrowUpRight size={18} />
              </Link>
              <Link
                transitionTypes={["reading"]}
                className="text-link"
                href="/pages/about"
              >
                About Frontier Treks <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="article-links">
              <Link transitionTypes={["reading"]} href="/discover/team">
                Our team
              </Link>
              <Link transitionTypes={["reading"]} href="/credentials">
                Credentials &amp; licences
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/community">
                Faith and community work
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/partnerships">
                Partner with us
              </Link>
            </div>
          </div>
        </section>
        <section className="guide-promo">
          <div className="site-width">
            <div className="guide-promo-copy">
              <p className="eyebrow">Still comparing options?</p>
              <h2>
                Prepare before you <em>set out</em>
              </h2>
              <p>
                Read practical advice on seasons, Lukla weather buffers and
                route grades, or download a one-page sheet to align your group’s
                dates and questions.
              </p>
            </div>
            <div className="detail-actions">
              <Link
                transitionTypes={["reading"]}
                className="cta"
                href="/pages/travel-guide"
              >
                Read the travel guide <ArrowRight size={20} />
              </Link>
              <a
                className="cta cta-outline"
                href="/planning-brief.pdf"
                download
              >
                <FileDown size={19} /> Group planning sheet (PDF)
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
