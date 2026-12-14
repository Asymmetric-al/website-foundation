"use client";

import { ArrowUpRight, Heart, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { ReactNode } from "react";
import { useState } from "react";

import {
  HeaderLocaleSwitcher,
  MobileLocaleSwitcher,
} from "@/components/locale-switcher";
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
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { activityIds, regionIds } from "@/lib/canonical-ids";
import { regionPath } from "@/lib/region-constants";

import { useSavedCount } from "./saved-trips";

interface NavOption {
  id: string;
  label: string;
  href: string;
}

interface NavMenuSection {
  title: string;
  feature: {
    image: string;
    title: string;
    href: string;
    transitionType: "nav-forward" | "reading";
  };
  filter: string;
  showAllTrips: boolean;
  options: NavOption[];
}

interface NavMenusResult {
  menus: NavMenuSection[];
  links: { title: string; href: string }[];
}

const useNavMenus = (): NavMenusResult => {
  const t = useTranslations("Navigation");
  const tCommon = useTranslations("Common");

  const menus: NavMenuSection[] = [
    {
      title: t("destinations"),
      feature: {
        image: "canyon",
        title: t("featureUpperMustang"),
        href: "/trips/upper-mustang",
        transitionType: "nav-forward",
      },
      filter: "region",
      showAllTrips: true,
      options: [
        ...regionIds.map((id) => ({
          id,
          label: tCommon(`regions.${id}`),
          href: regionPath(id),
        })),
        {
          id: "beyond-nepal",
          label: t("beyondNepal"),
          href: "/discover/beyond-nepal",
        },
      ],
    },
    {
      title: t("activities"),
      feature: {
        image: "ridge",
        title: t("featureClimbMera"),
        href: "/trips/mera-peak",
        transitionType: "nav-forward",
      },
      filter: "activity",
      showAllTrips: true,
      options: [
        ...activityIds.map((id) => ({
          id,
          label: tCommon(`activities.${id}`),
          href: `/trips?activity=${id}`,
        })),
        {
          id: "planning-notes",
          label: t("customTripsOption"),
          href: "/discover/planning-notes",
        },
      ],
    },
    {
      title: t("aboutUs"),
      feature: {
        image: "trek-trail-group",
        title: t("featureMeetGuides"),
        href: "/discover/team",
        transitionType: "reading",
      },
      filter: "company",
      showAllTrips: false,
      options: [
        { id: "about", label: t("aboutFrontierTreks"), href: "/pages/about" },
        { id: "team", label: t("ourTeam"), href: "/discover/team" },
        {
          id: "credentials",
          label: t("credentials"),
          href: "/credentials",
        },
        { id: "policies", label: t("policies"), href: "/policies" },
        {
          id: "community",
          label: t("communityWork"),
          href: "/discover/community",
        },
        {
          id: "partnerships",
          label: t("partnerships"),
          href: "/discover/partnerships",
        },
      ],
    },
  ];

  const links = [{ title: t("travelGuide"), href: "/pages/travel-guide" }];

  return { menus, links };
};

export const Wordmark = () => {
  const t = useTranslations("Navigation");

  return (
    <Link
      aria-label={t("homeAria")}
      className="wordmark"
      dir="ltr"
      href="/"
      transitionTypes={["nav-back"]}
    >
      <svg
        aria-hidden="true"
        fill="currentColor"
        viewBox="0 0 64 40"
        width="60"
      >
        <path d="M1 37 23 9l5 6L38 1l25 36H52L38 11 19 37h-8l11-15-1-2-14 17Z" />
        <path d="m24 37 14-19 10 19-11-9-7 9Z" />
        <circle cx="14" cy="8" fill="var(--sun)" r="4.2" />
      </svg>
      <span>
        Frontier <span>Treks</span>
      </span>
    </Link>
  );
};

const DesktopMenu = () => {
  const t = useTranslations("Navigation");
  const { menus, links } = useNavMenus();

  return (
    <NavigationMenu aria-label={t("mainNavAria")} className="desktop-menu">
      <NavigationMenuList className="nav-list">
        {menus.map((menu) => (
          <NavigationMenuItem key={menu.filter} value={menu.filter}>
            <NavigationMenuTrigger>{menu.title}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="nav-options">
                {menu.options.map((option) => (
                  <NavigationMenuLink
                    key={option.id}
                    render={
                      <Link href={option.href} transitionTypes={["reading"]} />
                    }
                  >
                    {option.label}
                  </NavigationMenuLink>
                ))}
                {menu.showAllTrips && (
                  <NavigationMenuLink
                    className="nav-all-trips"
                    render={
                      <Link href="/trips" transitionTypes={["reading"]} />
                    }
                  >
                    {t("allTrips")}{" "}
                    <ArrowUpRight aria-hidden="true" data-mirror="" size={16} />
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
                  fill
                  sizes="210px"
                  src={`/images/${menu.feature.image}.webp`}
                />
                <span>
                  {menu.feature.title}{" "}
                  <ArrowUpRight aria-hidden="true" data-mirror="" size={17} />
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
};

const MobileMenu = ({
  availableLocales,
  tripCount,
}: {
  availableLocales?: readonly SiteLocale[];
  tripCount: number;
}) => {
  const t = useTranslations("Navigation");
  const { menus, links } = useNavMenus();
  const [open, setOpen] = useState(false);

  const close = () => {
    setOpen(false);
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger
        aria-label={t("openMenu")}
        className="mobile-trigger icon-link"
      >
        <Menu aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="mobile-drawer">
        <DialogTitle>{t("mobileDrawerTitle")}</DialogTitle>
        <nav aria-label={t("mobileNavAria")}>
          <Link
            className="cta cta-accent mobile-plan-cta"
            href="/plan"
            onClick={close}
            transitionTypes={["nav-forward"]}
          >
            {t("planATrip")} <ArrowUpRight aria-hidden="true" data-mirror="" />
          </Link>
          <MobileLocaleSwitcher
            availableLocales={availableLocales}
            onNavigate={close}
          />
          <Link href="/trips" onClick={close}>
            {t("allTripsWithCount", { count: tripCount })}{" "}
            <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
          </Link>
          {menus.map((menu) => (
            <div key={menu.filter}>
              <span>{menu.title}</span>
              {menu.options.map((option) => (
                <Link href={option.href} key={option.id} onClick={close}>
                  {option.label}
                </Link>
              ))}
            </div>
          ))}
          {links.map((link) => (
            <Link href={link.href} key={link.href} onClick={close}>
              {link.title}
            </Link>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
};

const SavedTripsLink = () => {
  const t = useTranslations("Navigation");
  const count = useSavedCount();

  const label = count > 0 ? t("savedCountAria", { count }) : t("savedTrips");

  return (
    <Link aria-label={label} className="icon-link" href="/saved">
      <Heart aria-hidden="true" size={22} strokeWidth={1.8} />
      {count > 0 && <span>{count}</span>}
    </Link>
  );
};

export const SiteNavigation = ({
  search,
  availableLocales,
  tripCount,
}: {
  search: ReactNode;
  availableLocales?: readonly SiteLocale[];
  tripCount: number;
}) => {
  const t = useTranslations("Navigation");

  return (
    <header className="site-header">
      <div className="header-inner site-width">
        <Wordmark />
        <DesktopMenu />
        <div className="header-actions">
          {search}
          <HeaderLocaleSwitcher availableLocales={availableLocales} />
          <SavedTripsLink />
          <Link
            className="cta header-cta"
            href="/plan"
            transitionTypes={["nav-forward"]}
          >
            {t("planATrip")}{" "}
            <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
          </Link>
          <MobileMenu
            availableLocales={availableLocales}
            tripCount={tripCount}
          />
        </div>
      </div>
    </header>
  );
};
