import { getLocaleConfig } from "../../i18n/locales.ts";
import type { SiteLocale } from "../../i18n/locales.ts";

export type TextDirection = "ltr" | "rtl";

export const mirrorableIconKinds = [
  "arrow-left",
  "arrow-right",
  "arrow-up-right",
  "external-link",
  "chevron-left",
  "chevron-right",
  "list",
] as const;

export const unmirroredIconKinds = [
  "check",
  "search",
  "heart",
  "close",
  "menu",
  "arrow-down",
  "map-pin",
  "phone",
  "clock",
  "calendar",
  "expand",
  "download",
  "brand-wordmark",
  "photo",
  "stamp",
] as const;

export type MirrorableIconKind = (typeof mirrorableIconKinds)[number];

export type UnmirroredIconKind = (typeof unmirroredIconKinds)[number];

export type IconDirectionKind = MirrorableIconKind | UnmirroredIconKind;

const mirrorableSet = new Set<string>(mirrorableIconKinds);

export const getDirection = (locale: SiteLocale): TextDirection =>
  getLocaleConfig(locale).dir;

export const isRtlLocale = (locale: SiteLocale): boolean =>
  getDirection(locale) === "rtl";

export const getDirectionSign = (direction: TextDirection): 1 | -1 =>
  direction === "rtl" ? -1 : 1;

export const isMirrorableIcon = (kind: IconDirectionKind): boolean =>
  mirrorableSet.has(kind);

export const getMirrorDataAttribute = (
  kind: IconDirectionKind
): "" | undefined => (isMirrorableIcon(kind) ? "" : undefined);

/**
 * Computes the physical horizontal scroll delta for `element.scrollBy({ left })`
 * from two adjacent columns' viewport `getBoundingClientRect().left` coordinates.
 *
 * Because `scrollBy({ left })` uses physical coordinates (+right / -left) in both
 * LTR and RTL across Chromium, Firefox, and Safari, the signed distance from the
 * first column to the second column (`secondRectLeft - firstRectLeft`) is positive
 * in LTR and negative in RTL, making `step * buttonDirection` direction-accurate.
 */
export const computeRailScrollDelta = (
  firstRectLeft: number,
  secondRectLeft: number,
  buttonDirection: 1 | -1
): number => {
  if (!Number.isFinite(firstRectLeft) || !Number.isFinite(secondRectLeft)) {
    return 0;
  }

  const step = secondRectLeft - firstRectLeft;

  if (step === 0) {
    return 0;
  }

  const delta = step * buttonDirection;

  return delta === 0 ? 0 : delta;
};
