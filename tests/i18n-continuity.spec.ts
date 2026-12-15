import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const switchLocaleViaHeader = async (page: Page, nativeLabel: string) => {
  await page.locator('[data-locale-switcher="header"]').click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: nativeLabel }).click();
};

test("LocaleSwitcher preserves catalog filters and view mode across en -> de -> ar -> en", async ({
  page,
}) => {
  await page.goto("/trips?region=everest&view=list");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator(".directory-list").first()).toBeVisible();
  const initialCount = await page.locator(".directory-list article").count();
  expect(initialCount).toBeGreaterThan(0);

  await switchLocaleViaHeader(page, "Deutsch");
  await expect(page).toHaveURL(/\/de\/trips\?region=everest&view=list$/u);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.locator(".directory-list article")).toHaveCount(
    initialCount
  );

  await switchLocaleViaHeader(page, "العربية");
  await expect(page).toHaveURL(/\/ar\/trips\?region=everest&view=list$/u);
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".directory-list article")).toHaveCount(
    initialCount
  );

  await switchLocaleViaHeader(page, "English");
  await expect(page).toHaveURL(/\/trips\?region=everest&view=list$/u);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("saved shortlist persists across locale switches on /saved and shared ?trips= links", async ({
  page,
}) => {
  await page.goto("/trips");
  await page
    .getByRole("button", { name: "Save Everest Base Camp", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Save Poon Hill", exact: true })
    .click();

  await page.goto("/saved");
  await expect(page.locator(".shortlist > li")).toHaveCount(2);

  await switchLocaleViaHeader(page, "Deutsch");
  await expect(page).toHaveURL(/\/de\/saved$/u);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.locator(".shortlist > li")).toHaveCount(2);

  await switchLocaleViaHeader(page, "العربية");
  await expect(page).toHaveURL(/\/ar\/saved$/u);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".shortlist > li")).toHaveCount(2);

  await page.goto("/zh/saved?trips=everest-base-camp,mera-peak");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hans");
  await expect(page.locator(".shortlist > li")).toHaveCount(2);

  await switchLocaleViaHeader(page, "English");
  await expect(page).toHaveURL(
    /\/saved\?trips=everest-base-camp(?:%2C|,)mera-peak$/u
  );
  await expect(page.locator(".shortlist > li")).toHaveCount(2);
});

test("quick search fetches per-locale indexes and resolves canonical EBC links in de, ar, and zh", async ({
  page,
}) => {
  const cases = [
    {
      path: "/de",
      indexPath: "/search-index/de.json",
      expectedHref: "/de/trips/everest-base-camp",
    },
    {
      path: "/ar",
      indexPath: "/search-index/ar.json",
      expectedHref: "/ar/trips/everest-base-camp",
    },
    {
      path: "/zh",
      indexPath: "/search-index/zh.json",
      expectedHref: "/zh/trips/everest-base-camp",
    },
  ] as const;

  await Array.fromAsync(cases, async ({ path, indexPath, expectedHref }) => {
    const indexResponse = page.waitForResponse(
      (response) =>
        response.url().includes(indexPath) && response.status() === 200
    );

    await page.goto(path);
    await page.locator("[data-route-search]").click();
    await indexResponse;

    const searchInput = page.locator("#search-frontier");
    await expect(searchInput).toBeVisible();
    await searchInput.fill("EBC");

    const match = page.locator(`.route-matches a[href="${expectedHref}"]`);
    await expect(match).toBeVisible();
    await page.keyboard.press("Escape");
  });
});

test("LocaleSwitcher works on CMS pages without producing broken 404 targets", async ({
  page,
  request,
}) => {
  await page.goto("/pages/about");
  await page.locator('[data-locale-switcher="header"]').click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  const links = dialog.locator("a[href]");
  await expect(links).toHaveCount(11);

  const germanHref = await dialog
    .getByRole("link", { name: "Deutsch" })
    .getAttribute("href");

  expect(germanHref).toBe("/de/pages/about");

  const hrefs = await links.evaluateAll((anchors) =>
    anchors.map((anchor) => anchor.getAttribute("href") ?? "")
  );

  await Promise.all(
    hrefs.map(async (href) => {
      expect(href).toMatch(/\/pages\/about$/u);
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    })
  );
});

test("soft navigation from an English-only CMS page resets LocaleSwitcher availability on all-locale routes", async ({
  page,
  isMobile,
}) => {
  test.skip(
    isMobile,
    "Header link soft-navigation check runs once on desktop."
  );

  await page.goto("/pages/foundation");
  await page.locator('[data-locale-switcher="header"]').click();
  const foundationDialog = page.getByRole("dialog");
  await expect(foundationDialog).toBeVisible();

  await expect(
    foundationDialog.getByRole("link", { name: "Deutsch" })
  ).toHaveAttribute("data-unavailable", "true");

  await page.keyboard.press("Escape");
  await expect(foundationDialog).toBeHidden();

  await page.locator(".site-footer a[href='/trips']").click();
  await expect(page).toHaveURL(/\/trips$/u);

  await page.locator('[data-locale-switcher="header"]').click();
  const tripsDialog = page.getByRole("dialog");
  await expect(tripsDialog).toBeVisible();

  const germanTripsLink = tripsDialog.getByRole("link", { name: "Deutsch" });
  await expect(germanTripsLink).toHaveAttribute("href", "/de/trips");
  await expect(germanTripsLink).not.toHaveAttribute("data-unavailable", "true");
});

test("LocaleSwitcher links directly to unprefixed English URLs with zero /en/ redirect", async ({
  page,
}) => {
  const enPrefixResponses: string[] = [];

  page.on("response", (response) => {
    const { pathname } = new URL(response.url());

    if (pathname === "/en" || pathname.startsWith("/en/")) {
      enPrefixResponses.push(`${response.status()} ${pathname}`);
    }
  });

  await page.goto("/ar/trips?region=everest&view=list");
  await page.locator('[data-locale-switcher="header"]').click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  const englishLink = dialog.getByRole("link", { name: "English" });
  await expect(englishLink).toHaveAttribute(
    "href",
    "/trips?region=everest&view=list"
  );

  await englishLink.click();
  await expect(page).toHaveURL(/\/trips\?region=everest&view=list$/u);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(enPrefixResponses).toEqual([]);
});

test("shared trips are readable without hydration or browser storage", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });

  try {
    await page.goto("/de/saved?trips=poon-hill&trips=mera-peak,poon-hill");
    await expect(page.locator(".shortlist > li")).toHaveCount(2);
    await expect(
      page.locator(".shortlist a[href='/de/trips/poon-hill']")
    ).toBeVisible();
    await expect(page.locator(".saved-loading")).toHaveCount(0);
  } finally {
    await page.close();
  }
});
