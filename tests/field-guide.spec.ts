import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("choose a featured journey and follow a region without a pointer", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const selector = page.getByLabel("Show Mera Peak", { exact: true });
  await selector.press("Enter");
  await expect(
    page.getByRole("heading", { level: 2, name: "Mera Peak" })
  ).toBeInViewport();
  await expect(selector).toHaveAttribute("aria-selected", "true");
  const region = page.locator('#regions a[href="/regions/annapurna"]');
  await region.focus();
  await expect(region).toBeInViewport();

  if (isMobile) {
    expect(
      await region.evaluate(
        (element) => getComputedStyle(element).transitionDuration
      )
    ).toBe("0s");
  }

  await region.press("Enter");
  await expect(
    page.getByRole("heading", { level: 1, name: "Annapurna" })
  ).toBeVisible();
});

test("open a wider landscape and resume the route", async ({ page }) => {
  await page.goto("/trips/mera-peak");
  const open = page.getByRole("button", { name: "Expand image for Mera Peak" });
  await open.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Mera Peak" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await page
    .getByRole("navigation", { name: "On this trip" })
    .getByRole("link", { name: "Costs" })
    .click();
  await expect(page.locator("#costs")).toBeInViewport();
});

test("scan and save from the list without losing filters", async ({ page }) => {
  await page.goto("/trips?region=Annapurna");
  const views = page.getByRole("navigation", { name: "Results layout" });
  await views.getByRole("link", { name: "List", exact: true }).click();
  await expect(page).toHaveURL(/region=Annapurna.*view=list/u);
  await expect(page.locator(".directory-list").first()).toBeVisible();
  await expect(page.locator(".directory .trip-card")).toHaveCount(0);

  const report = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(report.violations).toEqual([]);
  await page
    .getByRole("button", { name: "Save Poon Hill", exact: true })
    .click();
  await expect(page.locator(".saved-message")).toContainText("Saved Poon Hill");
  await page.getByRole("button", { name: "Dismiss notification" }).click();
  await expect(page.locator(".saved-message")).toHaveCount(0);
  await views.getByRole("link", { name: "Highlights" }).click();
  await expect(page).toHaveURL(/\/trips\?region=Annapurna$/u);
  await expect(
    page.getByRole("button", { name: "Save Poon Hill", exact: true })
  ).toHaveAttribute("aria-pressed", "true");
});
