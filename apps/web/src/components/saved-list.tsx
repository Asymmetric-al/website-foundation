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
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

import { SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import {
  SaveTrip,
  notifySaved,
  useSavedSlugs,
  writeSavedSlugs,
} from "@/components/saved-trips";
import { Button } from "@/components/ui/button";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { isSiteLocale, toLocalePath } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { planningBriefPath } from "@/lib/i18n/alternates";
import { computeRailScrollDelta } from "@/lib/i18n/direction";
import { photoBlurProps } from "@/lib/image-placeholders";
import { photoPath, planPath, tripPath } from "@/lib/trip-paths";
import type { SavedTripSummary } from "@/lib/trip-paths";

const emptySharedSlugs: readonly string[] = [];

const resolveSharedSlugs = (
  queryTripParams: string[],
  initialSharedSlugs: readonly string[]
): Set<string> => {
  const rawShared =
    queryTripParams.length > 0 ? queryTripParams : initialSharedSlugs;

  return new Set(
    rawShared
      .flatMap((value) => value.split(","))
      .map((slug) => slug.trim())
      .filter(Boolean)
  );
};

const StableButtonLabel = ({
  active,
  first,
  second,
}: {
  active: string;
  first: string;
  second: string;
}) => (
  <span className="stable-label">
    <span>{active}</span>
    <span aria-hidden="true" className="stable-label-sizer">
      {first}
    </span>
    <span aria-hidden="true" className="stable-label-sizer">
      {second}
    </span>
  </span>
);

interface RailBounds {
  canPrev: boolean;
  canNext: boolean;
}

// Tracks whether a horizontal rail can scroll further in either inline
// direction. scrollLeft is negative in RTL, so the offset is compared by size.
const observeRailBounds = (
  scroller: HTMLElement,
  onChange: (update: (current: RailBounds) => RailBounds) => void
) => {
  const syncBounds = () => {
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const offset = Math.abs(scroller.scrollLeft);
    const canPrev = offset > 2;
    const canNext = maxScroll > 2 && offset < maxScroll - 2;

    onChange((current) =>
      current.canPrev === canPrev && current.canNext === canNext
        ? current
        : { canPrev, canNext }
    );
  };

  syncBounds();
  scroller.addEventListener("scroll", syncBounds, { passive: true });

  const observer = new ResizeObserver(syncBounds);

  observer.observe(scroller);

  return () => {
    scroller.removeEventListener("scroll", syncBounds);
    observer.disconnect();
  };
};

// itemCount re-runs the measurement when trips are added or removed (for
// example from another tab) without changing the rail's own box size.
const useRailBounds = (
  rail: RefObject<HTMLDivElement | null>,
  itemCount: number
): RailBounds => {
  const [railBounds, setRailBounds] = useState<RailBounds>({
    canPrev: false,
    canNext: true,
  });

  useEffect(() => {
    const scroller = itemCount > 2 ? rail.current : null;

    return scroller === null
      ? undefined
      : observeRailBounds(scroller, setRailBounds);
  }, [itemCount, rail]);

  return railBounds;
};

const shareStatusMessageKeys = {
  copied: "statusCopied",
  failed: "statusFailed",
  saved: "statusSaved",
} as const;

const CompareRailControls = ({
  bounds,
  count,
  labels,
  onMove,
}: {
  bounds: RailBounds;
  count: number;
  labels: { count: string; next: string; previous: string };
  onMove: (direction: -1 | 1) => void;
}) => (
  <div className={count === 3 ? "compare-buttons three" : "compare-buttons"}>
    <span>{labels.count}</span>
    <Button
      aria-label={labels.previous}
      disabled={!bounds.canPrev}
      onClick={() => {
        onMove(-1);
      }}
      size="icon"
      variant="outline"
    >
      <ArrowLeft aria-hidden="true" data-mirror="" />
    </Button>
    <Button
      aria-label={labels.next}
      disabled={!bounds.canNext}
      onClick={() => {
        onMove(1);
      }}
      size="icon"
      variant="outline"
    >
      <ArrowRight aria-hidden="true" data-mirror="" />
    </Button>
  </div>
);

const summariseList = (entries: string[], fallback: string) =>
  entries.length ? entries.slice(0, 4).join(" · ") : fallback;

export const SavedList = ({
  catalog,
  initialSharedSlugs = emptySharedSlugs,
}: {
  catalog: SavedTripSummary[];
  initialSharedSlugs?: readonly string[];
}) => {
  const rawLocale = useLocale();
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";
  const t = useTranslations("SavedPage");
  const tToast = useTranslations("SavedToast");
  const tCommon = useTranslations("Common");
  const rail = useRef<HTMLDivElement>(null);
  const localSlugs = useSavedSlugs();
  const searchParams = useSearchParams();

  const [shareStatus, setShareStatus] = useState<
    "copied" | "failed" | "saved" | null
  >(null);

  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);

  const sharedSlugs = resolveSharedSlugs(
    searchParams.getAll("trips"),
    initialSharedSlugs
  );

  const sharedItems = catalog.filter(({ slug }) => sharedSlugs.has(slug));
  const viewingShared = sharedItems.length > 0;

  const visibleCount = viewingShared
    ? sharedItems.length
    : (localSlugs?.size ?? 0);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;

      if (resetTimer.current !== null) {
        clearTimeout(resetTimer.current);
        resetTimer.current = null;
      }
    };
  }, []);

  const railBounds = useRailBounds(rail, visibleCount);

  const showTransientStatus = (status: "copied" | "failed" | "saved") => {
    if (!mounted.current) {
      return;
    }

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

  if (!viewingShared && localSlugs === null) {
    return (
      <div className="saved-loading">
        <output>{t("loading")}</output>
      </div>
    );
  }

  const localItems =
    localSlugs === null
      ? []
      : catalog.filter(({ slug }) => localSlugs.has(slug));

  const items = viewingShared ? sharedItems : localItems;

  const move = (direction: -1 | 1) => {
    const columns = rail.current?.querySelectorAll("li");

    if (!columns || columns.length < 2) {
      return;
    }

    const delta = computeRailScrollDelta(
      columns[0].getBoundingClientRect().left,
      columns[1].getBoundingClientRect().left,
      direction
    );

    if (delta !== 0) {
      rail.current?.scrollBy({ left: delta });
    }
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
    const sharePath = toLocalePath(
      `/saved?trips=${items.map((trip) => trip.slug).join(",")}`,
      locale
    );

    const url = `${window.location.origin}${sharePath}`;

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

  const getShortlistNote = () => {
    if (viewingShared) {
      return t("noteShared");
    }

    if (items.length === 1) {
      return t("noteSingle");
    }

    return t("noteMultiple");
  };

  return items.length ? (
    <>
      <h2 className="sr-only">{t("yourShortlistSr")}</h2>
      {viewingShared && (
        <div className="shared-banner">
          <p>{t("sharedBanner", { count: items.length })}</p>
          <Button
            className="min-h-11 px-4"
            onClick={() => {
              writeSavedSlugs(items.map((trip) => trip.slug));
              showTransientStatus("saved");
            }}
            variant="outline"
          >
            <StableButtonLabel
              active={
                shareStatus === "saved"
                  ? t("savedToBrowser")
                  : t("saveToBrowser")
              }
              first={t("saveToBrowser")}
              second={t("savedToBrowser")}
            />
          </Button>
        </div>
      )}
      <div className="shortlist-head">
        <p className="saved-note">{getShortlistNote()}</p>
        <div className="shortlist-actions">
          <Link
            className="cta cta-accent"
            href={shortlistPlanHref}
            transitionTypes={["nav-forward"]}
          >
            {items.length === 1 ? t("askAboutTrip") : t("compareByEmail")}{" "}
            <ArrowRight aria-hidden="true" data-mirror="" size={18} />
          </Link>
          <Button
            className="shortlist-tool"
            onClick={copyShareLink}
            variant="outline"
          >
            {shareStatus === "copied" ? (
              <Check aria-hidden="true" size={16} />
            ) : (
              <Link2 aria-hidden="true" size={16} />
            )}
            <StableButtonLabel
              active={
                shareStatus === "copied" ? t("linkCopied") : t("copyShareLink")
              }
              first={t("copyShareLink")}
              second={t("linkCopied")}
            />
          </Button>
          {!viewingShared && (
            <Button
              className="shortlist-tool"
              onClick={() => {
                const previous = localItems.map((trip) => trip.slug);
                writeSavedSlugs([]);
                notifySaved(
                  tToast("clearedMessage", { count: previous.length }),
                  {
                    id: "shortlist",
                    action: {
                      label: tToast("undo"),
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
              variant="ghost"
            >
              <Trash2 aria-hidden="true" size={16} /> {t("clearList")}
            </Button>
          )}
        </div>
      </div>
      <output className="share-status">
        {shareStatus === null ? null : t(shareStatusMessageKeys[shareStatus])}
      </output>
      {items.length > 2 && (
        <CompareRailControls
          bounds={railBounds}
          count={items.length}
          labels={{
            count: t("compareCount", { count: items.length }),
            next: t("showNext"),
            previous: t("showPrevious"),
          }}
          onMove={move}
        />
      )}
      <div className="comparison-scroll" ref={rail}>
        <ul className="shortlist">
          {items.map((trip, index) => (
            <li key={trip.slug}>
              <Link
                href={tripPath(trip)}
                id={`saved-${trip.slug}`}
                transitionTypes={["nav-forward", `trip-${trip.slug}`]}
              >
                <SharedLandscape name={`trip-${trip.slug}`}>
                  <Image
                    alt=""
                    height={360}
                    sizes="(max-width: 620px) 92vw, (max-width: 850px) 46vw, 600px"
                    src={photoPath(trip.image)}
                    width={550}
                    {...photoBlurProps(trip.image)}
                  />
                </SharedLandscape>
                <span>
                  {tCommon(`regionLocations.${trip.regionId}`)} ·{" "}
                  {trip.activity}
                </span>
                <h3>
                  {trip.name}{" "}
                  <ArrowUpRight aria-hidden data-mirror="" size={18} />
                </h3>
              </Link>
              <SaveTrip
                name={trip.name}
                onRemove={
                  viewingShared
                    ? undefined
                    : () => {
                        focusNeighbour(index);
                      }
                }
                slug={trip.slug}
              />
              <RouteFacts trip={trip}>
                <div>
                  <dt>{t("alongTheWay")}</dt>
                  <dd className="shortlist-copy">{trip.summary}</dd>
                </div>
                <div>
                  <dt>{t("listedInclusions")}</dt>
                  <dd className="shortlist-copy">
                    {summariseList(trip.includes, t("confirmedInQuote"))}
                  </dd>
                </div>
                <div>
                  <dt>{t("usuallyExtra")}</dt>
                  <dd className="shortlist-copy">
                    {summariseList(trip.excludes, t("confirmedInQuote"))}
                  </dd>
                </div>
                <div>
                  <dt>{t("askTheTeam")}</dt>
                  <dd className="field-voice">{trip.question}</dd>
                </div>
                <div className="shortlist-plan-cell">
                  <dt className="sr-only">{t("nextStepSr")}</dt>
                  <dd>
                    <Link
                      className="text-link"
                      href={planPath(trip)}
                      transitionTypes={["nav-forward"]}
                    >
                      {t("planThisTrip")}{" "}
                      <ArrowUpRight
                        aria-hidden="true"
                        data-mirror=""
                        size={17}
                      />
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
          href="/trips"
          transitionTypes={["nav-back"]}
        >
          {t("findAnotherTrip")}{" "}
          <ArrowRight aria-hidden="true" data-mirror="" size={18} />
        </Link>
        <a className="text-link" download href={planningBriefPath(locale)}>
          <FileDown aria-hidden="true" size={18} /> {t("planningSheetPdf")}
        </a>
      </div>
    </>
  ) : (
    <Empty className="empty-state">
      <EmptyHeader>
        <h2>{t("emptyTitle")}</h2>
        <p>{t("emptyBody")}</p>
        <Link
          className="text-link"
          href="/trips"
          id="browse-trips"
          transitionTypes={["nav-back"]}
        >
          {t("exploreTrips")}{" "}
          <ArrowRight aria-hidden="true" data-mirror="" size={18} />
        </Link>
      </EmptyHeader>
    </Empty>
  );
};
