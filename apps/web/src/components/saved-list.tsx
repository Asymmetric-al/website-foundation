"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { RouteFacts } from "@/components/route-facts";
import { SaveTrip, useSavedTrips } from "@/components/saved-trips";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { trips, tripPath, photoPath } from "@/lib/trips";

export const SavedList = () => {
  const saved = useSavedTrips();
  const items = trips.filter(({ slug }) => saved.includes(slug));

  const focusNeighbour = (index: number) => {
    const neighbour =
      items.at(index + 1) ?? (index > 0 ? items.at(index - 1) : undefined);

    requestAnimationFrame(() =>
      document
        .querySelector<HTMLAnchorElement>(
          neighbour === undefined ? "#browse-trips" : `#saved-${neighbour.slug}`
        )
        ?.focus()
    );
  };

  return items.length ? (
    <>
      <h2 className="sr-only">Your shortlist</h2>
      <div className="shortlist-head">
        <p className="saved-note">
          Saved in this browser. Ask the team to compare daily walking times and
          overnight stops for your group.
        </p>
        <Link className="cta" href="/plan?shortlist=1">
          {items.length === 1 ? "Ask about this trip" : "Compare by email"}{" "}
          <ArrowRight size={18} />
        </Link>
      </div>
      <ul className="shortlist">
        {items.map((trip, index) => (
          <li key={trip.slug}>
            <Link id={`saved-${trip.slug}`} href={tripPath(trip)}>
              <Image
                alt=""
                width={126}
                height={90}
                src={photoPath(trip.image)}
              />
              <div>
                <span>
                  {trip.region} · {trip.activity}
                </span>
                <h3>
                  {trip.name} <ArrowUpRight size={19} />
                </h3>
              </div>
            </Link>
            <RouteFacts trip={trip} />
            <SaveTrip
              name={trip.name}
              slug={trip.slug}
              onRemove={() => {
                focusNeighbour(index);
              }}
            />
          </li>
        ))}
      </ul>
      <Link className="text-link" href="/trips">
        Find another trip <ArrowRight size={18} />
      </Link>
    </>
  ) : (
    <Empty className="empty-state">
      <EmptyHeader>
        <h2>Your shortlist is empty</h2>
        <p>Select the heart on a trip to save it here.</p>
        <Link id="browse-trips" href="/trips" className="text-link">
          Explore trips <ArrowRight size={18} />
        </Link>
      </EmptyHeader>
    </Empty>
  );
};
