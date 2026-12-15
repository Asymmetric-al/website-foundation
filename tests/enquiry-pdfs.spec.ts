import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { enquiryPdfs } from "../apps/web/src/lib/enquiry-pdfs.ts";

test("the traveller can choose either original fillable form from the planner", async ({
  isMobile,
  page,
}) => {
  await page.goto("/plan");
  const jump = page.locator('main a[href="#enquiry-forms"]');

  await (isMobile ? jump.tap() : jump.press("Enter"));

  const forms = page.locator("#enquiry-forms");

  await expect(forms).toBeInViewport();
  await expect(forms.getByText(/Page 4 is for climbs/u)).toBeVisible();
  await expect(forms.locator('a[href^="mailto:"]')).toHaveAttribute(
    "href",
    "mailto:frontiertreks4@gmail.com"
  );

  await Array.fromAsync(Object.values(enquiryPdfs), async (path) => {
    const link = forms.locator(`a[href="${path}"]`);
    await expect(link).toHaveAttribute("hreflang", "en");

    const pending = page.waitForEvent("download");
    await link.click();
    const download = await pending;

    expect(download.suggestedFilename()).toBe(path.slice(1));
    const saved = await readFile(await download.path());
    const original = await readFile(`apps/web/public${path}`);

    expect(saved.equals(original)).toBe(true);
    await expect(page).toHaveURL(/\/plan#enquiry-forms$/u);
  });
});

test("translated pages label the English PDFs and link back to the localized choice", async ({
  page,
}) => {
  await page.goto("/ar");
  await page.locator('footer a[href="/ar/plan#enquiry-forms"]').click();
  await page.waitForURL("**/ar/plan#enquiry-forms");
  await expect(page.locator("#enquiry-forms")).toBeInViewport();
  const links = page.locator("#enquiry-forms a[download]");

  await expect(links).toHaveCount(2);
  await expect(links.first()).toContainText("بالإنجليزية");
  await expect(links.last()).toContainText("بالإنجليزية");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    )
  ).toBeLessThanOrEqual(0);
});

test("offer the one-page form for comparison and the full form for route planning", async ({
  page,
}) => {
  await page.goto("/saved?trips=poon-hill,everest-base-camp", {
    waitUntil: "domcontentloaded",
  });
  await expect(page.locator("main a[download]")).toHaveAttribute(
    "href",
    enquiryPdfs.quick
  );
  await page.goto("/trips/everest-base-camp", {
    waitUntil: "domcontentloaded",
  });
  await expect(page.locator("main a[download]")).toHaveAttribute(
    "href",
    enquiryPdfs.trip
  );
});

for (const purpose of ["partner", "community"]) {
  test(`the ${purpose} contact keeps its own enquiry path`, async ({
    page,
  }) => {
    await page.goto(`/plan?purpose=${purpose}`, {
      waitUntil: "domcontentloaded",
    });
    await expect(page.locator("main form")).toBeVisible();
    await expect(page.locator("#enquiry-forms")).toHaveCount(0);
  });
}
