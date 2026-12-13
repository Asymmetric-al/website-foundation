import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ViewTransition } from "react";

import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { TripGrid } from "@/components/trip-card";
import { Link } from "@/i18n/navigation";
import { activityIds, englishActivityLabels } from "@/lib/canonical-ids";
import type { ActivityId } from "@/lib/canonical-ids";
import { photoPath, tripPath } from "@/lib/trips";
import type { Trip } from "@/lib/trips";

const activityNotes = new Map<ActivityId, string>([
  [
    "trekking",
    "Teahouse and camping trails across Nepal—from 3,210 m foothill viewpoints to 5,000 m+ and glaciated 6,000 m passes.",
  ],
  [
    "peak-climbing",
    "6,000 m Nepal peaks combining multi-day treks with roped glacier and fixed-line summit climbing.",
  ],
  [
    "expedition",
    "6,800 m to 8,849 m mountaineering objectives—quoted as Base Camp logistics or full guided climbs.",
  ],
  [
    "helicopter-tour",
    "Scenic mountain flights by private charter or seat sharing, subject to weather windows.",
  ],
]);

const flagshipOrder = new Map<ActivityId, string[]>([
  [
    "trekking",
    [
      "everest-base-camp",
      "annapurna-base-camp",
      "poon-hill",
      "manaslu-circuit",
      "gokyo-lakes",
      "upper-mustang",
      "langtang-valley",
    ],
  ],
  [
    "peak-climbing",
    [
      "mera-peak",
      "island-peak",
      "lobuche-east",
      "pisang-peak",
      "chulu-west",
      "yala-peak",
    ],
  ],
  [
    "expedition",
    [
      "ama-dablam",
      "everest-expedition",
      "manaslu",
      "cho-oyu",
      "baruntse",
      "dhaulagiri",
    ],
  ],
  ["helicopter-tour", ["everest-helicopter"]],
]);

const emptyTrips: Trip[] = [];

const orderHighlights = (activityId: ActivityId, routes: Trip[]) => {
  const shortest = routes.toSorted((a, b) => a.days - b.days);

  if (routes.length <= 3) {
    return { cards: shortest, rows: emptyTrips };
  }

  const priority = flagshipOrder.get(activityId) ?? [];
  const rank = new Map(priority.map((slug, index) => [slug, index]));

  const ranked = routes.toSorted((a, b) => {
    const aRank = rank.get(a.slug) ?? 999;
    const bRank = rank.get(b.slug) ?? 999;

    if (aRank !== bRank) {
      return aRank - bRank;
    }

    return a.days - b.days;
  });

  const cards = ranked.slice(0, 3);
  const cardSlugs = new Set(cards.map((trip) => trip.slug));
  const rows = shortest.filter((trip) => !cardSlugs.has(trip.slug));

  return { cards, rows };
};

const groupByActivity = (items: Trip[]): DirectoryGroup[] =>
  activityIds
    .map((id) => ({
      id,
      activity: englishActivityLabels[id],
      routes: items
        .filter((trip) => trip.activityId === id)
        .toSorted((a, b) => a.days - b.days),
    }))
    .filter((group) => group.routes.length > 0);

const DirectoryRows = ({ rows }: { rows: Trip[] }) => (
  <div className="directory-list">
    {rows.map((trip) => (
      <ViewTransition
        key={trip.slug}
        name={`row-${trip.slug}`}
        default="none"
        share={{ rearrange: "same-row", default: "none" }}
      >
        <article>
          <Link transitionTypes={["nav-forward"]} href={tripPath(trip)}>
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
              {trip.angle !== undefined && (
                <p className="row-angle">{trip.angle}</p>
              )}
            </div>
            <RouteFacts trip={trip} />
          </Link>
          <SaveTrip slug={trip.slug} name={trip.name} />
        </article>
      </ViewTransition>
    ))}
  </div>
);

interface DirectoryGroup {
  id: ActivityId;
  activity: string;
  routes: Trip[];
}

const ActivityDirectory = ({
  groups,
  renderGroup,
}: {
  groups: DirectoryGroup[];
  renderGroup: (group: DirectoryGroup) => {
    sortLabel: string;
    cards: Trip[];
    rows: Trip[];
  };
}) => (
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
    {groups.map((group) => {
      const { sortLabel, cards, rows } = renderGroup(group);
      const note = activityNotes.get(group.id);

      return (
        <section key={group.id} id={group.id}>
          <div className="directory-heading">
            <div>
              <h2>{group.activity}</h2>
              {note !== undefined && <p className="directory-note">{note}</p>}
            </div>
            {group.routes.length > 1 && <span>{sortLabel}</span>}
          </div>
          {cards.length > 0 && <TripGrid items={cards} />}
          {rows.length > 0 && <DirectoryRows rows={rows} />}
        </section>
      );
    })}
  </div>
);

export const TripHighlightsDirectory = ({ items }: { items: Trip[] }) => {
  if (items.length <= 8) {
    return <TripGrid items={items} />;
  }

  return (
    <ActivityDirectory
      groups={groupByActivity(items)}
      renderGroup={({ id, routes }) => {
        const { cards, rows } = orderHighlights(id, routes);

        return {
          sortLabel:
            routes.length > 3
              ? "Featured highlights · then shortest"
              : "Shortest first",
          cards,
          rows,
        };
      }}
    />
  );
};

export const TripListDirectory = ({ items }: { items: Trip[] }) => (
  <ActivityDirectory
    groups={groupByActivity(items)}
    renderGroup={({ routes }) => ({
      sortLabel: "Shortest first",
      cards: emptyTrips,
      rows: routes,
    })}
  />
);
