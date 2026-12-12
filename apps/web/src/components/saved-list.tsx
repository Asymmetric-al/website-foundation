"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { useSavedTrips } from "@/components/saved-trips";
import { TripGrid } from "@/components/trip-card";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { trips } from "@/lib/trips";

export const SavedList = () => {
  const saved = useSavedTrips();
  const items = trips.filter(({ slug }) => saved.includes(slug));

  return items.length ? (
    <>
      <h2 className="sr-only">Your shortlist</h2>
      <p className="saved-note">Your shortlist is stored in this browser.</p>
      <TripGrid items={items} />
    </>
  ) : (
    <Empty className="empty-state">
      <EmptyHeader>
        <h2>Your shortlist is empty</h2>
        <p>Select the heart on a trip to save it here.</p>
        <Link href="/trips" className="text-link">
          Explore trips <ArrowRight size={18} />
        </Link>
      </EmptyHeader>
    </Empty>
  );
};
