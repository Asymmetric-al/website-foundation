"use client";

import { CalendarDays, MapPin, MountainSnow, Search } from "lucide-react";
import { useLocale } from "next-intl";
import Form from "next/form";
import { useState } from "react";
import type { ReactNode } from "react";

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
import {
  activityIds,
  durationIds,
  englishActivityLabels,
  englishDurationLabels,
  englishRegionLabels,
  regionIds,
} from "@/lib/canonical-ids";
import type { ActivityId, DurationId, RegionId } from "@/lib/canonical-ids";
import type { TripFacet } from "@/lib/trip-paths";

type FilterKey = "region" | "activity" | "duration";

interface FilterValues {
  region: RegionId | "";
  activity: ActivityId | "";
  duration: DurationId | "";
}

const filters: {
  name: FilterKey;
  label: string;
  placeholder: string;
  options: { id: string; label: string }[];
  icon: typeof MapPin;
}[] = [
  {
    name: "region",
    label: "Destination",
    placeholder: "All regions",
    options: regionIds.map((id) => ({ id, label: englishRegionLabels[id] })),
    icon: MapPin,
  },
  {
    name: "activity",
    label: "Activity",
    placeholder: "All activities",
    options: activityIds.map((id) => ({
      id,
      label: englishActivityLabels[id],
    })),
    icon: MountainSnow,
  },
  {
    name: "duration",
    label: "Duration",
    placeholder: "Any duration",
    options: durationIds.map((id) => ({
      id,
      label: englishDurationLabels[id],
    })),
    icon: CalendarDays,
  },
];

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
  const tripsAction = getPathname({ locale, href: "/trips" });

  const [chosen, setChosen] = useState<FilterValues>({
    region: initialValues?.region ?? "",
    activity: initialValues?.activity ?? "",
    duration: initialValues?.duration ?? "",
  });

  const hasFacets = facets.length > 0;

  const hasFilter = Boolean(
    chosen.region || chosen.activity || chosen.duration
  );

  const matchingCount = hasFacets ? countMatches(facets, chosen) : 0;

  const submitLabel =
    hasFacets && hasFilter && !hasQuery
      ? `Show ${matchingCount} ${matchingCount === 1 ? "trip" : "trips"}`
      : "Search trips";

  return (
    <Form action={tripsAction} className="finder" aria-label="Find a trip">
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
            key={name}
            name={name}
            items={items.map(({ value, label: itemLabel, disabled }) => ({
              value,
              label: itemLabel,
              disabled,
            }))}
            value={chosen[name]}
            onValueChange={(next) => {
              setChosen((prev) => ({ ...prev, [name]: next ?? "" }));
            }}
          >
            <SelectTrigger className="finder-trigger" aria-label={label}>
              <Icon className="finder-icon" aria-hidden="true" />
              <span className="finder-text">
                <span aria-hidden="true">{label}</span>
                <SelectValue />
              </span>
            </SelectTrigger>
            <SelectContent className="options" sideOffset={10}>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem
                    value={item.value}
                    key={item.value}
                    disabled={item.disabled}
                  >
                    {item.display}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        );
      })}
      <Button type="submit" className="cta finder-submit">
        <Search size={20} />
        {submitLabel}
      </Button>
    </Form>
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
  const [hasQuery, setHasQuery] = useState(search.trim().length > 0);

  return (
    <TripFinderShell
      facets={facets}
      initialValues={values}
      hasQuery={hasQuery}
      leading={
        <>
          {view === "list" && <input type="hidden" name="view" value="list" />}
          <div className="query">
            <label htmlFor="trip-name">Trip name</label>
            <Input
              id="trip-name"
              name="q"
              type="search"
              autoComplete="off"
              spellCheck={false}
              maxLength={70}
              defaultValue={search}
              onChange={(event) => {
                setHasQuery(event.currentTarget.value.trim().length > 0);
              }}
              placeholder="e.g. Everest, Mera"
            />
          </div>
        </>
      }
    />
  );
};
