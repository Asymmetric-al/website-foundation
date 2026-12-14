import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";

import {
  computeCmsEnglishHash,
  getPagePreviewPath,
  isAnonymousReadBlocked,
  isCmsTranslationStale,
} from "../apps/web/src/cms/page-slug.ts";
import {
  backupDatabase,
  restoreDatabase,
  verifyBackupChecksum,
} from "../scripts/cms-backup.ts";

await test("getPagePreviewPath builds unprefixed English and prefixed non-English preview URLs", () => {
  assert.equal(getPagePreviewPath("about"), "/preview/about");
  assert.equal(getPagePreviewPath("about", "en"), "/preview/about");
  assert.equal(getPagePreviewPath("about", "de"), "/de/preview/about");
  assert.equal(
    getPagePreviewPath("travel-guide", "ar"),
    "/ar/preview/travel-guide"
  );
  assert.equal(getPagePreviewPath("about", "zh"), "/zh/preview/about");
  assert.equal(getPagePreviewPath("about", "invalid-locale"), "/preview/about");
  assert.equal(getPagePreviewPath("Invalid Slug", "de"), null);
  assert.equal(getPagePreviewPath(null, "de"), null);
});

await test("computeCmsEnglishHash produces deterministic SHA-256 fingerprints sensitive to every translatable field", async () => {
  const baseBody = {
    root: {
      type: "root",
      direction: "ltr" as const,
      children: [{ type: "paragraph", text: "Boudha, Kathmandu" }],
    },
  };

  const reorderedBody = {
    root: {
      children: [{ text: "Boudha, Kathmandu", type: "paragraph" }],
      direction: "ltr" as const,
      type: "root",
    },
  };

  const baseHash = await computeCmsEnglishHash({
    title: "About Frontier Treks",
    summary: "Kathmandu trekking team.",
    illustrationAlt: "Boudha stupa",
    body: baseBody,
    seoTitle: null,
    seoDescription: undefined,
  });

  const reorderedHash = await computeCmsEnglishHash({
    title: "About Frontier Treks",
    summary: "Kathmandu trekking team.",
    illustrationAlt: "Boudha stupa",
    body: reorderedBody,
    seoTitle: "",
    seoDescription: "",
  });

  assert.match(baseHash, /^[a-f0-9]{64}$/u);
  assert.equal(baseHash, reorderedHash);

  const changedTitle = await computeCmsEnglishHash({
    title: "About Frontier Treks (Updated)",
    summary: "Kathmandu trekking team.",
    illustrationAlt: "Boudha stupa",
    body: baseBody,
  });

  const changedSeo = await computeCmsEnglishHash({
    title: "About Frontier Treks",
    summary: "Kathmandu trekking team.",
    illustrationAlt: "Boudha stupa",
    body: baseBody,
    seoTitle: "Custom SEO title",
  });

  const changedBody = await computeCmsEnglishHash({
    title: "About Frontier Treks",
    summary: "Kathmandu trekking team.",
    illustrationAlt: "Boudha stupa",
    body: {
      root: {
        type: "root",
        direction: "ltr" as const,
        children: [{ type: "paragraph", text: "Updated copy" }],
      },
    },
  });

  assert.notEqual(changedTitle, baseHash);
  assert.notEqual(changedSeo, baseHash);
  assert.notEqual(changedBody, baseHash);
});

await test("isCmsTranslationStale detects stale, missing-sync, fresh, and unhashed CMS pages", () => {
  assert.equal(
    isCmsTranslationStale({
      englishSourceHash: "abc123",
      syncedEnglishHash: "abc123",
    }),
    false
  );
  assert.equal(
    isCmsTranslationStale({
      englishSourceHash: "def456",
      syncedEnglishHash: "abc123",
    }),
    true
  );
  assert.equal(
    isCmsTranslationStale({
      englishSourceHash: "def456",
      syncedEnglishHash: "",
    }),
    true
  );
  assert.equal(
    isCmsTranslationStale({
      englishSourceHash: "def456",
      syncedEnglishHash: null,
    }),
    true
  );
  assert.equal(
    isCmsTranslationStale({
      englishSourceHash: "def456",
      syncedEnglishHash: undefined,
    }),
    true
  );
  assert.equal(
    isCmsTranslationStale({
      englishSourceHash: null,
      syncedEnglishHash: null,
    }),
    false
  );
  assert.equal(
    isCmsTranslationStale({
      englishSourceHash: "",
      syncedEnglishHash: "",
    }),
    false
  );
});

await test("isAnonymousReadBlocked blocks draft, locale=all/*, flattenLocales=false, and fallback-locale overrides while allowing safe locale reads", () => {
  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      fallbackLocale: false,
      query: { locale: "en", flattenLocales: "true" },
      searchParams: new URLSearchParams("locale=en&fallback-locale=false"),
    }),
    false
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      fallbackLocale: false,
      searchParams: new URLSearchParams("locale=de&fallback-locale=none"),
    }),
    false
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "all",
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "*",
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      searchParams: new URLSearchParams("locale=all"),
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      query: { locale: "*" },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      data: { locale: "all" },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      searchParams: new URLSearchParams("flattenLocales=false"),
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      query: { flattenLocales: "0" },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      data: { flattenLocales: false },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      fallbackLocale: "en",
    }),
    true
  );

  // Explicit empty ?locale= and cross-locale where/sort oracles must be rejected.
  assert.equal(
    isAnonymousReadBlocked({
      locale: "",
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      searchParams: new URLSearchParams("locale="),
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      searchParams: new URLSearchParams(
        "locale=en&where[title.de][contains]=Secret"
      ),
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      query: { where: { title__de: { contains: "Secret" } } },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      query: {
        where: JSON.stringify({ "_status.de": { equals: "draft" } }),
      },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      query: {
        where: {
          and: [{ "relatedReading.title.de": { contains: "Secret" } }],
        },
      },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      query: { sort: "-title.de" },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "en",
      query: {
        where: { slug: { equals: "about" } },
        sort: "-updatedAt",
      },
    }),
    false
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      searchParams: new URLSearchParams("fallback-locale=en"),
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      query: { fallbackLocale: "en" },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      data: { "fallback-locale": "en" },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      data: { draft: true },
    }),
    true
  );

  assert.equal(
    isAnonymousReadBlocked({
      locale: "de",
      searchParams: new URLSearchParams("draft=1"),
    }),
    true
  );
});

await test("cms-backup performs verified VACUUM INTO hot backup, rejects tampered checksums, and restores multilingual rows", () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "cms-backup-unit-"));

  try {
    const dbPath = path.join(tempDir, "payload.sqlite");
    const backupPath = path.join(tempDir, "backups", "snapshot.sqlite");

    const db = new DatabaseSync(dbPath);

    try {
      db.exec(`
        CREATE TABLE pages_locales (
          id INTEGER PRIMARY KEY,
          _locale TEXT NOT NULL,
          title TEXT NOT NULL
        );
        INSERT INTO pages_locales (id, _locale, title) VALUES
          (1, 'en', 'About Frontier Treks'),
          (2, 'de', 'Über Frontier Treks'),
          (3, 'ar', 'عن فرونتير تريكس');
      `);
    } finally {
      db.close();
    }

    const backupResult = backupDatabase({
      sourcePath: dbPath,
      outPath: backupPath,
    });

    assert.match(backupResult.sha256, /^[a-f0-9]{64}$/u);
    assert.ok(backupResult.bytes > 0);
    assert.equal(verifyBackupChecksum(backupPath).sha256, backupResult.sha256);

    const destructiveDb = new DatabaseSync(dbPath);

    try {
      destructiveDb.exec("DELETE FROM pages_locales WHERE _locale != 'en';");
    } finally {
      destructiveDb.close();
    }

    // Tamper with checksum and verify restore refuses to touch the target DB.
    writeFileSync(
      backupResult.checksumPath,
      `${"0".repeat(64)}  snapshot.sqlite\n`,
      "utf-8"
    );

    assert.throws(() => {
      restoreDatabase({ backupPath, targetPath: dbPath });
    }, /checksum/iu);

    // Fix checksum and verify full multilingual restore succeeds.
    writeFileSync(
      backupResult.checksumPath,
      `${backupResult.sha256}  snapshot.sqlite\n`,
      "utf-8"
    );

    const restored = restoreDatabase({ backupPath, targetPath: dbPath });
    assert.equal(restored.sha256, backupResult.sha256);

    const verifyDb = new DatabaseSync(dbPath, { readOnly: true });

    try {
      const rows = verifyDb
        .prepare("SELECT _locale, title FROM pages_locales ORDER BY id")
        .all()
        .map((row) => ({ ...row }));

      assert.deepEqual(rows, [
        { _locale: "en", title: "About Frontier Treks" },
        { _locale: "de", title: "Über Frontier Treks" },
        { _locale: "ar", title: "عن فرونتير تريكس" },
      ]);
    } finally {
      verifyDb.close();
    }
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

await test("cms-backup CLI supports the documented create subcommand and --help, and public CMS reads enforce overrideAccess: false", () => {
  const repoRoot = path.resolve(import.meta.dirname, "..");

  const pagesSource = readFileSync(
    path.resolve(repoRoot, "apps/web/src/cms/pages.ts"),
    "utf-8"
  );

  assert.doesNotMatch(
    pagesSource,
    /overrideAccess\s*:\s*true/u,
    "apps/web/src/cms/pages.ts must enforce access control on all public reads"
  );
  assert.doesNotMatch(
    pagesSource,
    /locale\s*:\s*["']all["']/u,
    "apps/web/src/cms/pages.ts must enumerate locales through per-locale access-enforced queries"
  );

  const scriptPath = path.resolve(repoRoot, "scripts/cms-backup.ts");

  const helpOut = execFileSync(process.execPath, [scriptPath, "--help"], {
    encoding: "utf-8",
  });

  assert.match(helpOut, /create\|backup/u);

  const tempDir = mkdtempSync(path.join(os.tmpdir(), "cms-backup-cli-"));

  try {
    const dbPath = path.join(tempDir, "payload.sqlite");
    const backupPath = path.join(tempDir, "backups", "cli-snapshot.sqlite");
    const db = new DatabaseSync(dbPath);

    try {
      db.exec(
        "CREATE TABLE items (id INTEGER PRIMARY KEY); INSERT INTO items VALUES (1);"
      );
    } finally {
      db.close();
    }

    const createOut = execFileSync(
      process.execPath,
      [scriptPath, "create", "--source", dbPath, "--out", backupPath],
      { encoding: "utf-8" }
    );

    assert.match(createOut, /Backup created:/u);
    assert.ok(verifyBackupChecksum(backupPath).sha256.length === 64);

    // Unknown flags (such as passing --out instead of --target to restore) must fail
    // instead of silently overwriting the default live database.
    assert.throws(() => {
      execFileSync(
        process.execPath,
        [
          scriptPath,
          "restore",
          "--in",
          backupPath,
          "--out",
          path.join(tempDir, "other.sqlite"),
        ],
        {
          encoding: "utf-8",
          env: { ...process.env, PAYLOAD_DATABASE_URL: `file://${dbPath}` },
          stdio: "pipe",
        }
      );
    }, /Unexpected argument "--out"/u);
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});
