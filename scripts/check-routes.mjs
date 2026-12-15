import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { chromium } from "playwright-core";

import {
  getLocaleConfig,
  siteLocales,
  toLocalePath,
} from "../apps/web/src/i18n/locales.ts";
import { stories } from "../apps/web/src/lib/company.ts";
import { enquiryPdfs } from "../apps/web/src/lib/enquiry-pdfs.ts";
import {
  buildAlternates,
  socialShareImagePath,
  toAbsoluteCanonicalUrl,
} from "../apps/web/src/lib/i18n/alternates.ts";
import { redirects } from "../apps/web/src/lib/redirects.ts";
import { regionPath, regionalNotes } from "../apps/web/src/lib/regions.ts";
import { trips, tripPath } from "../apps/web/src/lib/trips.ts";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3100");
const canonical = process.argv.at(3);

assert.equal(origin.protocol, "http:");

assert.equal(origin.hostname, "127.0.0.1");

const htmlTagPattern = /<html\b(?<attrs>[^>]*)>/iu;
const langAttrPattern = /\blang="(?<val>[^"]+)"/iu;
const dirAttrPattern = /\bdir="(?<val>[^"]+)"/iu;
const titlePattern = /<title>(?<val>[^<]*)<\/title>/iu;
const hreflangAttrPattern = /\bhrefLang="(?<val>[^"]+)"/iu;
const hrefAttrPattern = /\bhref="(?<val>[^"]+)"/iu;

const canonicalForwardPattern =
  /<link\b[^>]*rel="canonical"[^>]*href="(?<val>[^"]+)"[^>]*>/iu;

const canonicalReversePattern =
  /<link\b[^>]*href="(?<val>[^"]+)"[^>]*rel="canonical"[^>]*>/iu;

const locPattern = /<loc>(?<url>[^<]+)<\/loc>/u;

/**
 * Run async work over a list in fixed-size concurrent batches.
 * @template T
 * @param {readonly T[]} items Items to process.
 * @param {number} batchSize Maximum number of concurrent items per batch.
 * @param {(item: T) => Promise<void>} worker Async handler per item.
 */
const runBatched = async (items, batchSize, worker) => {
  /** @type {T[][]} */
  const batches = [];

  for (let index = 0; index < items.length; index += batchSize) {
    batches.push(items.slice(index, index + batchSize));
  }

  await Array.fromAsync(batches, async (batch) => {
    await Promise.all(batch.map(worker));
  });
};

/**
 * Extract content attribute from a meta tag matching name or property.
 * @param {string} html Document HTML source.
 * @param {"name" | "property"} attr Attribute name (`name` or `property`).
 * @param {string} key Meta key value.
 */
const readMetaContent = (html, attr, key) => {
  const escaped = key.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");

  const forward = new RegExp(
    `<meta\\b[^>]*${attr}="${escaped}"[^>]*content="(?<val>[^"]*)"[^>]*>`,
    "iu"
  );

  const reverse = new RegExp(
    `<meta\\b[^>]*content="(?<val>[^"]*)"[^>]*${attr}="${escaped}"[^>]*>`,
    "iu"
  );

  return (
    forward.exec(html)?.groups?.val ?? reverse.exec(html)?.groups?.val ?? ""
  );
};

/**
 * Extract `<link rel="alternate" hrefLang="...">` pairs from HTML head.
 * @param {string} html Document HTML source.
 */
const extractHreflangs = (html) => {
  /** @type {Record<string, string>} */
  const hreflangs = {};

  for (const match of html.matchAll(
    /<link\b(?<attrs>[^>]*rel="alternate"[^>]*)>/giu
  )) {
    const attrs = match.groups?.attrs ?? "";
    const hreflang = hreflangAttrPattern.exec(attrs)?.groups?.val;
    const href = hrefAttrPattern.exec(attrs)?.groups?.val;

    if (hreflang !== undefined && href !== undefined) {
      hreflangs[hreflang] = href;
    }
  }

  return hreflangs;
};

/**
 * Extract canonical link href from document HTML.
 * @param {string} html Document HTML source.
 */
const extractCanonicalHref = (html) =>
  canonicalForwardPattern.exec(html)?.groups?.val ??
  canonicalReversePattern.exec(html)?.groups?.val ??
  null;

/**
 * Extract document language, SEO tags, alternates, and JSON-LD scripts from raw HTML.
 * @param {string} html Document HTML source.
 */
const parseHtmlMeta = (html) => {
  const htmlTag = htmlTagPattern.exec(html)?.groups?.attrs ?? "";
  const lang = langAttrPattern.exec(htmlTag)?.groups?.val ?? "";
  const dir = dirAttrPattern.exec(htmlTag)?.groups?.val ?? "";
  const title = titlePattern.exec(html)?.groups?.val ?? "";

  const jsonLdScripts = [
    ...html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>(?<json>[\s\S]*?)<\/script>/giu
    ),
  ].map((match) => match.groups?.json ?? "");

  return {
    lang,
    dir,
    title,
    robots: readMetaContent(html, "name", "robots"),
    description: readMetaContent(html, "name", "description"),
    ogImage: readMetaContent(html, "property", "og:image"),
    ogLocale: readMetaContent(html, "property", "og:locale"),
    canonicalHref: extractCanonicalHref(html),
    hreflangs: extractHreflangs(html),
    jsonLdScripts,
  };
};

/**
 * Count PDF pages in a response buffer.
 * @param {Buffer} buffer Raw PDF file bytes.
 */
const countPdfPages = (buffer) => {
  const matches = buffer.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/gu);

  return matches === null ? 0 : matches.length;
};

/**
 * Verify localized JSON-LD script matches expected type, URL, and inLanguage.
 * @param {string} raw JSON-LD text content.
 * @param {string} unprefixedBase Canonical unprefixed pathname.
 * @param {import("../apps/web/src/i18n/locales.ts").SiteLocale} locale Active locale.
 * @param {string} canonicalOrigin Production HTTPS canonical origin.
 */
const assertLocalizedJsonLd = (
  raw,
  unprefixedBase,
  locale,
  canonicalOrigin
) => {
  const config = getLocaleConfig(locale);
  const localizedPath = toLocalePath(unprefixedBase, locale);
  const expectedUrl = toAbsoluteCanonicalUrl(localizedPath, canonicalOrigin);

  /** @type {unknown} */
  const parsed = JSON.parse(raw);

  let expectedType = "WebPage";

  if (unprefixedBase === "/") {
    expectedType = "TravelAgency";
  } else if (unprefixedBase === "/plan") {
    expectedType = "ContactPage";
  }

  assert.partialDeepStrictEqual(parsed, {
    "@context": "https://schema.org",
    "@type": expectedType,
    url: expectedUrl,
    inLanguage: config.bcp47,
  });

  if (unprefixedBase === "/") {
    assert.partialDeepStrictEqual(parsed, {
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
    });
  } else if (unprefixedBase.startsWith("/trips/")) {
    assert.partialDeepStrictEqual(parsed, {
      mainEntity: {
        "@type": "TouristTrip",
      },
    });
  }
};

const verifyLegacyRegister = () => {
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
};

/**
 * Verify sitemap.xml and robots.txt entries match expected canonical URLs.
 * @param {readonly string[]} expectedUrls Expected sitemap `<loc>` URLs.
 */
const verifySitemapAndRobots = async (expectedUrls) => {
  const sitemapResponse = await fetch(new URL("/sitemap.xml", origin));
  assert.equal(sitemapResponse.status, 200, "/sitemap.xml");
  const sitemapXml = await sitemapResponse.text();

  const sitemapLocs = [
    ...sitemapXml.matchAll(/<loc>(?<url>[^<]+)<\/loc>/gu),
  ].map((match) => match.groups?.url ?? "");

  assert.deepEqual(new Set(sitemapLocs), new Set(expectedUrls));

  if (canonical !== undefined) {
    const urlBlocks = [
      ...sitemapXml.matchAll(/<url>(?<block>[\s\S]*?)<\/url>/gu),
    ].map((match) => match.groups?.block ?? "");

    assert.equal(urlBlocks.length, expectedUrls.length);

    for (const block of urlBlocks) {
      const loc = locPattern.exec(block)?.groups?.url ?? "";
      assert.ok(loc !== "", "Sitemap url missing <loc>");
      assert.ok(
        block.includes('hreflang="zh-Hans"'),
        `Sitemap ${loc} missing zh-Hans alternate`
      );
      assert.ok(
        block.includes('hreflang="pt"'),
        `Sitemap ${loc} missing un-regioned pt alternate`
      );
      assert.ok(
        block.includes('hreflang="x-default"'),
        `Sitemap ${loc} missing x-default alternate`
      );
    }
  }

  const robotsResponse = await fetch(new URL("/robots.txt", origin));
  assert.equal(robotsResponse.status, 200, "/robots.txt");
  const robotsTxt = await robotsResponse.text();
  assert.equal(robotsTxt.includes("Sitemap:"), Boolean(canonical));

  return sitemapLocs.length;
};

const verifyEnglishDefaultAndRedirects = async () => {
  const defaultCheck = await fetch(new URL("/", origin), {
    redirect: "manual",
    headers: {
      "Accept-Language": "de-DE,de;q=0.9,ar;q=0.8",
      Cookie: "NEXT_LOCALE=fr",
    },
  });

  assert.equal(defaultCheck.status, 200, "/ English default check");
  assert.equal(defaultCheck.headers.get("set-cookie"), null, "/ no set-cookie");
  const linkHeader = defaultCheck.headers.get("link") ?? "";
  assert.equal(
    linkHeader.includes("hreflang"),
    false,
    "/ no HTTP Link hreflang"
  );
  const defaultMeta = parseHtmlMeta(await defaultCheck.text());
  assert.equal(defaultMeta.lang, "en");
  assert.equal(defaultMeta.dir, "ltr");

  const enPrefixRedirect = await fetch(new URL("/en/trips?_rsc=abc", origin), {
    redirect: "manual",
  });

  assert.equal(enPrefixRedirect.status, 307, "/en/trips 307");
  const enRedirectLocation = enPrefixRedirect.headers.get("location") ?? "";
  assert.equal(
    enRedirectLocation.includes("_rsc"),
    false,
    "no _rsc on redirect"
  );
  assert.equal(new URL(enRedirectLocation, origin).pathname, "/trips");
};

/**
 * Verify every localized public route via concurrent HTTP checks.
 * @param {readonly { locale: import("../apps/web/src/i18n/locales.ts").SiteLocale; unprefixedPath: string; path: string }[]} allRoutes Localized route descriptors.
 */
const verifyPublicRoutes = async (allRoutes) => {
  const perLocaleTitles = new Map(siteLocales.map((loc) => [loc, new Set()]));

  await runBatched(allRoutes, 16, async ({ locale, unprefixedPath, path }) => {
    const config = getLocaleConfig(locale);

    const response = await fetch(new URL(path, origin), {
      redirect: "manual",
      headers: { "User-Agent": "Twitterbot/1.0" },
    });

    assert.equal(response.status, 200, path);
    const html = await response.text();
    const meta = parseHtmlMeta(html);

    assert.equal(meta.lang, config.bcp47, `${path} lang`);
    assert.equal(meta.dir, config.dir, `${path} dir`);
    assert.ok(
      meta.title.includes("Frontier Treks"),
      `${path} title: ${meta.title}`
    );
    assert.equal(
      meta.title.indexOf("Frontier Treks"),
      meta.title.lastIndexOf("Frontier Treks"),
      `${path} duplicate brand suffix in title: ${meta.title}`
    );
    assert.match(meta.description, /\S/u, `${path} description`);

    const localeTitleSet = perLocaleTitles.get(locale);
    assert.ok(localeTitleSet);
    assert.equal(
      localeTitleSet.has(meta.title),
      false,
      `Duplicate title in ${locale}: ${meta.title} (${path})`
    );
    localeTitleSet.add(meta.title);

    const indexed = canonical !== undefined;
    assert.equal(meta.robots.includes("noindex"), !indexed, `${path} robots`);

    const expectedOgImage = new URL(
      socialShareImagePath(locale),
      canonical ?? origin.origin
    ).href;

    assert.equal(meta.ogImage, expectedOgImage, `${path} og:image`);
    assert.equal(meta.ogLocale, config.ogLocale, `${path} og:locale`);

    if (indexed) {
      const expectedAlt = buildAlternates(unprefixedPath, locale, canonical);
      assert.equal(
        meta.canonicalHref,
        expectedAlt.canonical,
        `${path} canonical`
      );
      assert.deepEqual(
        meta.hreflangs,
        expectedAlt.languages,
        `${path} hreflangs`
      );
      assert.ok(meta.jsonLdScripts.length > 0, `${path} JSON-LD missing`);
      assertLocalizedJsonLd(
        meta.jsonLdScripts[0],
        unprefixedPath,
        locale,
        canonical
      );
    } else {
      assert.equal(
        meta.canonicalHref,
        null,
        `${path} preview canonical absent`
      );
      assert.equal(
        meta.jsonLdScripts.length,
        0,
        `${path} preview JSON-LD absent`
      );
    }

    assert.equal(
      html.includes(["Landscape illustrations", "created with AI."].join(" ")),
      false,
      path
    );
  });
};

const verifyPerLocaleAuxiliaryEndpoints = async () => {
  await runBatched(siteLocales, 11, async (locale) => {
    const savedPath = toLocalePath("/saved", locale);

    const savedRes = await fetch(new URL(savedPath, origin), {
      redirect: "manual",
    });

    assert.equal(savedRes.status, 200, savedPath);
    const savedMeta = parseHtmlMeta(await savedRes.text());
    assert.ok(savedMeta.robots.includes("noindex"), `${savedPath} noindex`);
    assert.equal(savedMeta.canonicalHref, null, `${savedPath} no canonical`);

    const searchPath = `/search-index/${locale}.json`;
    const searchRes = await fetch(new URL(searchPath, origin));
    assert.equal(searchRes.status, 200, searchPath);
    assert.match(
      searchRes.headers.get("x-robots-tag") ?? "",
      /noindex/iu,
      `${searchPath} x-robots-tag`
    );

    /** @type {unknown} */
    const searchJson = await searchRes.json();
    assert.ok(Array.isArray(searchJson), `${searchPath} array`);
    assert.equal(searchJson.length, 3, `${searchPath} 3 groups`);

    const sharePath = socialShareImagePath(locale);
    const shareRes = await fetch(new URL(sharePath, origin));
    assert.equal(shareRes.status, 200, sharePath);
    assert.match(
      shareRes.headers.get("content-type") ?? "",
      /^image\/png/iu,
      sharePath
    );
  });

  await Array.fromAsync(Object.values(enquiryPdfs), async (pdfPath) => {
    const pdfRes = await fetch(new URL(pdfPath, origin));
    assert.equal(pdfRes.status, 200, pdfPath);
    assert.match(
      pdfRes.headers.get("content-type") ?? "",
      /^application\/pdf/iu,
      pdfPath
    );
    const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
    assert.equal(
      countPdfPages(pdfBuf),
      pdfPath === enquiryPdfs.quick ? 1 : 4,
      pdfPath
    );
    assert.ok(pdfBuf.includes("/AcroForm"), `${pdfPath} must stay fillable`);
    assert.ok(
      pdfBuf.equals(
        readFileSync(new URL(`../apps/web/public${pdfPath}`, import.meta.url))
      ),
      `Server returned different PDF bytes for ${pdfPath}`
    );
  });

  const enAliasSearch = await fetch(new URL("/search-index.json", origin));
  assert.equal(enAliasSearch.status, 200, "/search-index.json");
  assert.match(enAliasSearch.headers.get("x-robots-tag") ?? "", /noindex/iu);
};

const verifyLegacyRedirectsAndNotFound = async () => {
  await runBatched(redirects, 16, async (rule) => {
    const response = await fetch(new URL(rule.source, origin), {
      redirect: "manual",
    });

    assert.equal(response.status, 308, rule.source);
    const location = response.headers.get("location");
    assert.ok(location !== null && location !== "", rule.source);
    assert.equal(
      new URL(location, origin).href,
      new URL(rule.destination, origin).href,
      rule.source
    );
  });

  const missingPaths = [
    "/trips/missing",
    "/regions/missing",
    "/discover/missing",
    "/preview/about",
    "/pages/missing",
    "/xx/trips",
    "/de/trips/missing",
    "/ar/pages/missing",
    ...(canonical === undefined ? [] : ["/pages/foundation", "/sample"]),
  ];

  await runBatched(missingPaths, 8, async (missingPath) => {
    const response = await fetch(new URL(missingPath, origin), {
      redirect: "manual",
    });

    assert.equal(response.status, 404, missingPath);
  });
};

const verifyNoJsBrowserTier = async () => {
  const browser = await chromium.launch();

  try {
    const context = await browser.newContext({
      baseURL: origin.origin,
      javaScriptEnabled: false,
      userAgent: "Twitterbot/1.0",
    });

    const page = await context.newPage();
    const assets = new Set(["/images/khumbu-mobile.avif"]);

    await page.goto("/trips");

    const renderedTripLinks = await page
      .locator('article a[href^="/trips/"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? "")
      );

    assert.equal(new Set(renderedTripLinks).size, 54);
    assert.deepEqual(new Set(renderedTripLinks), new Set(trips.map(tripPath)));

    /** @type {import("../apps/web/src/i18n/locales.ts").SiteLocale[]} */
    const tier2Locales = ["en", "de", "zh", "ru", "ar"];

    const tier2Templates = [
      "/",
      "/trips",
      "/trips/everest-base-camp",
      "/regions/everest",
      "/plan",
      "/credentials",
      "/policies",
      "/privacy",
      "/pages/about",
      "/pages/travel-guide",
    ];

    await Array.fromAsync(
      tier2Locales.flatMap((locale) =>
        tier2Templates.map((template) => ({
          locale,
          template,
          path: toLocalePath(template, locale),
        }))
      ),
      async ({ template, path }) => {
        const response = await page.goto(path);
        assert.ok(response);
        assert.equal(response.status(), 200, path);

        if (template === "/plan") {
          assert.equal(
            await page.locator('input[name="name"]').isDisabled(),
            true,
            `${path} no-JS form disabled`
          );
          assert.ok(
            await page.locator("address a[href^='mailto:']").isVisible(),
            `${path} no-JS mailto visible`
          );
        }

        const images = await page
          .locator("img")
          .evaluateAll((items) =>
            items.map((img) => img.getAttribute("src") ?? "")
          );

        for (const source of images) {
          if (source === "") {
            continue;
          }

          const url = new URL(source, origin);
          assets.add(url.searchParams.get("url") ?? url.pathname);
        }
      }
    );

    await runBatched([...assets], 16, async (asset) => {
      const response = await fetch(new URL(asset, origin));
      assert.equal(response.status, 200, asset);
      assert.match(response.headers.get("content-type") ?? "", /^image\//iu);
    });

    return assets.size;
  } finally {
    await browser.close();
  }
};

const unprefixedPublicPaths = [
  "/",
  "/trips",
  "/plan",
  "/credentials",
  "/policies",
  "/privacy",
  "/pages/about",
  "/pages/travel-guide",
  ...stories.map((story) => `/discover/${story.slug}`),
  ...regionalNotes.map((note) => regionPath(note.id)),
  ...trips.map(tripPath),
];

const allLocalizedPublicRoutes = siteLocales.flatMap((locale) =>
  unprefixedPublicPaths.map((unprefixedPath) => ({
    locale,
    unprefixedPath,
    path: toLocalePath(unprefixedPath, locale),
  }))
);

const expectedSitemapUrls =
  canonical === undefined
    ? []
    : allLocalizedPublicRoutes.map(({ path }) =>
        toAbsoluteCanonicalUrl(path, canonical)
      );

verifyLegacyRegister();

const sitemapCount = await verifySitemapAndRobots(expectedSitemapUrls);

await verifyEnglishDefaultAndRedirects();

await verifyPublicRoutes(allLocalizedPublicRoutes);

await verifyPerLocaleAuxiliaryEndpoints();

await verifyLegacyRedirectsAndNotFound();

const verifiedImages = await verifyNoJsBrowserTier();

process.stdout.write(
  `Verified ${allLocalizedPublicRoutes.length} localized public routes across ${siteLocales.length} locales, ${sitemapCount} sitemap entries, 2 fillable PDFs, 11 OGs/search indexes, ${verifiedImages} images, and ${redirects.length} redirects.\n`
);
