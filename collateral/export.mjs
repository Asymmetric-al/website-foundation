import { chromium } from "@playwright/test";

const browser = await chromium.launch();

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 1350 },
  });

  /** @param {string} name HTML source beside this script. */
  const openArtwork = async (name) => {
    await page.goto(new URL(name, import.meta.url).href);
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map(async (image) => {
          await image.decode();
        })
      );
      const fonts = await document.fonts.load('650 32px "DM Sans"');

      if (fonts.length === 0) {
        throw new Error("Missing DM Sans");
      }

      await document.fonts.ready;
    });
  };

  await openArtwork("share.html");
  await page.locator("#site").screenshot({
    path: "apps/web/public/frontier-share.png",
  });
  await page.locator("#trip").screenshot({
    path: "collateral/everest-base-camp.jpg",
    quality: 94,
  });

  await openArtwork("planning-brief.html");
  await page.pdf({
    path: "apps/web/public/planning-brief.pdf",
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
} finally {
  await browser.close();
}
