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
      .filter((name) => name.startsWith("moving:::view-transition-image-pair("))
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
    .toEqual(["moving:::view-transition-image-pair(trip-poon-hill)"]);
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
  expect(await movingImages(page)).toEqual([]);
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
  await page.getByRole("link", { name: "Enquire about this trip" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue("Poon Hill");
});

test("a newer destination wins during a slow navigation", async ({ page }) => {
  const hold = Promise.withResolvers<undefined>();
  const requestStarted = Promise.withResolvers<undefined>();
  await page.route("**/trips/poon-hill**", async (route) => {
    requestStarted.resolve(undefined);
    await hold.promise;
    await route.continue();
  });

  try {
    const card = await openIndex(page);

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
      .toEqual([
        "moving:::view-transition-image-pair(trip-annapurna-base-camp)",
      ]);
  } finally {
    hold.resolve(undefined);
  }

  await expect(
    page.getByRole("heading", { level: 1, name: "Annapurna Base Camp" })
  ).toBeVisible();
  await page.getByRole("link", { name: "Enquire about this trip" }).click();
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
  await expect(page).toHaveURL(/region=Annapurna&view=list$/u);
  await expect(page.locator(".directory-list article")).toHaveCount(13);
  await views.getByText("Highlights").press("Enter");
  await expect(page).toHaveURL(indexURL);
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
