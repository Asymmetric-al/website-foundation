import { FileDown, Mail, MapPin, Phone } from "lucide-react";

import { TripPlanner } from "@/components/trip-planner";
import { contact } from "@/lib/contact";
import { routeMetadata } from "@/lib/page-metadata";
import { regionalNotes } from "@/lib/regions";
import { findTrip } from "@/lib/trips";

export const metadata = routeMetadata(
  "/plan",
  "Plan a trip",
  "Get in touch with Frontier Treks in Kathmandu about your preferred route, dates, experience and group."
);

interface PlanProps {
  searchParams: Promise<{ trip?: string; region?: string; shortlist?: string }>;
}

export default async function Plan({ searchParams }: PlanProps) {
  const query = await searchParams;
  const trip = findTrip(query.trip);

  const region = regionalNotes.find((note) => note.name === query.region);

  const shortlist = !trip && !region && query.shortlist === "1";

  return (
    <section className="site-width planner">
      <div className="contact-group">
        <h1>Plan a trip</h1>
        <p>
          Tell us where you’d like to go. Our Kathmandu team can help with
          dates, a route for your group and a quote.
        </p>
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
        <h2>What happens next?</h2>
        <p>
          Use the reply to compare walking times, overnight stops and what the
          price includes. Sending an enquiry leaves you free to change your
          plans.
        </p>
        <p>
          The form keeps your details on this page. If you use webmail, copy the
          message and the address above.
        </p>
        <a className="text-link worksheet" href="/planning-brief.pdf" download>
          <FileDown size={20} /> Group planning sheet (PDF, 1 page)
        </a>
      </section>
      <TripPlanner
        key={trip?.slug ?? region?.name ?? (shortlist ? "saved" : "custom")}
        shortlist={shortlist}
        initial={trip?.name ?? region?.name}
        notes={trip?.question ?? region?.question}
      />
    </section>
  );
}
