"use client";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ui-sdk/react/command";
import { ArrowUpRight, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { ComponentProps } from "react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { createLocaleSearchCache } from "@/lib/search-cache";
import type { SearchGroup } from "@/lib/search-index";
import { matchSearchItem } from "@/lib/search-matcher";

const isString = (value: unknown): value is string => typeof value === "string";

const isSearchEntry = (value: unknown): value is SearchGroup["items"][number] =>
  typeof value === "object" &&
  value !== null &&
  "href" in value &&
  typeof value.href === "string" &&
  "name" in value &&
  typeof value.name === "string" &&
  "note" in value &&
  typeof value.note === "string" &&
  "image" in value &&
  typeof value.image === "string" &&
  "aliases" in value &&
  Array.isArray(value.aliases) &&
  value.aliases.every(isString);

const isSearchGroup = (value: unknown): value is SearchGroup =>
  typeof value === "object" &&
  value !== null &&
  "title" in value &&
  typeof value.title === "string" &&
  "items" in value &&
  Array.isArray(value.items) &&
  value.items.every(isSearchEntry);

const isSearchGroups = (value: unknown): value is SearchGroup[] =>
  Array.isArray(value) && value.every(isSearchGroup);

const searchIndexCache = createLocaleSearchCache(async (locale, signal) => {
  const endpoint =
    locale === "en" ? "/search-index.json" : `/search-index/${locale}.json`;

  const response = await fetch(endpoint, { signal });

  if (!response.ok) {
    throw new Error(`Search index returned HTTP ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isSearchGroups(data)) {
    throw new TypeError("Search index payload was invalid.");
  }

  return data;
});

const searchSkeletonKeys = [
  "route-1",
  "route-2",
  "route-3",
  "route-4",
  "route-5",
  "route-6",
] as const;

const commandFilter = (
  item: { label: string; keywords?: string[] },
  query: string
): boolean => matchSearchItem(query, item.label, item.keywords);

export const RouteSearch = () => {
  const rawLocale = useLocale();
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";
  const t = useTranslations("Search");
  const tError = useTranslations("Error");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const [loaded, setLoaded] = useState<{
    locale: SiteLocale;
    groups: SearchGroup[];
  } | null>(() => {
    const cached = searchIndexCache.getCached(locale);

    return cached === null ? null : { locale, groups: cached };
  });

  const [failedLocale, setFailedLocale] = useState<SiteLocale | null>(null);

  const groups =
    loaded?.locale === locale
      ? loaded.groups
      : searchIndexCache.getCached(locale);

  const loadFailed = failedLocale === locale && groups === null;

  useEffect(() => {
    let cancelled = false;

    if (open && searchIndexCache.getCached(locale) === null) {
      const syncForLocale = async () => {
        try {
          const data = await searchIndexCache.load(locale);

          if (cancelled || data === null) {
            return;
          }

          setLoaded({ locale, groups: data });
          setFailedLocale(null);
        } catch {
          if (!cancelled) {
            setFailedLocale(locale);
          }
        }
      };

      void syncForLocale();
    }

    return () => {
      cancelled = true;
    };
  }, [locale, open]);

  const reloadIndex = async (retryLocale: SiteLocale) => {
    try {
      const data = await searchIndexCache.load(retryLocale);

      if (data !== null) {
        setLoaded({ locale: retryLocale, groups: data });
      }
    } catch {
      setFailedLocale(retryLocale);
    }
  };

  const retryLoad = () => {
    setFailedLocale(null);
    void reloadIndex(locale);
  };

  const warmCache = () => {
    void searchIndexCache.load(locale).catch(() => {
      // Opening the dialog surfaces any load error via the active effect.
    });
  };

  const announceResults: NonNullable<
    ComponentProps<typeof Command>["announcement"]
  > = (change) => {
    if (change.type !== "results") {
      return null;
    }

    if (change.loading) {
      return t("loading");
    }

    return change.count > 0
      ? t("resultsAnnouncement", { count: change.count })
      : t("empty");
  };

  const trimmedQuery = query.trim();

  const customPlanHref =
    trimmedQuery === ""
      ? "/plan?purpose=custom"
      : `/plan?purpose=custom&idea=${encodeURIComponent(trimmedQuery)}`;

  const close = () => {
    setOpen(false);
  };

  return (
    <Dialog
      onOpenChange={(next) => {
        if (next) {
          setQuery("");
        }

        setOpen(next);
      }}
      open={open}
    >
      <DialogTrigger
        aria-label={t("triggerAria")}
        className="icon-link"
        data-route-search=""
        onFocus={warmCache}
        onPointerEnter={warmCache}
      >
        <Search aria-hidden size={21} />
      </DialogTrigger>
      <DialogContent className="route-search">
        <DialogTitle>{t("dialogTitle")}</DialogTitle>
        <Command
          announcement={announceResults}
          filter={commandFilter}
          onQueryChange={setQuery}
          query={query}
        >
          <label className="route-input" htmlFor="search-frontier">
            <Search aria-hidden size={20} />
            <CommandInput
              aria-label={t("inputAria")}
              data-autofocus=""
              dir="auto"
              id="search-frontier"
              maxLength={70}
              placeholder={t("placeholder")}
            />
          </label>
          <div className="route-search-body">
            {groups === null && !loadFailed && (
              <div aria-busy="true" className="route-loading">
                <output className="route-loading-label">{t("loading")}</output>
                <ul aria-hidden="true" className="route-skeleton-list">
                  {searchSkeletonKeys.map((key) => (
                    <li className="route-skeleton-row" key={key}>
                      <span className="route-skeleton-thumb" />
                      <span className="route-skeleton-lines">
                        <span className="route-skeleton-title" />
                        <span className="route-skeleton-note" />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {loadFailed && (
              <div className="route-empty">
                <p>{t("loadError")}</p>
                <div className="route-empty-actions">
                  <button
                    className="route-retry"
                    onClick={retryLoad}
                    type="button"
                  >
                    {tError("tryAgain")}
                  </button>
                  <Link
                    className="text-link"
                    href={customPlanHref}
                    onClick={close}
                  >
                    {t("planCustom")}{" "}
                    <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
                  </Link>
                </div>
              </div>
            )}
            {groups !== null && (
              <>
                <CommandEmpty className="route-empty">
                  <p>{t("empty")}</p>
                  <Link
                    className="text-link"
                    href={customPlanHref}
                    onClick={close}
                  >
                    {t("planCustom")}{" "}
                    <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
                  </Link>
                </CommandEmpty>
                <CommandList className="route-matches">
                  {groups.map(({ title, items }) => (
                    <CommandGroup key={title}>
                      <CommandGroupLabel className="route-group">
                        {title}
                      </CommandGroupLabel>
                      {items.map(({ href, name, note, image, aliases }) => (
                        <CommandItem
                          className="route-result"
                          key={href}
                          keywords={aliases}
                          label={name}
                          render={
                            <Link
                              href={href}
                              onNavigate={close}
                              prefetch={false}
                            />
                          }
                          value={href}
                        >
                          <Image alt="" height={48} src={image} width={64} />
                          <span>
                            {name}
                            <small>{note}</small>
                          </span>
                          <ArrowUpRight aria-hidden data-mirror="" size={17} />
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  ))}
                </CommandList>
              </>
            )}
          </div>
        </Command>
        <Link className="text-link" href="/trips" onClick={close}>
          {t("browseAll")}{" "}
          <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
        </Link>
      </DialogContent>
    </Dialog>
  );
};
