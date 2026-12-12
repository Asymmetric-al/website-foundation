"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { TripFacts } from "@/components/trip-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { photoPath, tripPath } from "@/lib/trips";
import type { Trip } from "@/lib/trips";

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
            {trip.name.slice(split + 1)}
          </h2>
          <TripFacts trip={trip} />
          <p className="hero-promise">
            Guided journeys in Nepal, planned in Kathmandu.
          </p>
          <Link href={tripPath(trip)} className="cta hero-cta">
            Explore {trip.activity === "Trekking" ? "trek" : "trip"}{" "}
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </CarouselItem>
  );
};

export const TripHero = ({ slides }: { slides: Trip[] }) => {
  const [page, setPage] = useState(1);

  return (
    <Carousel
      className="hero"
      aria-label="Himalayan journeys"
      loop
      onPageChange={setPage}
    >
      <h1 className="sr-only">
        Trekking and climbing in Nepal with Frontier Treks
      </h1>
      <CarouselContent>
        {slides.map((trip, index) => (
          <HeroSlide first={index === 0} key={trip.slug} trip={trip} />
        ))}
      </CarouselContent>

      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {slides[page - 1].name}, {page} of {slides.length}
      </span>
      <div className="site-width hero-controls">
        <span className="counter" aria-hidden="true">
          {String(page).padStart(2, "0")}
          <span className="progress">
            {slides.map((slide, index) => (
              <i
                key={slide.slug}
                className={page === index + 1 ? "current" : undefined}
              />
            ))}
          </span>
          {String(slides.length).padStart(2, "0")}
        </span>
        <CarouselPrevious aria-label="Previous trip" />
        <CarouselNext aria-label="Next trip" />
      </div>
    </Carousel>
  );
};
