import {
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Mountain,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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

export const TripCard = ({ trip }: { trip: Trip }) => (
  <article>
    <Card className="trip-card">
      <Link href={tripPath(trip)}>
        <div className="card-photo">
          <Image
            src={photoPath(trip.image)}
            alt=""
            fill
            sizes="(max-width: 680px) 92vw, (max-width: 960px) 45vw, 400px"
          />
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
      <TripCard trip={trip} key={trip.slug} />
    ))}
  </div>
);
