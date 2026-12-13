import { RouteSearch } from "@/components/route-search";
import { SiteNavigation } from "@/components/site-navigation";
import type { SiteLocale } from "@/i18n/locales";

export interface SiteHeaderProps {
  availableLocales?: readonly SiteLocale[];
}

export const SiteHeader = ({
  availableLocales: _availableLocales,
}: SiteHeaderProps) => <SiteNavigation search={<RouteSearch />} />;
