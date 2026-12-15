import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test("credentials page separates statutory records from affiliations, passes accessibility and opens partner enquiry", async ({
  page,
}) => {
  await page.goto("/credentials");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Company credentials, licences & guide records",
    })
  ).toBeVisible();

  await expect(page.locator("#legal-registration")).toContainText(
    "Office of the Company Registrar"
  );
  await expect(page.locator(".cred-counters")).toContainText("0 / 2 published");
  await expect(page.locator("#operating-licences")).toContainText(
    "Department of Tourism"
  );
  await expect(page.locator("#operating-licences")).toContainText(
    "non-licensing statutory body"
  );
  await expect(page.locator("#operating-licences")).toContainText(
    "Nepal Tourism Board"
  );
  await expect(page.locator("#affiliations")).toContainText(
    "No unverified badges displayed"
  );
  await expect(page.locator("#affiliations img")).toHaveCount(0);
  await expect(page.locator("#guide-credentials")).toContainText("Phurpu AB");

  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));

  const audit = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  expect(audit.violations).toEqual([]);

  await page
    .getByRole("link", { name: "Request verification pack" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/plan\?purpose=partner/u);
});

test("policies page presents complete customer-facing terms, passes accessibility and preserves enquiry flow", async ({
  page,
}) => {
  await page.goto("/policies");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Pricing, booking & safety policies",
    })
  ).toBeVisible();

  const bodyCopy = (await page.locator("main").textContent()) ?? "";
  expect(bodyCopy).toContain("Indicative pricing bands");
  expect(bodyCopy).toContain("Worked examples");
  expect(bodyCopy).toContain("Within 2 Kathmandu business days");
  expect(bodyCopy).not.toMatch(
    /TODO|TBD|Kathmandu must approve|draft policy/iu
  );

  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));

  const audit = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  expect(audit.violations).toEqual([]);

  await page.getByRole("link", { name: "Request an itemised quote" }).click();
  await expect(page).toHaveURL(/\/plan(?:\?|$)/u);
});

test("team page loads interactive portrait showcase cleanly without misattributing names", async ({
  page,
  isMobile,
}) => {
  await page.goto("/discover/team");
  await expect(
    page.getByText(/All portraits are illustrations.*fictional profiles/u)
  ).toBeVisible();

  const teamImages = isMobile
    ? page.locator("main .team-mobile-carousel img")
    : page.locator("main .team-accordion-row img");

  await expect(teamImages).toHaveCount(5);

  const count = await teamImages.count();

  await Array.fromAsync({ length: count }, async (_, index) => {
    const img = teamImages.nth(index);
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveJSProperty("complete", true);

    const width = await img.evaluate((el) =>
      el instanceof HTMLImageElement ? el.naturalWidth : 0
    );

    const alt = (await img.getAttribute("alt")) ?? "";
    expect(width).toBeGreaterThan(0);
    expect(alt).not.toMatch(/Phurpu|Jenjen|Dawa Phinjo/iu);
  });

  if (!isMobile) {
    const secondTrigger = page
      .locator(".team-accordion-row .team-panel-trigger")
      .nth(1);

    await secondTrigger.click();
    await expect(secondTrigger).toHaveAttribute("aria-pressed", "true");
  }

  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));

  const audit = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  expect(audit.violations).toEqual([]);

  if (isMobile) {
    await page.setViewportSize({ width: 844, height: 390 });
    const portrait = page.locator(".team-mobile-photo-wrap").first();
    await expect(portrait).toBeVisible();
    expect(await portrait.evaluate((el) => el.clientHeight)).toBeLessThan(390);
  }
});

test("credentials and policies pages have zero horizontal overflow at 320px", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Narrow 320px overflow check runs on mobile profile.");
  await page.setViewportSize({ width: 320, height: 680 });

  await Array.fromAsync(["/credentials", "/policies"], async (route) => {
    await page.goto(route);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      route
    ).toBeLessThanOrEqual(320);
  });
});
