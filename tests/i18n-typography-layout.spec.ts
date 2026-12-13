import { expect, test } from "@playwright/test";

const coreRoutes = [
  "/",
  "/trips",
  "/trips/everest-base-camp",
  "/regions/everest",
  "/plan",
  "/saved?trips=everest-base-camp,annapurna-base-camp",
  "/credentials",
  "/policies",
] as const;

const responsiveWidths = [1440, 1024, 390, 320] as const;
const layoutLocales = ["en", "de", "fi", "zh", "ru", "ar"] as const;

const localizeRoute = (locale: string, route: string): string => {
  if (locale === "en") {
    return route;
  }

  return route === "/" ? `/${locale}` : `/${locale}${route}`;
};

test("script-isolated self-hosted fonts load only active script subsets under font-src 'self'", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Network font isolation is viewport-independent.");

  const fontChecks = [
    {
      path: "/",
      expectedClass: "font-script-latin",
      minFonts: 1,
      maxFonts: 2,
    },
    {
      path: "/de",
      expectedClass: "font-script-latin-ext",
      minFonts: 1,
      maxFonts: 4,
    },
    {
      path: "/zh",
      expectedClass: "font-script-zh",
      minFonts: 0,
      maxFonts: 0,
    },
    {
      path: "/ru",
      expectedClass: "font-script-cyrillic",
      minFonts: 1,
      maxFonts: 4,
    },
    {
      path: "/ar",
      expectedClass: "font-script-arabic",
      minFonts: 1,
      maxFonts: 3,
    },
  ] as const;

  await Array.fromAsync(fontChecks, async (check) => {
    const context = await page.context().browser()?.newContext();
    expect(context).toBeDefined();

    if (!context) {
      return;
    }

    const freshPage = await context.newPage();
    const fontUrls: string[] = [];
    const errors: string[] = [];

    freshPage.on("response", (response) => {
      if (response.url().includes(".woff2")) {
        fontUrls.push(response.url());
      }
    });
    freshPage.on("pageerror", (error) => {
      errors.push(error.message);
    });
    freshPage.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(message.text());
      }
    });

    try {
      await freshPage.goto(check.path, { waitUntil: "load" });
      await freshPage.evaluate(async () => {
        await document.fonts.ready;
      });

      const htmlClass = await freshPage.evaluate(
        () => document.documentElement.className
      );

      expect(htmlClass, check.path).toContain(check.expectedClass);
      expect(fontUrls.length, check.path).toBeGreaterThanOrEqual(
        check.minFonts
      );
      expect(fontUrls.length, check.path).toBeLessThanOrEqual(check.maxFonts);

      const pageOrigin = new URL(freshPage.url()).origin;

      for (const fontUrl of fontUrls) {
        expect(new URL(fontUrl).origin, check.path).toBe(pageOrigin);
      }

      expect(errors, check.path).toEqual([]);
    } finally {
      await context.close();
    }
  });
});

test("Chinese vertical spine stays upright and Arabic enforces zero letter-spacing and upright editorial voice", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop spine and typography metrics check.");

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/zh#regions");

  const zhTypography = await page.evaluate(() => {
    const spine = document.querySelector(".panel-spine");
    const spineStyle = spine ? getComputedStyle(spine) : null;
    const htmlStyle = getComputedStyle(document.documentElement);

    return {
      transform: spineStyle?.transform ?? null,
      writingMode: spineStyle?.writingMode ?? null,
      lineBreak: htmlStyle.lineBreak,
    };
  });

  expect(zhTypography.transform).toBe("none");
  expect(zhTypography.writingMode).toBe("vertical-rl");
  expect(zhTypography.lineBreak).toBe("strict");

  await page.goto("/ar");

  const arViolations = await page.evaluate(() => {
    const elements = document.querySelectorAll(
      "h1, h2, h3, .eyebrow, .place, .cta, em, .field-voice"
    );

    const issues: string[] = [];

    for (const el of elements) {
      if (el.closest(".wordmark")) {
        continue;
      }

      const style = getComputedStyle(el);

      if (style.letterSpacing !== "normal" && style.letterSpacing !== "0px") {
        issues.push(
          `${el.tagName}.${el.className}: letter-spacing=${style.letterSpacing}`
        );
      }

      if (style.fontStyle !== "normal") {
        issues.push(
          `${el.tagName}.${el.className}: font-style=${style.fontStyle}`
        );
      }
    }

    return issues;
  });

  expect(arViolations).toEqual([]);
});

test("header collapses at 1024px and Select items wrap cleanly in German and Finnish", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop/tablet header breakpoint and select check.");

  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/de");

  await expect(page.locator(".desktop-menu")).toBeHidden();
  await expect(page.locator(".mobile-trigger")).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });

  await Array.fromAsync(["/de", "/fi"] as const, async (path) => {
    await page.goto(path);
    await page.locator(".finder-trigger").nth(1).click();

    const items = page.locator('[data-slot="select-item"]');
    await expect(items.first()).toBeVisible();

    const clipped = await items.evaluateAll(
      (nodes) =>
        nodes.filter((node) => node.scrollWidth > node.clientWidth + 2).length
    );

    expect(clipped, path).toBe(0);
    await page.keyboard.press("Escape");
  });
});

for (const locale of layoutLocales) {
  test(`zero horizontal overflow and 44px header tap targets for ${locale} across 320px–1440px`, async ({
    page,
    isMobile,
  }) => {
    test.skip(
      isMobile,
      "Multi-viewport reflow sweep resizes explicitly across 320px–1440px."
    );

    await Array.fromAsync(coreRoutes, async (route) => {
      const target = localizeRoute(locale, route);
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(target);

      await Array.fromAsync(responsiveWidths, async (width) => {
        await page.setViewportSize({ width, height: 844 });

        const metrics = await page.evaluate(() => {
          const overflow =
            document.documentElement.scrollWidth - window.innerWidth;

          const headerButtons = [
            ...document.querySelectorAll<HTMLElement>(
              ".site-header button, .site-header a"
            ),
          ];

          const undersized: string[] = [];

          for (const control of headerButtons) {
            const rect = control.getBoundingClientRect();

            if (rect.width === 0 || rect.height === 0) {
              continue;
            }

            if (control.classList.contains("wordmark")) {
              continue;
            }

            if (rect.height < 43.5) {
              undersized.push(
                `${control.className || control.tagName}:${Math.round(rect.height)}px`
              );
            }
          }

          return { overflow, undersized };
        });

        expect(
          metrics.overflow,
          `${target} at ${width}px horizontal overflow`
        ).toBeLessThanOrEqual(0);
        expect(
          metrics.undersized,
          `${target} at ${width}px header controls below 44px`
        ).toEqual([]);
      });
    });
  });
}
