"use client";

import {
  Toast,
  ToastAction,
  ToastClose,
  ToastRegion,
  ToastTitle,
  createToaster,
} from "@ui-sdk/react/toast";
import { Heart, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

import { Toggle } from "@/components/ui/toggle";

export const notifySaved = createToaster({ duration: 5500 });

export const SavedFeedback = () => (
  <ToastRegion toaster={notifySaved} className="saved-feedback">
    {() => (
      <Toast className="saved-message">
        <Heart size={19} aria-hidden />
        <ToastTitle />
        <ToastAction className="saved-action" />
        <ToastClose aria-label="Dismiss notification">
          <X size={16} />
        </ToastClose>
      </Toast>
    )}
  </ToastRegion>
);

const storageKey = "frontier-treks.saved";
const listeners = new Set<() => void>();

let fallback: string | undefined;
let cachedRaw: string | null = null;
let cachedSlugs = new Set<string>();

const readFromStorage = () => {
  try {
    return fallback ?? localStorage.getItem(storageKey) ?? "";
  } catch {
    return fallback ?? "";
  }
};

const syncCache = (raw: string) => {
  if (raw === cachedRaw) {
    return;
  }

  cachedRaw = raw;
  cachedSlugs = new Set(raw.split(",").filter(Boolean));
};

const read = () => {
  if (cachedRaw === null) {
    syncCache(readFromStorage());
  }

  return cachedRaw ?? "";
};

const readSet = () => {
  if (cachedRaw === null) {
    syncCache(readFromStorage());
  }

  return cachedSlugs;
};

const emitChange = () => {
  for (const listener of listeners) {
    listener();
  }
};

const handleStorage = (event: StorageEvent) => {
  if (event.key !== null && event.key !== storageKey) {
    return;
  }

  fallback = undefined;
  syncCache(readFromStorage());
  emitChange();
};

const subscribe = (notify: () => void) => {
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorage);
  }

  listeners.add(notify);

  return () => {
    listeners.delete(notify);

    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
      cachedRaw = null;
    }
  };
};

export const useSavedSnapshot = () =>
  useSyncExternalStore(subscribe, read, () => null);

export const useIsTripSaved = (slug: string) =>
  useSyncExternalStore(
    subscribe,
    () => readSet().has(slug),
    () => false
  );

export const useSavedCount = () =>
  useSyncExternalStore(
    subscribe,
    () => readSet().size,
    () => 0
  );

export const writeSavedSlugs = (slugs: string[]) => {
  const value = [...new Set(slugs.filter(Boolean))].join(",");

  try {
    localStorage.setItem(storageKey, value);
    fallback = undefined;
  } catch {
    fallback = value;
  }

  syncCache(value);
  emitChange();
};

const updateSaved = (slug: string, pressed: boolean) => {
  const next = new Set(readSet());

  if (pressed) {
    next.add(slug);
  } else {
    next.delete(slug);
  }

  writeSavedSlugs([...next]);

  return next.size;
};

export const SaveTrip = ({
  slug,
  name,
  onRemove,
  showLabel = false,
}: {
  slug: string;
  name: string;
  onRemove?: () => void;
  showLabel?: boolean;
}) => {
  const isSaved = useIsTripSaved(slug);
  const router = useRouter();

  const toggle = (pressed: boolean) => {
    const count = updateSaved(slug, pressed);

    if (!pressed) {
      onRemove?.();
    }

    const action = pressed
      ? {
          label: count > 1 ? "Compare" : "View saved",
          onAction: () => {
            router.push("/saved");
          },
        }
      : {
          label: "Undo",
          onAction: () => {
            updateSaved(slug, true);
          },
        };

    notifySaved((pressed ? "Saved " : "Removed ") + name, {
      id: "shortlist",
      action,
    });
  };

  const label = isSaved ? `Saved ${name}` : `Save ${name}`;

  return (
    <Toggle
      className={showLabel ? "save-trip save-trip-labeled" : "save-trip"}
      aria-label={showLabel ? label : `Save ${name}`}
      pressed={isSaved}
      onPressedChange={toggle}
    >
      <Heart size={20} aria-hidden="true" />
      {showLabel && <span>{isSaved ? "Saved" : "Save"}</span>}
    </Toggle>
  );
};
