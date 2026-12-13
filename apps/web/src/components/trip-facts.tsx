import {
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Compass,
  Mountain,
} from "lucide-react";

import { routeElevation } from "@/lib/route-elevation";
import type { Trip } from "@/lib/trip-model";

export const TripFacts = ({
  trip,
}: {
  trip: Pick<Trip, "activityId" | "days" | "elevation" | "grade">;
}) => {
  const elevation = routeElevation(trip);

  const GradeIcon =
    trip.activityId === "helicopter-tour"
      ? Compass
      : ChartNoAxesColumnIncreasing;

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
        <GradeIcon aria-hidden="true" />
        {trip.grade}
      </li>
    </ul>
  );
};
