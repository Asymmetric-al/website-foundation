import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const tripURL = "/trips/poon-hill";
const indexURL = "/trips?region=Annapurna";

const openIndex = async (page: Page) => {
  await page.goto(indexURL);

  const card = page.locator('.trip-card a[href="/trips/poon-hill"]');
  await card.evaluate((el) => {
    el.scrollIntoView({ block: "center" });
  });
  await card.evaluate(async (el) => {
    await el.querySelector("img")?.decode();
  });

  return card;
};

const recordMotion = async (page: Page) => {
  await page.evaluate(() => {
    document.addEventListener("animationstart", (event) => {
      if (!event.pseudoElement.startsWith("::view-transition")) {
        return;
      }

      const style = getComputedStyle(
        document.documentElement,
        event.pseudoElement
      );

      if (
        style.animationDuration
          .split(",")
          .some((duration) => duration.trim() !== "0s")
      ) {
        performance.mark(`moving:${event.pseudoElement}`);
      }
    });
  });
};

const movingImages = async (page: Page) =>
  await page.evaluate(() =>
    performance
      .getEntriesByType("mark")
      .map((mark) => mark.name)
      .filter((name) => name.startsWith("moving:::view-transition-group(trip-"))
  );

test("the selected photograph travels alone and history restores the catalogue", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const card = await openIndex(page);

  await recordMotion(page);
  const before = await page.evaluate(() => scrollY);

  await card.click();
  await expect(page).toHaveURL(tripURL);
  await expect(
    page.getByRole("heading", { level: 1, name: "Poon Hill" })
  ).toBeInViewport();
  await expect
    .poll(async () => await movingImages(page))
    .toEqual(["moving:::view-transition-group(trip-poon-hill)"]);
  await page.goBack();
  await expect(page).toHaveURL(indexURL);
  await expect(card).toBeInViewport();
  await expect
    .poll(async () => await page.evaluate(() => scrollY))
    .toBeCloseTo(before, 0);
  await page.goForward();
  await expect(page).toHaveURL(tripURL);
  await expect(
    page.getByRole("heading", { level: 1, name: "Poon Hill" })
  ).toBeInViewport();
  expect(await movingImages(page)).toHaveLength(1);
});

test("keyboard and reduced motion both keep route changes immediate", async ({
  page,
}) => {
  const card = await openIndex(page);

  await recordMotion(page);
  await card.press("Enter");
  await expect(page).toHaveURL(tripURL);
  const back = page.locator(".detail>a");

  await expect(back).toBeInViewport();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await back.click();
  await expect(page).toHaveURL("/trips");
  await expect(page.locator(".catalog h1")).toBeInViewport();

  const movement = await page.evaluate(() =>
    performance
      .getEntriesByType("mark")
      .filter((mark) => mark.name.startsWith("moving:"))
  );

  expect(movement).toEqual([]);
});

test("the finder, navigation and gallery work without the transition API", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, "startViewTransition", {
      value: undefined,
    });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Search trips" }).click();
  const card = page.locator('.trip-card a[href="/trips/poon-hill"]');

  await card.click();

  const expand = page.getByRole("button", {
    name: "Expand image for Poon Hill",
  });

  await expand.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(expand).toBeFocused();
  await page.getByRole("link", { name: "Plan this trip" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue("Poon Hill");
});

test("a newer destination wins during a slow navigation", async ({ page }) => {
  const hold = Promise.withResolvers<undefined>();
  const requestStarted = Promise.withResolvers<undefined>();
  const inFlight: Promise<void>[] = [];

  try {
    const card = await openIndex(page);

    await page.route("**/trips/poon-hill**", async (route) => {
      if (route.request().headers()["next-router-prefetch"] !== undefined) {
        await route.continue();

        return;
      }

      requestStarted.resolve(undefined);

      const pending = (async () => {
        await hold.promise;
        await route.continue();
      })();

      inFlight.push(pending);
      await pending;
    });

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await recordMotion(page);
    await card.click();
    await requestStarted.promise;
    await page
      .locator('.trip-card a[href="/trips/annapurna-base-camp"]')
      .click();
    await expect(page).toHaveURL("/trips/annapurna-base-camp");
    await expect
      .poll(async () => await movingImages(page))
      .toEqual(["moving:::view-transition-group(trip-annapurna-base-camp)"]);
  } finally {
    hold.resolve(undefined);
    await Promise.allSettled(inFlight);
    await page.unroute("**/trips/poon-hill**");
  }

  await expect(
    page.getByRole("heading", { level: 1, name: "Annapurna Base Camp" })
  ).toBeVisible();
  await page.getByRole("link", { name: "Plan this trip" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue(
    "Annapurna Base Camp"
  );
});

test("a delayed regional image keeps the guide usable and holds its space", async ({
  page,
}) => {
  const release = Promise.withResolvers<undefined>();
  const started = Promise.withResolvers<undefined>();

  await page.goto("/regions/everest");
  await page.route("**/*poon-hill.webp*", async (route) => {
    started.resolve(undefined);
    await release.promise;
    await route.continue();
  });

  const cover = page.locator(".region-cover");

  try {
    await page
      .getByRole("navigation", { name: "Field guides" })
      .getByRole("link", { name: /Annapurna/u })
      .click();
    await started.promise;
    await expect(
      cover.getByRole("heading", { name: "Annapurna" })
    ).toBeVisible();

    const image = cover.locator("img");
    const height = await cover.evaluate((node) => node.clientHeight);

    expect(height).toBeGreaterThan(0);
    release.resolve(undefined);
    await expect
      .poll(
        async () =>
          await image.evaluate(
            (node) =>
              node instanceof HTMLImageElement &&
              node.complete &&
              node.naturalWidth > 0
          )
      )
      .toBe(true);
    expect(await cover.evaluate((node) => node.clientHeight)).toBe(height);
  } finally {
    release.resolve(undefined);
  }

  await cover.getByRole("link", { name: "13 trips" }).click();
  await expect(
    page.getByRole("heading", { name: "Trips in Annapurna" })
  ).toBeInViewport();
});

test("changing layouts rapidly keeps the selected region and focus", async ({
  page,
}) => {
  await page.goto(indexURL);
  const views = page.getByRole("navigation", { name: "Results layout" });

  await views.getByText("List", { exact: true }).click();
  await views.getByText("Highlights").click();
  await views.getByText("List", { exact: true }).click();
  await expect(page).toHaveURL(/region=annapurna&view=list$/u);
  await expect(page.locator(".directory-list article")).toHaveCount(13);
  await views.getByText("Highlights").press("Enter");
  await expect(page).toHaveURL(/\/trips\?region=annapurna$/u);
  await expect(views.getByText("Highlights")).toBeFocused();
  await expect(
    page.getByRole("heading", { name: "Poon Hill", exact: true })
  ).toBeVisible();
});

test("the main menu navigates in the existing document", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.evaluate(() => performance.mark("frontier-start"));

  await page
    .getByRole("button", { name: isMobile ? "Open menu" : "Destinations" })
    .click();
  await page
    .getByRole("navigation", { name: isMobile ? "Mobile" : "Main" })
    .getByRole("link", { name: "Langtang", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Langtang", level: 1 })
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => performance.getEntriesByName("frontier-start").length
    )
  ).toBe(1);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("the page stays visible through the handoff", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  await page.evaluate(() => {
    const surfaces = new Set<string>();
    document.addEventListener("animationstart", (event) => {
      if (event.animationName !== "fade" || !event.pseudoElement) {
        return;
      }

      surfaces.add(event.pseudoElement);

      if (surfaces.size !== 2) {
        return;
      }

      const sample = () => {
        const weights = [...surfaces].map((surface) =>
          Number(getComputedStyle(document.documentElement, surface).opacity)
        );

        performance.mark("handoff", { detail: Math.max(...weights) });

        if (weights.every((weight) => weight > 0 && weight < 1)) {
          requestAnimationFrame(sample);
        }
      };

      sample();
    });
  });
  await page.locator(".hero-cta").first().click();
  await expect(page).toHaveURL("/trips/everest-base-camp");

  const samples = await page.evaluate(async () => {
    await document.activeViewTransition?.finished;

    return performance
      .getEntriesByName("handoff")
      .filter((entry) => entry instanceof PerformanceMark)
      .map((entry) => Number(entry.detail));
  });

  expect(samples.length).toBeGreaterThan(0);
  expect(Math.min(...samples)).toBeGreaterThanOrEqual(0.5);
});

// Clipped cards have the same layout width. Probe both visible edges to
// distinguish a fully open link from a narrow painted strip.
const fillsPanel = (panel: Element) => {
  const { left, width, top, height } = panel.getBoundingClientRect();

  return [0.1, 0.9].every((fraction) =>
    panel.contains(
      document.elementFromPoint(left + width * fraction, top + height / 2)
    )
  );
};

test("the expanded destination keeps its hit area on press without resizing the shelf", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Touch uses a scrolling shelf.");
  await page.goto("/#regions");
  const panel = page.locator("#region-annapurna");

  const widths = await page
    .locator(".region-shelf a")
    .evaluateAll((links) => links.map((link) => link.clientWidth));

  expect(await panel.evaluate(fillsPanel)).toBe(false);
  await panel.hover();
  await expect.poll(async () => await panel.evaluate(fillsPanel)).toBe(true);
  expect(
    await page
      .locator(".region-shelf a")
      .evaluateAll((links) => links.map((link) => link.clientWidth))
  ).toEqual(widths);

  await page.mouse.down();

  try {
    expect(await panel.evaluate(fillsPanel)).toBe(true);
  } finally {
    await page.mouse.up();
  }

  await expect(page).toHaveURL("/regions/annapurna");
});

test("region shelf ignores panel gaps and prevents spine/caption collision during sweeps", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop region shelf interaction check.");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#regions");

  const shelf = page.locator(".region-shelf");
  const manaslu = page.locator("#region-manaslu");
  const everest = page.locator("#region-everest");
  const annapurna = page.locator("#region-annapurna");

  await shelf.scrollIntoViewIfNeeded();
  await expect(shelf).toHaveAttribute("data-shelf-ready", "true");

  // Open Manaslu (index 3) and settle.
  await manaslu.hover();
  await expect.poll(async () => await manaslu.evaluate(fillsPanel)).toBe(true);

  const box = await shelf.boundingBox();

  expect(box).not.toBeNull();

  if (box === null) {
    return;
  }

  // Park the cursor directly in the gutter between Manaslu (tracks 3..5) and
  // Mustang (track 6): Everest must NOT snap back open and Manaslu stays open.
  const gapX = box.x + (box.width * 6) / 7 - 2;
  const midY = box.y + box.height / 2;

  await page.mouse.move(gapX, midY);
  await page.waitForTimeout(160);

  await expect(manaslu).toHaveAttribute("data-shelf-state", "active");
  await expect(everest).toHaveAttribute("data-shelf-state", "before");
  expect(await manaslu.evaluate(fillsPanel)).toBe(true);

  // Sample every animation frame while sweeping across the shelf from Manaslu
  // to Annapurna and assert zero frames where vertical spine and horizontal
  // label are visible simultaneously on the same panel.
  await shelf.evaluate((element) => {
    let overlaps = 0;
    let frames = 0;

    element.dataset.overlapDone = "false";
    element.dataset.overlapCount = "0";

    const sample = () => {
      const links = element.querySelectorAll<HTMLAnchorElement>(":scope > a");

      for (const link of links) {
        const spine = link.querySelector<HTMLElement>(".panel-spine");
        const label = link.querySelector<HTMLElement>(".panel-label");

        if (spine !== null && label !== null) {
          const spineOpacity = Number(getComputedStyle(spine).opacity);
          const labelOpacity = Number(getComputedStyle(label).opacity);

          if (spineOpacity > 0.02 && labelOpacity > 0.02) {
            overlaps += 1;
          }
        }
      }

      frames += 1;
      element.dataset.overlapCount = String(overlaps);

      if (frames < 35) {
        requestAnimationFrame(sample);
      } else {
        element.dataset.overlapDone = "true";
      }
    };

    requestAnimationFrame(sample);
  });

  // Move to Annapurna's collapsed strip (track 1 when Manaslu is active).
  await page.mouse.move(box.x + (box.width * 1.5) / 7, midY, { steps: 6 });

  await expect(shelf).toHaveAttribute("data-overlap-done", "true");
  await expect(shelf).toHaveAttribute("data-overlap-count", "0");
  await expect
    .poll(async () => await annapurna.evaluate(fillsPanel))
    .toBe(true);
});

test("a keyboard-focused region keeps the shelf while the pointer moves", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop region shelf interaction check.");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#regions");

  const shelf = page.locator(".region-shelf");
  const everest = page.locator("#region-everest");
  const annapurna = page.locator("#region-annapurna");

  await shelf.scrollIntoViewIfNeeded();
  await expect(shelf).toHaveAttribute("data-shelf-ready", "true");

  await everest.focus();
  await page.keyboard.press("Tab");
  await expect(annapurna).toBeFocused();
  await expect(annapurna).toHaveAttribute("data-shelf-state", "active");

  const box = await shelf.boundingBox();

  expect(box).not.toBeNull();

  if (box === null) {
    return;
  }

  // Sweep across the collapsed strips after Annapurna: the keyboard choice
  // must stay expanded so Enter opens the region the visitor can see.
  const midY = box.y + box.height / 2;

  await page.mouse.move(box.x + (box.width * 4.5) / 7, midY);
  await page.mouse.move(box.x + (box.width * 6.5) / 7, midY, { steps: 8 });
  await page.waitForTimeout(200);

  await expect(annapurna).toBeFocused();
  await expect(annapurna).toHaveAttribute("data-shelf-state", "active");
  await expect(
    shelf.locator(':scope > a[data-shelf-state="active"]')
  ).toHaveCount(1);
});

test("All regions returns to the guide just read, including one beyond the first screen", async ({
  page,
}) => {
  await page.goto("/regions/manaslu");
  await page.getByRole("link", { name: "All regions", exact: true }).click();
  await expect(page).toHaveURL("/#region-manaslu");
  const panel = page.locator("#region-manaslu");

  await expect(panel).toBeFocused();
  await expect(panel).toBeInViewport({ ratio: 0.95 });
  await expect.poll(async () => await panel.evaluate(fillsPanel)).toBe(true);
  await panel.press("Enter");
  await expect(page).toHaveURL("/regions/manaslu");
});

test("hero brand anchor stays stationary while destinations scroll, wrap, and align their actions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const brandHeading = page.locator(".hero-copy h1");
  const spotlight = page.locator(".hero-spotlight");

  // Brand copy and primary CTAs exist once—never duplicated across slides.
  await expect(page.locator(".hero .hero-copy")).toHaveCount(1);
  await expect(
    page.locator(".hero").getByRole("link", { name: "Plan a trip" })
  ).toHaveCount(1);

  const brandPosition = async () =>
    await brandHeading.evaluate((el) => {
      const rect = el.getBoundingClientRect();

      return { x: rect.left + window.scrollX, y: rect.top + window.scrollY };
    });

  const initialBrandPos = await brandPosition();
  const initialSpotlightBox = await spotlight.boundingBox();
  expect(initialSpotlightBox).not.toBeNull();

  // Verify direct horizontal scrolling on the panorama viewport updates the spotlight in both directions.
  const viewport = page.locator(".hero-viewport");
  await expect
    .poll(
      async () =>
        await viewport.evaluate((el) => el.scrollLeft >= el.clientWidth)
    )
    .toBe(true);
  await viewport.evaluate((el) => {
    el.scrollTo({ left: el.scrollLeft + el.clientWidth, behavior: "instant" });
  });
  await expect(
    page.getByRole("heading", { level: 2, name: "Annapurna Base Camp" })
  ).toBeVisible();
  await expect(
    page.locator('.hero-spotlight-item[data-state="active"] .hero-step-counter')
  ).toHaveText("02 / 04");

  const scrolledBrandPos = await brandPosition();
  expect(scrolledBrandPos.x).toBeCloseTo(initialBrandPos.x, 1);
  expect(scrolledBrandPos.y).toBeCloseTo(initialBrandPos.y, 1);

  await expect
    .poll(
      async () =>
        await viewport.evaluate((el) => el.scrollLeft >= el.clientWidth)
    )
    .toBe(true);
  await viewport.evaluate((el) => {
    el.scrollTo({ left: el.scrollLeft - el.clientWidth, behavior: "instant" });
  });
  await expect(
    page.getByRole("heading", { level: 2, name: "Everest Base Camp" })
  ).toBeVisible();
  await expect(
    page.locator('.hero-spotlight-item[data-state="active"] .hero-step-counter')
  ).toHaveText("01 / 04");

  // Confirm all four hero panoramas warm and load cleanly without broken or unloaded frames.
  await expect
    .poll(
      async () =>
        await page
          .locator(".hero-slide .landscape img")
          .evaluateAll((images) =>
            images.every(
              (img) =>
                img instanceof HTMLImageElement &&
                img.complete &&
                img.naturalWidth > 0
            )
          )
    )
    .toBe(true);

  // Advance forward through Annapurna -> Mera Peak -> Upper Mustang -> wrap to Everest.
  const next = page.getByRole("button", { name: "Next trip" });
  const prev = page.getByRole("button", { name: "Previous trip" });

  await next.click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Annapurna Base Camp" })
  ).toBeVisible();
  await expect(
    page.locator(".hero").getByRole("link", { name: "Explore trek" })
  ).toHaveAttribute("href", "/trips/annapurna-base-camp");

  // Verify zero horizontal/vertical drift of the brand headline and zero height jump on the spotlight.
  const secondBrandPos = await brandPosition();
  const secondSpotlightBox = await spotlight.boundingBox();
  expect(secondBrandPos.x).toBeCloseTo(initialBrandPos.x, 1);
  expect(secondBrandPos.y).toBeCloseTo(initialBrandPos.y, 1);
  expect(secondSpotlightBox?.height).toBeCloseTo(
    initialSpotlightBox?.height ?? 0,
    1
  );

  // Rapid clicks forward + wrap back to slide 1.
  await next.click();
  await next.click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Upper Mustang" })
  ).toBeVisible();
  await expect(
    page.locator(".hero").getByRole("link", { name: "Explore trek" })
  ).toHaveAttribute("href", "/trips/upper-mustang");

  await next.click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Everest Base Camp" })
  ).toBeVisible();

  // Reverse wrap from slide 1 to slide 4 (Upper Mustang).
  await prev.click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Upper Mustang" })
  ).toBeVisible();
  await expect(
    page.getByRole("tab", { name: "Show Upper Mustang" })
  ).toHaveAttribute("aria-selected", "true");

  // Jump via filmstrip to Mera Peak and follow aligned CTA, then test browser Back.
  await page.getByRole("tab", { name: "Show Mera Peak" }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Mera Peak" })
  ).toBeVisible();
  await page
    .locator(".hero")
    .getByRole("link", { name: "Explore climb" })
    .click();
  await expect(page).toHaveURL("/trips/mera-peak");
  await expect(
    page.getByRole("heading", { level: 1, name: "Mera Peak" })
  ).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/u);
  await expect(brandHeading).toBeVisible();
});

test("hero spotlight suppresses transitions under keyboard input and reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const next = page.getByRole("button", { name: "Next trip" });
  await next.press("Enter");

  await expect(
    page.getByRole("heading", { level: 2, name: "Annapurna Base Camp" })
  ).toBeVisible();

  const keyboardDuration = await page
    .locator('.hero-spotlight-item[data-state="active"]')
    .evaluate((el) => getComputedStyle(el).transitionDuration);

  expect(keyboardDuration).toBe("0s");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await next.click();

  await expect(
    page.getByRole("heading", { level: 2, name: "Mera Peak" })
  ).toBeVisible();

  const reducedDuration = await page
    .locator('.hero-spotlight-item[data-state="active"]')
    .evaluate((el) => getComputedStyle(el).transitionDuration);

  expect(reducedDuration).toBe("0s");
});

for (const { label, regionUrl, homePattern } of [
  {
    label: "LTR",
    regionUrl: "/regions/annapurna",
    homePattern: /\/#region-annapurna$/u,
  },
  {
    label: "RTL",
    regionUrl: "/ar/regions/annapurna",
    homePattern: /\/ar#region-annapurna$/u,
  },
] as const) {
  test(`region back-morph suppresses competing shelf transitions in ${label}`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop region shelf morph check.");

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(regionUrl);
    await page.evaluate(() => {
      performance.clearMarks("shelf-transition-during-vt");
      document.addEventListener("transitionrun", (event) => {
        if (
          document.activeViewTransition !== null &&
          document.activeViewTransition !== undefined &&
          event.target instanceof Element &&
          event.target.closest(".region-shelf") !== null
        ) {
          performance.mark("shelf-transition-during-vt");
        }
      });
    });

    await page.locator(".region-turn a").first().click();
    await expect(page).toHaveURL(homePattern);
    await page.evaluate(async () => {
      await document.activeViewTransition?.finished;
    });

    const panel = page.locator("#region-annapurna");
    await expect(panel).toBeFocused();
    await expect.poll(async () => await panel.evaluate(fillsPanel)).toBe(true);

    const transitionRunsDuringVt = await page.evaluate(
      () => performance.getEntriesByName("shelf-transition-during-vt").length
    );

    expect(transitionRunsDuringVt, regionUrl).toBe(0);
  });
}

test("All trips back link uses nav-back without detaching an orphaned trip morph", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop trip back-navigation check.");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(tripURL);
  await recordMotion(page);
  await page.locator(".detail > a").click();
  await expect(page).toHaveURL("/trips");
  await page.evaluate(async () => {
    await document.activeViewTransition?.finished;
  });
  expect(await movingImages(page)).toEqual([]);
});
