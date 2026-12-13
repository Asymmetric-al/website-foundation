"use client";

import { CalendarDays, MapPin, MountainSnow, Search } from "lucide-react";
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
import { activities, durations, regions } from "@/lib/region-constants";
import type { TripFacet } from "@/lib/trip-paths";

type FilterKey = "region" | "activity" | "duration";

const filters: {
  name: FilterKey;
  label: string;
  placeholder: string;
  options: string[];
  icon: typeof MapPin;
}[] = [
  {
    name: "region",
    label: "Destination",
    placeholder: "All regions",
    options: regions,
    icon: MapPin,
  },
  {
    name: "activity",
    label: "Activity",
    placeholder: "All activities",
    options: activities,
    icon: MountainSnow,
  },
  {
    name: "duration",
    label: "Duration",
    placeholder: "Any duration",
    options: durations,
    icon: CalendarDays,
  },
];

const countMatches = (facets: TripFacet[], chosen: Record<FilterKey, string>) =>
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
  initialValues?: Partial<Record<FilterKey, string>>;
  hasQuery?: boolean;
  leading?: ReactNode;
}) => {
  const [chosen, setChosen] = useState<Record<FilterKey, string>>({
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
    <Form action="/trips" className="finder" aria-label="Find a trip">
      {leading}
      {filters.map(({ name, label, options, placeholder, icon: Icon }) => {
        const items = [
          {
            value: "",
            label: placeholder,
            disabled: false,
            display: placeholder,
          },
          ...options.map((option) => {
            const count = hasFacets
              ? countMatches(facets, { ...chosen, [name]: option })
              : null;

            const isCurrent = chosen[name] === option;
            const disabled = count === 0 && !isCurrent;

            return {
              value: option,
              label: option,
              disabled,
              display: count === null ? option : `${option} (${count})`,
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
  values: Record<FilterKey, string>;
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
