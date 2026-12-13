import type { ReactNode } from "react";

import { routeElevation } from "@/lib/route-elevation";
import type { Trip } from "@/lib/trip-model";

type FactTrip = Pick<Trip, "activityId" | "days" | "elevation" | "grade">;

export const RouteFacts = ({
  trip,
  children,
}: {
  trip: FactTrip;
  children?: ReactNode;
}) => {
  const elevation = routeElevation(trip);

  return (
    <dl className="route-facts">
      <div>
        <dt>Length</dt>
        <dd>
          {trip.days} {trip.days === 1 ? "day" : "days"}
        </dd>
      </div>
      <div>
        <dt>{elevation.label}</dt>
        <dd>{elevation.value}</dd>
      </div>
      <div>
        <dt>
          {trip.activityId === "helicopter-tour" ? "Travel mode" : "Grade"}
        </dt>
        <dd>
          {trip.activityId === "helicopter-tour" ? "Helicopter" : trip.grade}
        </dd>
      </div>
      {children}
    </dl>
  );
};
