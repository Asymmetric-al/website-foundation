"use client";

import { CalendarDays, MapPin, MountainSnow, Search } from "lucide-react";
import Form from "next/form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { activities, durations, regions } from "@/lib/regions";

const filters = [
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

export const TripFinder = ({
  compact = false,
  values,
  search,
}: {
  compact?: boolean;
  values?: Record<string, string>;
  search?: string;
}) => (
  <Form action="/trips" className="finder" aria-label="Find a trip">
    {compact && <input type="hidden" name="view" value="list" />}
    {search !== undefined && (
      <div className="query">
        <label htmlFor="trip-name">Trip name</label>
        <Input
          id="trip-name"
          name="q"
          type="search"
          maxLength={70}
          defaultValue={search}
          placeholder="e.g. Everest"
        />
      </div>
    )}
    {filters.map(({ name, label, options, placeholder, icon: Icon }) => {
      const items = [
        { value: "", label: placeholder },
        ...options.map((option) => ({ value: option, label: option })),
      ];

      return (
        <Select
          key={name}
          name={name}
          items={items}
          defaultValue={values?.[name] ?? ""}
        >
          <SelectTrigger className="finder-trigger" aria-label={label}>
            <Icon className="finder-icon" aria-hidden="true" />
            <span className="finder-text">
              <span>{label}</span>
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent className="options" sideOffset={10}>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem value={item.value} key={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      );
    })}
    <Button type="submit" className="cta finder-submit">
      <Search size={20} />
      Search trips
    </Button>
  </Form>
);
