import assert from "node:assert/strict";
import path from "node:path";

import { chromium } from "@playwright/test";

import { getLocalizedCollateral } from "../apps/web/src/i18n/catalog.ts";
import { getLocaleConfig, siteLocales } from "../apps/web/src/i18n/locales.ts";

const repoRoot = path.resolve(import.meta.dirname, "..");

/**
 * Count explicit PDF page objects emitted by Chromium (`pdf()`).
 * @param {Buffer} pdfBuffer Raw PDF output buffer.
 */
const countPdfPages = (pdfBuffer) => {
  const latin = pdfBuffer.toString("latin1");
  const matches = latin.match(/\/Type\s*\/Page\b(?!s)/gu);

  return matches === null ? 0 : matches.length;
};

const browser = await chromium.launch();

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 1350 },
  });

  /**
   * Open HTML artwork, apply locale/dir/slots, and await image + font readiness.
   * @param {string} name HTML source beside this script.
   * @param {{ bcp47: string; dir: "ltr" | "rtl"; locale: string }} localeMeta Target locale metadata.
   * @param {[string, string][]} slotEntries Slot name and localized text pairs.
   */
  const renderArtwork = async (name, localeMeta, slotEntries) => {
    await page.goto(new URL(name, import.meta.url).href);
    await page.evaluate(
      ({ bcp47, dir, entries }) => {
        document.documentElement.lang = bcp47;
        document.documentElement.dir = dir;

        for (const [slotName, value] of entries) {
          for (const el of document.querySelectorAll(
            `[data-slot="${slotName}"]`
          )) {
            el.textContent = value;
          }
        }
      },
      {
        bcp47: localeMeta.bcp47,
        dir: localeMeta.dir,
        entries: slotEntries,
      }
    );

    await page.evaluate(async (locale) => {
      await Promise.all(
        [...document.images].map(async (image) => {
          await image.decode();
        })
      );

      if (locale === "ar") {
        const fonts = await document.fonts.load(
          '650 32px "Noto Sans Arabic"',
          "نيبال"
        );

        if (fonts.length === 0) {
          throw new Error("Missing Noto Sans Arabic font in collateral export");
        }
      } else if (locale === "ru") {
        const fonts = await document.fonts.load('650 32px "Onest"', "Непал");

        if (fonts.length === 0) {
          throw new Error("Missing Onest font in collateral export");
        }
      } else if (locale !== "zh") {
        const fonts = await document.fonts.load('650 32px "DM Sans"', "Nepal");

        if (fonts.length === 0) {
          throw new Error("Missing DM Sans font in collateral export");
        }
      }

      await document.fonts.ready;
    }, localeMeta.locale);
  };

  await Array.fromAsync(siteLocales, async (locale) => {
    const config = getLocaleConfig(locale);
    const overlay = await getLocalizedCollateral(locale);

    const sharePath = path.join(
      repoRoot,
      "apps",
      "web",
      "public",
      locale === "en" ? "frontier-share.png" : `frontier-share-${locale}.png`
    );

    const pdfPath = path.join(
      repoRoot,
      "apps",
      "web",
      "public",
      locale === "en" ? "planning-brief.pdf" : `planning-brief-${locale}.pdf`
    );

    await renderArtwork(
      "share.html",
      { bcp47: config.bcp47, dir: config.dir, locale },
      Object.entries(overlay.shareCard)
    );

    const siteBox = await page.locator("#site").boundingBox();
    assert.ok(siteBox !== null, `Missing #site bounding box for ${locale}`);
    assert.equal(Math.round(siteBox.width), 1200, `${locale} OG width`);
    assert.equal(Math.round(siteBox.height), 630, `${locale} OG height`);

    await page.locator("#site").screenshot({ path: sharePath });

    if (locale === "en") {
      await page.locator("#trip").screenshot({
        path: path.join(repoRoot, "collateral", "everest-base-camp.jpg"),
        quality: 94,
      });
    }

    await renderArtwork(
      "planning-brief.html",
      { bcp47: config.bcp47, dir: config.dir, locale },
      Object.entries(overlay.planningBrief)
    );

    const pdfBuffer = await page.pdf({
      path: pdfPath,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });

    const pageCount = countPdfPages(pdfBuffer);

    assert.equal(
      pageCount,
      1,
      `Expected ${pdfPath} (${locale}) to fit on 1 A4 page, got ${pageCount} pages`
    );

    process.stdout.write(
      `Exported ${locale}: ${sharePath} (1200x630), ${pdfPath} (1 A4 page, ${pdfBuffer.length} bytes)\n`
    );
  });
} finally {
  await browser.close();
}
