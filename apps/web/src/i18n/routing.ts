import { defineRouting } from "next-intl/routing";

import { defaultLocale, siteLocales } from "./locales.ts";

export const routing = defineRouting({
  locales: [...siteLocales],
  defaultLocale,
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});
