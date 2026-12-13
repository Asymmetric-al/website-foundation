import { ArrowRight, FileDown, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";

import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import {
  CommunityEnquiryForm,
  PartnerEnquiryForm,
  ShortlistTripPlanner,
  TripEnquiryForm,
} from "@/components/trip-planner";
import { Link } from "@/i18n/navigation";
import {
  englishActivityLabels,
  englishCustomTopicLabels,
  englishDurationLabels,
  normalizeActivityId,
  normalizeCustomTopicId,
  normalizeDurationId,
  normalizeRegionId,
} from "@/lib/canonical-ids";
import { contact } from "@/lib/contact";
import { routeMetadata } from "@/lib/page-metadata";
import { regionalNotes } from "@/lib/regions";
import { describeShortlist } from "@/lib/trip-paths";
import type { PlannerTrip } from "@/lib/trip-paths";
import { findTrip, trips } from "@/lib/trips";

const plannerTrips: PlannerTrip[] = trips.map(
  ({ englishName, name, question, slug }) => ({
    englishName,
    name,
    question,
    slug,
  })
);

export const generateMetadata = async (
  _props: PlanProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const { metadataBase } = await parent;

  return routeMetadata(
    "/plan",
    "Plan a trip",
    "Start an email draft directly to our Kathmandu team with your preferred route, dates, experience and group size. Request a tailored itinerary and written quote.",
    metadataBase !== null
  );
};

const purposes = [
  {
    key: "guide",
    title: "Ask about your guide",
    intro:
      "Tell our Kathmandu team where you want to walk or climb and roughly when. We’ll reply with who is available to lead your group and their recent experience on the route.",
    next: "Helpful to mention: preferred languages, past altitude or climbing experience and any pacing or group priorities.",
    prompt:
      "Who could guide our group on this route? What languages do they speak and when did they last lead it?",
  },
  {
    key: "partner",
    title: "Work with Frontier Treks",
    intro:
      "Tell our Kathmandu office about your agency, church, school or club, the group you have in mind and which ground logistics you want us to handle.",
    next: "Helpful to mention: group size, target dates, whether you need full guiding or Base Camp/ground logistics and what you need in a written proposal.",
  },
  {
    key: "community",
    title: "Ask about community work",
    intro:
      "Write to us about Reaching Himalayas Center or our community work in Bhotkhola and what you’d like to learn from the people involved.",
    next: "Helpful to know: Frontier Treks and Reaching Himalayas Center are separate organisations, and visits to schools or community projects are strictly by local invitation.",
  },
  {
    key: "custom",
    title: "Plan a custom trip",
    intro:
      "Start with a region, a rough idea or simply how many days you have in Nepal or beyond. We’ll propose a practical route and itemised written quote around your group.",
    next: "Helpful to mention: total days available (including buffer days), walking pace, lodge or camping preferences and an indicative budget range.",
  },
];

interface PlanProps {
  searchParams: Promise<{
    trip?: string | string[];
    trips?: string | string[];
    region?: string | string[];
    shortlist?: string | string[];
    purpose?: string | string[];
    activity?: string | string[];
    duration?: string | string[];
    topic?: string | string[];
    idea?: string | string[];
  }>;
}

type Query = Awaited<PlanProps["searchParams"]>;

const firstParam = (value: string | string[] | undefined) =>
  [value].flat().find((entry): entry is string => typeof entry === "string");

const customPlan = (query: Query) => {
  const regionId = normalizeRegionId(firstParam(query.region));
  const activityId = normalizeActivityId(firstParam(query.activity));
  const durationId = normalizeDurationId(firstParam(query.duration));

  const topicId = normalizeCustomTopicId(
    firstParam(query.topic) ?? firstParam(query.idea)
  );

  const region = regionalNotes.find((note) => note.id === regionId);
  const activity = activityId ? englishActivityLabels[activityId] : undefined;
  const duration = durationId ? englishDurationLabels[durationId] : undefined;

  const idea = topicId
    ? englishCustomTopicLabels[topicId]
    : firstParam(query.idea)?.trim().slice(0, 70);

  const choices = [idea, activity, duration].filter(Boolean).join(" · ");

  return {
    initial: region?.name ?? activity,
    notes: choices
      ? `Could you suggest a route around these preferences? ${choices}`
      : undefined,
  };
};

const resolvePlan = (query: Query) => {
  const tripParam = firstParam(query.trip);
  const regionId = normalizeRegionId(firstParam(query.region));
  const purposeParam = firstParam(query.purpose);
  const shortlistParam = firstParam(query.shortlist);

  const trip = findTrip(tripParam);
  const region = regionalNotes.find((note) => note.id === regionId);

  if (trip) {
    return {
      purpose: undefined,
      useBrowserShortlist: false,
      initial: trip.name,
      notes: trip.question,
      formKey: trip.slug,
    };
  }

  if (region && purposeParam !== "custom") {
    return {
      purpose: undefined,
      useBrowserShortlist: false,
      initial: region.name,
      notes: region.question,
      formKey: region.name,
    };
  }

  const shortlist = shortlistParam === "1";

  const sharedSlugs = new Set(
    [query.trips]
      .flat()
      .filter((value): value is string => typeof value === "string")
      .flatMap((value) => value.split(","))
      .map((slug) => slug.trim())
      .filter(Boolean)
  );

  if (sharedSlugs.size > 0) {
    const selected = plannerTrips.filter(({ slug }) => sharedSlugs.has(slug));
    const { initial, notes } = describeShortlist(selected);

    return {
      purpose: undefined,
      useBrowserShortlist: false,
      initial,
      notes,
      formKey: JSON.stringify(["shared", [...sharedSlugs]]),
    };
  }

  if (shortlist) {
    return {
      purpose: undefined,
      useBrowserShortlist: true,
      initial: undefined,
      notes: undefined,
      formKey: "browser-shortlist",
    };
  }

  const purpose = purposes.find((option) => option.key === purposeParam);

  const { initial, notes } =
    purpose?.key === "custom"
      ? customPlan(query)
      : { initial: undefined, notes: purpose?.prompt };

  return {
    purpose,
    useBrowserShortlist: false,
    initial,
    notes,
    formKey: JSON.stringify([purpose?.key, initial, notes]),
  };
};

export default async function Plan({ searchParams }: PlanProps) {
  const { purpose, useBrowserShortlist, initial, notes, formKey } = resolvePlan(
    await searchParams
  );

  const showWorksheet = purpose?.key !== "community";

  const renderPlanner = () => {
    if (useBrowserShortlist) {
      return <ShortlistTripPlanner key={formKey} plannerTrips={plannerTrips} />;
    }

    if (purpose?.key === "partner") {
      return <PartnerEnquiryForm key={formKey} />;
    }

    if (purpose?.key === "community") {
      return <CommunityEnquiryForm key={formKey} />;
    }

    const mode =
      purpose?.key === "custom" || purpose?.key === "guide"
        ? purpose.key
        : "trip";

    return (
      <TripEnquiryForm
        key={formKey}
        mode={mode}
        initial={initial}
        notes={notes}
      />
    );
  };

  return (
    <PageTurn>
      <section className="site-width planner">
        <PageSchema
          path="/plan"
          type="ContactPage"
          name={purpose?.title ?? "Plan a trip"}
          description={
            purpose?.intro ??
            "Start an email draft directly to our Kathmandu team with your preferred route, dates, experience and group size. Request a tailored itinerary and written quote."
          }
        />
        <div className="contact-group">
          <p className="eyebrow">Direct to Boudha, Kathmandu</p>
          <h1>{purpose?.title ?? "Plan a trip"}</h1>
          <p>
            {purpose?.intro ??
              "Tell our Kathmandu team where you’d like to travel, roughly when you can go and who is coming. We’ll reply with a suggested itinerary, guide options and an itemised written quote."}
          </p>
          <p className="planner-reassurance">
            No account or online payment needed. This form prepares an editable
            email draft on your device—nothing is sent until you choose.
          </p>
          <Image
            className="planner-photo"
            alt="A Nepali mountain guide and two trekkers seated around a weathered wooden teahouse terrace table with mugs of tea, reviewing a folded topographic map with terraced foothills and distant Himalayan peaks behind"
            src="/images/trek-briefing.webp"
            sizes="(max-width: 900px) 92vw, 550px"
            width={1248}
            height={832}
            preload
            fetchPriority="high"
          />
          <address>
            <a href={`mailto:${contact.email}`}>
              <Mail size={18} />
              {contact.email}
            </a>
            <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
              <Phone size={18} />
              {contact.phone}
            </a>
            <span>
              <MapPin size={18} />
              {contact.address}
            </span>
          </address>
        </div>
        <section className="next-steps">
          <h2>How planning works</h2>
          <ol className="planner-steps">
            <li>
              <strong>Build and edit your email draft</strong> using the form,
              then send it from your own email app or webmail.
            </li>
            <li>
              <strong>Receive a direct Kathmandu reply</strong> within two
              Kathmandu business days (Sunday–Friday, NPT) with day-by-day route
              options, realistic pacing and a line-by-line quote.
            </li>
            <li>
              <strong>Refine at your own pace</strong>—adjust rest days, lodges
              or extensions until everything fits before committing.
            </li>
          </ol>
          <p>
            {purpose?.next ??
              "Helpful to ask: start and finish points, longest walking days, sleeping elevations, exact inclusions and how many buffer days to leave for domestic flights."}
          </p>
          {showWorksheet && (
            <a
              className="text-link worksheet"
              href="/planning-brief.pdf"
              download
            >
              <FileDown size={20} /> Group planning sheet (PDF, 1 page)
            </a>
          )}
          <div className="article-links">
            <Link transitionTypes={["reading"]} href="/policies">
              Pricing, booking &amp; safety policies <ArrowRight size={17} />
            </Link>
            <Link transitionTypes={["reading"]} href="/credentials">
              Credentials &amp; licences <ArrowRight size={17} />
            </Link>
          </div>
        </section>
        {renderPlanner()}
      </section>
    </PageTurn>
  );
}
