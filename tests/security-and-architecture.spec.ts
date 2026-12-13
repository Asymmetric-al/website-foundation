import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { isPageSlug, slugifyPageSlug } from "../apps/web/src/cms/page-slug.ts";
import { isSafeLinkUrl } from "../apps/web/src/cms/safe-url.ts";

test("isSafeLinkUrl allows safe schemes and blocks executable or local URI schemes", () => {
  const allowed = [
    "https://frontiertreks.com/trips",
    "http://example.com",
    "mailto:frontiertreks4@gmail.com",
    "tel:+9779851245346",
    "/trips/everest-base-camp",
    "#preparation",
  ];

  for (const url of allowed) {
    expect(isSafeLinkUrl(url), url).toBe(true);
  }

  const blocked = [
    ["javascript", "alert(1)"].join(":"),
    ["JAVASCRIPT", "alert(1)"].join(":"),
    "data:text/html,<script>alert(1)</script>",
    "file:///etc/passwd",
    "vbscript:msgbox(1)",
    "//evil.example/phish",
    "/\\evil.example/phish",
    "",
    "   ",
    null,
    undefined,
  ];

  for (const url of blocked) {
    expect(isSafeLinkUrl(url), String(url)).toBe(false);
  }

  expect(slugifyPageSlug("Everest & Makalu — 2026!")).toBe(
    "everest-makalu-2026"
  );
  const longSlug = slugifyPageSlug("a ".repeat(80));
  expect(longSlug.length).toBeLessThanOrEqual(100);
  expect(isPageSlug(longSlug)).toBe(true);
});

test("HTTP security headers, search index cache policy, and draft-oracle protection hold across routes", async ({
  request,
  isMobile,
}) => {
  test.skip(isMobile, "HTTP response header checks are viewport-independent.");

  await Array.fromAsync(
    ["/", "/trips", "/credentials", "/policies", "/api/pages"],
    async (path) => {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);

      const headers = response.headers();
      expect(headers["x-content-type-options"], path).toBe("nosniff");
      expect(headers["referrer-policy"], path).toBe(
        "strict-origin-when-cross-origin"
      );
      expect(headers["permissions-policy"], path).toContain("camera=()");
      expect(headers["x-frame-options"], path).toBe("DENY");
      expect(headers["content-security-policy"], path).toContain(
        "frame-ancestors 'none'"
      );
      expect(headers["content-security-policy"], path).toContain(
        "object-src 'none'"
      );
    }
  );

  const searchIndex = await request.get("/search-index.json");
  expect(searchIndex.status()).toBe(200);
  expect(searchIndex.headers()["content-type"]).toContain("application/json");
  expect(searchIndex.headers()["x-robots-tag"]).toContain("noindex");
  const groups: unknown = await searchIndex.json();
  expect(Array.isArray(groups)).toBe(true);

  const anonymousQueryDraft = await request.get("/api/pages?draft=true");
  expect(anonymousQueryDraft.status()).toBe(403);

  const anonymousMethodOverride = await request.post("/api/pages/1", {
    headers: {
      "Content-Type": "application/json",
      "X-HTTP-Method-Override": "GET",
    },
    data: { draft: true },
  });

  expect(anonymousMethodOverride.status()).toBe(403);

  const anonymousPages = await request.get("/api/pages");
  expect(anonymousPages.status()).toBe(200);
  const anonymousPagesText = await anonymousPages.text();
  expect(anonymousPagesText).not.toContain('"createdBy"');
  expect(anonymousPagesText).not.toContain('"updatedBy"');

  const missingRoute = await request.get("/definitely-missing-route");
  expect(missingRoute.status()).toBe(404);
  const missingHtml = await missingRoute.text();
  expect(missingHtml).toContain("Page not found");
  expect(missingHtml).toContain("noindex");
});

test("CSP permits core site pages with zero console or page errors", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "CSP error check runs once on desktop profile.");

  const errors: string[] = [];
  page.on("pageerror", (error) => {
    errors.push(error.message);
  });
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await Array.fromAsync(
    [
      "/",
      "/trips/everest-base-camp",
      "/plan",
      "/saved",
      "/credentials",
      "/policies",
    ],
    async (path) => {
      await page.goto(path, { waitUntil: "networkidle" });
    }
  );

  expect(errors).toEqual([]);
});

test("shared shortlist link previews trips and saves cleanly into browser storage", async ({
  page,
}) => {
  await page.goto("/saved?trips=everest-base-camp,poon-hill");
  await expect(
    page.getByText("Viewing a shared shortlist of 2 trips.")
  ).toBeVisible();
  await expect(page.locator(".shortlist > li")).toHaveCount(2);

  await page.getByRole("button", { name: "Save to this browser" }).click();
  await expect(
    page.getByRole("button", { name: "Saved to this browser" })
  ).toBeVisible();
  await expect(page.locator("output.share-status")).toContainText(
    "Saved these trips to this browser"
  );

  await page.goto("/saved");
  await expect(page.locator(".shortlist > li")).toHaveCount(2);
  await expect(
    page.getByRole("heading", { name: "Everest Base Camp" })
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Poon Hill" })).toBeVisible();
});

test("light controls stay legible under OS dark mode, targets stay >=44px, and planner shortcuts work", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });

  await page.goto("/saved?trips=everest-base-camp,poon-hill");
  const copyShare = page.getByRole("button", { name: "Copy share link" });

  const shareBackground = await copyShare.evaluate(
    (element) => getComputedStyle(element).backgroundColor
  );

  expect(shareBackground).toBe("rgb(250, 249, 245)");

  const darkResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(darkResults.violations).toEqual([]);

  await page.goto("/plan");
  await expect(page.locator(".planner-panel fieldset")).toBeEnabled();

  const addressLinkHeight = await page
    .locator(".planner address a")
    .first()
    .evaluate((element) => element.getBoundingClientRect().height);

  expect(addressLinkHeight).toBeGreaterThanOrEqual(44);

  await page.getByLabel("Trip or destination").fill("Gokyo Lakes");
  await page.getByLabel("Travel dates").fill("October");
  await page.getByLabel("Your name").fill("Tenzing");
  const notes = page.getByLabel("Questions or trip notes");
  await notes.fill("Can we add an extra rest day in Namche?");
  await notes.press("Control+Enter");

  await expect(
    page.getByRole("heading", { name: "Your email draft" })
  ).toBeVisible();

  const draftFontSize = await page
    .locator(".draft-textarea")
    .evaluate((element) =>
      Number(getComputedStyle(element).fontSize.replace(/px$/u, ""))
    );

  expect(draftFontSize).toBeGreaterThanOrEqual(16);

  const copyEmailHeight = await page
    .getByRole("button", { name: "Copy email" })
    .evaluate((element) => element.getBoundingClientRect().height);

  expect(copyEmailHeight).toBeGreaterThanOrEqual(44);

  if (!isMobile) {
    await page.setViewportSize({ width: 640, height: 800 });

    const headerCtaHeight = await page
      .locator(".header-cta")
      .evaluate((element) => element.getBoundingClientRect().height);

    expect(headerCtaHeight).toBeGreaterThanOrEqual(44);

    await page.goto("/");
    await page.setViewportSize({ width: 320, height: 700 });

    const filmstripMetrics = await page
      .locator(".hero-controls .filmstrip button")
      .first()
      .evaluate((element) => {
        const rect = element.getBoundingClientRect();

        return {
          width: rect.width,
          height: rect.height,
          overflow:
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        };
      });

    expect(filmstripMetrics.width).toBeGreaterThanOrEqual(44);
    expect(filmstripMetrics.height).toBeGreaterThanOrEqual(44);
    expect(filmstripMetrics.overflow).toBeLessThanOrEqual(1);
  }

  await page.goto("/plan?purpose=partner");
  await page.getByLabel("Organisation").fill("Alpine Guides Guild");
  await page.getByLabel("Your role").fill("Director");
  await page.getByLabel("Country").fill("United Kingdom");
  await page.getByLabel("Your name").fill("Sam");
  await page.getByRole("button", { name: "Preview email draft" }).click();
  await expect(page.locator(".draft-textarea")).toHaveValue(
    /Organisation: Alpine Guides Guild\nRole: Director\nCountry: United Kingdom/u
  );
});
