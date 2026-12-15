import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath, pathToFileURL } from "node:url";

interface RequestOptions {
  body?: string;
  cookie?: string;
  extraHeaders?: Record<string, string>;
  method?: "DELETE" | "GET" | "PATCH" | "POST";
  origin?: string | null;
}

interface DraftResponse {
  doc: { id: number };
}

interface DocsListResponse {
  docs: { id: number; slug?: string }[];
}

const isDraftResponse = (value: unknown): value is DraftResponse => {
  if (typeof value !== "object" || value === null || !("doc" in value)) {
    return false;
  }

  const { doc } = value;

  return (
    typeof doc === "object" &&
    doc !== null &&
    "id" in doc &&
    typeof doc.id === "number"
  );
};

const isDocsListResponse = (value: unknown): value is DocsListResponse =>
  typeof value === "object" &&
  value !== null &&
  "docs" in value &&
  Array.isArray(value.docs);

const isPlainRow = (
  value: unknown
): value is { [key: string]: number | string | null } =>
  typeof value === "object" && value !== null && !Array.isArray(value);

interface RestoreMarker {
  backupPath: string;
  refreshedDeTitle: string;
}

const isRestoreMarker = (value: unknown): value is RestoreMarker =>
  typeof value === "object" &&
  value !== null &&
  "backupPath" in value &&
  typeof value.backupPath === "string" &&
  "refreshedDeTitle" in value &&
  typeof value.refreshedDeTitle === "string";

const readEnvSecret = (webRoot: string): string => {
  const existing = process.env.PAYLOAD_SECRET?.trim();

  if (existing !== undefined && existing.length >= 32) {
    return existing;
  }

  const envPath = path.join(webRoot, ".env.local");

  if (existsSync(envPath)) {
    const raw = readFileSync(envPath, "utf-8");

    for (const line of raw.split(/\r?\n/u)) {
      const match = /^PAYLOAD_SECRET=(?<secret>.+)$/u.exec(line.trim());

      const value = match?.groups?.secret
        ?.replaceAll(/^['"]|['"]$/gu, "")
        .trim();

      if (value !== undefined && value.length >= 32) {
        return value;
      }
    }
  }

  return randomBytes(32).toString("hex");
};

const runIsolatedBootstrap = (): void => {
  const webRoot = path.resolve(import.meta.dirname, "..", "..");
  const payloadBin = path.join(webRoot, "node_modules", "payload", "bin.js");
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "cms-verify-isolated-"));
  const dbPath = path.join(tempDir, "payload.sqlite");

  try {
    const result = spawnSync(
      process.execPath,
      [payloadBin, "run", "src/cms/verify.ts"],
      {
        cwd: webRoot,
        stdio: "inherit",
        env: {
          ...process.env,
          CMS_VERIFY_ISOLATED_WORKER: "1",
          CMS_VERIFY_TEMP_DIR: tempDir,
          PAYLOAD_DATABASE_URL: pathToFileURL(dbPath).href,
          PAYLOAD_SECRET: readEnvSecret(webRoot),
        },
      }
    );

    if (result.error !== undefined) {
      throw result.error;
    }

    if (result.status !== 0) {
      process.exitCode = result.status ?? 1;

      return;
    }

    const markerPath = path.join(tempDir, "restore-check.json");
    const markerRaw = readFileSync(markerPath, "utf-8");
    const marker: unknown = JSON.parse(markerRaw);
    assert.ok(isRestoreMarker(marker));

    verifyBackupRestoreAfterShutdown(
      dbPath,
      marker.backupPath,
      marker.refreshedDeTitle
    );

    process.stdout.write(
      "Verified pre-migration preservation, 11-locale RTL seed, draft/unpublish isolation, anonymous REST hardening, live CMS freshness, and hot backup/restore.\n"
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
};

const sampleLexicalBody = (text: string, direction: "ltr" | "rtl" = "ltr") => ({
  root: {
    children: [
      {
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal" as const,
            style: "",
            text,
            type: "text" as const,
            version: 1,
          },
        ],
        direction,
        format: "" as const,
        indent: 0,
        textFormat: 0,
        textStyle: "",
        type: "paragraph" as const,
        version: 1,
      },
    ],
    direction,
    format: "" as const,
    indent: 0,
    type: "root" as const,
    version: 1,
  },
});

const querySqliteRows = (
  dbPath: string,
  statement: string
): { [key: string]: number | string | null }[] => {
  const db = new DatabaseSync(dbPath, { readOnly: true });

  try {
    const rawRows: unknown[] = db.prepare(statement).all();

    return rawRows.flatMap((row) => {
      if (!isPlainRow(row)) {
        return [];
      }

      return [{ ...row }];
    });
  } finally {
    db.close();
  }
};

const setupPreMigrationSingleLocaleDb = async (
  dbPath: string
): Promise<{
  expectedPages: { [key: string]: number | string | null }[];
  expectedVersions: { [key: string]: number | string | null }[];
}> => {
  const { sql } = await import("@payloadcms/db-sqlite");
  const { createPayloadRequest, getPayload } = await import("payload");
  const configMod = await import("../payload.config");
  const initialMig = await import("./migrations/20261212_084100_initial");

  const illusMig =
    await import("./migrations/20261212_152350_page_illustrations_and_reading");

  const usersMig =
    await import("./migrations/20261213_124350_disable_user_versions");

  const payload = await getPayload({ config: configMod.default });
  const { drizzle } = payload.db;
  const req = await createPayloadRequest({ payload });

  // Apply only the first 3 pre-localization migrations to create an authentic pre-migration DB.
  await initialMig.up({ db: drizzle, payload, req });
  await illusMig.up({ db: drizzle, payload, req });
  await usersMig.up({ db: drizzle, payload, req });

  const aboutBody = JSON.stringify(sampleLexicalBody("Pre-migration about"));
  const guideBody = JSON.stringify(sampleLexicalBody("Pre-migration guide"));

  const fixtureBody = JSON.stringify(
    sampleLexicalBody("Pre-migration fixture")
  );

  await drizzle.run(
    sql`INSERT INTO payload_migrations (name, batch) VALUES
      ('20261212_084100_initial', 1),
      ('20261212_152350_page_illustrations_and_reading', 1),
      ('20261213_124350_disable_user_versions', 2);`
  );

  await drizzle.run(
    sql`INSERT INTO pages (id, title, slug, summary, illustration, illustration_alt, body, related_reading_id, seo_title, seo_description, is_fixture, _status) VALUES
      (1, 'About Frontier Treks', 'about', 'Rooted in Boudha-6.', 'boudha', 'Boudha stupa', ${aboutBody}, NULL, NULL, NULL, 0, 'published'),
      (2, 'Nepal travel guide', 'travel-guide', 'Plain-spoken help.', 'langtang', 'Langtang Valley', ${guideBody}, 1, NULL, NULL, 0, 'published'),
      (3, 'Foundation fixture', 'foundation', 'Local fixture.', NULL, NULL, ${fixtureBody}, NULL, NULL, NULL, 1, 'published');`
  );

  await drizzle.run(sql`UPDATE pages SET related_reading_id = 2 WHERE id = 1;`);

  await drizzle.run(
    sql`INSERT INTO _pages_v (id, parent_id, version_title, version_slug, version_summary, version_illustration, version_illustration_alt, version_body, version_related_reading_id, version_is_fixture, version_created_at, version_updated_at, version__status, latest) VALUES
      (1, 1, 'About Frontier Treks (v1)', 'about', 'Initial summary.', 'boudha', 'Boudha stupa', ${aboutBody}, NULL, 0, '2026-12-13T11:03:09.231Z', '2026-12-13T11:03:09.231Z', 'published', 0),
      (2, 2, 'Nepal travel guide', 'travel-guide', 'Plain-spoken help.', 'langtang', 'Langtang Valley', ${guideBody}, 1, 0, '2026-12-13T11:03:09.263Z', '2026-12-13T11:03:09.263Z', 'published', 1),
      (3, 1, 'About Frontier Treks', 'about', 'Rooted in Boudha-6.', 'boudha', 'Boudha stupa', ${aboutBody}, 2, 0, '2026-12-13T11:03:09.231Z', '2026-12-13T11:03:09.293Z', 'published', 1),
      (4, 3, 'Foundation fixture', 'foundation', 'Local fixture.', NULL, NULL, ${fixtureBody}, NULL, 1, '2026-12-13T11:03:09.323Z', '2026-12-13T11:03:09.323Z', 'published', 1);`
  );

  const expectedPages = querySqliteRows(
    dbPath,
    "SELECT id, slug, title, summary, illustration, illustration_alt, related_reading_id, is_fixture, _status FROM pages ORDER BY id"
  );

  const expectedVersions = querySqliteRows(
    dbPath,
    "SELECT id, parent_id, version_slug, version_title, version_summary, version__status, latest FROM _pages_v ORDER BY id"
  );

  return { expectedPages, expectedVersions };
};

const verifyMigrationPreservation = async (dbPath: string): Promise<void> => {
  const { getPayload } = await import("payload");
  const configMod = await import("../payload.config");

  const { expectedPages, expectedVersions } =
    await setupPreMigrationSingleLocaleDb(dbPath);

  const payload = await getPayload({ config: configMod.default });

  await payload.db.migrate();

  const migratedPages = querySqliteRows(
    dbPath,
    "SELECT p.id, p.slug, p.illustration, p.related_reading_id, p.is_fixture, pl._locale, pl.title, pl.summary, pl.illustration_alt, pl._status FROM pages p JOIN pages_locales pl ON pl._parent_id = p.id ORDER BY p.id"
  );

  const migratedVersions = querySqliteRows(
    dbPath,
    "SELECT v.id, v.parent_id, v.version_slug, v.published_locale, v.latest, vl._locale, vl.version_title, vl.version__status FROM _pages_v v JOIN _pages_v_locales vl ON vl._parent_id = v.id ORDER BY v.id"
  );

  assert.equal(migratedPages.length, expectedPages.length);
  assert.equal(migratedVersions.length, expectedVersions.length);

  for (const [index, expected] of expectedPages.entries()) {
    const actual = migratedPages[index];
    assert.ok(actual !== undefined);
    assert.equal(actual._locale, "en");
    assert.equal(actual.slug, expected.slug);
    assert.equal(actual.title, expected.title);
    assert.equal(actual.summary, expected.summary);
    assert.equal(actual.illustration, expected.illustration);
    assert.equal(actual.illustration_alt, expected.illustration_alt);
    assert.equal(actual.related_reading_id, expected.related_reading_id);
    assert.equal(actual._status, expected._status);
  }

  for (const [index, expected] of expectedVersions.entries()) {
    const actual = migratedVersions[index];
    assert.ok(actual !== undefined);
    assert.equal(actual._locale, "en");
    assert.equal(actual.version_title, expected.version_title);
    assert.equal(actual.version__status, expected.version__status);
    assert.equal(actual.published_locale, "en");
  }

  // Verify down() cleanly restores English single-locale rows and up() re-applies cleanly.
  await payload.db.migrateDown();

  const restoredPages = querySqliteRows(
    dbPath,
    "SELECT id, slug, title, summary, illustration, illustration_alt, related_reading_id, is_fixture, _status FROM pages ORDER BY id"
  );

  const restoredVersions = querySqliteRows(
    dbPath,
    "SELECT id, parent_id, version_slug, version_title, version_summary, version__status, latest FROM _pages_v ORDER BY id"
  );

  assert.deepEqual(restoredPages, expectedPages);
  assert.deepEqual(restoredVersions, expectedVersions);

  await payload.db.migrate();
};

const verifySeedAndRtl = async (): Promise<void> => {
  const { getPayload } = await import("payload");
  const configMod = await import("../payload.config");
  const { siteLocales } = await import("../i18n/locales");

  const { getPagePublishedLocales, getPublicPage, listPublicPagesByLocale } =
    await import("./pages");

  const { seedCms } = await import("./seed");
  const payload = await getPayload({ config: configMod.default });

  await seedCms(payload);

  const aboutLocales = await getPagePublishedLocales("about");
  const guideLocales = await getPagePublishedLocales("travel-guide");

  assert.deepEqual(aboutLocales, [...siteLocales]);
  assert.deepEqual(guideLocales, [...siteLocales]);

  const arAbout = await getPublicPage("about", "ar");
  const arGuide = await getPublicPage("travel-guide", "ar");

  assert.ok(arAbout !== null, "Arabic about page must be published.");
  assert.ok(arGuide !== null, "Arabic travel-guide page must be published.");
  assert.equal(arAbout.body.root.direction, "rtl");
  assert.equal(arGuide.body.root.direction, "rtl");
  assert.ok(arAbout.body.root.children.length > 0);

  for (const child of arAbout.body.root.children) {
    if ("direction" in child) {
      assert.equal(
        child.direction,
        "rtl",
        "Every Arabic Lexical block node must carry direction: rtl."
      );
    }
  }

  const allEntries = await listPublicPagesByLocale();
  const aboutEntries = allEntries.filter((entry) => entry.slug === "about");
  assert.equal(aboutEntries.length, siteLocales.length);

  // Repeat seed must be idempotent and preserve existing copy.
  await seedCms(payload);
  assert.deepEqual(await getPagePublishedLocales("about"), [...siteLocales]);
};

const callRestEndpoint = async (
  apiPath: string,
  options: {
    body?: string;
    cookie?: string;
    headers?: Record<string, string>;
    method?: string;
  } = {}
): Promise<Response> => {
  const { handleEndpoints } = await import("payload");
  const configMod = await import("../payload.config");
  const headers = new Headers(options.headers);

  if (options.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (options.cookie !== undefined) {
    headers.set("Cookie", options.cookie);
  }

  const req = new Request(`http://127.0.0.1:3000${apiPath}`, {
    body: options.body,
    headers,
    method: options.method ?? "GET",
  });

  return await handleEndpoints({
    config: configMod.default,
    request: req,
  });
};

const verifyDraftUnpublishAndRestHardening = async (): Promise<number> => {
  const { getPayload } = await import("payload");
  const configMod = await import("../payload.config");

  const {
    getPagePublishedLocales,
    getPreviewPage,
    getPublicPage,
    getRelatedReading,
    listPublicPagesByLocale,
    listPublishedCmsSlugsForLocale,
  } = await import("./pages");

  const payload = await getPayload({ config: configMod.default });
  const email = `verify-${randomUUID()}@example.test`;
  const password = randomBytes(24).toString("hex");

  const regResponse = await callRestEndpoint("/api/users/first-register", {
    body: JSON.stringify({ email, password }),
    method: "POST",
  });

  assert.ok(
    regResponse.ok,
    `Expected first-register to succeed, got HTTP ${regResponse.status}.`
  );

  const loginResponse = await callRestEndpoint("/api/users/login", {
    body: JSON.stringify({ email, password }),
    method: "POST",
  });

  assert.equal(loginResponse.status, 200);

  const cookie = loginResponse.headers
    .getSetCookie()
    .find((entry) => entry.startsWith("payload-token="))
    ?.split(";", 1)[0];

  assert.ok(cookie !== undefined && cookie !== "");

  const aboutDeInitial = await getPublicPage("about", "de");
  const aboutEnInitial = await getPublicPage("about", "en");
  const guideDe = await getPublicPage("travel-guide", "de");
  const guideEn = await getPublicPage("travel-guide", "en");

  assert.ok(aboutDeInitial !== null);
  assert.ok(aboutEnInitial !== null);
  assert.ok(guideDe !== null);
  assert.ok(guideEn !== null);

  const aboutId = aboutDeInitial.id;
  const draftDeTitle = `Entwurf Über Frontier Treks ${randomUUID()}`;

  // 1. Saving a German draft keeps previously published German live.
  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "de",
    draft: true,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      title: draftDeTitle,
      _status: "draft",
    },
  });

  const liveDeDuringDraft = await getPublicPage("about", "de");
  const localesDuringDraft = await getPagePublishedLocales("about");
  assert.ok(liveDeDuringDraft !== null);
  assert.equal(liveDeDuringDraft.title, aboutDeInitial.title);
  assert.notEqual(liveDeDuringDraft.title, draftDeTitle);
  assert.ok(localesDuringDraft.includes("de"));

  const authHeaders = new Headers({ Cookie: cookie });
  const previewDe = await getPreviewPage("about", authHeaders, "de");
  const anonPreviewDe = await getPreviewPage("about", new Headers(), "de");

  assert.ok(previewDe !== null);
  assert.equal(previewDe.title, draftDeTitle);
  assert.equal(anonPreviewDe, null);
  assert.equal(await getPreviewPage("foundation", authHeaders, "de"), null);
  assert.ok(await getPreviewPage("foundation", authHeaders, "en"));

  // 2. Explicitly unpublishing German removes ONLY German while keeping English published.
  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "de",
    draft: false,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      _status: "draft",
    },
  });

  assert.equal(await getPublicPage("about", "de"), null);
  assert.ok((await getPublicPage("about", "en")) !== null);

  const localesAfterUnpub = await getPagePublishedLocales("about");
  assert.ok(!localesAfterUnpub.includes("de"));
  assert.ok(localesAfterUnpub.includes("en"));

  const entriesAfterUnpub = await listPublicPagesByLocale();
  assert.ok(
    !entriesAfterUnpub.some(
      (entry) => entry.slug === "about" && entry.locale === "de"
    )
  );
  assert.ok(
    entriesAfterUnpub.some(
      (entry) => entry.slug === "about" && entry.locale === "en"
    )
  );

  const deSlugs = await listPublishedCmsSlugsForLocale("de");
  const enSlugs = await listPublishedCmsSlugsForLocale("en");
  assert.equal(deSlugs.has("about"), false);
  assert.equal(deSlugs.has("travel-guide"), true);
  assert.equal(enSlugs.has("about"), true);

  // Related reading in German must return null while about is unpublished in German,
  // while English related reading continues to resolve about.
  assert.equal(await getRelatedReading(guideDe, "de"), null);

  const relatedEn = await getRelatedReading(guideEn, "en");
  assert.ok(relatedEn !== null);
  assert.equal(relatedEn.slug, "about");

  // Verify indexable mode excludes fixture pages across all helper APIs.
  const prevIndexable = process.env.SITE_INDEXABLE;
  const prevSiteUrl = process.env.SITE_URL;

  try {
    process.env.SITE_INDEXABLE = "true";
    process.env.SITE_URL = "https://website.example.test";
    assert.deepEqual(await getPagePublishedLocales("foundation"), []);
    assert.equal(await getPublicPage("foundation", "en"), null);
    const indexableEnSlugs = await listPublishedCmsSlugsForLocale("en");
    assert.equal(indexableEnSlugs.has("foundation"), false);
    assert.equal(indexableEnSlugs.has("about"), true);

    const indexableEntries = await listPublicPagesByLocale();
    assert.ok(!indexableEntries.some((entry) => entry.isFixture));
  } finally {
    if (prevIndexable === undefined) {
      delete process.env.SITE_INDEXABLE;
    } else {
      process.env.SITE_INDEXABLE = prevIndexable;
    }

    if (prevSiteUrl === undefined) {
      delete process.env.SITE_URL;
    } else {
      process.env.SITE_URL = prevSiteUrl;
    }
  }

  // 3. Anonymous REST API hardening: block every locale/fallback/flatten/method-override bypass.
  const blockedVectors: {
    apiPath: string;
    body?: string;
    headers?: Record<string, string>;
    label: string;
    method?: string;
  }[] = [
    { apiPath: "/api/pages?locale=all", label: "GET locale=all" },
    { apiPath: "/api/pages?locale=*", label: "GET locale=*" },
    {
      apiPath: "/api/pages?locale=de&flattenLocales=false",
      label: "GET flattenLocales=false",
    },
    {
      apiPath: "/api/pages?locale=de&fallback-locale=en",
      label: "GET fallback-locale=en",
    },
    {
      apiPath: "/api/pages?locale=de&fallbackLocale=en",
      label: "GET fallbackLocale=en",
    },
    {
      apiPath: "/api/pages",
      body: JSON.stringify({ locale: "all" }),
      headers: { "X-HTTP-Method-Override": "GET" },
      label: "POST override GET locale=all",
      method: "POST",
    },
    {
      apiPath: "/api/pages",
      body: JSON.stringify({ locale: "de", flattenLocales: false }),
      headers: { "X-HTTP-Method-Override": "GET" },
      label: "POST override GET flattenLocales=false",
      method: "POST",
    },
    {
      apiPath: "/api/pages",
      body: JSON.stringify({ locale: "de", "fallback-locale": "en" }),
      headers: { "X-HTTP-Method-Override": "GET" },
      label: "POST override GET fallback-locale=en",
      method: "POST",
    },
    {
      apiPath: `/api/pages/${aboutId}`,
      body: JSON.stringify({ draft: true }),
      headers: { "X-HTTP-Method-Override": "GET" },
      label: "POST override GET draft=true",
      method: "POST",
    },
  ];

  const responses = await Promise.all(
    blockedVectors.map(async (vector) => {
      const response = await callRestEndpoint(vector.apiPath, {
        body: vector.body,
        headers: vector.headers,
        method: vector.method,
      });

      const text = await response.text();

      return { label: vector.label, status: response.status, text };
    })
  );

  for (const item of responses) {
    assert.equal(
      item.status,
      403,
      `Expected HTTP 403 for anonymous ${item.label}, got ${item.status}.`
    );
    assert.ok(
      !item.text.includes(draftDeTitle),
      `Anonymous ${item.label} leaked unpublished German draft title.`
    );
  }

  // Legitimate anonymous German query returns 200 with 0 docs for unpublished about.
  const anonDeAbout = await callRestEndpoint(
    "/api/pages?locale=de&where[slug][equals]=about"
  );

  assert.equal(anonDeAbout.status, 200);
  const anonDeJson: unknown = await anonDeAbout.json();
  assert.ok(isDocsListResponse(anonDeJson));
  assert.equal(anonDeJson.docs.length, 0);

  return aboutId;
};

const verifyLiveCmsFreshness = async (
  aboutId: number
): Promise<{ refreshedDeTitle: string }> => {
  const { getPayload } = await import("payload");
  const configMod = await import("../payload.config");
  const { getPublicPage, isCmsTranslationStale } = await import("./pages");
  const payload = await getPayload({ config: configMod.default });
  const initialDeTitle = "Über Frontier Treks (Synchronisiert)";

  // Re-publish German so it starts fresh relative to current English.
  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "de",
    draft: false,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      title: initialDeTitle,
      _status: "published",
    },
  });

  const enBefore = await getPublicPage("about", "en");
  const deBefore = await getPublicPage("about", "de");

  assert.ok(enBefore !== null && deBefore !== null);
  assert.match(enBefore.englishSourceHash ?? "", /^[a-f0-9]{64}$/u);
  assert.equal(isCmsTranslationStale(enBefore), false);
  assert.equal(isCmsTranslationStale(deBefore), false);

  // Saving an unpublished English draft must NOT mutate the live published englishSourceHash
  // or poison a subsequent non-English publish.
  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "en",
    draft: true,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      summary: `${enBefore.summary} Unpublished draft edit.`,
      _status: "draft",
    },
  });

  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "de",
    draft: false,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      title: `${initialDeTitle} 2`,
      _status: "published",
    },
  });

  const enAfterDraft = await getPublicPage("about", "en");
  const deAfterDraft = await getPublicPage("about", "de");

  assert.ok(enAfterDraft !== null && deAfterDraft !== null);
  assert.equal(
    enAfterDraft.englishSourceHash,
    enBefore.englishSourceHash,
    "An unpublished English draft must not overwrite the live published englishSourceHash."
  );
  assert.equal(isCmsTranslationStale(enAfterDraft), false);
  assert.equal(isCmsTranslationStale(deAfterDraft), false);

  // Publishing all languages from a translated tab can publish a pending
  // English draft without an English edit in the current request.
  const pendingSummary = `${enBefore.summary} Bulk publication.`;

  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "en",
    draft: true,
    overrideAccess: true,
    publishAllLocales: false,
    data: { summary: pendingSummary, _status: "draft" },
  });
  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "de",
    draft: false,
    overrideAccess: true,
    publishAllLocales: true,
    data: { title: deAfterDraft.title, _status: "published" },
  });

  const bulkEn = await getPublicPage("about", "en");
  const bulkDe = await getPublicPage("about", "de");

  assert.ok(bulkEn !== null && bulkDe !== null);
  assert.equal(bulkEn.summary, pendingSummary);
  assert.notEqual(bulkEn.englishSourceHash, enBefore.englishSourceHash);
  assert.equal(isCmsTranslationStale(bulkEn), false);
  assert.equal(isCmsTranslationStale(bulkDe), true);

  // Update English about -> englishSourceHash changes -> German immediately becomes stale.
  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "en",
    draft: false,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      summary: `${enBefore.summary} Updated in Kathmandu.`,
      _status: "published",
    },
  });

  const enAfter = await getPublicPage("about", "en");
  const deStale = await getPublicPage("about", "de");

  assert.ok(enAfter !== null && deStale !== null);
  assert.notEqual(enAfter.englishSourceHash, enBefore.englishSourceHash);
  assert.equal(isCmsTranslationStale(enAfter), false);
  assert.equal(
    isCmsTranslationStale(deStale),
    true,
    "Updating English must mark German translation stale."
  );

  // Refresh German translation -> syncedEnglishHash updates -> no longer stale.
  const refreshedDeTitle = "Über Frontier Treks (Aktualisiert)";

  await payload.update({
    collection: "pages",
    id: aboutId,
    locale: "de",
    draft: false,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      title: refreshedDeTitle,
      _status: "published",
    },
  });

  const deRefreshed = await getPublicPage("about", "de");
  assert.ok(deRefreshed !== null);
  assert.equal(isCmsTranslationStale(deRefreshed), false);

  return { refreshedDeTitle };
};

const createHotBackup = (dbPath: string, tempDir: string): string => {
  const repoRoot = path.resolve(import.meta.dirname, "..", "..", "..", "..");
  const backupScript = path.join(repoRoot, "scripts", "cms-backup.ts");
  const backupPath = path.join(tempDir, "backups", "multilingual.sqlite");

  execFileSync(
    process.execPath,
    [backupScript, "backup", "--source", dbPath, "--out", backupPath],
    { cwd: repoRoot, stdio: "pipe" }
  );

  assert.ok(existsSync(backupPath));
  assert.ok(existsSync(`${backupPath}.sha256`));

  return backupPath;
};

const verifyBackupRestoreAfterShutdown = (
  dbPath: string,
  backupPath: string,
  refreshedDeTitle: string
): void => {
  const repoRoot = path.resolve(import.meta.dirname, "..", "..", "..", "..");
  const backupScript = path.join(repoRoot, "scripts", "cms-backup.ts");

  // Perform a destructive change removing all non-English rows.
  const destructiveDb = new DatabaseSync(dbPath);

  try {
    destructiveDb.exec("DELETE FROM pages_locales WHERE _locale != 'en';");
  } finally {
    destructiveDb.close();
  }

  const afterWipe = querySqliteRows(
    dbPath,
    "SELECT _locale FROM pages_locales WHERE _parent_id = 1"
  );

  assert.equal(afterWipe.length, 1);

  // Restore verified backup and assert ALL 11 locales + post-migration German edit return.
  execFileSync(
    process.execPath,
    [backupScript, "restore", "--in", backupPath, "--target", dbPath],
    { cwd: repoRoot, stdio: "pipe" }
  );

  const restoredAboutLocales = querySqliteRows(
    dbPath,
    "SELECT _locale, title, _status FROM pages_locales WHERE _parent_id = 1 ORDER BY _locale"
  );

  assert.equal(restoredAboutLocales.length, 11);

  const restoredDe = restoredAboutLocales.find((row) => row._locale === "de");
  const restoredAr = restoredAboutLocales.find((row) => row._locale === "ar");

  assert.ok(restoredDe !== undefined);
  assert.equal(restoredDe.title, refreshedDeTitle);
  assert.equal(restoredDe._status, "published");
  assert.ok(restoredAr !== undefined && restoredAr._status === "published");
};

const runIsolatedWorker = async (): Promise<void> => {
  const dbUrl = process.env.PAYLOAD_DATABASE_URL;
  const tempDir = process.env.CMS_VERIFY_TEMP_DIR;

  assert.ok(
    dbUrl !== undefined && tempDir !== undefined,
    "Isolated worker requires PAYLOAD_DATABASE_URL and CMS_VERIFY_TEMP_DIR."
  );

  const dbPath = fileURLToPath(dbUrl);
  const { getPayload } = await import("payload");
  const configMod = await import("../payload.config");

  try {
    await verifyMigrationPreservation(dbPath);
    await verifySeedAndRtl();
    const aboutId = await verifyDraftUnpublishAndRestHardening();
    const { refreshedDeTitle } = await verifyLiveCmsFreshness(aboutId);

    // Run hot VACUUM INTO backup while Payload's connection is live.
    const backupPath = createHotBackup(dbPath, tempDir);

    writeFileSync(
      path.join(tempDir, "restore-check.json"),
      JSON.stringify({ backupPath, refreshedDeTitle }),
      "utf-8"
    );
  } finally {
    const payload = await getPayload({ config: configMod.default });
    await payload.destroy();
  }
};

const assertImage = (html: string, key: string, alt: string) => {
  const images = html.match(/<img\b[^>]*>/gu) ?? [];
  assert.ok(
    images.some(
      (tag) =>
        tag.includes(`alt="${alt}"`) &&
        tag.replaceAll("%2F", "/").includes(`/images/${key}.webp`)
    ),
    `Expected the ${key} illustration with its saved alt text.`
  );
};

const verifyAnonymousRestHardeningHttp = async (
  requestFn: (routePath: string, options?: RequestOptions) => Promise<Response>,
  apiPath: string
): Promise<void> => {
  const hardenedProbes = await Promise.all([
    requestFn(`${apiPath}?draft=true`),
    requestFn("/api/pages?locale=all"),
    requestFn("/api/pages?locale=*"),
    requestFn("/api/pages?locale=de&flattenLocales=false"),
    requestFn("/api/pages?locale=de&fallback-locale=en"),
    requestFn(apiPath, {
      body: JSON.stringify({ draft: true }),
      extraHeaders: { "X-HTTP-Method-Override": "GET" },
      method: "POST",
    }),
    requestFn("/api/pages", {
      body: JSON.stringify({ locale: "all" }),
      extraHeaders: { "X-HTTP-Method-Override": "GET" },
      method: "POST",
    }),
    requestFn("/api/pages?locale="),
    requestFn("/api/pages?locale=en&where[title.de][contains]=Secret"),
    requestFn("/api/pages?locale=en&where[title__de][contains]=Secret"),
    requestFn(
      `/api/pages?locale=en&where=${encodeURIComponent(JSON.stringify({ "_status.de": { equals: "draft" } }))}`
    ),
    requestFn(
      "/api/pages?locale=en&where[relatedReading.title.de][contains]=Secret"
    ),
    requestFn("/api/pages?locale=en&sort=title.de"),
    requestFn("/api/pages/count?locale=en&where[title.de][contains]=Secret"),
  ]);

  for (const probe of hardenedProbes) {
    assert.equal(probe.status, 403);
  }
};

const verifyUnsafeLinkRejection = async (
  requestFn: (routePath: string, options?: RequestOptions) => Promise<Response>,
  cookie: string
): Promise<void> => {
  const unsafeLinkBody = {
    root: {
      type: "root",
      direction: "ltr",
      format: "",
      indent: 0,
      version: 1,
      children: [
        {
          type: "paragraph",
          direction: "ltr",
          format: "",
          indent: 0,
          textFormat: 0,
          textStyle: "",
          version: 1,
          children: [
            {
              type: "link",
              direction: "ltr",
              format: "",
              indent: 0,
              version: 3,
              fields: {
                linkType: "custom",
                newTab: false,
                url: ["javascript", "alert(1)"].join(":"),
              },
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: "Unsafe link",
                  type: "text",
                  version: 1,
                },
              ],
            },
          ],
        },
      ],
    },
  };

  const unsafeLinkPage = await requestFn("/api/pages", {
    cookie,
    body: JSON.stringify({
      _status: "published",
      body: unsafeLinkBody,
      isFixture: true,
      slug: `unsafe-link-${randomUUID()}`,
      summary: "Unsafe link rejection probe",
      title: "Unsafe link rejection probe",
    }),
    method: "POST",
  });

  assert.equal(
    unsafeLinkPage.status,
    400,
    "The editor must reject unsafe executable link schemes."
  );
};

const verifyIndexableDeploymentHttp = async ({
  apiPath,
  canonicalOrigin,
  cookie,
  publicPath,
  publishedHTML,
  publishedPage,
  publishedTitle,
  requestFn,
}: {
  apiPath: string;
  canonicalOrigin: string;
  cookie: string;
  publicPath: string;
  publishedHTML: string;
  publishedPage: Response;
  publishedTitle: string;
  requestFn: (routePath: string, options?: RequestOptions) => Promise<Response>;
}): Promise<void> => {
  const canonical = new URL(publicPath, canonicalOrigin).href;
  assert.equal(publishedPage.headers.get("X-Robots-Tag"), null);
  assert.match(
    publishedPage.headers.get("Strict-Transport-Security") ?? "",
    /max-age=\d+/iu,
    "Indexable HTTPS deployment must send Strict-Transport-Security."
  );
  assert.ok(publishedHTML.includes(`rel="canonical" href="${canonical}"`));

  const fixturePage = await requestFn("/pages/foundation");
  assert.equal(
    fixturePage.status,
    404,
    "Indexable deployment must hide the foundation fixture page."
  );

  const csrfBlocked = await requestFn(apiPath, {
    cookie,
    origin: "https://evil.example",
    body: JSON.stringify({ _status: "published", title: "CSRF probe" }),
    method: "PATCH",
  });

  assert.equal(
    csrfBlocked.status,
    403,
    "Cross-origin authenticated write must be rejected with HTTP 403."
  );

  const jsonLd =
    /<script type="application\/ld\+json">(?<schema>[^<]+)<\/script>/u.exec(
      publishedHTML
    )?.groups?.schema;

  assert.ok(jsonLd !== undefined);
  assert.deepEqual(JSON.parse(jsonLd), {
    "@context": "https://schema.org",
    "@type": "WebPage",
    inLanguage: "en",
    url: canonical,
    name: publishedTitle,
    description: "Local workflow proof",
  });
};

const runHttpVerification = async (): Promise<void> => {
  const {
    CMS_VERIFY_BOOTSTRAP,
    CMS_VERIFY_CANONICAL_ORIGIN,
    CMS_VERIFY_ORIGIN,
    CMS_VERIFY_EMAIL,
    CMS_VERIFY_PASSWORD,
  } = process.env;

  const appURL = new URL(CMS_VERIFY_ORIGIN ?? "http://127.0.0.1:3000");

  assert.ok(
    appURL.protocol === "http:" &&
      ["127.0.0.1", "localhost", "[::1]"].includes(appURL.hostname),
    "Use a loopback HTTP origin for CMS_VERIFY_ORIGIN."
  );

  const request = async (
    routePath: string,
    { body, cookie, extraHeaders, method = "GET", origin }: RequestOptions = {}
  ) => {
    const headers = new Headers();

    if (cookie !== undefined) {
      headers.set("Cookie", cookie);

      const requestOrigin =
        origin === undefined ? CMS_VERIFY_CANONICAL_ORIGIN : origin;

      if (requestOrigin !== undefined && requestOrigin !== null) {
        headers.set("Origin", requestOrigin);
      }
    }

    if (body !== undefined) {
      headers.set("Content-Type", "application/json");
    }

    if (extraHeaders !== undefined) {
      for (const [key, value] of Object.entries(extraHeaders)) {
        headers.set(key, value);
      }
    }

    return await fetch(new URL(routePath, appURL), {
      body,
      headers,
      method,
      redirect: "manual",
    });
  };

  const requestOK = async (routePath: string, options?: RequestOptions) => {
    const response = await request(routePath, options);

    assert.ok(
      response.ok,
      `${new URL(response.url).pathname} returned HTTP ${response.status}`
    );

    return response;
  };

  const bootstrap = CMS_VERIFY_BOOTSTRAP === "1";

  const email = bootstrap
    ? `review-${randomUUID()}@example.test`
    : CMS_VERIFY_EMAIL;

  const password = bootstrap
    ? randomBytes(24).toString("hex")
    : CMS_VERIFY_PASSWORD;

  assert.ok(
    email !== undefined && password !== undefined,
    "Set the credentials of a local editor."
  );

  if (bootstrap) {
    await requestOK("/api/users/first-register", {
      body: JSON.stringify({ email, password }),
      method: "POST",
    });
  }

  const login = await requestOK("/api/users/login", {
    body: JSON.stringify({ email, password }),
    method: "POST",
  });

  const setCookieHeader = login.headers
    .getSetCookie()
    .find((value) => value.startsWith("payload-token="));

  const cookie = setCookieHeader?.split(";", 1)[0];

  assert.ok(
    cookie !== undefined && cookie !== "",
    "Payload login did not issue a session cookie."
  );

  if (CMS_VERIFY_CANONICAL_ORIGIN !== undefined) {
    assert.match(
      setCookieHeader ?? "",
      /;\s*Secure\b/iu,
      "HTTPS deployment must issue Secure Payload auth cookies."
    );
    assert.match(
      setCookieHeader ?? "",
      /;\s*SameSite=Lax\b/iu,
      "Payload auth cookie must include SameSite=Lax."
    );
  }

  const slug = `editorial-proof-${randomUUID()}`;
  const draftTitle = `First draft ${slug}`;
  const publishedTitle = `Published revision ${slug}`;
  const laterDraftTitle = `New draft ${slug}`;
  const publicPath = `/pages/${slug}`;
  const previewPath = `/preview/${slug}`;
  const relatedSlug = `reading-${randomUUID()}`;
  const relatedTitle = `Published reading ${relatedSlug}`;
  const privateTitle = `Unpublished reading ${randomUUID()}`;
  const relatedHref = `href="/pages/${relatedSlug}"`;
  const illustrationAlt = `Boudha stupa ${slug}`;
  const revisedAlt = `Langtang Valley ${slug}`;
  const body = sampleLexicalBody("Local workflow proof");

  const invalidPage = await request("/api/pages", {
    cookie,
    body: JSON.stringify({
      _status: "published",
      body,
      isFixture: true,
      slug: "Invalid Slug",
      summary: "Local workflow proof",
      title: draftTitle,
    }),
    method: "POST",
  });

  assert.equal(
    invalidPage.status,
    400,
    "The editor must reject invalid slugs."
  );

  await verifyUnsafeLinkRejection(request, cookie);

  const createDraft = async (
    pageSlug: string,
    title: string,
    isFixture: boolean
  ) => {
    const response = await requestOK("/api/pages?draft=true", {
      cookie,
      body: JSON.stringify({
        _status: "draft",
        body,
        isFixture,
        slug: pageSlug,
        summary: "Local workflow proof",
        title,
      }),
      method: "POST",
    });

    const created: unknown = await response.json();
    assert.ok(
      isDraftResponse(created),
      "Payload did not return an ID for the draft."
    );

    return created.doc.id;
  };

  const id = await createDraft(
    slug,
    draftTitle,
    CMS_VERIFY_CANONICAL_ORIGIN === undefined
  );

  const apiPath = `/api/pages/${id}`;
  let relatedPath: string | undefined;

  const rejectMedia = async (invalid: {
    illustration: string;
    illustrationAlt?: string;
  }) => {
    const rejected = await request(apiPath, {
      cookie,
      body: JSON.stringify({ _status: "published", ...invalid }),
      method: "PATCH",
    });

    assert.equal(
      rejected.status,
      400,
      "Invalid artwork should block publication."
    );
    assert.match(await rejected.text(), /illustration/iu);
  };

  try {
    const relatedID = await createDraft(relatedSlug, privateTitle, false);
    relatedPath = `/api/pages/${relatedID}`;
    const media = { illustration: "boudha", illustrationAlt };

    await rejectMedia({
      ...media,
      illustration: "https://example.test/unknown.webp",
    });
    await rejectMedia({ ...media, illustrationAlt: "   " });
    await rejectMedia({ illustration: "boudha" });

    await requestOK(`${apiPath}?draft=true`, {
      cookie,
      body: JSON.stringify({
        _status: "draft",
        ...media,
        relatedReading: relatedID,
      }),
      method: "PATCH",
    });

    const draftPublicPage = await request(publicPath);
    const anonymousPreview = await request(previewPath);
    assert.equal(draftPublicPage.status, 404);
    assert.equal(anonymousPreview.status, 404);

    const draftPreview = await requestOK(previewPath, { cookie });
    const draftHTML = await draftPreview.text();
    assert.match(draftPreview.headers.get("X-Robots-Tag") ?? "", /noindex/u);
    assert.ok(draftHTML.includes(draftTitle));
    assertImage(draftHTML, "boudha", illustrationAlt);
    assert.ok(
      !draftHTML.includes(privateTitle) && !draftHTML.includes(relatedHref)
    );

    const adminPage = await requestOK(`/admin/collections/pages/${id}`, {
      cookie,
    });

    const adminHTML = await adminPage.text();
    assert.equal(adminPage.headers.get("X-Content-Type-Options"), "nosniff");
    assert.equal(adminPage.headers.get("X-Frame-Options"), "DENY");
    assert.ok(adminHTML.includes(`href="${previewPath}"`));

    await requestOK(relatedPath, {
      cookie,
      body: JSON.stringify({ _status: "published", title: relatedTitle }),
      method: "PATCH",
    });
    await requestOK(apiPath, {
      cookie,
      body: JSON.stringify({
        _status: "published",
        title: publishedTitle,
        ...media,
        relatedReading: relatedID,
      }),
      method: "PATCH",
    });

    const publishedPage = await requestOK(publicPath);
    const publishedHTML = await publishedPage.text();
    assert.ok(publishedHTML.includes(publishedTitle));
    assertImage(publishedHTML, "boudha", illustrationAlt);
    assert.ok(
      publishedHTML.includes(relatedHref) &&
        publishedHTML.includes(relatedTitle)
    );

    // Unpublished German locale returns 404 publicly.
    const unpublishedDe = await request(`/de${publicPath}`);
    assert.equal(unpublishedDe.status, 404);

    if (CMS_VERIFY_CANONICAL_ORIGIN !== undefined) {
      await verifyIndexableDeploymentHttp({
        apiPath,
        canonicalOrigin: CMS_VERIFY_CANONICAL_ORIGIN,
        cookie,
        publicPath,
        publishedHTML,
        publishedPage,
        publishedTitle,
        requestFn: request,
      });
    }

    await requestOK(`${apiPath}?draft=true`, {
      cookie,
      body: JSON.stringify({
        _status: "draft",
        title: laterDraftTitle,
        illustration: "langtang",
        illustrationAlt: revisedAlt,
      }),
      method: "PATCH",
    });

    const publicAfterDraft = await requestOK(publicPath, { cookie });
    const previewAfterDraft = await requestOK(previewPath, { cookie });
    const publicHTML = await publicAfterDraft.text();
    const previewHTML = await previewAfterDraft.text();
    assert.ok(
      publicHTML.includes(publishedTitle) &&
        !publicHTML.includes(laterDraftTitle)
    );
    assert.ok(previewHTML.includes(laterDraftTitle));

    await verifyAnonymousRestHardeningHttp(request, apiPath);
  } finally {
    try {
      await requestOK(apiPath, { cookie, method: "DELETE" });
    } finally {
      if (relatedPath !== undefined) {
        await requestOK(relatedPath, { cookie, method: "DELETE" });
      }
    }
  }

  process.stdout.write(
    "Verified HTTP draft creation, editor-only preview, localized publishing, and REST access hardening.\n"
  );
};

const isHttpMode =
  process.env.CMS_VERIFY_MODE !== "isolated" &&
  process.env.CMS_VERIFY_ISOLATED_WORKER !== "1" &&
  (process.env.CMS_VERIFY_ORIGIN !== undefined ||
    process.env.CMS_VERIFY_BOOTSTRAP === "1" ||
    process.env.CMS_VERIFY_EMAIL !== undefined);

if (process.env.CMS_VERIFY_ISOLATED_WORKER === "1") {
  await runIsolatedWorker();
} else if (isHttpMode) {
  await runHttpVerification();
} else {
  runIsolatedBootstrap();
}
