import localFont from "next/font/local";

import type { SiteLocale } from "./locales";

const dmSans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--font-frontier",
});

const newsreader = localFont({
  src: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2",
  weight: "200 800",
  style: "italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-field",
});

export const getLocaleFontClassName = (_locale: SiteLocale): string =>
  [dmSans.variable, newsreader.variable].join(" ");
