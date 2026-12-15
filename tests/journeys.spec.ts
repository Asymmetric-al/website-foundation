import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const verifyPage = async (page: Page) => {
  await expect(page).toHaveTitle(/\S/u);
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
  const viewport = page.locator(".hero-viewport");
  await viewport.focus();
  await expect(viewport).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Show Annapurna Base Camp" })
  ).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowLeft");
  await expect(
    page.getByRole("tab", { name: "Show Everest Base Camp" })
  ).toHaveAttribute("aria-selected", "true");
  const next = page.getByRole("button", { name: "Next trip" });
  await next.press("Enter");
  await expect(
    page.getByRole("tab", { name: "Show Annapurna Base Camp" })
  ).toHaveAttribute("aria-selected", "true");
  await expect(viewport).not.toHaveCSS("scroll-snap-type", "none");
  await expect(
    page.getByRole("heading", { name: "Annapurna Base Camp", level: 2 })
  ).toBeInViewport();
  await page.getByRole("button", { name: "Previous trip" }).click();

  await expect(
    page.getByRole("tab", { name: "Show Everest Base Camp" })
  ).toHaveAttribute("aria-selected", "true");
  await expect(viewport).not.toHaveCSS("scroll-snap-type", "none");

  const trek = page.getByRole("heading", {
    name: "Everest Base Camp",
    level: 2,
  });

  await expect(trek).toBeInViewport();
  await page.evaluate(() => {
    document.addEventListener("transitionrun", (event) => {
      if (
        event.propertyName === "color" &&
        event.target instanceof Element &&
        event.target.closest(".site-header")
      ) {
        performance.mark("header-color-transition");
      }
    });
  });
  await page
    .locator(".hero")
    .getByRole("link", { name: "Explore trek" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/trips\/everest-base-camp$/u);
  await expect(
    page.getByRole("heading", { level: 1, name: "Everest Base Camp" })
  ).toBeVisible();
  await expect(page).toHaveTitle(/Everest Base Camp/u);
  await verifyPage(page);
  expect(
    await page.evaluate(() =>
      performance.getEntriesByName("header-color-transition")
    )
  ).toHaveLength(0);
  expect(errors).toEqual([]);
});

test("search, shortlist and prepare a trip enquiry", async ({ page }) => {
  await page.goto("/");
  const finder = page.getByRole("form", { name: "Find a trip" });
  await finder.getByRole("combobox", { name: "Destination" }).click();
  await page.getByRole("option", { name: "Annapurna" }).click();
  await finder.getByRole("combobox", { name: "Duration" }).click();
  await page.getByRole("option", { name: "Up to 12 days" }).click();
  await finder.getByRole("button", { name: "Show 2 trips" }).click();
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
  await expect(page).toHaveURL(/\/saved$/u);
  await page.getByRole("link", { name: /Poon Hill/u }).click();
  await expect(page).toHaveURL(/\/trips\/poon-hill$/u);
  await page.getByRole("link", { name: "Plan this trip" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue("Poon Hill");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(page.getByLabel("Travel dates")).toBeFocused();
  await page.getByLabel("Travel dates").fill("Next October");
  await page.getByLabel("Your name").fill("Example Traveller");
  await expect(page.getByLabel("Questions or trip notes")).toHaveValue(
    /Ghorepani/u
  );
  await page
    .getByLabel("Questions or trip notes")
    .fill("Could we stay an extra night?");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(
    page.getByRole("heading", { name: "Your email draft" })
  ).toBeFocused();

  const recipient = page
    .locator(".draft-headers")
    .getByText("frontiertreks4@gmail.com", { exact: true });

  await expect(recipient).toBeVisible();
  expect(await recipient.evaluate((el) => el.getClientRects().length)).toBe(1);
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute(
    "href",
    /^mailto:frontiertreks4@gmail\.com\?.*Poon%20Hill.*Next%20October/u
  );
  await verifyPage(page);
  await page.getByRole("button", { name: "Edit enquiry" }).click();
  await expect(page.getByLabel("Questions or trip notes")).toHaveValue(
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
  await expect(page.getByRole("heading", { name: "54 trips" })).toBeVisible();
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
  await page.getByRole("link", { name: "Plan an Annapurna trip" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue("Annapurna");
  await expect(page.getByLabel("Questions or trip notes")).toHaveValue(
    /Ghandruk/u
  );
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
  await expect(page).toHaveTitle("Saved trips | Frontier Treks");
  await expect(page.getByText("Viewpoint", { exact: true })).toHaveCount(2);
  await expect(
    page.getByText("Kala Patthar · 5,545 m", { exact: true })
  ).toBeVisible();
  await expect(
    page.getByText("Poon Hill · 3,210 m", { exact: true })
  ).toBeVisible();
  await verifyPage(page);
  await page.getByRole("link", { name: "Compare by email" }).click();
  await expect(page).toHaveURL(/\/plan\?shortlist=1$/u);
  await expect(page.getByLabel("Trip or destination")).toHaveValue(
    "Everest Base Camp vs. Poon Hill"
  );
  await expect(page.getByLabel("Questions or trip notes")).toHaveValue(
    /Everest Base Camp and Poon Hill/u
  );
  await page.getByLabel("Your name").fill("Example Traveller");
  await page.getByLabel("Travel dates").fill("Flexible");
  await page.getByRole("button", { name: "Preview email draft" }).click();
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

for (const start of [0, 9, 18, 27, 36, 45]) {
  test(`narrow route and question handoff starting at ${String(start + 1)}`, async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "This sweep uses the 320px mobile viewport.");
    await page.setViewportSize({ width: 320, height: 680 });
    await page.goto("/trips");

    const paths = await page
      .locator('article a[href^="/trips/"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? "")
      );

    expect(paths).toHaveLength(54);
    const prompts = new Set<string>();

    const examples = paths.slice(start, start + 9);
    await Array.fromAsync(examples, async (path) => {
      await page.goto(path);

      const question = page.getByRole("link", { name: /Ask the team/u });

      const contents = await question.allTextContents();

      const prompt = contents.join("").replace("Ask the team", "").trim();

      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path
      ).toBeLessThanOrEqual(320);
      await question.click();
      await page.waitForURL(`/plan?trip=${path.slice("/trips/".length)}`);
      await expect(page.getByLabel("Questions or trip notes")).toHaveValue(
        prompt
      );
      prompts.add(prompt);
    });

    expect(prompts.size).toBe(9);
  });
}

test("the agency route drafts a partnership request without tourist fields", async ({
  page,
}) => {
  await page.goto("/partner.html");
  await verifyPage(page);
  await page.locator('main a[href="/plan?purpose=partner"]').first().click();
  await page
    .getByLabel("Organisation", { exact: true })
    .fill("Example company");
  await page.getByLabel("Your role").fill("Coordinator");
  await page.getByLabel("Country").fill("Nepal");
  await page.getByLabel("Your name").fill("Example Contact");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute("href", /subject=Travel%20partnership.*Example%20company/u);
  await expect(page.getByLabel("Email message (editable)")).not.toHaveValue(
    /Travel dates/u
  );
  await verifyPage(page);
});

test("custom planning and community enquiries remain distinct", async ({
  page,
}) => {
  await page.goto("/customize-trip.html");
  await page.getByLabel("Trip or destination").fill("Bhotkhola");
  await page.getByLabel("Travel dates").fill("Next spring");
  await page.getByLabel("Your name").fill("Example Traveller");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute("href", /subject=Custom%20trip.*Bhotkhola/u);
  await page.goto("/social-services.html");
  await page.locator('main a[href="/plan?purpose=community"]').first().click();
  await expect(page.getByLabel("Group size")).toHaveCount(0);
  await page.getByLabel("Project or topic").fill("Schooling");
  await page.getByLabel("Your name").fill("Example Visitor");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute("href", /subject=Community%20work.*Schooling/u);
  await expect(page.getByLabel("Email message (editable)")).not.toHaveValue(
    /quote/u
  );
});

test("search abbreviations, guide requests and unlisted combinations", async ({
  page,
}) => {
  await page.goto("/trips?q=EBC");
  await expect(
    page.locator('article a[href="/trips/everest-base-camp"]')
  ).toBeVisible();
  await page.goto(
    "/trips?activity=Helicopter+tour&region=Kanchenjunga&duration=13%E2%80%9317+days"
  );
  await page.getByRole("link", { name: "Plan a custom trip" }).click();
  await expect(page.getByLabel("Trip or destination")).toHaveValue(
    "Kanchenjunga"
  );
  await expect(page.getByLabel("Questions or trip notes")).toHaveValue(
    /Helicopter tour.*13–17 days/u
  );
  await page.goto("/discover/team");
  await page
    .getByRole("link", { name: "Plan a trip with our guides" })
    .first()
    .click();
  await expect(page.getByLabel("Questions for the guide")).toHaveValue(
    /languages/u
  );
  await page.getByLabel("Trip or destination").fill("Makalu");
  await page.getByLabel("Travel dates").fill("Next autumn");
  await page.getByLabel("Your name").fill("Example Visitor");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute("href", /subject=Guide%20enquiry.*languages/u);
});

test("planner step 2 keeps focus while editing and stays open when cleared", async ({
  page,
}) => {
  await page.goto("/plan?trip=everest-base-camp");
  await page.getByLabel("Travel dates").fill("October");
  await page.getByLabel("Your name").fill("Example Traveller");
  await page.getByRole("button", { name: "Preview email draft" }).click();

  const draftBody = page.locator("#draft-body");
  await expect(draftBody).toBeVisible();
  await draftBody.click();
  await draftBody.pressSequentially(" Extra note");
  await expect(draftBody).toBeFocused();
  await expect(draftBody).toHaveValue(/Extra note/u);

  await draftBody.fill("");
  await expect(draftBody).toBeVisible();
  await expect(draftBody).toBeFocused();
});

test("repeated trips query parameters load /plan cleanly and ABC search excludes Nar Phu", async ({
  page,
}) => {
  const response = await page.goto(
    "/plan?trips=everest-base-camp&trips=mera-peak"
  );

  expect(response?.status()).toBe(200);
  await expect(page.getByLabel("Trip or destination")).toHaveValue(
    "Everest Base Camp vs. Mera Peak"
  );

  await page.goto("/trips?q=ABC");
  await expect(
    page.locator('article a[href="/trips/annapurna-base-camp"]')
  ).toBeVisible();
  await expect(
    page.locator('article a[href="/trips/abc-via-nar-phu-valley"]')
  ).toHaveCount(0);
});

test("saved trips clear list offers Undo and preserves readable 2-trip mobile width and touch targets", async ({
  page,
  isMobile,
}) => {
  await page.goto("/trips");

  await Array.fromAsync(
    ["Everest Base Camp", "Annapurna Base Camp"],
    async (name) => {
      const save = page.getByRole("button", {
        name: `Save ${name}`,
        exact: true,
      });

      await save.click();
      await expect(save).toHaveAttribute("aria-pressed", "true");
    }
  );

  if (isMobile) {
    await page.setViewportSize({ width: 320, height: 680 });
  }

  await page.goto("/saved");
  await expect(page.locator(".shortlist > li")).toHaveCount(2);

  if (isMobile) {
    const widths = await page
      .locator(".shortlist > li")
      .evaluateAll((items) =>
        items.map((item) => Math.round(item.getBoundingClientRect().width))
      );

    for (const width of widths) {
      expect(width).toBeGreaterThanOrEqual(200);
    }

    await page.goto("/trips/everest-base-camp");

    const regionHeight = await page
      .locator(".detail .place")
      .evaluate((el) => Math.round(el.getBoundingClientRect().height));

    expect(regionHeight).toBeGreaterThanOrEqual(24);
    await page.goto("/saved");
  }

  await page.getByRole("button", { name: "Clear list" }).click();
  await expect(page.locator("#browse-trips")).toBeFocused();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.locator(".shortlist > li")).toHaveCount(2);
});
