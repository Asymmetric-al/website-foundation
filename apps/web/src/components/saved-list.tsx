"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileDown,
  Link2,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import {
  SaveTrip,
  notifySaved,
  useSavedSnapshot,
  writeSavedSlugs,
} from "@/components/saved-trips";
import { Button } from "@/components/ui/button";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { locationName } from "@/lib/region-constants";
import { photoPath, planPath, tripPath } from "@/lib/trip-paths";
import type { SavedTripSummary } from "@/lib/trip-paths";

const summariseList = (entries: string[], fallback: string) =>
  entries.length ? entries.slice(0, 4).join(" · ") : fallback;

const shortlistNote = (viewingShared: boolean, count: number) => {
  if (viewingShared) {
    return "Compare these routes side by side, or send them to our Kathmandu team for a tailored comparison.";
  }

  if (count === 1) {
    return "Saved in this browser. Save a second route to compare inclusions, heights and pace side by side.";
  }

  return "Saved in this browser. Compare routes side by side, share this list with your group, or ask our Kathmandu team to compare them for your dates.";
};

export const SavedList = ({ catalog }: { catalog: SavedTripSummary[] }) => {
  const rail = useRef<HTMLDivElement>(null);
  const snapshot = useSavedSnapshot();
  const searchParams = useSearchParams();

  const [shareStatus, setShareStatus] = useState<
    "copied" | "failed" | "saved" | null
  >(null);

  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current !== null) {
        clearTimeout(resetTimer.current);
      }
    },
    []
  );

  const showTransientStatus = (status: "copied" | "failed" | "saved") => {
    if (resetTimer.current !== null) {
      clearTimeout(resetTimer.current);
    }

    setShareStatus(status);

    if (status === "copied") {
      resetTimer.current = setTimeout(() => {
        resetTimer.current = null;
        setShareStatus(null);
      }, 2500);
    }
  };

  if (snapshot === null) {
    return <output>Loading your saved trips…</output>;
  }

  const sharedSlugs = new Set(
    searchParams
      .getAll("trips")
      .flatMap((value) => value.split(","))
      .map((slug) => slug.trim())
      .filter(Boolean)
  );

  const sharedItems = catalog.filter(({ slug }) => sharedSlugs.has(slug));
  const localSlugs = new Set(snapshot.split(",").filter(Boolean));
  const localItems = catalog.filter(({ slug }) => localSlugs.has(slug));

  const viewingShared = sharedItems.length > 0;
  const items = viewingShared ? sharedItems : localItems;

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

  const copyShareLink = async () => {
    const url = `${window.location.origin}/saved?trips=${items
      .map((trip) => trip.slug)
      .join(",")}`;

    try {
      await navigator.clipboard.writeText(url);
      showTransientStatus("copied");
    } catch {
      showTransientStatus("failed");
    }
  };

  const shortlistPlanHref = viewingShared
    ? `/plan?shortlist=1&trips=${items.map((trip) => trip.slug).join(",")}`
    : "/plan?shortlist=1";

  return items.length ? (
    <>
      <h2 className="sr-only">Your shortlist</h2>
      {viewingShared && (
        <div className="shared-banner">
          <p>
            Viewing a shared shortlist of {items.length}{" "}
            {items.length === 1 ? "trip" : "trips"}.
          </p>
          <Button
            variant="outline"
            className="min-h-11 px-4"
            onClick={() => {
              writeSavedSlugs(items.map((trip) => trip.slug));
              showTransientStatus("saved");
            }}
          >
            {shareStatus === "saved"
              ? "Saved to this browser"
              : "Save to this browser"}
          </Button>
        </div>
      )}
      <div className="shortlist-head">
        <p className="saved-note">
          {shortlistNote(viewingShared, items.length)}
        </p>
        <div className="shortlist-actions">
          <Link
            className="cta cta-accent"
            transitionTypes={["nav-forward"]}
            href={shortlistPlanHref}
          >
            {items.length === 1 ? "Ask about this trip" : "Compare by email"}{" "}
            <ArrowRight size={18} />
          </Link>
          <Button
            variant="outline"
            className="shortlist-tool"
            onClick={copyShareLink}
          >
            {shareStatus === "copied" ? (
              <>
                <Check size={16} /> Link copied
              </>
            ) : (
              <>
                <Link2 size={16} /> Copy share link
              </>
            )}
          </Button>
          {!viewingShared && (
            <Button
              variant="ghost"
              className="shortlist-tool"
              onClick={() => {
                const previous = localItems.map((trip) => trip.slug);
                writeSavedSlugs([]);
                notifySaved(
                  `Cleared ${previous.length} saved ${previous.length === 1 ? "trip" : "trips"}`,
                  {
                    id: "shortlist",
                    action: {
                      label: "Undo",
                      onAction: () => {
                        writeSavedSlugs(previous);
                      },
                    },
                  }
                );
                requestAnimationFrame(() =>
                  document
                    .querySelector<HTMLAnchorElement>("#browse-trips")
                    ?.focus()
                );
              }}
            >
              <Trash2 size={16} /> Clear list
            </Button>
          )}
        </div>
      </div>
      <output className="share-status">
        {shareStatus === "copied" &&
          "Shortlist link copied. Send it to travel companions so they see the same routes."}
        {shareStatus === "saved" &&
          "Saved these trips to this browser so you can return to them anytime."}
        {shareStatus === "failed" &&
          "Couldn’t copy the link. Copy the address from your browser bar instead."}
      </output>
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
                  {locationName(trip.region)} · {trip.activity}
                </span>
                <h3>
                  {trip.name} <ArrowUpRight size={18} aria-hidden />
                </h3>
              </Link>
              <SaveTrip
                name={trip.name}
                slug={trip.slug}
                onRemove={
                  viewingShared
                    ? undefined
                    : () => {
                        focusNeighbour(index);
                      }
                }
              />
              <RouteFacts trip={trip}>
                <div>
                  <dt>Along the way</dt>
                  <dd className="shortlist-copy">{trip.summary}</dd>
                </div>
                <div>
                  <dt>Listed inclusions</dt>
                  <dd className="shortlist-copy">
                    {summariseList(
                      trip.includes,
                      "Confirmed in your written quote"
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Usually extra</dt>
                  <dd className="shortlist-copy">
                    {summariseList(
                      trip.excludes,
                      "Confirmed in your written quote"
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Ask the team</dt>
                  <dd className="field-voice">{trip.question}</dd>
                </div>
                <div className="shortlist-plan-cell">
                  <dt className="sr-only">Next step</dt>
                  <dd>
                    <Link
                      className="text-link"
                      transitionTypes={["nav-forward"]}
                      href={planPath(trip)}
                    >
                      Plan this trip <ArrowUpRight size={17} />
                    </Link>
                  </dd>
                </div>
              </RouteFacts>
            </li>
          ))}
        </ul>
      </div>
      <div className="article-links">
        <Link
          className="text-link"
          transitionTypes={["nav-back"]}
          href="/trips"
        >
          Find another trip <ArrowRight size={18} />
        </Link>
        <a className="text-link" href="/planning-brief.pdf" download>
          <FileDown size={18} /> Group planning sheet (PDF, 1 page)
        </a>
      </div>
    </>
  ) : (
    <Empty className="empty-state">
      <EmptyHeader>
        <h2>Your shortlist is empty</h2>
        <p>
          Select the heart on any trip to save it here and compare routes side
          by side.
        </p>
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
