import { expect, test } from "@playwright/test";

test("visitors only download fonts and assets for their visited locale", async ({
  browser,
  isMobile,
  baseURL,
}) => {
  test.skip(isMobile, "Network transfer budget checks run once on desktop.");

  const cases = [
    {
      locale: "en",
      path: "/",
      maxFontFiles: 2,
      maxFontBytes: 120_000,
      forbiddenFontPattern: /latin_ext|onest|lora|noto/iu,
      requiredFontPattern: /dm_sans|newsreader/iu,
    },
    {
      locale: "de",
      path: "/de",
      maxFontFiles: 4,
      maxFontBytes: 200_000,
      forbiddenFontPattern: /onest|lora|noto/iu,
      requiredFontPattern: /dm_sans/iu,
    },
    {
      locale: "zh",
      path: "/zh",
      maxFontFiles: 0,
      maxFontBytes: 0,
      forbiddenFontPattern: /.+/u,
      requiredFontPattern: null,
    },
    {
      locale: "ru",
      path: "/ru",
      maxFontFiles: 4,
      maxFontBytes: 220_000,
      forbiddenFontPattern: /dm_sans|newsreader|noto/iu,
      requiredFontPattern: /onest|lora/iu,
    },
    {
      locale: "ar",
      path: "/ar",
      maxFontFiles: 4,
      maxFontBytes: 260_000,
      forbiddenFontPattern: /onest|lora|newsreader/iu,
      requiredFontPattern: /noto/iu,
    },
  ] as const;

  await Array.fromAsync(cases, async (scenario) => {
    const context = await browser.newContext({ baseURL });
    const page = await context.newPage();
    const fontResponses: { url: string; bytes: number }[] = [];
    const searchIndexResponses: string[] = [];

    page.on("response", async (response) => {
      const url = response.url();

      if (url.includes(".woff2")) {
        const body = await response.body().catch(() => Buffer.alloc(0));
        fontResponses.push({ url, bytes: body.length });
      }

      if (url.includes("/search-index")) {
        searchIndexResponses.push(url);
      }
    });

    try {
      const response = await page.goto(scenario.path, {
        waitUntil: "networkidle",
      });

      expect(response?.status(), scenario.path).toBe(200);

      const totalFontBytes = fontResponses.reduce(
        (sum, entry) => sum + entry.bytes,
        0
      );

      expect(
        fontResponses.length,
        `${scenario.locale} downloaded fonts: ${fontResponses.map((item) => item.url).join(", ")}`
      ).toBeLessThanOrEqual(scenario.maxFontFiles);

      expect(
        totalFontBytes,
        `${scenario.locale} total font bytes`
      ).toBeLessThanOrEqual(scenario.maxFontBytes);

      for (const entry of fontResponses) {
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
    } finally {
      await context.close();
    }
  });
});
