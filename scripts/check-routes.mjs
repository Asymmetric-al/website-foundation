import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { chromium } from "playwright-core";

import { stories } from "../apps/web/src/lib/company.ts";
import { redirects } from "../apps/web/src/lib/redirects.ts";
import { regionPath, regionalNotes } from "../apps/web/src/lib/regions.ts";
import { trips, tripPath } from "../apps/web/src/lib/trips.ts";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3100");
const canonical = process.argv.at(3);

/**
 * @param {string | null} raw JSON-LD script text content.
 * @param {string} path Requested route path including query string.
 * @param {string} base Canonical route path without query string.
 * @param {string} canonicalOrigin Production HTTPS canonical origin.
 * @param {string | null} expectedName Expected visible route heading or brand name.
 */
const assertRouteSchema = (raw, path, base, canonicalOrigin, expectedName) => {
  let expectedType = "WebPage";

  if (path === "/") {
    expectedType = "TravelAgency";
  } else if (base === "/plan") {
    expectedType = "ContactPage";
  }

  const baseSchema = {
    "@context": "https://schema.org",
    "@type": expectedType,
    url: canonicalOrigin + base,
    name: expectedName,
  };

  if (path === "/") {
    assert.partialDeepStrictEqual(JSON.parse(raw ?? ""), {
      ...baseSchema,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
    });

    return;
  }

  if (base.startsWith("/trips/")) {
    assert.partialDeepStrictEqual(JSON.parse(raw ?? ""), {
      ...baseSchema,
      mainEntity: {
        "@type": "TouristTrip",
        name: expectedName,
      },
    });

    return;
  }

  assert.partialDeepStrictEqual(JSON.parse(raw ?? ""), baseSchema);
};

assert.equal(origin.hostname, "127.0.0.1");

const browser = await chromium.launch();

try {
  const context = await browser.newContext({
    baseURL: origin.origin,
    javaScriptEnabled: false,
    userAgent: "Twitterbot/1.0",
  });

  const page = await context.newPage();
  const { request } = context;

  await page.goto("/trips");

  const routes = await page
    .locator('article a[href^="/trips/"]')
    .evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? "")
    );

  assert.equal(new Set(routes).size, 54);
  assert.deepEqual(new Set(routes), new Set(trips.map(tripPath)));

  const register = readFileSync(
    new URL("../docs/source-routes.csv", import.meta.url),
    "utf-8"
  )
    .trim()
    .split(/\r?\n/u)
    .slice(1);

  const destinations = new Map(
    redirects.map((rule) => [rule.source, rule.destination])
  );

  for (const line of register) {
    const [source, target] = line.split(",");

    if (source !== "/" && target !== "omitted") {
      assert.equal(destinations.get(source), target, source);
    }
  }

  assert.equal(register.filter((line) => line.includes(",/trips/")).length, 54);
  assert.equal(new Set(trips.map((trip) => trip.question)).size, 54);

  const publicPaths = [
    "/",
    "/trips",
    "/plan",
    "/credentials",
    "/policies",
    "/pages/about",
    "/pages/travel-guide",
    ...stories.map((story) => `/discover/${story.slug}`),
    ...regionalNotes.map((note) => regionPath(note.name)),
    ...routes,
  ];

  const sitemapResponse = await request.get("/sitemap.xml");
  const sitemap = await sitemapResponse.text();

  const entries = [...sitemap.matchAll(/<loc>(?<url>[^<]+)<\/loc>/gu)].map(
    (match) => match.groups?.url
  );

  assert.deepEqual(
    new Set(entries),
    new Set(
      canonical === undefined ? [] : publicPaths.map((path) => canonical + path)
    )
  );
  const robotsResponse = await request.get("/robots.txt");
  const robots = await robotsResponse.text();
  assert.equal(robots.includes("Sitemap:"), Boolean(canonical));

  const titles = new Set();
  const assets = new Set(["/frontier-share.png", "/images/khumbu-mobile.avif"]);

  await Array.fromAsync(
    [
      ...publicPaths,
      "/saved",
      "/trips?region=Everest",
      "/plan?trip=mera-peak",
      "/plan?shortlist=1",
      "/plan?purpose=partner",
      "/plan?purpose=community",
      "/plan?purpose=custom",
    ],
    async (path) => {
      const response = await page.goto(path);
      assert.ok(response);
      assert.equal(response.status(), 200, path);

      if (path === "/plan") {
        assert.equal(await page.getByLabel("Your name").isDisabled(), true);
        assert.ok(await page.locator("address a[href^='mailto:']").isVisible());
        const brief = await request.get("/planning-brief.pdf");
        assert.equal(brief.status(), 200);
        assert.match(brief.headers()["content-type"], /^application\/pdf/u);
      }

      const copy = await page.locator("body").textContent();
      assert.ok(
        !(copy ?? "").includes(
          ["Landscape illustrations", "created with AI."].join(" ")
        ),
        path
      );
      const title = await page.title();
      assert.ok(title.includes("Frontier Treks"), path);

      if (!path.includes("?")) {
        assert.ok(!titles.has(title), title);
        titles.add(title);
      }

      const [base] = path.split("?");
      const indexed = canonical !== undefined && base !== "/saved";
      const head = page.locator("head");

      const robotsTag = await head
        .locator("meta[name=robots]")
        .getAttribute("content");

      assert.notEqual(robotsTag, null);
      assert.equal(robotsTag?.includes("noindex"), !indexed, path);

      const description = await head
        .locator("meta[name=description]")
        .getAttribute("content");

      assert.match(description ?? "", /\S/u, path);
      const link = head.locator("link[rel=canonical]");

      if (indexed) {
        const href = await link.getAttribute("href");
        assert.ok(href !== null && href !== "", path);
        assert.equal(new URL(href).href, canonical + base, path);
      } else {
        assert.equal(await link.count(), 0);
      }

      const schema = page.locator('script[type="application/ld+json"]');

      if (indexed) {
        const expectedName =
          path === "/"
            ? "Frontier Treks"
            : await page.locator("h1").textContent();

        const raw = await schema.first().textContent();
        assertRouteSchema(raw, path, base, canonical, expectedName);
      } else {
        assert.equal(await schema.count(), 0);
      }

      const image = await head
        .locator('meta[property="og:image"]')
        .getAttribute("content");

      assert.equal(image, `${canonical ?? origin.origin}/frontier-share.png`);

      const images = await page
        .locator("img")
        .evaluateAll((items) =>
          items.map((img) => img.getAttribute("src") ?? "")
        );

      for (const source of images) {
        const url = new URL(source, origin);
        assets.add(url.searchParams.get("url") ?? url.pathname);
      }
    }
  );

  await Promise.all(
    [...assets].map(async (asset) => {
      const response = await request.get(asset);
      assert.equal(response.status(), 200, asset);
      assert.match(response.headers()["content-type"], /^image\//u);
    })
  );

  await Promise.all(
    redirects.map(async (rule) => {
      const response = await request.get(rule.source, { maxRedirects: 0 });
      assert.equal(response.status(), 308, rule.source);
      const { location } = response.headers();
      assert.ok(location, rule.source);
      assert.equal(
        new URL(location, origin).href,
        new URL(rule.destination, origin).href,
        rule.source
      );
    })
  );

  await Promise.all(
    [
      "/trips/missing",
      "/regions/missing",
      "/discover/missing",
      "/preview/about",
      "/pages/missing",
    ].map(async (path) => {
      const response = await request.get(path);
      assert.equal(response.status(), 404, path);
    })
  );

  process.stdout.write(
    `Verified ${publicPaths.length} public routes, ${entries.length} sitemap entries, ${assets.size} images and ${redirects.length} redirects.\n`
  );
} finally {
  await browser.close();
}
