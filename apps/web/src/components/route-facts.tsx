import type { Trip } from "@/lib/trips";

export const RouteFacts = ({ trip }: { trip: Trip }) => (
  <dl className="route-facts">
    <div>
      <dt>Length</dt>
      <dd>{trip.days} days</dd>
    </div>
    <div>
      <dt>High point</dt>
      <dd>{trip.altitude}</dd>
    </div>
    <div>
      <dt>Grade</dt>
      <dd>{trip.grade}</dd>
    </div>
  </dl>
);
