import { Mail, MapPin, Phone } from "lucide-react";

import { TripPlanner } from "@/components/trip-planner";
import { contact } from "@/lib/contact";
import { routeMetadata } from "@/lib/page-metadata";
import { findTrip } from "@/lib/trips";

export const metadata = routeMetadata(
  "/plan",
  "Plan a trip",
  "Get in touch with Frontier Treks in Kathmandu about your preferred route, dates, experience and group."
);

interface PlanProps {
  searchParams: Promise<{ trip?: string }>;
}

export default async function Plan({ searchParams }: PlanProps) {
  const query = await searchParams;
  const trip = findTrip(query.trip);

  return (
    <section className="site-width planner">
      <div>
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
      <TripPlanner key={trip?.slug} initial={trip?.name} />
    </section>
  );
}
