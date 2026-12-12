import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { TripGrid } from "@/components/trip-card";
import { activities } from "@/lib/regions";
import { tripPath } from "@/lib/trips";
import type { Trip } from "@/lib/trips";

export const TripDirectory = ({ items }: { items: Trip[] }) => {
  if (items.length <= 8) {
    return <TripGrid items={items} />;
  }

  const groups = activities
    .map((activity) => ({
      activity,
      id: activity.toLowerCase().replaceAll(" ", "-"),
      routes: items
        .filter((trip) => trip.activity === activity)
        .toSorted((a, b) => a.days - b.days),
    }))
    .filter((group) => group.routes.length > 0);

  return (
    <div className="directory">
      {groups.length > 1 && (
        <nav aria-label="Jump to an activity">
          {groups.map((group) => (
            <a key={group.id} href={`#${group.id}`}>
              {group.activity} ({group.routes.length}){" "}
              <ArrowDown aria-hidden size={15} />
            </a>
          ))}
        </nav>
      )}
      {groups.map(({ id, activity, routes }) => (
        <section key={id} id={id}>
          <div className="directory-heading">
            <h2>{activity}</h2>
            {routes.length > 1 && <span>Shortest first</span>}
          </div>
          {routes.length <= 3 ? (
            <TripGrid items={routes} />
          ) : (
            <>
              <TripGrid items={routes.slice(0, 3)} />
              <div className="directory-list">
                {routes.slice(3).map((trip) => (
                  <article key={trip.slug}>
                    <Link href={tripPath(trip)}>
                      <div>
                        <span>{trip.region}</span>
                        <h3>
                          {trip.name} <ArrowUpRight aria-hidden size={17} />
                        </h3>
                      </div>
                      <RouteFacts trip={trip} />
                    </Link>
                    <SaveTrip slug={trip.slug} name={trip.name} />
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      ))}
    </div>
  );
};
