import { expect, test } from "@playwright/test";

const scenarios = [
  {
    locale: "en",
    path: "/",
    expectedClass: "font-script-latin",
    minFontFiles: 1,
    maxFontFiles: 2,
    maxFontBytes: 120_000,
    forbiddenFontPattern: /latin_ext|onest|lora|noto/iu,
    requiredFontPattern: /dm_sans|newsreader/iu,
  },
  {
    locale: "de",
    path: "/de",
    expectedClass: "font-script-latin-ext",
    minFontFiles: 1,
    maxFontFiles: 4,
    maxFontBytes: 200_000,
    forbiddenFontPattern: /onest|lora|noto/iu,
    requiredFontPattern: /dm_sans/iu,
  },
  {
    locale: "zh",
    path: "/zh",
    expectedClass: "font-script-zh",
    minFontFiles: 0,
    maxFontFiles: 0,
    maxFontBytes: 0,
    forbiddenFontPattern: /.+/u,
    requiredFontPattern: null,
  },
  {
    locale: "ru",
    path: "/ru",
    expectedClass: "font-script-cyrillic",
    minFontFiles: 1,
    maxFontFiles: 4,
    maxFontBytes: 220_000,
    forbiddenFontPattern: /dm_sans|newsreader|noto/iu,
    requiredFontPattern: /onest|lora/iu,
  },
  {
    locale: "ar",
    path: "/ar",
    expectedClass: "font-script-arabic",
    minFontFiles: 1,
    maxFontFiles: 3,
    maxFontBytes: 310_000,
    forbiddenFontPattern: /onest|lora|newsreader/iu,
    requiredFontPattern: /noto/iu,
  },
] as const;

for (const scenario of scenarios) {
  test(`visitor on ${scenario.locale} only downloads self-hosted fonts and assets for that locale`, async ({
    browser,
    isMobile,
    baseURL,
  }) => {
    test.skip(isMobile, "Network transfer budget checks run once on desktop.");

    const context = await browser.newContext({ baseURL });
    const page = await context.newPage();
    const fontResponses: { url: string; bytes: number }[] = [];
    const searchIndexResponses: string[] = [];
    const errors: string[] = [];
    const pendingReads: Promise<void>[] = [];

    page.on("response", (response) => {
      const url = response.url();

      if (url.includes(".woff2")) {
        pendingReads.push(
          (async () => {
            const body = await response.body();
            fontResponses.push({ url, bytes: body.length });
          })()
        );
      }

      if (url.includes("/search-index")) {
        searchIndexResponses.push(url);
      }
    });
    page.on("pageerror", (error) => {
      errors.push(error.message);
    });
    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(message.text());
      }
    });

    try {
      const response = await page.goto(scenario.path, {
        waitUntil: "networkidle",
      });

      expect(response?.status(), scenario.path).toBe(200);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await Promise.all(pendingReads);

      const htmlClass = await page.evaluate(
        () => document.documentElement.className
      );

      expect(htmlClass, scenario.path).toContain(scenario.expectedClass);

      const totalFontBytes = fontResponses.reduce(
        (sum, entry) => sum + entry.bytes,
        0
      );

      expect(
        fontResponses.length,
        `${scenario.locale} downloaded fonts: ${fontResponses.map((item) => item.url).join(", ")}`
      ).toBeGreaterThanOrEqual(scenario.minFontFiles);

      expect(
        fontResponses.length,
        `${scenario.locale} downloaded fonts: ${fontResponses.map((item) => item.url).join(", ")}`
      ).toBeLessThanOrEqual(scenario.maxFontFiles);

      expect(
        totalFontBytes,
        `${scenario.locale} total font bytes`
      ).toBeLessThanOrEqual(scenario.maxFontBytes);

      const pageOrigin = new URL(page.url()).origin;

      for (const entry of fontResponses) {
        expect(new URL(entry.url).origin, scenario.locale).toBe(pageOrigin);
        expect(entry.url, `${scenario.locale} forbidden font`).not.toMatch(
          scenario.forbiddenFontPattern
        );
      }

      if (scenario.requiredFontPattern !== null) {
        expect(
          fontResponses.some((entry) =>
            scenario.requiredFontPattern.test(entry.url)
          ),
          `${scenario.locale} expected matching webfont in [${fontResponses.map((item) => item.url).join(", ")}]`
        ).toBe(true);
      }

      // Visiting the page without opening quick search should not eagerly fetch
      // any search index, and never another locale's search index.
      expect(searchIndexResponses, scenario.locale).toEqual([]);
      expect(errors, scenario.locale).toEqual([]);
    } finally {
      await context.close();
    }
  });
}
