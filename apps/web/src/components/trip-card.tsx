import {
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Mountain,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { SharedLandscape } from "@/components/page-turn";
import { SaveTrip } from "@/components/saved-trips";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { routeElevation } from "@/lib/route-elevation";
import { photoPath, tripPath } from "@/lib/trips";
import type { Trip } from "@/lib/trips";

export const TripFacts = ({ trip }: { trip: Trip }) => {
  const elevation = routeElevation(trip);

  return (
    <ul className="trip-facts">
      <li>
        <CalendarDays aria-hidden="true" />
        {trip.days} {trip.days === 1 ? "day" : "days"}
      </li>
      <li>
        <Mountain aria-hidden="true" />
        <span className="sr-only">{elevation.label} </span>
        {elevation.value}
      </li>
      <li>
        <ChartNoAxesColumnIncreasing aria-hidden="true" />
        {trip.grade}
      </li>
    </ul>
  );
};

const TripPhoto = ({ trip }: { trip: Trip }) => (
  <Image
    src={photoPath(trip.image)}
    alt=""
    fill
    sizes="(max-width: 680px) 92vw, (max-width: 960px) 45vw, 400px"
  />
);

const TripCard = ({
  trip,
  children,
  transitionTypes,
}: {
  trip: Trip;
  children: ReactNode;
  transitionTypes: string[];
}) => (
  <article>
    <Card className="trip-card">
      <Link transitionTypes={transitionTypes} href={tripPath(trip)}>
        <div className="card-photo">
          {children}
          <Badge className="activity-label">{trip.activity}</Badge>
        </div>
        <CardHeader>
          <h3>
            {trip.name}
            <ArrowUpRight aria-hidden="true" size={22} />
          </h3>
          <TripFacts trip={trip} />
        </CardHeader>
      </Link>
      <SaveTrip slug={trip.slug} name={trip.name} />
    </Card>
  </article>
);

export const TripGrid = ({ items }: { items: Trip[] }) => (
  <div className="trip-grid">
    {items.map((trip) => (
      <TripCard
        trip={trip}
        key={trip.slug}
        transitionTypes={["nav-forward", `trip-${trip.slug}`]}
      >
        <SharedLandscape name={`trip-${trip.slug}`}>
          <TripPhoto trip={trip} />
        </SharedLandscape>
      </TripCard>
    ))}
  </div>
);

// A cancelled navigation can leave its transition type on the winning render.
// Related cards are peers and must never receive the abandoned hero image.
export const RelatedTrips = ({ items }: { items: Trip[] }) => (
  <div className="trip-grid">
    {items.map((trip) => (
      <TripCard trip={trip} key={trip.slug} transitionTypes={["reading"]}>
        <TripPhoto trip={trip} />
      </TripCard>
    ))}
  </div>
);
