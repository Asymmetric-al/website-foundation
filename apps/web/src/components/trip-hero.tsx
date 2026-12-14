"use client";

import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { createContext, use, useCallback, useMemo, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { BdiLtr } from "@/components/bdi-ltr";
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
import { photoBlurProps } from "@/lib/image-placeholders";
import { photoPath, tripPath } from "@/lib/trip-paths";
import type { HeroSlide } from "@/lib/trip-paths";

const heroCaptionSlugs = new Set([
  "everest-base-camp",
  "annapurna-base-camp",
  "upper-mustang",
  "mera-peak",
]);

const renderEmphasis = (chunks: ReactNode) => <em>{chunks}</em>;

type SlideDirection = 1 | -1;

interface HeroShowcaseState {
  slides: HeroSlide[];
  tripCount: number;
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
  tripCount,
  children,
}: {
  slides: HeroSlide[];
  tripCount: number;
  children: ReactNode;
}) => {
  const t = useTranslations("Hero");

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
        tripCount,
        activeIndex,
        previousIndex,
        direction: nav.direction,
        warmSecondary,
        hasInteracted: nav.hasInteracted,
      },
      actions: {
        warmSlides,
      },
    }),
    [
      slides,
      tripCount,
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
        aria-label={t("carouselAria")}
        className="hero"
        defaultPage={1}
        loop
        onPageChange={handlePageChange}
        onTouchStart={warmSlides}
      >
        {children}
      </Carousel>
    </HeroShowcaseContext>
  );
};

const HeroSlidePane = ({
  first,
  warmSecondary,
  trip,
}: {
  first: boolean;
  warmSecondary: boolean;
  trip: HeroSlide;
}) => {
  const [loaded, setLoaded] = useState(first);
  const [previewMounted, setPreviewMounted] = useState(!first);

  const imageRef = useCallback((node: HTMLImageElement | null) => {
    if (node !== null && node.complete && node.naturalWidth > 0) {
      setLoaded(true);
      setPreviewMounted(false);
    }
  }, []);

  const markLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  const dismissPreview = useCallback(() => {
    if (loaded) {
      setPreviewMounted(false);
    }
  }, [loaded]);

  const heroKey = trip.heroImage ?? trip.image;

  return (
    <>
      {!first && previewMounted && (
        <div aria-hidden="true" className="hero-slide-preview">
          <Image
            alt=""
            className={`scene-${trip.image}`}
            fetchPriority="low"
            fill
            loading="lazy"
            sizes="70px"
            src={photoPath(trip.image)}
          />
        </div>
      )}
      <picture className="landscape">
        {trip.image === "khumbu" && (
          <source
            media="(max-width: 740px)"
            srcSet="/images/khumbu-mobile.avif"
            type="image/avif"
          />
        )}
        <Image
          alt=""
          className={`scene-${trip.image}${first ? "" : " hero-slide-full"}`}
          data-loaded={first || loaded ? "true" : "false"}
          fetchPriority={first ? "high" : "low"}
          fill
          loading={first || warmSecondary ? "eager" : "lazy"}
          onError={markLoaded}
          onLoad={markLoaded}
          onTransitionEnd={dismissPreview}
          ref={imageRef}
          sizes="100vw"
          src={photoPath(heroKey)}
          {...(first ? photoBlurProps(heroKey) : {})}
        />
      </picture>
    </>
  );
};

const HeroPanoramaTrack = () => {
  const tCommon = useTranslations("Common");

  const {
    state: { slides, warmSecondary },
  } = useHeroShowcase();

  return (
    <CarouselContent>
      {slides.map((trip, index) => {
        const first = index === 0;
        const location = tCommon(`regionLocations.${trip.regionId}`);

        return (
          <CarouselItem
            aria-label={`${trip.name}, ${location}`}
            className="hero-slide"
            key={trip.slug}
          >
            <HeroSlidePane
              first={first}
              trip={trip}
              warmSecondary={warmSecondary}
            />
          </CarouselItem>
        );
      })}
    </CarouselContent>
  );
};

const HeroScrim = () => <div aria-hidden="true" className="hero-scrim" />;

const HeroBrandAnchor = () => {
  const t = useTranslations("Hero");

  const {
    state: { tripCount },
  } = useHeroShowcase();

  return (
    <div className="hero-copy">
      <div className="place">
        <MapPin aria-hidden="true" size={16} />
        {t("locationLine")}
      </div>
      <h1 className="hero-display">
        {t.rich("heading", { em: renderEmphasis })}
      </h1>
      <p className="hero-promise">{t("promise")}</p>
      <div className="hero-actions">
        <Link
          className="cta cta-accent"
          href="/plan"
          transitionTypes={["nav-forward"]}
        >
          {t("planATrip")}{" "}
          <ArrowUpRight aria-hidden="true" data-mirror="" size={20} />
        </Link>
        <Link
          className="cta cta-ghost"
          href="/trips"
          transitionTypes={["nav-forward"]}
        >
          {t("browseTrips", { count: tripCount })}{" "}
          <ArrowRight aria-hidden="true" data-mirror="" size={19} />
        </Link>
      </div>
    </div>
  );
};

const HeroSpotlight = () => {
  const t = useTranslations("Hero");
  const tCommon = useTranslations("Common");

  const {
    state: { slides, activeIndex, previousIndex, direction, hasInteracted },
  } = useHeroShowcase();

  const total = formatStep(slides.length);
  const activeTrip = slides[activeIndex];
  const activeLocation = tCommon(`regionLocations.${activeTrip.regionId}`);

  return (
    <section aria-label={t("spotlightAria")} className="hero-spotlight">
      <output aria-atomic="true" aria-live="polite" className="sr-only">
        {hasInteracted
          ? t("announcement", {
              current: activeIndex + 1,
              total: slides.length,
              name: activeTrip.name,
              location: activeLocation,
            })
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

          const caption = heroCaptionSlugs.has(trip.slug)
            ? t(`captions.${trip.slug}`)
            : trip.summary;

          return (
            <div
              aria-hidden={isActive ? undefined : true}
              className="hero-spotlight-item"
              data-state={state}
              inert={isActive ? undefined : true}
              key={trip.slug}
            >
              <div className="hero-spotlight-head">
                <div className="place">
                  <MapPin aria-hidden="true" size={15} />
                  {tCommon(`regionLocations.${trip.regionId}`)}
                </div>
                <span aria-hidden="true" className="hero-step-counter">
                  <BdiLtr>
                    {formatStep(index + 1)} / {total}
                  </BdiLtr>
                </span>
              </div>
              <h2>{trip.name}</h2>
              <TripFacts trip={trip} />
              <p className="spotlight-caption">{caption}</p>
              <Link
                className="cta hero-cta"
                href={tripPath(trip)}
                transitionTypes={["nav-forward"]}
              >
                {trip.activityId === "trekking"
                  ? t("exploreTrek")
                  : t("exploreClimb")}{" "}
                <ArrowRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const HeroControls = () => {
  const t = useTranslations("Hero");

  const {
    state: { slides },
    actions: { warmSlides },
  } = useHeroShowcase();

  return (
    <div
      className="hero-controls"
      onFocus={warmSlides}
      onPointerEnter={warmSlides}
    >
      <div className="hero-controls-row">
        <CarouselIndicatorGroup
          aria-label={t("filmstripAria")}
          className="filmstrip"
        >
          {slides.map((slide, index) => (
            <CarouselIndicator
              aria-label={t("showSlide", { name: slide.name })}
              key={slide.slug}
              page={index + 1}
            >
              <Image
                alt=""
                fetchPriority="low"
                fill
                loading="eager"
                sizes="70px"
                src={photoPath(slide.image)}
                {...photoBlurProps(slide.image)}
              />
              <span aria-hidden className="film-label">
                {slide.name}
              </span>
            </CarouselIndicator>
          ))}
        </CarouselIndicatorGroup>
        <div className="hero-nav-buttons">
          <CarouselPrevious aria-label={t("previousTrip")} />
          <CarouselNext aria-label={t("nextTrip")} />
        </div>
      </div>
      <div aria-hidden="true" className="hero-progress">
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

export const TripHero = ({
  slides,
  tripCount,
}: {
  slides: HeroSlide[];
  tripCount: number;
}) => {
  if (slides.length === 0) {
    return null;
  }

  return (
    <HeroShowcase.Provider slides={slides} tripCount={tripCount}>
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
};
