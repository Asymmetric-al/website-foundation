import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("find a route directly, recover from no results and reopen search", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search Frontier Treks" });
  await trigger.press("Enter");

  const search = page.getByRole("combobox", {
    name: "Search trips, regions and guides",
  });

  await expect(search).toBeFocused();
  await search.fill("xyz-no-trip");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByText(/No matches/u)).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Plan a custom trip" })
  ).toHaveAttribute("href", "/plan?purpose=custom");
  await search.fill("EBC");
  await expect(
    dialog.getByRole("option", {
      name: /^Everest Base Camp Everest · 15 days$/u,
    })
  ).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  await search.press("Enter");
  await expect(page).toHaveURL(/trips\/everest-base-camp$/u);
  await expect(dialog).toHaveCount(0);
  await trigger.click();
  await expect(search).toHaveValue("");
  await search.fill("community");
  await dialog.getByRole("option", { name: /^Community work/u }).click();
  await expect(page).toHaveURL(/discover\/community$/u);
  await trigger.press("Enter");
  await expect(search).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("switch between trip prints, save the choice and explore a region", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const tabs = page.getByRole("tablist", { name: "Choose a landscape" });
  const pass = tabs.getByRole("tab", { name: "High passes" });
  await pass.press("ArrowRight");
  const lakes = page.getByRole("tabpanel", { name: "Glacial lakes" });
  await expect(
    lakes.getByRole("heading", { name: "Gokyo Lakes & Everest" })
  ).toBeVisible();

  if (isMobile) {
    expect(
      await lakes
        .locator("figure")
        .evaluate((element) => getComputedStyle(element).animationName)
    ).toBe("none");
  }

  await lakes.getByRole("button", { name: /Save Gokyo/u }).click();
  await tabs.getByRole("tab", { name: "Expeditions" }).click();
  await expect(
    page
      .getByRole("tabpanel", { name: "Expeditions" })
      .getByText("Ama Dablam · 6,814 m")
  ).toBeVisible();
  await tabs.getByRole("tab", { name: "Glacial lakes" }).click();
  await expect(
    lakes.getByRole("button", { name: /Saved? Gokyo/u })
  ).toHaveAttribute("aria-pressed", "true");
  await lakes.getByRole("link").click();
  await expect(page).toHaveURL(/trips\/gokyo-lakes$/u);
  await page.getByRole("link", { name: "Everest field guide" }).click();
  await page
    .getByRole("navigation", { name: "Field guides" })
    .getByRole("link", { name: /Annapurna/u })
    .click();
  await page.getByRole("link", { name: "13 trips", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Trips in Annapurna" })
  ).toBeInViewport();
});

test("use the save notification to compare and restore a removed trip", async ({
  page,
}) => {
  await page.goto("/trips");
  await page
    .getByRole("button", { name: "Save Everest Base Camp", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Save Poon Hill", exact: true })
    .click();
  await page.getByRole("button", { name: "Compare", exact: true }).click();
  await expect(page).toHaveURL(/\/saved$/u);
  await page
    .getByRole("button", { name: "Save Poon Hill", exact: true })
    .press("Space");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Save Poon Hill", exact: true })
  ).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator(".shortlist li")).toHaveCount(2);
});

test("use a search with no match to start a custom enquiry", async ({
  page,
}) => {
  const requests: string[] = [];

  page.on("request", (request) => {
    requests.push(request.url(), request.postData() ?? "");
  });
  await page.goto("/trips");
  await page.getByRole("button", { name: "Search Frontier Treks" }).click();
  await page
    .getByRole("combobox", { name: "Search trips, regions and guides" })
    .fill("Orchid walks");
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Plan a custom trip" })
    .click();
  await expect(page).toHaveURL(/\/plan\?purpose=custom$/u);
  await expect(page.getByLabel("Questions or trip notes")).toHaveValue(
    /Orchid walks/u
  );
  expect(requests.join(" ")).not.toContain("Orchid");
  expect(
    await page.evaluate(() => [
      localStorage.length,
      sessionStorage.length,
      document.cookie,
    ])
  ).toEqual([0, 0, ""]);
  await page.reload();
  await expect(page.getByLabel("Questions or trip notes")).toHaveValue("");
});

test("catalogue handoff keeps filters and respects edited enquiry notes", async ({
  page,
}) => {
  await page.goto("/trips?region=everest&q=OrchidWalks");
  await page.getByRole("link", { name: "Plan a custom trip" }).click();
  await expect(page).toHaveURL(/\/plan\?purpose=custom&region=everest$/u);

  const notes = page.getByLabel("Questions or trip notes");

  await expect(notes).toHaveValue(/OrchidWalks/u);
  await notes.fill("Keep my question");
  await page.goBack();
  await page.getByRole("link", { name: "Plan a custom trip" }).click();
  await expect(notes).toHaveValue("Keep my question");
});

test("move through a long shortlist with a keyboard", async ({ page }) => {
  await page.goto("/trips");
  await Array.fromAsync(
    [
      "Poon Hill",
      "Manaslu Circuit",
      "Everest Base Camp",
      "Annapurna Base Camp",
    ],
    async (title) => {
      await page
        .getByRole("button", { name: `Save ${title}`, exact: true })
        .press("Space");
    }
  );
  await page
    .getByRole("banner")
    .getByRole("link", { name: "4 saved trips" })
    .click();

  const rail = page.locator(".comparison-scroll");

  const offset = async () =>
    await rail.evaluate((element) => element.scrollLeft);

  const start = await offset();

  await page.getByRole("button", { name: "Show next trips" }).press("Enter");
  await expect.poll(offset).toBeGreaterThan(start + 80);
  await page
    .getByRole("button", { name: "Show previous trips" })
    .press("Enter");
  await expect.poll(offset).toBeLessThanOrEqual(start + 1);
});

test("related climbs, activity guide dialog and expanded search aliases work together", async ({
  page,
}) => {
  await page.goto("/trips/island-peak");
  const related = page.locator("#related + .trip-grid");
  await expect(related.getByRole("link", { name: /Mera Peak/u })).toBeVisible();
  await expect(
    related.getByRole("link", { name: /Lobuche East/u })
  ).toBeVisible();

  await page.goto("/trips");

  const guideTrigger = page.getByRole("button", {
    name: "How to read activities & grades",
  });

  await guideTrigger.click();

  const guideDialog = page.getByRole("dialog", {
    name: "How to read activities & grades",
  });

  await expect(guideDialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(guideDialog).toBeHidden();

  await page.getByRole("button", { name: "Search Frontier Treks" }).click();

  const search = page.getByRole("combobox", {
    name: "Search trips, regions and guides",
  });

  await search.fill("Phurpu");
  await expect(
    page.getByRole("dialog").getByRole("option", { name: /^Our team/u })
  ).toBeVisible();
  await search.fill("Bhutan");
  await expect(
    page.getByRole("dialog").getByRole("option", { name: /^Beyond Nepal/u })
  ).toBeVisible();
});
