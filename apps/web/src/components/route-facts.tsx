import type { Trip } from "@/lib/trips";

export const RouteFacts = ({ trip }: { trip: Trip }) => (
  <dl className="route-facts">
    <div>
      <dt>Length</dt>
      <dd>
        {trip.days} {trip.days === 1 ? "day" : "days"}
      </dd>
    </div>
    <div>
      <dt>High point</dt>
      <dd>{trip.altitude}</dd>
    </div>
    <div>
      <dt>{trip.activity === "Helicopter tour" ? "Travel mode" : "Grade"}</dt>
      <dd>{trip.activity === "Helicopter tour" ? "Helicopter" : trip.grade}</dd>
    </div>
  </dl>
);
