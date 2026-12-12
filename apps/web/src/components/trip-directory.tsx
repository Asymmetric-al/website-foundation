import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { TripGrid } from "@/components/trip-card";
import { activities } from "@/lib/regions";
import { photoPath, tripPath } from "@/lib/trips";
import type { Trip } from "@/lib/trips";

export const TripDirectory = ({
  items,
  compact = false,
}: {
  items: Trip[];
  compact?: boolean;
}) => {
  if (!compact && items.length <= 8) {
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
          {!compact && <TripGrid items={routes.slice(0, 3)} />}
          {(compact || routes.length > 3) && (
            <div className="directory-list">
              {routes.slice(compact ? 0 : 3).map((trip) => (
                <ViewTransition
                  key={trip.slug}
                  name={`row-${trip.slug}`}
                  default="none"
                  share={{ rearrange: "same-row", default: "none" }}
                >
                  <article>
                    <Link
                      transitionTypes={["nav-forward"]}
                      href={tripPath(trip)}
                    >
                      <div>
                        <Image
                          className="row-scene"
                          width={110}
                          height={78}
                          src={photoPath(trip.image)}
                          alt=""
                        />
                        <span>{trip.region}</span>
                        <h3>
                          {trip.name} <ArrowUpRight aria-hidden size={17} />
                        </h3>
                      </div>
                      <RouteFacts trip={trip} />
                    </Link>
                    <SaveTrip slug={trip.slug} name={trip.name} />
                  </article>
                </ViewTransition>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
};
