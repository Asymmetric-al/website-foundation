import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const easternArabicDigitPattern = /[٠-٩]/u;
const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const isMirroredHorizontally = (scale: string, transform: string): boolean => {
  if (scale.startsWith("-1")) {
    return true;
  }

  return (
    transform.startsWith("matrix(-1,") || transform.startsWith("matrix3d(-1,")
  );
};

test("Arabic routes render RTL document direction, flipped hero scrim, WCAG AA contrast, and Western numerals only", async ({
  page,
  isMobile,
}) => {
  test.skip(
    isMobile,
    "RTL layout, scrim gradient, and WCAG audit run on desktop viewport."
  );

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ar");
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  await expect(
    page.locator(".print-panel:not([hidden]) .print-brief")
  ).toHaveCSS("opacity", "1");

  const docState = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    dirVar: getComputedStyle(document.documentElement)
      .getPropertyValue("--dir")
      .trim(),
  }));

  expect(docState).toEqual({ lang: "ar", dir: "rtl", dirVar: "-1" });

  const scrimBg = await page
    .locator(".hero-scrim")
    .evaluate((el) => getComputedStyle(el).backgroundImage);

  expect(scrimBg).toContain("270deg");

  const audit = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  expect(audit.violations).toEqual([]);

  const routes = [
    "/ar",
    "/ar/trips/everest-base-camp",
    "/ar/credentials",
    "/ar/policies",
  ] as const;

  await Array.fromAsync(routes, async (route) => {
    await page.goto(route);
    const bodyText = await page.evaluate(() => document.body.textContent ?? "");
    expect(bodyText, route).not.toMatch(easternArabicDigitPattern);
  });
});

test("Arabic mirrors directional icons via scale: -1 1 while keeping wordmark, stamp lettering, and photography unmirrored", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop mirror geometry check.");

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ar");

  const directionalIcons = await page
    .locator(".hero-nav-buttons [data-mirror]")
    .evaluateAll((nodes) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);

        return { scale: style.scale, transform: style.transform };
      })
    );

  expect(directionalIcons.length).toBeGreaterThanOrEqual(2);

  for (const icon of directionalIcons) {
    expect(isMirroredHorizontally(icon.scale, icon.transform)).toBe(true);
  }

  const wordmarkState = await page
    .locator(".site-header .wordmark")
    .evaluate((el) => {
      const style = getComputedStyle(el);
      const svg = el.querySelector("svg");
      const svgStyle = svg ? getComputedStyle(svg) : null;

      return {
        direction: style.direction,
        scale: style.scale,
        svgScale: svgStyle?.scale ?? "none",
      };
    });

  expect(wordmarkState).toEqual({
    direction: "ltr",
    scale: "none",
    svgScale: "none",
  });

  const heroImageScale = await page
    .locator(".hero-slide .landscape img")
    .first()
    .evaluate((el) => getComputedStyle(el).scale);

  expect(heroImageScale).toBe("none");

  const bdiCount = await page.locator('bdi[dir="ltr"]').count();
  expect(bdiCount).toBeGreaterThan(0);
});

test("Arabic hero carousel, progress bar, and region shelf mirror layout and interaction cleanly", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop hero columns and region shelf grid check.");

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ar");
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  const heroCopyBox = await page.locator(".hero-copy").boundingBox();
  const spotlightBox = await page.locator(".hero-spotlight").boundingBox();
  expect(heroCopyBox).not.toBeNull();
  expect(spotlightBox).not.toBeNull();

  if (heroCopyBox && spotlightBox) {
    expect(heroCopyBox.x).toBeGreaterThan(spotlightBox.x);
  }

  const progressOrigin = await page
    .locator(".hero-progress-fill")
    .evaluate((el) => {
      const firstToken =
        getComputedStyle(el).transformOrigin.split(" ")[0] ?? "0px";

      const originX = Number(firstToken.replace(/px$/u, ""));

      return { originX, width: el.getBoundingClientRect().width };
    });

  expect(progressOrigin.originX).toBeGreaterThan(progressOrigin.width * 0.5);

  const counterLocator = page.locator(
    '.hero-spotlight-item[data-state="active"] .hero-step-counter'
  );

  await expect(counterLocator).toContainText("01 / 04");

  const navButtons = page.locator(".hero-nav-buttons button");
  await navButtons.nth(1).click();
  await expect(counterLocator).toContainText("02 / 04");

  await navButtons.nth(0).click();
  await expect(counterLocator).toContainText("01 / 04");

  // Park the pointer away from the left-side hero controls so scrolling the RTL
  // region shelf into view does not accidentally hover #region-mustang first.
  await page.mouse.move(1, 1);

  const shelf = page.locator(".region-shelf");
  await shelf.scrollIntoViewIfNeeded();

  const shelfBoxes = await shelf.locator("a").evaluateAll((links) =>
    links.map((link) => {
      const rect = link.getBoundingClientRect();

      return { id: link.id, left: rect.left, right: rect.right };
    })
  );

  expect(shelfBoxes.length).toBe(5);
  expect(shelfBoxes[0].left).toBeGreaterThan(shelfBoxes[4].left);

  const secondPanel = page.locator("#region-annapurna");
  await secondPanel.hover();

  await expect
    .poll(
      async () =>
        await secondPanel.evaluate((panel) => {
          const { left, width, top, height } = panel.getBoundingClientRect();

          return [0.15, 0.85].every((fraction) =>
            panel.contains(
              document.elementFromPoint(
                left + width * fraction,
                top + height / 2
              )
            )
          );
        })
    )
    .toBe(true);

  const spineStyles = await page
    .locator(".panel-spine")
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el);

      return {
        letterSpacing: style.letterSpacing,
        writingMode: style.writingMode,
        transform: style.transform,
      };
    });

  expect(["0px", "normal"]).toContain(spineStyles.letterSpacing);
  expect(spineStyles.writingMode).toBe("horizontal-tb");
  expect(spineStyles.transform).toBe("none");
});

test("Arabic Dialog, Select, and SavedList rail operate cleanly in RTL", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop RTL dialog, select, and shortlist rail checks.");

  await page.setViewportSize({ width: 1280, height: 860 });
  await page.goto("/ar");

  const regionTrigger = page.locator(".finder-trigger").first();
  await regionTrigger.click();

  const selectItems = page.locator('[data-slot="select-item"]');
  await expect(selectItems.first()).toBeVisible();

  const clippedItems = await selectItems.evaluateAll(
    (items) =>
      items.filter((item) => item.scrollWidth > item.clientWidth + 2).length
  );

  expect(clippedItems).toBe(0);
  await selectItems.nth(1).click();
  await expect(selectItems.first()).toBeHidden();

  await page.goto("/ar/trips");
  const gradeTrigger = page.locator(".grade-guide-trigger");
  await gradeTrigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  const dialogBox = await dialog.boundingBox();
  const closeBox = await dialog.locator("button").first().boundingBox();
  expect(dialogBox).not.toBeNull();
  expect(closeBox).not.toBeNull();

  if (dialogBox && closeBox) {
    const dialogCenter = dialogBox.x + dialogBox.width / 2;
    expect(Math.abs(dialogCenter - 640)).toBeLessThan(12);
    expect(closeBox.x + closeBox.width / 2).toBeLessThan(dialogCenter);
  }

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.goto(
    "/ar/saved?trips=everest-base-camp,annapurna-base-camp,langtang-valley,manaslu-circuit"
  );

  const rail = page.locator(".comparison-scroll");
  await expect(rail).toBeVisible();

  const railButtons = page.locator(".compare-buttons button");
  await expect(railButtons).toHaveCount(2);

  const beforeScroll = await rail.evaluate((el) => el.scrollLeft);
  await railButtons.nth(1).click();

  await expect
    .poll(async () => await rail.evaluate((el) => el.scrollLeft))
    .toBeLessThan(beforeScroll);

  await railButtons.nth(0).click();

  await expect
    .poll(async () => Math.abs(await rail.evaluate((el) => el.scrollLeft)))
    .toBeLessThan(8);
});

test("Arabic policies and credentials isolate USD ranges and legal names while keeping Select checkmarks clear of text", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop Arabic bidi and Select geometry check.");

  await page.setViewportSize({ width: 1280, height: 860 });
  await page.goto("/ar");
  await page.locator(".finder-trigger").first().click();

  const selectOverlap = await page
    .locator('[data-slot="select-item"]')
    .evaluateAll(
      (items) =>
        items.filter((item) => {
          const icon = item.querySelector("svg");
          const label = item.querySelector("span");

          if (icon === null || label === null) {
            return false;
          }

          const iconRect = icon.getBoundingClientRect();
          const labelRect = label.getBoundingClientRect();

          return (
            iconRect.width > 0 &&
            labelRect.left < iconRect.right &&
            labelRect.right > iconRect.left &&
            labelRect.top < iconRect.bottom &&
            labelRect.bottom > iconRect.top
          );
        }).length
    );

  expect(selectOverlap).toBe(0);
  await page.keyboard.press("Escape");

  await page.goto("/ar/policies");

  const policiesCheck = await page.evaluate(() => {
    const hasJoinedWaUsd = [
      ...document.querySelectorAll("p, li, dd, td, th, h3"),
    ].some((el) => (el.textContent ?? "").includes("وUSD"));

    const usdBdis = [
      ...document.querySelectorAll<HTMLElement>('bdi[dir="ltr"]'),
    ].filter((el) => (el.textContent ?? "").includes("USD 150,000"));

    return {
      hasJoinedWaUsd,
      usdBdiCount: usdBdis.length,
      allNowrap: usdBdis.every(
        (el) => getComputedStyle(el).whiteSpace === "nowrap"
      ),
    };
  });

  expect(policiesCheck).toEqual({
    hasJoinedWaUsd: false,
    usdBdiCount: 1,
    allNowrap: true,
  });

  await page.goto("/ar/credentials");

  const legalBdiCount = await page
    .locator('bdi[dir="ltr"]')
    .filter({ hasText: "Frontier Treks & Expedition Pvt. Ltd." })
    .count();

  expect(legalBdiCount).toBeGreaterThanOrEqual(4);
});
