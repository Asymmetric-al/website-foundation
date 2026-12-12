"use client";

import { Heart } from "lucide-react";
import { useSyncExternalStore } from "react";

import { Toggle } from "@/components/ui/toggle";

const storageKey = "frontier-treks.saved";
const eventName = "frontier-shortlist-change";
let fallback: string | undefined;

const subscribe = (notify: () => void) => {
  window.addEventListener("storage", notify);
  window.addEventListener(eventName, notify);

  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(eventName, notify);
  };
};

const read = () => {
  try {
    return fallback ?? localStorage.getItem(storageKey) ?? "";
  } catch {
    return fallback ?? "";
  }
};

export const useSavedTrips = () =>
  useSyncExternalStore(subscribe, read, () => "")
    .split(",")
    .filter(Boolean);

export const SaveTrip = ({ slug, name }: { slug: string; name: string }) => {
  const saved = useSavedTrips();

  const toggle = (pressed: boolean) => {
    const next = new Set(read().split(",").filter(Boolean));

    if (pressed) {
      next.add(slug);
    } else {
      next.delete(slug);
    }

    const value = [...next].join(",");

    try {
      localStorage.setItem(storageKey, value);
      fallback = undefined;
    } catch {
      fallback = value;
    }

    window.dispatchEvent(new Event(eventName));
  };

  return (
    <Toggle
      className="save-trip"
      aria-label={`Save ${name}`}
      pressed={saved.includes(slug)}
      onPressedChange={toggle}
    >
      <Heart size={20} />
    </Toggle>
  );
};
