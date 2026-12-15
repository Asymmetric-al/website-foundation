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
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { Toggle } from "@/components/ui/toggle";
import { useRouter } from "@/i18n/navigation";

export const notifySaved = createToaster({ duration: 5500 });

const SavedToastItem = () => {
  const t = useTranslations("SavedToast");

  return (
    <Toast className="saved-message">
      <Heart aria-hidden size={19} />
      <ToastTitle />
      <ToastAction className="saved-action" />
      <ToastClose aria-label={t("dismiss")}>
        <X size={16} />
      </ToastClose>
    </Toast>
  );
};

const renderSavedToast = () => <SavedToastItem />;

export const SavedFeedback = () => {
  const t = useTranslations("SavedToast");

  return (
    <ToastRegion
      aria-label={t("regionAria")}
      className="saved-feedback"
      toaster={notifySaved}
    >
      {renderSavedToast}
    </ToastRegion>
  );
};

const storageKey = "frontier-treks.saved";
const savedLifetimeMs = 90 * 24 * 60 * 60 * 1000;
const listeners = new Set<() => void>();

let fallback: string | undefined;
let cachedRaw: string | null = null;
let cachedSlugs = new Set<string>();

const persist = (value: string) => {
  if (value === "") {
    localStorage.removeItem(storageKey);
  } else {
    localStorage.setItem(
      storageKey,
      `${Date.now() + savedLifetimeMs}:${value}`
    );
  }
};

const readFromStorage = () => {
  if (fallback !== undefined) {
    return fallback;
  }

  try {
    const stored = localStorage.getItem(storageKey);

    if (stored === null) {
      return "";
    }

    const split = stored.indexOf(":");

    // Lists saved before the retention policy contained only comma-separated slugs.
    if (split === -1) {
      persist(stored);

      return stored;
    }

    if (Number(stored.slice(0, split)) > Date.now()) {
      return stored.slice(split + 1);
    }

    localStorage.removeItem(storageKey);
  } catch {
    // A browser may block storage entirely. Saving can still work in this tab.
  }

  return "";
};

const syncCache = (raw: string) => {
  if (raw === cachedRaw) {
    return;
  }

  cachedRaw = raw;
  cachedSlugs = new Set(raw.split(",").filter(Boolean));
};

const readSet = () => cachedSlugs;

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
    syncCache(readFromStorage());
  }

  listeners.add(notify);

  return () => {
    listeners.delete(notify);

    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
    }
  };
};

export const useSavedSlugs = (): ReadonlySet<string> | null =>
  useSyncExternalStore(subscribe, readSet, () => null);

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
    persist(value);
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

const useSaveTripToggle = (
  slug: string,
  name: string,
  onRemove?: () => void
) => {
  const isSaved = useIsTripSaved(slug);
  const router = useRouter();
  const t = useTranslations("SavedToast");

  const toggle = (pressed: boolean) => {
    const count = updateSaved(slug, pressed);

    if (!pressed) {
      onRemove?.();
    }

    const action = pressed
      ? {
          label: count > 1 ? t("compare") : t("viewSaved"),
          onAction: () => {
            router.push("/saved");
          },
        }
      : {
          label: t("undo"),
          onAction: () => {
            updateSaved(slug, true);
          },
        };

    notifySaved(
      pressed ? t("savedMessage", { name }) : t("removedMessage", { name }),
      {
        id: "shortlist",
        action,
      }
    );
  };

  return { isSaved, t, toggle };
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
  const { isSaved, t, toggle } = useSaveTripToggle(slug, name, onRemove);

  return (
    <Toggle
      aria-label={t("saveAria", { name })}
      className="save-trip"
      onPressedChange={toggle}
      pressed={isSaved}
    >
      <Heart aria-hidden="true" size={20} />
    </Toggle>
  );
};

export const SaveTripButton = ({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) => {
  const { isSaved, t, toggle } = useSaveTripToggle(slug, name);

  return (
    <Toggle
      aria-label={t("saveAria", { name })}
      className="save-trip save-trip-labeled"
      onPressedChange={toggle}
      pressed={isSaved}
    >
      <Heart aria-hidden="true" size={20} />
      <span className="stable-label">
        <span>{isSaved ? t("savedButton") : t("saveButton")}</span>
        <span aria-hidden="true" className="stable-label-sizer">
          {t("saveButton")}
        </span>
        <span aria-hidden="true" className="stable-label-sizer">
          {t("savedButton")}
        </span>
      </span>
    </Toggle>
  );
};
