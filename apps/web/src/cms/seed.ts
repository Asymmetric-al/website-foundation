import path from "node:path";
import process from "node:process";

import { sql } from "@payloadcms/db-sqlite";
import type { SQLiteAdapter } from "@payloadcms/db-sqlite";
import { getPayload } from "payload";
import type { Payload } from "payload";

import { getLocalizedCmsArticles } from "../i18n/catalog";
import type {
  CmsArticleOverlay,
  CmsLocaleOverlay,
} from "../i18n/content-types";
import { defaultLocale, getLocaleConfig, siteLocales } from "../i18n/locales";
import type { SiteLocale } from "../i18n/locales";
import type {
  LexicalElementDirection,
  Page,
  SerializedLexicalElementBase,
  SerializedTextNode,
} from "../payload-types";
import config from "../payload.config";
import {
  computeCmsEnglishHash,
  isNonEmptyString,
  readAllLocaleString,
} from "./page-slug";

type ManagedSlug = keyof CmsLocaleOverlay;

interface ManagedArticleMeta {
  slug: ManagedSlug;
  illustration: NonNullable<Page["illustration"]>;
}

const managedArticles: readonly ManagedArticleMeta[] = [
  { slug: "about", illustration: "boudha" },
  { slug: "travel-guide", illustration: "langtang" },
];

const fixture = {
  slug: "foundation",
  title: "Foundation fixture",
  summary: "A local sample page for checking the publishing workflow.",
  isFixture: true,
  sections: [
    [
      "A page in Payload",
      "Editors can update this page, save a draft, preview the saved revision, and publish it.",
    ],
  ],
};

const getLexicalDirection = (locale: SiteLocale): LexicalElementDirection =>
  getLocaleConfig(locale).dir === "rtl" ? "rtl" : "ltr";

// Lexical's serialized node types still require the deprecated version field.
/* oxlint-disable typescript/no-deprecated */
const element = (
  text: string,
  direction: LexicalElementDirection
): SerializedLexicalElementBase<SerializedTextNode> => ({
  children: [
    {
      detail: 0,
      format: 0,
      mode: "normal",
      style: "",
      text,
      type: "text",
      version: 1,
    },
  ],
  direction,
  format: "",
  indent: 0,
  version: 1,
});

export const buildArticleRichText = (
  sections: readonly string[][],
  locale: SiteLocale
): Page["body"] => {
  const direction = getLexicalDirection(locale);

  return {
    root: {
      type: "root",
      version: 1,
      direction,
      format: "",
      indent: 0,
      children: sections.flatMap(([title = "", content = ""]) => [
        {
          ...element(title, direction),
          type: "heading" as const,
          tag: "h2" as const,
        },
        {
          ...element(content, direction),
          type: "paragraph" as const,
          textFormat: 0,
          textStyle: "",
        },
      ]),
    },
  };
};
/* oxlint-enable typescript/no-deprecated */

const hasLocaleTitle = (doc: Page | undefined, locale: SiteLocale): boolean => {
  if (doc === undefined) {
    return false;
  }

  const localizedTitle = readAllLocaleString(doc, "title", locale);

  return isNonEmptyString(localizedTitle?.trim());
};

const buildSeoPayload = (article: CmsArticleOverlay): Page["seo"] => ({
  title: article.seoTitle ?? null,
  description: article.seoDescription ?? null,
});

const findPageAllLocales = async (
  payload: Payload,
  slug: string,
  draft: boolean
): Promise<Page | undefined> => {
  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft,
    fallbackLocale: false,
    limit: 1,
    locale: "all",
    overrideAccess: true,
    where: { slug: { equals: slug } },
  });

  return docs.at(0);
};

const findPageForLocale = async (
  payload: Payload,
  id: number,
  locale: SiteLocale
): Promise<Page | undefined> => {
  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: true,
    where: { id: { equals: id } },
  });

  return docs.at(0);
};

const hasDrizzleAdapter = (
  db: Payload["db"]
): db is Payload["db"] & Pick<SQLiteAdapter, "drizzle"> =>
  "drizzle" in db && db.drizzle !== null && db.drizzle !== undefined;

const ensureEnglishHashOnExisting = async (
  payload: Payload,
  existing: Page,
  englishOverlay: CmsArticleOverlay,
  englishBody: Page["body"]
): Promise<string> => {
  if (isNonEmptyString(existing.englishSourceHash)) {
    return existing.englishSourceHash;
  }

  const englishDoc = await findPageForLocale(
    payload,
    existing.id,
    defaultLocale
  );

  const computedHash = await computeCmsEnglishHash({
    title: englishDoc?.title ?? englishOverlay.title,
    summary: englishDoc?.summary ?? englishOverlay.summary,
    illustrationAlt:
      englishDoc?.illustrationAlt ?? englishOverlay.illustrationAlt,
    body: englishDoc?.body ?? englishBody,
    seoTitle: englishDoc?.seo?.title ?? englishOverlay.seoTitle,
    seoDescription:
      englishDoc?.seo?.description ?? englishOverlay.seoDescription,
  });

  // Backfill NULL hash columns directly so seeding never merges or publishes
  // an editor's pending _pages_v draft.
  if (hasDrizzleAdapter(payload.db)) {
    await payload.db.drizzle.run(
      sql`UPDATE pages SET english_source_hash = ${computedHash} WHERE id = ${existing.id} AND (english_source_hash IS NULL OR english_source_hash = '')`
    );
    await payload.db.drizzle.run(
      sql`UPDATE pages_locales SET synced_english_hash = ${computedHash} WHERE _parent_id = ${existing.id} AND _locale = ${defaultLocale} AND (synced_english_hash IS NULL OR synced_english_hash = '')`
    );
    await payload.db.drizzle.run(
      sql`UPDATE _pages_v SET version_english_source_hash = ${computedHash} WHERE parent_id = ${existing.id} AND (version_english_source_hash IS NULL OR version_english_source_hash = '')`
    );
  }

  return computedHash;
};

const ensureEnglishArticle = async (
  payload: Payload,
  meta: ManagedArticleMeta,
  englishOverlay: CmsArticleOverlay,
  existing: Page | undefined,
  relatedReading?: number
): Promise<{ id: number; created: boolean; englishHash: string }> => {
  const englishBody = buildArticleRichText(
    englishOverlay.sections,
    defaultLocale
  );

  if (existing !== undefined) {
    if (existing.isFixture) {
      throw new Error(
        `The existing page at ${meta.slug} has a different visibility.`
      );
    }

    const englishHash = await ensureEnglishHashOnExisting(
      payload,
      existing,
      englishOverlay,
      englishBody
    );

    return { id: existing.id, created: false, englishHash };
  }

  const englishHash = await computeCmsEnglishHash({
    title: englishOverlay.title,
    summary: englishOverlay.summary,
    illustrationAlt: englishOverlay.illustrationAlt,
    body: englishBody,
    seoTitle: englishOverlay.seoTitle,
    seoDescription: englishOverlay.seoDescription,
  });

  const page = await payload.create({
    collection: "pages",
    locale: defaultLocale,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      slug: meta.slug,
      title: englishOverlay.title,
      summary: englishOverlay.summary,
      illustration: meta.illustration,
      illustrationAlt: englishOverlay.illustrationAlt,
      body: englishBody,
      relatedReading,
      seo: buildSeoPayload(englishOverlay),
      isFixture: false,
      englishSourceHash: englishHash,
      syncedEnglishHash: englishHash,
      _status: "published",
    },
  });

  payload.logger.info(`Published /pages/${meta.slug} (en).`);

  return {
    id: page.id,
    created: true,
    englishHash: page.englishSourceHash ?? englishHash,
  };
};

const seedMissingLocales = async (
  payload: Payload,
  pageId: number,
  slug: ManagedSlug,
  englishHash: string,
  overlays: Record<SiteLocale, CmsLocaleOverlay>,
  existingDraft: Page | undefined,
  existingPublished: Page | undefined
): Promise<void> => {
  const missingLocales = siteLocales.filter(
    (locale) =>
      locale !== defaultLocale &&
      !hasLocaleTitle(existingDraft, locale) &&
      !hasLocaleTitle(existingPublished, locale)
  );

  // SQLite disables multi-writer transactions; seed locales sequentially.
  const seedAt = async (index: number): Promise<void> => {
    const locale = missingLocales[index];

    if (locale === undefined) {
      return;
    }

    const localized = overlays[locale][slug];

    await payload.update({
      collection: "pages",
      id: pageId,
      locale,
      overrideAccess: true,
      publishAllLocales: false,
      data: {
        title: localized.title,
        summary: localized.summary,
        illustrationAlt: localized.illustrationAlt,
        body: buildArticleRichText(localized.sections, locale),
        seo: buildSeoPayload(localized),
        syncedEnglishHash: englishHash,
        _status: "published",
      },
    });

    payload.logger.info(`Published /${locale}/pages/${slug}.`);

    await seedAt(index + 1);
  };

  await seedAt(0);
};

const seedManagedArticle = async (
  payload: Payload,
  meta: ManagedArticleMeta,
  overlays: Record<SiteLocale, CmsLocaleOverlay>,
  relatedReading?: number
): Promise<{ id: number; created: boolean }> => {
  // A draft may rename a still-published slug. Preserve both revisions.
  const existingDraft = await findPageAllLocales(payload, meta.slug, true);
  const existingPublished = await findPageAllLocales(payload, meta.slug, false);
  const existing = existingDraft ?? existingPublished;

  const base = await ensureEnglishArticle(
    payload,
    meta,
    overlays[defaultLocale][meta.slug],
    existing,
    relatedReading
  );

  await seedMissingLocales(
    payload,
    base.id,
    meta.slug,
    base.englishHash,
    overlays,
    existingDraft,
    existingPublished
  );

  return { id: base.id, created: base.created };
};

const seedFixtureArticle = async (payload: Payload): Promise<void> => {
  const existing =
    (await findPageAllLocales(payload, fixture.slug, true)) ??
    (await findPageAllLocales(payload, fixture.slug, false));

  if (existing !== undefined) {
    if (!existing.isFixture) {
      throw new Error(
        `The existing page at ${fixture.slug} has a different visibility.`
      );
    }

    return;
  }

  const body = buildArticleRichText(fixture.sections, defaultLocale);

  const hash = await computeCmsEnglishHash({
    title: fixture.title,
    summary: fixture.summary,
    body,
  });

  await payload.create({
    collection: "pages",
    locale: defaultLocale,
    overrideAccess: true,
    publishAllLocales: false,
    data: {
      slug: fixture.slug,
      title: fixture.title,
      summary: fixture.summary,
      body,
      isFixture: true,
      englishSourceHash: hash,
      syncedEnglishHash: hash,
      _status: "published",
    },
  });

  payload.logger.info(`Published /pages/${fixture.slug} (en fixture).`);
};

const loadAllCmsOverlays = async (): Promise<
  Record<SiteLocale, CmsLocaleOverlay>
> => {
  const loaded = await Promise.all(
    siteLocales.map(async (locale) => ({
      locale,
      overlay: await getLocalizedCmsArticles(locale),
    }))
  );

  const byLocale = new Map<SiteLocale, CmsLocaleOverlay>(
    loaded.map(({ locale, overlay }) => [locale, overlay])
  );

  const getOverlay = (locale: SiteLocale): CmsLocaleOverlay => {
    const entry = byLocale.get(locale);

    if (entry === undefined) {
      throw new Error(`Missing CMS overlay for locale ${locale}.`);
    }

    return entry;
  };

  return {
    en: getOverlay("en"),
    zh: getOverlay("zh"),
    de: getOverlay("de"),
    fr: getOverlay("fr"),
    es: getOverlay("es"),
    da: getOverlay("da"),
    sv: getOverlay("sv"),
    fi: getOverlay("fi"),
    pt: getOverlay("pt"),
    ru: getOverlay("ru"),
    ar: getOverlay("ar"),
  };
};

export const seedCms = async (payload: Payload): Promise<void> => {
  const overlays = await loadAllCmsOverlays();
  const [aboutMeta, guideMeta] = managedArticles;
  const aboutPage = await seedManagedArticle(payload, aboutMeta, overlays);

  const guidePage = await seedManagedArticle(
    payload,
    guideMeta,
    overlays,
    aboutPage.id
  );

  if (aboutPage.created) {
    await payload.update({
      collection: "pages",
      id: aboutPage.id,
      locale: defaultLocale,
      overrideAccess: true,
      publishAllLocales: false,
      data: { relatedReading: guidePage.id, _status: "published" },
    });
  }

  await seedFixtureArticle(payload);
};

const [, invokedFile] = process.argv;

if (
  invokedFile !== undefined &&
  path.resolve(import.meta.filename).toLowerCase() ===
    path.resolve(invokedFile).toLowerCase()
) {
  const payload = await getPayload({ config });

  try {
    await seedCms(payload);
  } finally {
    await payload.destroy();
  }
}
