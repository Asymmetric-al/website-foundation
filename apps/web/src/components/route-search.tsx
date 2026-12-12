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

interface Entry {
  href: string;
  name: string;
  note: string;
  image: string;
  aliases: string[];
}

export const RouteSearch = ({
  groups,
}: {
  groups: { title: string; items: Entry[] }[];
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const close = () => {
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setQuery("");
        }

        setOpen(next);
      }}
    >
      <DialogTrigger className="icon-link" aria-label="Search Frontier Treks">
        <Search aria-hidden size={21} />
      </DialogTrigger>
      <DialogContent className="route-search" initialFocus="#search-frontier">
        <DialogTitle>Where would you like to go?</DialogTitle>
        <Command filter="contains" query={query} onQueryChange={setQuery}>
          <div className="route-input">
            <Search aria-hidden size={20} />
            <CommandInput
              id="search-frontier"
              maxLength={70}
              aria-label="Search trips, regions and guides"
              placeholder="Try Gokyo, EBC or a guide"
            />
          </div>
          <CommandEmpty className="route-empty">
            <p>
              No matches. Try a shorter name, or tell us what you have in mind.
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
                      <Link href={href} prefetch={false} onNavigate={close} />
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
        </Command>
        <Link className="text-link" href="/trips" onClick={close}>
          Browse all trips <ArrowUpRight size={18} />
        </Link>
      </DialogContent>
    </Dialog>
  );
};
