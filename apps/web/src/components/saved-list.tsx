"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import { SaveTrip, useSavedSnapshot } from "@/components/saved-trips";
import { Button } from "@/components/ui/button";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { trips, tripPath, photoPath } from "@/lib/trips";

export const SavedList = () => {
  const rail = useRef<HTMLDivElement>(null);
  const snapshot = useSavedSnapshot();

  if (snapshot === null) {
    return <output>Loading your saved trips…</output>;
  }

  const saved = snapshot.split(",");
  const items = trips.filter(({ slug }) => saved.includes(slug));

  const move = (direction: number) => {
    const columns = rail.current?.querySelectorAll("li");

    if (!columns || columns.length < 2) {
      return;
    }

    const step = columns[1].offsetLeft - columns[0].offsetLeft;
    rail.current?.scrollBy({ left: step * direction });
  };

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
          Saved in this browser.{" "}
          {items.length === 1
            ? "Save a second route to see the two side by side."
            : "Compare the routes here, then ask the team about daily distances and overnight stops."}
        </p>
        <Link
          className="cta"
          transitionTypes={["nav-forward"]}
          href="/plan?shortlist=1"
        >
          {items.length === 1 ? "Ask about this trip" : "Compare by email"}{" "}
          <ArrowRight size={18} />
        </Link>
      </div>
      {items.length > 2 && (
        <div
          className={
            items.length === 3 ? "compare-buttons three" : "compare-buttons"
          }
        >
          <span>Compare {items.length} trips</span>
          <Button
            size="icon"
            variant="outline"
            aria-label="Show previous trips"
            onClick={() => {
              move(-1);
            }}
          >
            <ArrowLeft />
          </Button>
          <Button
            size="icon"
            variant="outline"
            aria-label="Show next trips"
            onClick={() => {
              move(1);
            }}
          >
            <ArrowRight />
          </Button>
        </div>
      )}
      <div ref={rail} className="comparison-scroll">
        <ul className="shortlist">
          {items.map((trip, index) => (
            <li key={trip.slug}>
              <Link
                id={`saved-${trip.slug}`}
                transitionTypes={["nav-forward", `trip-${trip.slug}`]}
                href={tripPath(trip)}
              >
                <SharedLandscape name={`trip-${trip.slug}`}>
                  <Image
                    alt=""
                    width={550}
                    height={360}
                    src={photoPath(trip.image)}
                    sizes="(max-width:680px) 44vw, 390px"
                  />
                </SharedLandscape>
                <span>
                  {trip.region} · {trip.activity}
                </span>
                <h3>
                  {trip.name} <ArrowUpRight size={18} aria-hidden />
                </h3>
              </Link>
              <SaveTrip
                name={trip.name}
                slug={trip.slug}
                onRemove={() => {
                  focusNeighbour(index);
                }}
              />
              <RouteFacts trip={trip}>
                <div>
                  <dt>Along the way</dt>
                  <dd>{trip.summary}</dd>
                </div>
                <div>
                  <dt>Ask the team</dt>
                  <dd className="field-voice">{trip.question}</dd>
                </div>
              </RouteFacts>
            </li>
          ))}
        </ul>
      </div>
      <Link className="text-link" transitionTypes={["nav-back"]} href="/trips">
        Find another trip <ArrowRight size={18} />
      </Link>
    </>
  ) : (
    <Empty className="empty-state">
      <EmptyHeader>
        <h2>Your shortlist is empty</h2>
        <p>Select the heart on a trip to save it here.</p>
        <Link
          id="browse-trips"
          transitionTypes={["nav-back"]}
          href="/trips"
          className="text-link"
        >
          Explore trips <ArrowRight size={18} />
        </Link>
      </EmptyHeader>
    </Empty>
  );
};
