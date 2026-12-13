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

  expect(germanHref === "/de/pages/about" || germanHref === "/de").toBe(true);
});
