import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const verifyPage = async (page: Page) => {
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth)
  );

  const report = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(report.violations).toEqual([]);
};

test("navigate the homepage and choose a featured route", async ({
  page,
  isMobile,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await verifyPage(page);

  const nav = page.getByRole("button", {
    name: isMobile ? "Open menu" : "Destinations",
  });

  await nav.focus();
  await nav.press("Enter");
  await expect(
    page
      .getByRole("navigation", { name: isMobile ? "Mobile" : "Main" })
      .getByRole("link", { name: "Annapurna", exact: true })
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).toBeFocused();
  const next = page.getByRole("button", { name: "Next trip" });
  await next.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Annapurna Base Camp", level: 2 })
  ).toBeInViewport();
  await page.getByRole("button", { name: "Previous trip" }).click();

  const trek = page.getByRole("heading", {
    name: "Everest Base Camp",
    level: 2,
  });

  await expect(trek).toBeInViewport();
  await page
    .locator(".hero")
    .getByRole("link", { name: "Explore trek" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/trips\/everest-base-camp$/u);
  await verifyPage(page);
  expect(errors).toEqual([]);
});

test("search, shortlist and prepare a trip enquiry", async ({ page }) => {
  await page.goto("/");
  const finder = page.getByRole("form", { name: "Find a trip" });
  await finder.getByRole("combobox", { name: "Destination" }).click();
  await page.getByRole("option", { name: "Annapurna" }).click();
  await finder.getByRole("combobox", { name: "Duration" }).click();
  await page.getByRole("option", { name: "Up to 12 days" }).click();
  await finder.getByRole("button", { name: "Search trips" }).click();
  await expect(page.getByRole("heading", { name: "2 trips" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Poon Hill" })).toBeVisible();
  await verifyPage(page);
  const save = page.getByRole("button", { name: "Save Poon Hill" });
  await save.press("Space");
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("banner")
    .getByRole("link", { name: "1 saved trip" })
    .click();
  await page.getByRole("link", { name: /Poon Hill/u }).click();
  await page.getByRole("link", { name: "Enquire about this trip" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue("Poon Hill");
  await page.getByRole("button", { name: "Review enquiry" }).click();
  await expect(page.getByLabel("Travel dates")).toBeFocused();
  await page.getByLabel("Travel dates").fill("Next October");
  await page.getByLabel("Your name").fill("Example Traveller");
  await expect(page.getByLabel("Anything else?")).toHaveValue(/Ghorepani/u);
  await page.getByLabel("Anything else?").fill("Could we stay an extra night?");
  await page.getByRole("button", { name: "Review enquiry" }).click();
  await expect(
    page.getByRole("heading", { name: "Your enquiry" })
  ).toBeFocused();
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute(
    "href",
    /^mailto:frontiertreks4@gmail\.com\?.*Poon%20Hill.*Next%20October/u
  );
  await verifyPage(page);
  await page.getByRole("button", { name: "Edit enquiry" }).click();
  await expect(page.getByLabel("Anything else?")).toHaveValue(
    "Could we stay an extra night?"
  );
  await expect(page.getByLabel("Trip or destination")).toBeFocused();
  await verifyPage(page);
});

test("recover from an empty search and read the published guide", async ({
  page,
}) => {
  await page.goto("/trips?region=Mustang&activity=Expedition");
  await expect(page.getByText("No trips match those filters")).toBeVisible();
  await page.getByRole("link", { name: "Clear filters" }).click();
  await expect(page.getByRole("heading", { name: "12 trips" })).toBeVisible();
  await page.getByLabel("Trip name").fill("mera");
  await page.getByLabel("Trip name").press("Enter");
  await expect(
    page.getByRole("heading", { name: "1 trip", exact: true })
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mera Peak" })).toBeVisible();
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Travel guide" })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Nepal travel guide" })
  ).toBeVisible();
  await verifyPage(page);
});

test("a regional guide carries a specific question through to the draft", async ({
  page,
}) => {
  await page.goto("/annapurna-region.html");
  await expect(page).toHaveURL(/\/regions\/annapurna$/u);
  await verifyPage(page);
  await page.getByRole("link", { name: "Start with this question" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue("Annapurna");
  await expect(page.getByLabel("Anything else?")).toHaveValue(/Ghandruk/u);
  await page.goto("/inquiry/mera-peak-climbing.html");
  await expect(page.getByLabel("Trip or destination")).toHaveValue("Mera Peak");
});

test("compare saved routes and remove them by keyboard", async ({ page }) => {
  await page.goto("/trips");

  await Array.fromAsync(["Everest Base Camp", "Poon Hill"], async (name) => {
    const save = page.getByRole("button", {
      name: `Save ${name}`,
      exact: true,
    });

    await save.press("Space");
    await expect(save).toHaveAttribute("aria-pressed", "true");
  });

  await page
    .getByRole("banner")
    .getByRole("link", { name: "2 saved trips" })
    .click();
  await expect(page.getByText("High point", { exact: true })).toHaveCount(2);
  await verifyPage(page);
  await page.getByRole("link", { name: "Compare by email" }).click();
  await expect(page).toHaveURL(/\/plan\?shortlist=1$/u);
  await expect(page.getByLabel("Anything else?")).toHaveValue(
    /Everest Base Camp and Poon Hill/u
  );
  await page.getByLabel("Your name").fill("Example Traveller");
  await page.getByLabel("Travel dates").fill("Flexible");
  await page.getByRole("button", { name: "Review enquiry" }).click();
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute("href", /^mailto:.*Everest%20Base%20Camp.*Poon%20Hill/u);
  await page.goto("/saved");
  await page
    .getByRole("button", { name: "Save Everest Base Camp" })
    .press("Space");
  await expect(page.getByRole("link", { name: /Poon Hill/u })).toBeFocused();
  await page.getByRole("button", { name: "Save Poon Hill" }).press("Space");
  await expect(
    page.getByRole("link", { name: "Explore trips", exact: true })
  ).toBeFocused();
});

test("every route carries its question to the planner at narrow width", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "One 320px sweep covers all routes.");
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/trips");

  const paths = await page
    .locator('article a[href^="/trips/"]')
    .evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? "")
    );

  expect(paths).toHaveLength(12);
  const prompts = new Set<string>();

  await Array.fromAsync(paths, async (path) => {
    await page.goto(path);

    const question = page.getByRole("link", { name: /Ask the team/u });

    const contents = await question.allTextContents();

    const prompt = contents.join("").replace("Ask the team", "").trim();

    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path
    ).toBeLessThanOrEqual(320);
    await question.click();
    await expect(page.getByLabel("Anything else?")).toHaveValue(prompt);
    prompts.add(prompt);
  });

  expect(prompts.size).toBe(12);
});
