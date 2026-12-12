import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

import { PageTurn } from "@/components/page-turn";
import { TripPlanner } from "@/components/trip-planner";
import { contact } from "@/lib/contact";
import { routeMetadata } from "@/lib/page-metadata";
import { activities, durations, regionalNotes } from "@/lib/regions";
import { findTrip } from "@/lib/trips";

export const metadata = routeMetadata(
  "/plan",
  "Plan a trip",
  "Get in touch with Frontier Treks in Kathmandu about your preferred route, dates, experience and group."
);

const purposes = [
  {
    key: "guide",
    title: "Ask about your guide",
    intro:
      "Tell us where you want to walk or climb and when. We can discuss who might be available for your group.",
    next: "Ask about recent experience on the route, language preferences and the qualifications relevant to your trip.",
    prompt:
      "Who could guide our group on this route? What languages do they speak and when did they last lead it?",
  },
  {
    key: "partner",
    title: "Work with Frontier Treks",
    intro:
      "Tell our Kathmandu team about your organisation, the group you have in mind and the support you need.",
    next: "Ask who would lead the trip, which arrangements your organisation would handle and when to expect a proposal.",
  },
  {
    key: "community",
    title: "Ask about community work",
    intro:
      "Tell us which community project interests you and what you’d like to learn from the people involved.",
    next: "Ask which projects are active and who runs them locally. You’ll need an invitation from the organisers to visit.",
  },
  {
    key: "custom",
    title: "Plan a custom trip",
    intro:
      "Start with an idea, a place or simply how many days you have. Include your preferred pace, accommodation and budget range.",
    next: "Ask for a day-by-day plan with transport, accommodation and costs for your group.",
  },
];

interface PlanProps {
  searchParams: Promise<{
    trip?: string;
    region?: string;
    shortlist?: string;
    purpose?: string;
    activity?: string;
    duration?: string;
    idea?: string | string[];
  }>;
}

type Query = Awaited<PlanProps["searchParams"]>;

const customPlan = (query: Query) => {
  const region = regionalNotes.find((note) => note.name === query.region);
  const activity = activities.find((value) => value === query.activity);
  const duration = durations.find((value) => value === query.duration);

  const idea = [query.idea].flat().at(0)?.trim().slice(0, 70);

  const choices = [idea, activity, duration].filter(Boolean).join(" · ");

  return {
    initial: region?.name ?? activity,
    notes: choices
      ? `Could you suggest a route around these preferences? ${choices}`
      : undefined,
  };
};

const resolvePlan = (query: Query) => {
  const trip = findTrip(query.trip);
  const region = regionalNotes.find((note) => note.name === query.region);

  if (trip) {
    return {
      purpose: undefined,
      shortlist: false,
      initial: trip.name,
      notes: trip.question,
      formKey: trip.slug,
    };
  }

  if (region && query.purpose !== "custom") {
    return {
      purpose: undefined,
      shortlist: false,
      initial: region.name,
      notes: region.question,
      formKey: region.name,
    };
  }

  const shortlist = query.shortlist === "1";

  const purpose = shortlist
    ? undefined
    : purposes.find((option) => option.key === query.purpose);

  const { initial, notes } =
    purpose?.key === "custom"
      ? customPlan(query)
      : { initial: undefined, notes: purpose?.prompt };

  return {
    purpose,
    shortlist,
    initial,
    notes,
    formKey: JSON.stringify([purpose?.key, shortlist, initial, notes]),
  };
};

export default async function Plan({ searchParams }: PlanProps) {
  const { purpose, shortlist, initial, notes, formKey } = resolvePlan(
    await searchParams
  );

  return (
    <PageTurn>
      <section className="site-width planner">
        <div className="contact-group">
          <h1>{purpose?.title ?? "Plan a trip"}</h1>
          <p>
            {purpose?.intro ??
              "Tell our Kathmandu team where you’d like to go, when you can travel and who’s coming with you."}
          </p>
          <Image
            className="planner-photo"
            alt=""
            src="/images/map.webp"
            width={760}
            height={320}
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
          <h2>What to ask</h2>
          <p>
            {purpose?.next ??
              "Ask for an itinerary and a quote for your group. Check where the trip starts and ends, what the price includes and how much time to allow for transfers."}
          </p>
          <p>
            Your draft stays on this page until you open your email app or copy
            the message. You decide when to send it.
          </p>
          {(!purpose || purpose.key === "custom") && (
            <a
              className="text-link worksheet"
              href="/planning-brief.pdf"
              download
            >
              <FileDown size={20} /> Group planning sheet (PDF, 1 page)
            </a>
          )}
        </section>
        <TripPlanner
          key={formKey}
          purpose={purpose?.key}
          shortlist={shortlist}
          initial={initial}
          notes={notes}
        />
      </section>
    </PageTurn>
  );
}
