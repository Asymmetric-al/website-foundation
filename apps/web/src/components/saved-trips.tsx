"use client";

import {
  Toast,
  ToastAction,
  ToastTitle,
  ToastRegion,
  ToastClose,
  createToaster,
} from "@ui-sdk/react/toast";
import { Heart, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

import { Toggle } from "@/components/ui/toggle";

const notifySaved = createToaster({ duration: 5500 });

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

export const useSavedSnapshot = () =>
  useSyncExternalStore(subscribe, read, () => null);

export const useSavedTrips = () =>
  (useSavedSnapshot() ?? "").split(",").filter(Boolean);

const updateSaved = (slug: string, pressed: boolean) => {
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

  return next.size;
};

export const SaveTrip = ({
  slug,
  name,
  onRemove,
}: {
  slug: string;
  name: string;
  onRemove?: () => void;
}) => {
  const saved = useSavedTrips();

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
