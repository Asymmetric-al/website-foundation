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
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { SearchGroup } from "@/lib/search-index";

let cachedGroups: SearchGroup[] | null = null;
let pendingGroups: Promise<SearchGroup[]> | null = null;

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
  Array.isArray(value.aliases);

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

const fetchSearchGroups = async (): Promise<SearchGroup[]> => {
  try {
    const response = await fetch("/search-index.json");

    if (!response.ok) {
      throw new Error(`Search index returned HTTP ${response.status}`);
    }

    const data: unknown = await response.json();

    if (!isSearchGroups(data)) {
      throw new TypeError("Search index payload was invalid.");
    }

    cachedGroups = data;

    return data;
  } catch (error) {
    pendingGroups = null;
    throw error;
  }
};

const loadSearchGroups = async (): Promise<SearchGroup[]> => {
  if (cachedGroups !== null) {
    return cachedGroups;
  }

  pendingGroups ??= fetchSearchGroups();

  return await pendingGroups;
};

export const RouteSearch = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const [groups, setGroups] = useState<SearchGroup[] | null>(
    () => cachedGroups
  );

  const [loadFailed, setLoadFailed] = useState(false);

  const warmIndex = async () => {
    if (cachedGroups !== null) {
      setGroups(cachedGroups);
      setLoadFailed(false);

      return;
    }

    try {
      const data = await loadSearchGroups();
      setGroups(data);
      setLoadFailed(false);
    } catch {
      setLoadFailed(true);
    }
  };

  const triggerWarm = () => {
    void warmIndex();
  };

  const close = () => {
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setQuery("");
          triggerWarm();
        }

        setOpen(next);
      }}
    >
      <DialogTrigger
        className="icon-link"
        aria-label="Search Frontier Treks"
        onFocus={triggerWarm}
        onPointerEnter={triggerWarm}
      >
        <Search aria-hidden size={21} />
      </DialogTrigger>
      <DialogContent className="route-search">
        <DialogTitle>Where would you like to go?</DialogTitle>
        <Command filter="contains" query={query} onQueryChange={setQuery}>
          <label className="route-input" htmlFor="search-frontier">
            <Search aria-hidden size={20} />
            <CommandInput
              id="search-frontier"
              data-autofocus=""
              maxLength={70}
              aria-label="Search trips, regions and guides"
              placeholder="Try Gokyo, EBC, Bhutan or Phurpu"
            />
          </label>
          {groups === null && !loadFailed && (
            <p className="route-empty">Loading routes…</p>
          )}
          {loadFailed && (
            <div className="route-empty">
              <p>
                Couldn’t load the quick search list right now. Browse all trips
                or send your idea directly.
              </p>
              <Link
                className="text-link"
                href={`/plan?purpose=custom&idea=${encodeURIComponent(query.trim())}`}
                onClick={close}
              >
                Plan a custom trip <ArrowUpRight size={18} />
              </Link>
            </div>
          )}
          {groups !== null && (
            <>
              <CommandEmpty className="route-empty">
                <p>
                  No matches. Try a shorter name, or tell us what you have in
                  mind.
                </p>
                <Link
                  className="text-link"
                  href={`/plan?purpose=custom&idea=${encodeURIComponent(query.trim())}`}
                  onClick={close}
                >
                  Plan a custom trip <ArrowUpRight size={18} />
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
                        label={name}
                        keywords={aliases}
                        key={href}
                        value={href}
                        render={
                          <Link
                            href={href}
                            prefetch={false}
                            onNavigate={close}
                          />
                        }
                      >
                        <Image src={image} alt="" width={64} height={48} />
                        <span>
                          {name}
                          <small>{note}</small>
                        </span>
                        <ArrowUpRight size={17} aria-hidden />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              </CommandList>
            </>
          )}
        </Command>
        <Link className="text-link" href="/trips" onClick={close}>
          Browse all trips <ArrowUpRight size={18} />
        </Link>
      </DialogContent>
    </Dialog>
  );
};
