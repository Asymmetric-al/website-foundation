"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { TripFacts } from "@/components/trip-card";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { photoPath, tripPath } from "@/lib/trips";
import type { Trip } from "@/lib/trips";

const captions = new Map([
  [
    "annapurna-base-camp",
    "Walk from terraced hillsides into the Annapurna Sanctuary.",
  ],
  [
    "upper-mustang",
    "Follow the Kali Gandaki north to the walls of Lo Manthang.",
  ],
  ["mera-peak", "Climb out of the Hinku Valley onto the Mera Glacier."],
]);

const HeroSlide = ({ trip, first }: { trip: Trip; first: boolean }) => {
  const lastWord = trip.name.lastIndexOf(" ");

  const split = trip.name.includes("Base Camp")
    ? trip.name.indexOf(" Base")
    : lastWord;

  return (
    <CarouselItem className="hero-slide">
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
          sizes="(max-width: 740px) 1080px, (max-width: 1240px) 1500px, 100vw"
          alt=""
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : "low"}
        />
      </picture>
      <div className="site-width slide-inner">
        <div className="hero-copy">
          <div className="place">
            <MapPin size={17} aria-hidden="true" />
            {trip.region} region, Nepal
          </div>
          <h2>
            {trip.name.slice(0, split)}
            <br />
            <em>{trip.name.slice(split + 1)}</em>
          </h2>
          <TripFacts trip={trip} />
          <p className="hero-promise">
            {captions.get(trip.slug) ??
              "Guided journeys in Nepal, planned in Kathmandu."}
          </p>
          <Link
            transitionTypes={["nav-forward"]}
            href={tripPath(trip)}
            className="cta hero-cta"
          >
            Explore {trip.activity === "Trekking" ? "trek" : "climb"}{" "}
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </CarouselItem>
  );
};

export const TripHero = ({ slides }: { slides: Trip[] }) => (
  <Carousel className="hero" aria-label="Himalayan journeys" loop>
    <h1 className="sr-only">
      Trekking and climbing in Nepal with Frontier Treks
    </h1>
    <CarouselContent>
      {slides.map((trip, index) => (
        <HeroSlide first={index === 0} key={trip.slug} trip={trip} />
      ))}
    </CarouselContent>

    <div className="site-width hero-controls">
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
            <Image alt="" src={photoPath(slide.image)} fill sizes="70px" />
            <span aria-hidden className="film-label">
              {slide.name}
            </span>
          </CarouselIndicator>
        ))}
      </CarouselIndicatorGroup>
      <CarouselPrevious aria-label="Previous trip" />
      <CarouselNext aria-label="Next trip" />
    </div>
  </Carousel>
);
