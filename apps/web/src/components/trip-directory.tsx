import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ViewTransition } from "react";

import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { TripGrid } from "@/components/trip-card";
import { Link } from "@/i18n/navigation";
import { activityIds } from "@/lib/canonical-ids";
import type { ActivityId } from "@/lib/canonical-ids";
import type { Trip } from "@/lib/trip-model";
import { photoPath, tripPath } from "@/lib/trip-paths";

const activityNoteKeys: Record<
  ActivityId,
  | "activityNoteExpedition"
  | "activityNoteHelicopter"
  | "activityNotePeakClimbing"
  | "activityNoteTrekking"
> = {
  trekking: "activityNoteTrekking",
  "peak-climbing": "activityNotePeakClimbing",
  expedition: "activityNoteExpedition",
  "helicopter-tour": "activityNoteHelicopter",
};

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

interface DirectoryGroup {
  id: ActivityId;
  activity: string;
  routes: Trip[];
}

const DirectoryRows = ({ rows }: { rows: Trip[] }) => (
  <div className="directory-list">
    {rows.map((trip) => (
      <ViewTransition
        default="none"
        key={trip.slug}
        name={`row-${trip.slug}`}
        share={{ rearrange: "same-row", default: "none" }}
      >
        <article>
          <Link href={tripPath(trip)} transitionTypes={["nav-forward"]}>
            <div>
              <Image
                alt=""
                className="row-scene"
                height={78}
                src={photoPath(trip.image)}
                width={110}
              />
              <span>{trip.region}</span>
              <h3>
                {trip.name}{" "}
                <ArrowUpRight aria-hidden data-mirror="" size={17} />
              </h3>
              {trip.angle !== undefined && (
                <p className="row-angle">{trip.angle}</p>
              )}
            </div>
            <RouteFacts trip={trip} />
          </Link>
          <SaveTrip name={trip.name} slug={trip.slug} />
        </article>
      </ViewTransition>
    ))}
  </div>
);

const ActivityDirectory = ({
  items,
  mode,
}: {
  items: Trip[];
  mode: "highlights" | "list";
}) => {
  const t = useTranslations("Trips");
  const tCommon = useTranslations("Common");

  const groups: DirectoryGroup[] = activityIds.flatMap((id) => {
    const routes = items
      .filter((trip) => trip.activityId === id)
      .toSorted((a, b) => a.days - b.days);

    return routes.length > 0
      ? [{ id, activity: tCommon(`activities.${id}`), routes }]
      : [];
  });

  return (
    <div className="directory">
      {groups.length > 1 && (
        <nav aria-label={t("jumpToActivityAria")}>
          {groups.map((group) => (
            <a href={`#${group.id}`} key={group.id}>
              {group.activity} ({group.routes.length}){" "}
              <ArrowDown aria-hidden size={15} />
            </a>
          ))}
        </nav>
      )}
      {groups.map((group) => {
        const isHighlights = mode === "highlights";

        const { cards, rows } = isHighlights
          ? orderHighlights(group.id, group.routes)
          : { cards: emptyTrips, rows: group.routes };

        const sortLabel =
          isHighlights && group.routes.length > 3
            ? t("sortFeaturedThenShortest")
            : t("sortShortestFirst");

        return (
          <section id={group.id} key={group.id}>
            <div className="directory-heading">
              <div>
                <h2>{group.activity}</h2>
                <p className="directory-note">
                  {t(activityNoteKeys[group.id])}
                </p>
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
};

export const TripHighlightsDirectory = ({ items }: { items: Trip[] }) => {
  if (items.length <= 8) {
    return <TripGrid items={items} />;
  }

  return <ActivityDirectory items={items} mode="highlights" />;
};

export const TripListDirectory = ({ items }: { items: Trip[] }) => (
  <ActivityDirectory items={items} mode="list" />
);
