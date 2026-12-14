import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

import {
  computeRailScrollDelta,
  getDirection,
  getDirectionSign,
  getMirrorDataAttribute,
  isMirrorableIcon,
  isRtlLocale,
} from "../apps/web/src/lib/i18n/direction.ts";
import { splitIsolatedLtrTokens } from "../apps/web/src/lib/i18n/ltr-tokens.ts";

const repoRoot = path.resolve(import.meta.dirname, "..");
const siteCssDir = path.resolve(repoRoot, "apps/web/src/app/(site)");
const uiDir = path.resolve(repoRoot, "apps/web/src/components/ui");

await test("getDirection, isRtlLocale, and getDirectionSign resolve RTL for Arabic and LTR for all other locales", () => {
  assert.equal(getDirection("ar"), "rtl");
  assert.equal(isRtlLocale("ar"), true);
  assert.equal(getDirectionSign("rtl"), -1);

  for (const locale of [
    "en",
    "zh",
    "de",
    "fr",
    "es",
    "da",
    "sv",
    "fi",
    "pt",
    "ru",
  ] as const) {
    assert.equal(getDirection(locale), "ltr", locale);
    assert.equal(isRtlLocale(locale), false, locale);
  }

  assert.equal(getDirectionSign("ltr"), 1);
});

await test("computeRailScrollDelta returns positive stride in LTR and exact negative stride in RTL", () => {
  assert.equal(computeRailScrollDelta(100, 450, 1), 350);
  assert.equal(computeRailScrollDelta(100, 450, -1), -350);

  assert.equal(computeRailScrollDelta(800, 450, 1), -350);
  assert.equal(computeRailScrollDelta(800, 450, -1), 350);

  assert.equal(computeRailScrollDelta(200, 200, 1), 0);
  assert.equal(computeRailScrollDelta(200, 200, -1), 0);
  assert.equal(computeRailScrollDelta(Number.NaN, 450, 1), 0);
});

await test("mirroring helpers mirror directional navigation icons and keep symmetric or brand icons unmirrored", () => {
  for (const directional of [
    "arrow-left",
    "arrow-right",
    "arrow-up-right",
    "external-link",
    "chevron-left",
    "chevron-right",
    "list",
  ] as const) {
    assert.equal(isMirrorableIcon(directional), true, directional);
    assert.equal(getMirrorDataAttribute(directional), "", directional);
  }

  for (const unmirrored of [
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
  ] as const) {
    assert.equal(isMirrorableIcon(unmirrored), false, unmirrored);
    assert.equal(getMirrorDataAttribute(unmirrored), undefined, unmirrored);
  }
});

const stripCssComments = (source: string): string =>
  source.replaceAll(/\/\*[\s\S]*?\*\//gu, "");

const physicalCssPropPattern =
  /(?:^|[;{]\s*)(?:margin-left|margin-right|padding-left|padding-right|border-left|border-right|left|right)\s*:\s*[^;}\n]+|text-align\s*:\s*(?:left|right)\b/giu;

const allowedPhysicalCssDeclarations = new Set(["left: 50%"]);

const findForbiddenPhysicalCss = (
  fileName: string,
  source: string
): string[] => {
  const cleaned = stripCssComments(source);
  const findings: string[] = [];

  for (const match of cleaned.matchAll(physicalCssPropPattern)) {
    const raw = match[0].replace(/^[;{]\s*/u, "").trim();

    if (allowedPhysicalCssDeclarations.has(raw)) {
      continue;
    }

    findings.push(`${fileName}: ${raw}`);
  }

  return findings;
};

await test("site stylesheets eliminate physical directional CSS properties outside explicit symmetric allowlist", async () => {
  const files = [
    "site.css",
    "field-guide.css",
    "journeys.css",
    "scripts.css",
  ] as const;

  const contents = await Promise.all(
    files.map(async (fileName) => ({
      fileName,
      content: await readFile(path.resolve(siteCssDir, fileName), "utf-8"),
    }))
  );

  const violations = contents.flatMap(({ fileName, content }) =>
    findForbiddenPhysicalCss(fileName, content)
  );

  assert.deepEqual(violations, []);
});

await test("stylesheets implement all 9 architectural RTL, script-typography, and expansion rules", async () => {
  const [siteCss, fieldGuideCss, journeysCss, scriptsCss, transitionsCss] =
    await Promise.all([
      readFile(path.resolve(siteCssDir, "site.css"), "utf-8"),
      readFile(path.resolve(siteCssDir, "field-guide.css"), "utf-8"),
      readFile(path.resolve(siteCssDir, "journeys.css"), "utf-8"),
      readFile(path.resolve(siteCssDir, "scripts.css"), "utf-8"),
      readFile(path.resolve(siteCssDir, "transitions.css"), "utf-8"),
    ]);

  assert.match(siteCss, /--dir:\s*1\b/u, "site.css defines --dir: 1");
  assert.match(
    siteCss,
    /:dir\(rtl\)[\s\S]*--dir:\s*-1\b/u,
    "site.css flips --dir to -1 in RTL"
  );
  assert.match(
    siteCss,
    /\[data-mirror\]:dir\(rtl\)\s*\{[^}]*scale:\s*-1\s+1/u,
    "site.css mirrors [data-mirror] icons with scale: -1 1"
  );
  assert.match(
    siteCss,
    /translate:\s*calc\(3px\s*\*\s*var\(--dir\)\)\s*0/u,
    "site.css uses independent translate property for hover nudge"
  );
  assert.doesNotMatch(
    siteCss,
    /transform:\s*translateX\(3px\)/u,
    "site.css removes conflicting transform: translateX(3px)"
  );
  assert.match(
    siteCss,
    /\.wordmark[\s\S]*?direction:\s*ltr[\s\S]*?unicode-bidi:\s*isolate/u,
    "site.css isolates .wordmark in LTR"
  );
  assert.match(
    scriptsCss,
    /:lang\(ar\)[\s\S]*?letter-spacing:\s*0/u,
    "scripts.css disables letter-spacing in Arabic"
  );
  assert.match(
    scriptsCss,
    /:lang\(zh\)[\s\S]*?line-break:\s*strict/u,
    "scripts.css enables strict kinsoku line-break for Chinese"
  );
  assert.match(
    siteCss,
    /@media\s*\(max-width:\s*1100px\)[\s\S]*?\.desktop-menu\s*\{\s*display:\s*none/u,
    "site.css collapses desktop menu at 1100px"
  );

  assert.match(
    fieldGuideCss,
    /translateX\(calc\(var\(--shift\)\s*\*\s*var\(--dir\)\)\)/u,
    "field-guide.css scales .region-shelf --shift by var(--dir)"
  );
  assert.match(
    fieldGuideCss,
    /:lang\(zh\)\s+\.panel-spine[\s\S]*?transform:\s*none/u,
    "field-guide.css prevents upside-down Chinese spine"
  );
  assert.match(
    fieldGuideCss,
    /:lang\(ar\)\s+\.panel-spine[\s\S]*?letter-spacing:\s*0/u,
    "field-guide.css preserves connected Arabic spine"
  );
  assert.match(
    fieldGuideCss,
    /\.regions-band:dir\(rtl\)::before[\s\S]*?270deg/u,
    "field-guide.css flips contour mask in RTL"
  );
  assert.match(
    fieldGuideCss,
    /:dir\(rtl\)[\s\S]*?content:\s*"↖"/u,
    "field-guide.css mirrors diagonal story arrow in RTL"
  );

  assert.match(
    journeysCss,
    /\.hero-scrim:dir\(rtl\)[\s\S]*?270deg/u,
    "journeys.css flips .hero-scrim gradient in RTL"
  );
  assert.match(
    journeysCss,
    /\.region-cover:dir\(rtl\)::?before[\s\S]*?330deg/u,
    "journeys.css flips .region-cover scrim in RTL"
  );
  assert.match(
    journeysCss,
    /--carousel-item-progress,\s*0\)\s*\*\s*-8%\s*\*\s*var\(--dir\)/u,
    "journeys.css multiplies hero parallax by var(--dir)"
  );
  assert.match(
    journeysCss,
    /calc\(14px\s*\*\s*var\(--dir\)\)/u,
    "journeys.css multiplies hero spotlight shift by var(--dir)"
  );
  assert.match(
    journeysCss,
    /\.hero-progress-fill:dir\(rtl\)[\s\S]*?transform-origin:\s*right/u,
    "journeys.css flips hero progress fill origin in RTL"
  );
  assert.match(
    journeysCss,
    /\.draft-headers\s*>\s*div[\s\S]*?minmax\(4\.5rem,\s*max-content\)/u,
    "journeys.css uses flexible label track on .draft-headers"
  );

  assert.match(
    transitionsCss,
    /:root\[dir="rtl"\][\s\S]*?--slide-offset:\s*-10px/u,
    "transitions.css flips slide offset in RTL"
  );
  assert.match(
    transitionsCss,
    /:root\[dir="rtl"\][\s\S]*?object-position:\s*right\s+top/u,
    "transitions.css aligns same-row snapshot to right top in RTL"
  );
  assert.match(
    transitionsCss,
    /:root\[dir="rtl"\][\s\S]*?object-position:\s*right\s+bottom/u,
    "transitions.css aligns guide-caption snapshot to right bottom in RTL"
  );
});

await test("UI primitives use logical Tailwind classes, mirror directional icons, avoid silent truncation, and localize labels", async () => {
  const [carousel, dialog, select, button, badge, toggle] = await Promise.all([
    readFile(path.resolve(uiDir, "carousel.tsx"), "utf-8"),
    readFile(path.resolve(uiDir, "dialog.tsx"), "utf-8"),
    readFile(path.resolve(uiDir, "select.tsx"), "utf-8"),
    readFile(path.resolve(uiDir, "button.tsx"), "utf-8"),
    readFile(path.resolve(uiDir, "badge.tsx"), "utf-8"),
    readFile(path.resolve(uiDir, "toggle.tsx"), "utf-8"),
  ]);

  const physicalTailwindPattern =
    /(?:^|[\s"':])(?:pl-|pr-|ml-|mr-|text-left|text-right|right-[0-9]|left-(?!1\/2\b)[0-9])/u;

  for (const [name, source] of [
    ["carousel.tsx", carousel],
    ["dialog.tsx", dialog],
    ["select.tsx", select],
    ["button.tsx", button],
    ["badge.tsx", badge],
    ["toggle.tsx", toggle],
  ] as const) {
    assert.doesNotMatch(
      source,
      physicalTailwindPattern,
      `${name} should use logical Tailwind spacing/positioning classes`
    );
  }

  assert.match(
    dialog,
    /left-1\/2[^"\n]*-translate-x-1\/2/u,
    "dialog.tsx preserves symmetric horizontal centering"
  );
  assert.match(
    dialog,
    /useTranslations/u,
    "dialog.tsx localizes Close button text"
  );
  assert.match(
    carousel,
    /useTranslations/u,
    "carousel.tsx localizes Previous/Next slide labels"
  );
  assert.match(
    carousel,
    /<ArrowLeft[^>]*data-mirror/u,
    "carousel.tsx marks ArrowLeft with data-mirror"
  );
  assert.match(
    carousel,
    /<ArrowRight[^>]*data-mirror/u,
    "carousel.tsx marks ArrowRight with data-mirror"
  );
  assert.doesNotMatch(
    select,
    /SelectItemText[^>]*whitespace-nowrap/u,
    "select.tsx allows SelectItemText to wrap without silent clipping"
  );
});

await test("splitIsolatedLtrTokens isolates USD ranges, amounts, and legal entity tokens without swallowing prose", () => {
  assert.deepEqual(
    splitIsolatedLtrTokens("USD 150,000 – 250,000 بحد أدنى موصى به"),
    [
      { isolateLtr: true, text: "USD 150,000 – 250,000" },
      { isolateLtr: false, text: " بحد أدنى موصى به" },
    ]
  );

  assert.deepEqual(
    splitIsolatedLtrTokens(
      "الدفع البنكي باسم Frontier Treks & Expedition Pvt. Ltd. في كاتماندو."
    ),
    [
      { isolateLtr: false, text: "الدفع البنكي باسم " },
      { isolateLtr: true, text: "Frontier Treks & Expedition Pvt. Ltd." },
      { isolateLtr: false, text: " في كاتماندو." },
    ]
  );

  assert.deepEqual(splitIsolatedLtrTokens("المتبقي USD 500 من USD 1,400"), [
    { isolateLtr: false, text: "المتبقي " },
    { isolateLtr: true, text: "USD 500" },
    { isolateLtr: false, text: " من " },
    { isolateLtr: true, text: "USD 1,400" },
  ]);

  assert.deepEqual(
    splitIsolatedLtrTokens(
      "شركة خاصة محدودة (Pvt. Ltd.) مع حد USD 0. وتغطية USD 250,000+"
    ),
    [
      { isolateLtr: false, text: "شركة خاصة محدودة (" },
      { isolateLtr: true, text: "Pvt. Ltd." },
      { isolateLtr: false, text: ") مع حد " },
      { isolateLtr: true, text: "USD 0" },
      { isolateLtr: false, text: ". وتغطية " },
      { isolateLtr: true, text: "USD 250,000+" },
    ]
  );

  assert.deepEqual(splitIsolatedLtrTokens("USD 500 10 päivältä"), [
    { isolateLtr: true, text: "USD 500" },
    { isolateLtr: false, text: " 10 päivältä" },
  ]);
});
