"use client";

import { ArrowUpRight, Heart, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { activities, regionPath, regions } from "@/lib/region-constants";

import { useSavedCount } from "./saved-trips";

const menus = [
  {
    title: "Destinations",
    feature: {
      image: "canyon",
      title: "Upper Mustang",
      href: "/trips/upper-mustang",
      transitionType: "nav-forward" as const,
    },
    filter: "region",
    showAllTrips: true,
    options: [...regions, "Beyond Nepal"],
  },
  {
    title: "Activities",
    feature: {
      image: "ridge",
      title: "Climb Mera Peak",
      href: "/trips/mera-peak",
      transitionType: "nav-forward" as const,
    },
    filter: "activity",
    showAllTrips: true,
    options: [...activities, "Homestays, tours & custom trips"],
  },
  {
    title: "About us",
    feature: {
      image: "trek-trail-group",
      title: "Meet your guides",
      href: "/discover/team",
      transitionType: "reading" as const,
    },
    filter: "company",
    showAllTrips: false,
    options: [
      "Frontier Treks",
      "Our team",
      "Credentials & licences",
      "Pricing & policies",
      "Community work",
      "Partnerships",
    ],
  },
];

const links = [{ title: "Travel guide", href: "/pages/travel-guide" }];

const destinations = new Map([
  ["Frontier Treks", "/pages/about"],
  ["Our team", "/discover/team"],
  ["Credentials & licences", "/credentials"],
  ["Pricing & policies", "/policies"],
  ["Community work", "/discover/community"],
  ["Partnerships", "/discover/partnerships"],
  ["Homestays, tours & custom trips", "/discover/planning-notes"],
  ["Beyond Nepal", "/discover/beyond-nepal"],
]);

const filterHref = (key: string, value: string) =>
  destinations.get(value) ??
  (key === "region"
    ? regionPath(value)
    : `/trips?${key}=${encodeURIComponent(value)}`);

export const Wordmark = () => (
  <Link
    className="wordmark"
    transitionTypes={["nav-back"]}
    href="/"
    aria-label="Frontier Treks home"
  >
    <svg aria-hidden="true" viewBox="0 0 64 40" width="60" fill="currentColor">
      <path d="M1 37 23 9l5 6L38 1l25 36H52L38 11 19 37h-8l11-15-1-2-14 17Z" />
      <path d="m24 37 14-19 10 19-11-9-7 9Z" />
      <circle cx="14" cy="8" r="4.2" fill="var(--sun)" />
    </svg>
    <span>
      Frontier <span>Treks</span>
    </span>
  </Link>
);

const DesktopMenu = () => (
  <NavigationMenu className="desktop-menu" aria-label="Main">
    <NavigationMenuList className="nav-list">
      {menus.map((menu) => (
        <NavigationMenuItem key={menu.title} value={menu.filter}>
          <NavigationMenuTrigger>{menu.title}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="nav-options">
              {menu.options.map((option) => (
                <NavigationMenuLink
                  key={option}
                  render={
                    <Link
                      href={filterHref(menu.filter, option)}
                      transitionTypes={["reading"]}
                    />
                  }
                >
                  {option}
                </NavigationMenuLink>
              ))}
              {menu.showAllTrips && (
                <NavigationMenuLink
                  className="nav-all-trips"
                  render={<Link href="/trips" transitionTypes={["reading"]} />}
                >
                  All trips <ArrowUpRight size={16} />
                </NavigationMenuLink>
              )}
            </div>
            <NavigationMenuLink
              className="nav-feature"
              render={
                <Link
                  href={menu.feature.href}
                  transitionTypes={[menu.feature.transitionType]}
                />
              }
            >
              <Image
                alt=""
                src={`/images/${menu.feature.image}.webp`}
                fill
                sizes="210px"
              />
              <span>
                {menu.feature.title} <ArrowUpRight size={17} />
              </span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      ))}
      {links.map((link) => (
        <NavigationMenuItem key={link.href}>
          <NavigationMenuLink
            render={<Link href={link.href} transitionTypes={["reading"]} />}
          >
            {link.title}
          </NavigationMenuLink>
        </NavigationMenuItem>
      ))}
    </NavigationMenuList>
  </NavigationMenu>
);

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  const close = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-label="Open menu"
        className="mobile-trigger icon-link"
      >
        <Menu />
      </DialogTrigger>
      <DialogContent className="mobile-drawer">
        <DialogTitle>Explore Frontier Treks</DialogTitle>
        <nav aria-label="Mobile">
          <Link
            className="cta cta-accent mobile-plan-cta"
            transitionTypes={["nav-forward"]}
            href="/plan"
            onClick={close}
          >
            Plan a trip <ArrowUpRight />
          </Link>
          <Link href="/trips" onClick={close}>
            All 54 trips <ArrowUpRight size={18} />
          </Link>
          {menus.map((menu) => (
            <div key={menu.filter}>
              <span>{menu.title}</span>
              {menu.options.map((option) => (
                <Link
                  href={filterHref(menu.filter, option)}
                  key={option}
                  onClick={close}
                >
                  {option}
                </Link>
              ))}
            </div>
          ))}
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.title}
            </Link>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
};

const SavedTripsLink = () => {
  const count = useSavedCount();
  const countLabel = count === 1 ? "1 saved trip" : `${count} saved trips`;

  return (
    <Link
      href="/saved"
      aria-label={count > 0 ? countLabel : "Saved trips"}
      className="icon-link"
    >
      <Heart size={22} strokeWidth={1.8} />
      {count > 0 && <span>{count}</span>}
    </Link>
  );
};

export const SiteNavigation = ({ search }: { search: ReactNode }) => (
  <header className="site-header">
    <div className="header-inner site-width">
      <Wordmark />
      <DesktopMenu />
      <div className="header-actions">
        {search}
        <SavedTripsLink />
        <Link
          className="cta header-cta"
          transitionTypes={["nav-forward"]}
          href="/plan"
        >
          Plan a trip <ArrowUpRight size={18} />
        </Link>
        <MobileMenu />
      </div>
    </div>
  </header>
);
