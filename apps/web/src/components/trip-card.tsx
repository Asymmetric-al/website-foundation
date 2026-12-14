import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { ReactNode } from "react";

import { SharedLandscape } from "@/components/page-turn";
import { SaveTrip } from "@/components/saved-trips";
import { TripFacts } from "@/components/trip-facts";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { photoBlurProps } from "@/lib/image-placeholders";
import type { Trip } from "@/lib/trip-model";
import { photoPath, tripPath } from "@/lib/trip-paths";

const TripPhoto = ({ trip }: { trip: Trip }) => (
  <div className="card-photo">
    <Image
      alt=""
      fill
      sizes="(max-width: 680px) 92vw, (max-width: 960px) 45vw, 400px"
      src={photoPath(trip.image)}
      {...photoBlurProps(trip.image)}
    />
    <Badge className="activity-label">{trip.activity}</Badge>
  </div>
);

const TripCard = ({
  trip,
  children,
  transitionTypes,
}: {
  trip: Trip;
  children: ReactNode;
  transitionTypes: string[];
}) => {
  const tCommon = useTranslations("Common");

  return (
    <article>
      <Card className="trip-card">
        <Link href={tripPath(trip)} transitionTypes={transitionTypes}>
          {children}
          <CardHeader>
            <span className="card-region">
              {tCommon(`regionLocations.${trip.regionId}`)}
            </span>
            <h3>
              {trip.name}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={22} />
            </h3>
            {trip.angle !== undefined && (
              <p className="card-angle">{trip.angle}</p>
            )}
            <TripFacts trip={trip} />
          </CardHeader>
        </Link>
        <SaveTrip name={trip.name} slug={trip.slug} />
      </Card>
    </article>
  );
};

export const TripGrid = ({ items }: { items: Trip[] }) => (
  <div className="trip-grid">
    {items.map((trip) => (
      <TripCard
        key={trip.slug}
        transitionTypes={["nav-forward", `trip-${trip.slug}`]}
        trip={trip}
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
      <TripCard key={trip.slug} transitionTypes={["reading"]} trip={trip}>
        <TripPhoto trip={trip} />
      </TripCard>
    ))}
  </div>
);
