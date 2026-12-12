import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("sample renders, reflows and opens an accessible publishing guide", async ({
  page,
  isMobile,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "From draft to published page."
  );
  await page.getByRole("link", { name: "Read the sample page" }).click();
  await expect(page.getByText("Development fixture")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));

  const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
  const pageAudit = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(pageAudit.violations).toEqual([]);

  const trigger = page.getByRole("button", { name: "How publishing works" });

  if (isMobile) {
    await trigger.tap();
  } else {
    await trigger.focus();
    await trigger.press("Enter");
  }

  const dialog = page.getByRole("dialog", { name: "How publishing works" });
  const close = dialog.getByRole("button", { name: "Close" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("signed-in editor");
  await expect(isMobile ? dialog : close).toBeFocused();
  const dialogAudit = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(dialogAudit.violations).toEqual([]);

  if (isMobile) {
    await expect(dialog).toHaveCSS("animation-name", "none");
    await close.tap();
  } else {
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    await page.keyboard.press("Escape");
  }

  await expect(dialog).toBeHidden();

  if (!isMobile) {
    await expect(trigger).toBeFocused();
  }

  expect(errors).toEqual([]);
});

test("preview mode serves raw metadata, crawlable links and real 404s", async ({
  page,
  request,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "HTTP behavior is viewport independent"
  );

  const response = await request.get("/pages/foundation", {
    headers: { "User-Agent": "Twitterbot/1.0" },
  });

  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toContain("noindex");
  const html = await response.text();
  const [head] = html.split("</head>", 1);
  expect(head).toMatch(/<title>[^<]+\| Website foundation<\/title>/u);
  expect(head).toContain('name="description"');
  expect(head).toContain('property="og:title"');
  expect(head).toContain('property="og:image"');
  expect(head).toContain('name="twitter:image"');
  expect(head).not.toContain('rel="canonical"');
  expect(html).not.toContain('type="application/ld+json"');

  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Allow: /");
  expect(await robots.text()).not.toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).not.toContain("<loc>");

  const redirect = await request.get("/sample", { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe("/pages/foundation");

  await Promise.all(
    ["/pages/absent", "/preview/foundation", "/absent"].map(async (route) => {
      const missing = await request.get(route);
      expect(missing.status(), route).toBe(404);
    })
  );

  await page.goto("/pages/foundation");

  const links = await page
    .locator("a[href]")
    .evaluateAll((items) =>
      items.map((link) => link.getAttribute("href") ?? "")
    );

  const linkedRoutes = [
    ...new Set(links.filter((href) => href.startsWith("/"))),
  ];

  expect(linkedRoutes).toContain("/");

  await Promise.all(
    linkedRoutes.map(async (route) => {
      const result = await request.get(route);
      expect(result.status(), route).toBeLessThan(400);
    })
  );

  const assets = await page
    .locator(
      'link[rel="icon"], meta[property="og:image"], meta[name="twitter:image"]'
    )
    .evaluateAll((items) =>
      items.map(
        (item) =>
          item.getAttribute("href") ?? item.getAttribute("content") ?? ""
      )
    );

  expect(assets).toHaveLength(3);

  await Promise.all(
    assets.map(async (url) => {
      const assetUrl = new URL(url, page.url());
      expect(assetUrl.origin).toBe(new URL(page.url()).origin);
      const result = await request.get(assetUrl.href);
      expect(result.status(), assetUrl.pathname).toBe(200);
      expect(result.headers()["content-type"]).toContain("image/");
    })
  );
});
