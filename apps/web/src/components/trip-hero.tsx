"use client";

import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { createContext, use, useCallback, useMemo, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { TripFacts } from "@/components/trip-facts";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Link } from "@/i18n/navigation";
import { locationName } from "@/lib/region-constants";
import { photoPath, tripPath } from "@/lib/trip-paths";
import type { HeroSlide } from "@/lib/trip-paths";

const captions = new Map([
  [
    "everest-base-camp",
    "Follow the Dudh Koshi past Namche and Tengboche to Kala Patthar and Everest Base Camp.",
  ],
  [
    "annapurna-base-camp",
    "Walk through stone Gurung villages and bamboo forest into the Annapurna Sanctuary.",
  ],
  [
    "upper-mustang",
    "Follow the Kali Gandaki north into the dry valleys and walled city of Lo Manthang.",
  ],
  [
    "mera-peak",
    "Trek the quiet Hinku Valley before a glaciated snow climb with views of five 8,000-metre peaks.",
  ],
]);

type SlideDirection = 1 | -1;

interface HeroShowcaseState {
  slides: HeroSlide[];
  activeIndex: number;
  previousIndex: number;
  direction: SlideDirection;
  warmSecondary: boolean;
  hasInteracted: boolean;
}

interface HeroShowcaseActions {
  warmSlides: () => void;
}

interface HeroShowcaseContextValue {
  state: HeroShowcaseState;
  actions: HeroShowcaseActions;
}

const HeroShowcaseContext = createContext<HeroShowcaseContextValue | null>(
  null
);

const useHeroShowcase = () => {
  const context = use(HeroShowcaseContext);

  if (context === null) {
    throw new Error(
      "HeroShowcase parts must be rendered inside HeroShowcase.Provider."
    );
  }

  return context;
};

const resolveDirection = (
  previousPage: number,
  nextPage: number,
  total: number,
  reason: string
): SlideDirection => {
  if (reason === "next-press") {
    return 1;
  }

  if (reason === "previous-press") {
    return -1;
  }

  if (previousPage === total && nextPage === 1) {
    return 1;
  }

  if (previousPage === 1 && nextPage === total) {
    return -1;
  }

  return nextPage >= previousPage ? 1 : -1;
};

const formatStep = (value: number) => String(value).padStart(2, "0");

const spotlightState = (
  index: number,
  activeIndex: number,
  previousIndex: number,
  direction: SlideDirection
) => {
  if (index === activeIndex) {
    return "active";
  }

  if (index === previousIndex) {
    return direction > 0 ? "before" : "after";
  }

  return direction > 0 ? "after" : "before";
};

const HeroProvider = ({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: ReactNode;
}) => {
  const [nav, setNav] = useState<{
    page: number;
    previousPage: number;
    direction: SlideDirection;
    hasInteracted: boolean;
  }>({
    page: 1,
    previousPage: 1,
    direction: 1,
    hasInteracted: false,
  });

  const [warmSecondary, setWarmSecondary] = useState(false);

  const warmSlides = useCallback(() => {
    setWarmSecondary(true);
  }, []);

  const handlePageChange: NonNullable<
    ComponentProps<typeof Carousel>["onPageChange"]
  > = (nextPage, details) => {
    setWarmSecondary(true);
    setNav((current) => {
      if (current.page === nextPage) {
        return current;
      }

      return {
        page: nextPage,
        previousPage: current.page,
        direction: resolveDirection(
          current.page,
          nextPage,
          slides.length,
          details.reason
        ),
        hasInteracted: true,
      };
    });
  };

  const total = slides.length;
  const activeIndex = Math.max(0, Math.min(total - 1, nav.page - 1));
  const previousIndex = Math.max(0, Math.min(total - 1, nav.previousPage - 1));

  const contextValue = useMemo<HeroShowcaseContextValue>(
    () => ({
      state: {
        slides,
        activeIndex,
        previousIndex,
        direction: nav.direction,
        warmSecondary,
        hasInteracted: nav.hasInteracted,
      },
      actions: { warmSlides },
    }),
    [
      slides,
      activeIndex,
      previousIndex,
      nav.direction,
      nav.hasInteracted,
      warmSecondary,
      warmSlides,
    ]
  );

  return (
    <HeroShowcaseContext value={contextValue}>
      <Carousel
        className="hero"
        aria-label="Himalayan journeys"
        defaultPage={1}
        loop
        onFocus={warmSlides}
        onPageChange={handlePageChange}
        onPointerEnter={warmSlides}
        onTouchStart={warmSlides}
      >
        {children}
      </Carousel>
    </HeroShowcaseContext>
  );
};

const HeroPanoramaTrack = () => {
  const {
    state: { slides, warmSecondary },
  } = useHeroShowcase();

  return (
    <CarouselContent>
      {slides.map((trip, index) => {
        const first = index === 0;

        return (
          <CarouselItem
            key={trip.slug}
            className="hero-slide"
            aria-label={`${trip.name}, ${locationName(trip.region)}`}
          >
            <picture className="landscape">
              {trip.image === "khumbu" && (
                <source
                  media="(max-width: 740px)"
                  type="image/avif"
                  srcSet="/images/khumbu-mobile.avif"
                />
              )}
              <Image
                className={`scene-${trip.image}`}
                src={photoPath(trip.heroImage ?? trip.image)}
                fill
                sizes="100vw"
                alt=""
                loading={first || warmSecondary ? "eager" : "lazy"}
                fetchPriority={first ? "high" : "low"}
              />
            </picture>
          </CarouselItem>
        );
      })}
    </CarouselContent>
  );
};

const HeroScrim = () => <div className="hero-scrim" aria-hidden="true" />;

const HeroBrandAnchor = () => (
  <div className="hero-copy">
    <div className="place">
      <MapPin size={16} aria-hidden="true" />
      Boudha, Kathmandu · Guiding across the Himalayas
    </div>
    <h1 className="hero-display">
      Guided Himalayan treks, climbs <em>&amp; expeditions</em>
    </h1>
    <p className="hero-promise">
      Tell our Kathmandu team when you want to travel and how you like to move.
      We match the route to your pace and send a clear written itinerary and
      quote.
    </p>
    <div className="hero-actions">
      <Link
        transitionTypes={["nav-forward"]}
        href="/plan"
        className="cta cta-accent"
      >
        Plan a trip <ArrowUpRight size={20} />
      </Link>
      <Link
        transitionTypes={["nav-forward"]}
        href="/trips"
        className="cta cta-ghost"
      >
        Browse 54 trips <ArrowRight size={19} />
      </Link>
    </div>
  </div>
);

const HeroSpotlight = () => {
  const {
    state: { slides, activeIndex, previousIndex, direction, hasInteracted },
  } = useHeroShowcase();

  const total = formatStep(slides.length);
  const activeTrip = slides[activeIndex];

  return (
    <section className="hero-spotlight" aria-label="Featured destination">
      <output className="sr-only" aria-live="polite" aria-atomic="true">
        {hasInteracted
          ? `Featured destination ${activeIndex + 1} of ${slides.length}: ${activeTrip.name}, ${locationName(activeTrip.region)}`
          : ""}
      </output>
      <div className="hero-spotlight-track">
        {slides.map((trip, index) => {
          const isActive = index === activeIndex;

          const state = spotlightState(
            index,
            activeIndex,
            previousIndex,
            direction
          );

          return (
            <div
              key={trip.slug}
              className="hero-spotlight-item"
              data-state={state}
              aria-hidden={isActive ? undefined : true}
              inert={isActive ? undefined : true}
            >
              <div className="hero-spotlight-head">
                <div className="place">
                  <MapPin size={15} aria-hidden="true" />
                  {locationName(trip.region)}
                </div>
                <span className="hero-step-counter" aria-hidden="true">
                  {formatStep(index + 1)} / {total}
                </span>
              </div>
              <h2>{trip.name}</h2>
              <TripFacts trip={trip} />
              <p className="spotlight-caption">
                {captions.get(trip.slug) ?? trip.summary}
              </p>
              <Link
                transitionTypes={["nav-forward"]}
                href={tripPath(trip)}
                className="cta hero-cta"
              >
                Explore {trip.activityId === "trekking" ? "trek" : "climb"}{" "}
                <ArrowRight size={18} />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const HeroControls = () => {
  const {
    state: { slides },
    actions: { warmSlides },
  } = useHeroShowcase();

  return (
    <div
      className="hero-controls"
      onPointerEnter={warmSlides}
      onFocusCapture={warmSlides}
    >
      <div className="hero-controls-row">
        <CarouselIndicatorGroup
          className="filmstrip"
          aria-label="Featured journeys"
        >
          {slides.map((slide, index) => (
            <CarouselIndicator
              key={slide.slug}
              page={index + 1}
              aria-label={`Show ${slide.name}`}
            >
              <Image
                alt=""
                src={photoPath(slide.image)}
                fill
                sizes="70px"
                loading="eager"
              />
              <span aria-hidden className="film-label">
                {slide.name}
              </span>
            </CarouselIndicator>
          ))}
        </CarouselIndicatorGroup>
        <div className="hero-nav-buttons">
          <CarouselPrevious aria-label="Previous trip" />
          <CarouselNext aria-label="Next trip" />
        </div>
      </div>
      <div className="hero-progress" aria-hidden="true">
        <span className="hero-progress-fill" />
      </div>
    </div>
  );
};

const HeroShowcase = {
  Provider: HeroProvider,
  PanoramaTrack: HeroPanoramaTrack,
  Scrim: HeroScrim,
  BrandAnchor: HeroBrandAnchor,
  Spotlight: HeroSpotlight,
  Controls: HeroControls,
};

export const TripHero = ({ slides }: { slides: HeroSlide[] }) => (
  <HeroShowcase.Provider slides={slides}>
    <HeroShowcase.PanoramaTrack />
    <HeroShowcase.Scrim />
    <div className="site-width hero-stage">
      <HeroShowcase.BrandAnchor />
      <div className="hero-destination-column">
        <HeroShowcase.Spotlight />
        <HeroShowcase.Controls />
      </div>
    </div>
  </HeroShowcase.Provider>
);
