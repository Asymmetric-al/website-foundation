import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("a first visit uses no tracking storage and offers a localized privacy notice", async ({
  page,
  context,
  baseURL,
}) => {
  const external = new Set<string>();

  page.on("request", (request) => {
    const url = new URL(request.url());

    if (url.protocol.startsWith("http") && url.origin !== baseURL) {
      external.add(url.origin);
    }
  });

  await page.goto("/ar");
  await page.locator('footer a[href="/ar/privacy"]').click();
  await expect(page).toHaveURL(/\/ar\/privacy$/u);
  await expect(page.locator("main h1")).toHaveText("الخصوصية");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("main address a")).toHaveAttribute(
    "href",
    "mailto:frontiertreks4@gmail.com"
  );
  await expect(page.locator('main a[href="/ar/saved"]')).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length])
  ).toEqual([0, 0]);
  expect([...external]).toEqual([]);
});

test("saving is explicit, revisits do not prolong storage and clearing deletes the entry", async ({
  page,
}) => {
  await page.goto("/trips/poon-hill");

  const save = page.getByRole("button", {
    name: "Save Poon Hill",
    exact: true,
  });

  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");

  const stored = await page.evaluate(() =>
    localStorage.getItem("frontier-treks.saved")
  );

  expect(stored).toMatch(/^\d+:poon-hill$/u);

  await page.goto("/saved");
  await expect(page.locator(".shortlist > li")).toHaveCount(1);
  expect(
    await page.evaluate(() => localStorage.getItem("frontier-treks.saved"))
  ).toBe(stored);
  await page.getByRole("button", { name: /clear list/iu }).click();
  expect(
    await page.evaluate(() => localStorage.getItem("frontier-treks.saved"))
  ).toBeNull();

  await page.evaluate(() => {
    localStorage.setItem("frontier-treks.saved", "1:poon-hill");
  });
  await page.reload();
  await expect(page.locator(".shortlist > li")).toHaveCount(0);
  await expect
    .poll(
      async () =>
        await page.evaluate(() => localStorage.getItem("frontier-treks.saved"))
    )
    .toBeNull();
});

test("an unsigned enquiry stays on device and browser mail links disclose only the recipient", async ({
  page,
  context,
}) => {
  const requests: string[] = [];

  page.on("request", (request) => {
    requests.push(request.url(), request.postData() ?? "");
  });
  await page.goto("/plan?trip=poon-hill");
  await expect(page.locator('form a[href="/privacy"]')).toBeVisible();
  await page.getByLabel("Travel dates").fill("Spring");
  await page.getByLabel("Questions or trip notes").fill("PrivateDraftTest");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(page.locator("#draft-body")).toHaveValue(/PrivateDraftTest/u);

  const links = await page
    .locator(".webmail-links a")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")));

  expect(links).toHaveLength(2);

  for (const href of links) {
    const url = new URL(href ?? "");
    expect(url.searchParams.get("to")).toBe("frontiertreks4@gmail.com");
    expect(url.searchParams.has("body")).toBe(false);
    expect(url.searchParams.has("subject")).toBe(false);
    expect(url.searchParams.has("su")).toBe(false);
  }

  expect(requests.join(" ")).not.toContain("PrivateDraftTest");
  expect(await context.cookies()).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length])
  ).toEqual([0, 0]);
  await page.reload();
  await expect(page.getByLabel("Questions or trip notes")).not.toHaveValue(
    /PrivateDraftTest/u
  );
});
