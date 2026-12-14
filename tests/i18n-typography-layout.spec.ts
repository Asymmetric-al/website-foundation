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

test("desktop collapsed region spines remain inside their visible clip window across LTR, CJK, and RTL", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop region shelf spine geometry check.");

  await page.setViewportSize({ width: 1440, height: 900 });

  await Array.fromAsync(["/", "/de", "/zh", "/ar"] as const, async (path) => {
    await page.goto(path);
    await page.mouse.move(1, 1);
    await page.locator("#regions").scrollIntoViewIfNeeded();

    const issues = await page.evaluate(() => {
      const panels = [
        ...document.querySelectorAll<HTMLAnchorElement>(".region-shelf a"),
      ].slice(1);

      const problems: string[] = [];

      for (const panel of panels) {
        const spine = panel.querySelector<HTMLElement>(".panel-spine");

        if (spine === null) {
          problems.push(`${panel.id}: missing .panel-spine`);
          continue;
        }

        const panelRect = panel.getBoundingClientRect();
        const spineRect = spine.getBoundingClientRect();
        const wing = panelRect.width / 3;
        const visibleLeft = panelRect.left + wing - 2;
        const visibleRight = panelRect.right - wing + 2;

        if (spineRect.width === 0 || spineRect.height === 0) {
          problems.push(`${panel.id}: zero-size spine`);
        }

        if (spineRect.left < visibleLeft || spineRect.right > visibleRight) {
          problems.push(
            `${panel.id}: horizontal clip spine=[${Math.round(spineRect.left)},${Math.round(spineRect.right)}] visible=[${Math.round(visibleLeft)},${Math.round(visibleRight)}]`
          );
        }

        if (
          spineRect.top < panelRect.top - 2 ||
          spineRect.bottom > panelRect.bottom + 2
        ) {
          problems.push(
            `${panel.id}: vertical clip spine=[${Math.round(spineRect.top)},${Math.round(spineRect.bottom)}] panel=[${Math.round(panelRect.top)},${Math.round(panelRect.bottom)}]`
          );
        }
      }

      return problems;
    });

    expect(issues, path).toEqual([]);
  });
});

test("mobile drawer switcher contrast, Russian region cover, and Step 2 planner remain overlap-free and unclipped", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Explicit multi-viewport layout regression test.");

  await Array.fromAsync(["/", "/ar"] as const, async (path) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.locator(".mobile-trigger").click();

    const drawer = page.locator(".mobile-drawer");
    await expect(drawer).toBeVisible();

    const drawerMetrics = await drawer.evaluate((el) => {
      const title = el.querySelector<HTMLElement>('[data-slot="dialog-title"]');
      const closeBtn = el.querySelector<HTMLElement>(":scope > button");

      const switcher = el.querySelector<HTMLElement>(
        '[data-locale-switcher="mobile"]'
      );

      const titleRect = (() => {
        if (title === null) {
          return null;
        }

        const range = document.createRange();
        range.selectNodeContents(title);

        return range.getBoundingClientRect();
      })();

      const closeRect = closeBtn?.getBoundingClientRect() ?? null;

      const overlaps =
        titleRect !== null &&
        closeRect !== null &&
        titleRect.left < closeRect.right &&
        titleRect.right > closeRect.left &&
        titleRect.top < closeRect.bottom &&
        titleRect.bottom > closeRect.top;

      const switcherStyle = switcher ? getComputedStyle(switcher) : null;

      return {
        overlaps,
        switcherBg: switcherStyle?.backgroundColor ?? "",
        switcherColor: switcherStyle?.color ?? "",
      };
    });

    expect(drawerMetrics.overlaps, `${path} drawer title/close overlap`).toBe(
      false
    );
    expect(drawerMetrics.switcherBg, `${path} drawer switcher bg`).toBe(
      "rgb(245, 242, 233)"
    );
    expect(
      drawerMetrics.switcherColor,
      `${path} drawer switcher color`
    ).not.toBe("rgb(255, 255, 255)");

    await page.keyboard.press("Escape");
  });

  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/ru/regions/everest");

  const ruCoverOverlap = await page.evaluate(() => {
    const expand = document
      .querySelector<HTMLElement>(".region-cover .landscape-open")
      ?.getBoundingClientRect();

    if (expand === undefined) {
      return true;
    }

    const targets = [
      document
        .querySelector<HTMLElement>(".region-cover a")
        ?.getBoundingClientRect(),
      document
        .querySelector<HTMLElement>(".region-cover h1")
        ?.getBoundingClientRect(),
    ];

    return targets.some(
      (rect) =>
        rect !== undefined &&
        expand.left < rect.right &&
        expand.right > rect.left &&
        expand.top < rect.bottom &&
        expand.bottom > rect.top
    );
  });

  expect(ruCoverOverlap).toBe(false);

  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/fi/plan?trip=everest-base-camp");
  await page.locator('input[name="dates"]').fill("Lokakuu 2027");
  await page.locator('input[name="name"]').fill("Aino Korhonen");
  await page.locator('form button[type="submit"]').click();
  await expect(page.locator("#draft-body")).toBeVisible();

  const fiStep2Overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );

  expect(fiStep2Overflow).toBeLessThanOrEqual(0);

  await page.setViewportSize({ width: 1120, height: 900 });
  await page.goto("/ru/plan?trip=everest-base-camp");
  await page.locator('input[name="dates"]').fill("Октябрь 2027");
  await page.locator('input[name="name"]').fill("Анна Петрова");
  await page.locator('form button[type="submit"]').click();
  await expect(page.locator("#draft-body")).toBeVisible();

  const ruToggleClipped = await page
    .locator(".draft-format-toggle button")
    .evaluateAll(
      (buttons) =>
        buttons.filter(
          (btn) =>
            btn.scrollHeight > btn.clientHeight + 2 ||
            btn.scrollWidth > btn.clientWidth + 2
        ).length
    );

  expect(ruToggleClipped).toBe(0);
});
