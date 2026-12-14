"use client";

import { CalendarDays, MapPin, MountainSnow, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Form from "next/form";
import { useState } from "react";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getPathname } from "@/i18n/navigation";
import { activityIds, durationIds, regionIds } from "@/lib/canonical-ids";
import type { ActivityId, DurationId, RegionId } from "@/lib/canonical-ids";
import type { TripFacet } from "@/lib/trip-paths";

type FilterKey = "region" | "activity" | "duration";

interface FilterValues {
  region: RegionId | "";
  activity: ActivityId | "";
  duration: DurationId | "";
}

const countMatches = (facets: TripFacet[], chosen: FilterValues) =>
  facets.filter(
    (facet) =>
      (!chosen.region || facet.region === chosen.region) &&
      (!chosen.activity || facet.activity === chosen.activity) &&
      (!chosen.duration || facet.duration === chosen.duration)
  ).length;

const TripFinderShell = ({
  facets,
  initialValues,
  hasQuery = false,
  leading,
}: {
  facets: TripFacet[];
  initialValues?: Partial<FilterValues>;
  hasQuery?: boolean;
  leading?: ReactNode;
}) => {
  const locale = useLocale();
  const t = useTranslations("Finder");
  const tCommon = useTranslations("Common");
  const tripsAction = getPathname({ locale, href: "/trips" });

  const [chosen, setChosen] = useState<FilterValues>({
    region: initialValues?.region ?? "",
    activity: initialValues?.activity ?? "",
    duration: initialValues?.duration ?? "",
  });

  const filters: {
    name: FilterKey;
    label: string;
    placeholder: string;
    options: { id: string; label: string }[];
    icon: typeof MapPin;
  }[] = [
    {
      name: "region",
      label: t("destinationLabel"),
      placeholder: t("allRegions"),
      options: regionIds.map((id) => ({
        id,
        label: tCommon(`regions.${id}`),
      })),
      icon: MapPin,
    },
    {
      name: "activity",
      label: t("activityLabel"),
      placeholder: t("allActivities"),
      options: activityIds.map((id) => ({
        id,
        label: tCommon(`activities.${id}`),
      })),
      icon: MountainSnow,
    },
    {
      name: "duration",
      label: t("durationLabel"),
      placeholder: t("anyDuration"),
      options: durationIds.map((id) => ({
        id,
        label: tCommon(`durations.${id}`),
      })),
      icon: CalendarDays,
    },
  ];

  const hasFacets = facets.length > 0;

  const hasFilter = Boolean(
    chosen.region || chosen.activity || chosen.duration
  );

  const matchingCount = hasFacets ? countMatches(facets, chosen) : 0;

  const submitLabel =
    hasFacets && hasFilter && !hasQuery
      ? t("showCount", { count: matchingCount })
      : t("searchTrips");

  return (
    <Form action={tripsAction} aria-label={t("formAria")} className="finder">
      {leading}
      {filters.map(({ name, label, options, placeholder, icon: Icon }) => {
        const items = [
          {
            value: "",
            label: placeholder,
            disabled: false,
            display: placeholder,
          },
          ...options.map(({ id, label: optionLabel }) => {
            const count = hasFacets
              ? countMatches(facets, { ...chosen, [name]: id })
              : null;

            const isCurrent = chosen[name] === id;
            const disabled = count === 0 && !isCurrent;

            return {
              value: id,
              label: optionLabel,
              disabled,
              display:
                count === null ? optionLabel : `${optionLabel} (${count})`,
            };
          }),
        ];

        return (
          <Select
            items={items.map(({ value, label: itemLabel, disabled }) => ({
              value,
              label: itemLabel,
              disabled,
            }))}
            key={name}
            name={name}
            onValueChange={(next) => {
              setChosen((prev) => ({ ...prev, [name]: next ?? "" }));
            }}
            value={chosen[name]}
          >
            <SelectTrigger aria-label={label} className="finder-trigger">
              <Icon aria-hidden="true" className="finder-icon" />
              <span className="finder-text">
                <span aria-hidden="true">{label}</span>
                <SelectValue />
              </span>
            </SelectTrigger>
            <SelectContent className="options" sideOffset={10}>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem
                    disabled={item.disabled}
                    key={item.value}
                    value={item.value}
                  >
                    {item.display}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        );
      })}
      <FinderSubmitButton
        searchTripsLabel={t("searchTrips")}
        showCountSizer={t("showCount", { count: 88 })}
        submitLabel={submitLabel}
      />
    </Form>
  );
};

const FinderSubmitButton = ({
  submitLabel,
  searchTripsLabel,
  showCountSizer,
}: {
  submitLabel: string;
  searchTripsLabel: string;
  showCountSizer: string;
}) => {
  const { pending } = useFormStatus();

  return (
    <Button
      aria-busy={pending || undefined}
      className="cta finder-submit"
      data-pending={pending ? "true" : undefined}
      type="submit"
    >
      <Search aria-hidden="true" size={20} />
      <span className="stable-label">
        <span>{submitLabel}</span>
        <span aria-hidden="true" className="stable-label-sizer">
          {searchTripsLabel}
        </span>
        <span aria-hidden="true" className="stable-label-sizer">
          {showCountSizer}
        </span>
      </span>
    </Button>
  );
};

export const HomeTripFinder = ({ facets }: { facets: TripFacet[] }) => (
  <TripFinderShell facets={facets} />
);

export const CatalogueTripFinder = ({
  view,
  values,
  search,
  facets,
}: {
  view: "highlights" | "list";
  values: FilterValues;
  search: string;
  facets: TripFacet[];
}) => {
  const t = useTranslations("Finder");
  const [hasQuery, setHasQuery] = useState(search.trim().length > 0);

  return (
    <TripFinderShell
      facets={facets}
      hasQuery={hasQuery}
      initialValues={values}
      leading={
        <>
          {view === "list" && <input name="view" type="hidden" value="list" />}
          <div className="query">
            <label htmlFor="trip-name">{t("tripNameLabel")}</label>
            <Input
              autoComplete="off"
              defaultValue={search}
              dir="auto"
              id="trip-name"
              maxLength={70}
              name="q"
              onChange={(event) => {
                setHasQuery(event.currentTarget.value.trim().length > 0);
              }}
              placeholder={t("tripNamePlaceholder")}
              spellCheck={false}
              type="search"
            />
          </div>
        </>
      }
    />
  );
};
