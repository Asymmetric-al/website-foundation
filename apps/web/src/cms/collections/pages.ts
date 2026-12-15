import {
  ValidationError,
  createCreatedByField,
  createUpdatedByField,
} from "payload";
import type {
  Access,
  CollectionBeforeChangeHook,
  CollectionBeforeOperationHook,
  CollectionConfig,
  FieldAccess,
} from "payload";

import type { SiteLocale } from "../../i18n/locales";
import { defaultLocale } from "../../i18n/locales";
import { canIndexSite } from "../../lib/site";
import type { Page } from "../../payload-types";
import { hasAltText, illustrations } from "../illustrations";
import {
  canonicalizeCmsEnglishSource,
  computeCmsEnglishHash,
  getPagePreviewPath,
  isAnonymousReadBlocked,
  isNonEmptyString,
  isPageSlug,
  slugifyPageSlug,
} from "../page-slug";
import type { CmsEnglishSource } from "../page-slug";

const signedInEditor: Access = ({ req }) => req.user?.collection === "users";

const signedInEditorField: FieldAccess = ({ req }) =>
  req.user?.collection === "users";

const invalidSlugMessage =
  "Use up to 100 lowercase letters, numbers, and single hyphens.";

const extractTranslatableSource = (
  data: Partial<Page>,
  originalDoc: Partial<Page> | undefined
): CmsEnglishSource => ({
  title: "title" in data ? data.title : originalDoc?.title,
  summary: "summary" in data ? data.summary : originalDoc?.summary,
  illustrationAlt:
    "illustrationAlt" in data
      ? data.illustrationAlt
      : originalDoc?.illustrationAlt,
  body: "body" in data ? data.body : originalDoc?.body,
  seoTitle:
    data.seo !== undefined && data.seo !== null && "title" in data.seo
      ? data.seo.title
      : originalDoc?.seo?.title,
  seoDescription:
    data.seo !== undefined && data.seo !== null && "description" in data.seo
      ? data.seo.description
      : originalDoc?.seo?.description,
});

const extractDocTranslatableSource = (
  doc: Partial<Page> | undefined
): CmsEnglishSource => ({
  title: doc?.title,
  summary: doc?.summary,
  illustrationAlt: doc?.illustrationAlt,
  body: doc?.body,
  seoTitle: doc?.seo?.title,
  seoDescription: doc?.seo?.description,
});

const defaultMissingRestLocale: CollectionBeforeOperationHook = ({
  args,
  req,
}) => {
  // Payload 4.0.0-beta.14 leaves req.locale as null on REST calls that omit ?locale=
  // when localization.fallback is false. Default an absent locale to English ('en')
  // without substituting a fallback for explicit locales or invalid/blocked probes.
  req.locale ??= defaultLocale;

  return args;
};

// Payload 4 passes the previous status for every locale to beforeChange
// on publish-all. Ordinary writes receive a single locale's status.
const includesEnglish = (
  status: Page["_status"] | Partial<Record<SiteLocale, Page["_status"]>>
): boolean =>
  status !== undefined &&
  status !== null &&
  status !== "draft" &&
  status !== "published" &&
  isNonEmptyString(status[defaultLocale]);

const publishedSourceForTranslation = async ({
  data,
  draft,
  originalDoc,
  req,
}: Parameters<CollectionBeforeChangeHook<Page>>[0]) => {
  if (
    draft === true ||
    data._status !== "published" ||
    !originalDoc ||
    !includesEnglish(originalDoc._status)
  ) {
    return originalDoc?.englishSourceHash;
  }

  // Publishing from another locale can promote an English draft.
  const english = await req.payload.findByID({
    collection: "pages",
    id: originalDoc.id,
    locale: defaultLocale,
    fallbackLocale: false,
    depth: 0,
    draft: true,
    // The write has passed access checks. Only hash the same page inside
    // this transaction, without returning its draft to the caller.
    overrideAccess: true,
    req: { ...req, locale: defaultLocale },
  });

  return isNonEmptyString(english.title)
    ? await computeCmsEnglishHash(extractDocTranslatableSource(english))
    : originalDoc.englishSourceHash;
};

const syncTranslationFreshness: CollectionBeforeChangeHook<Page> = async (
  args
) => {
  const { data, draft, originalDoc, req } = args;
  const activeLocale = req.locale ?? defaultLocale;

  if (activeLocale === "all") {
    return data;
  }

  if (activeLocale === defaultLocale) {
    const effectiveStatus = data._status ?? originalDoc?._status;

    const isPublishingEnglish =
      draft !== true && effectiveStatus === "published";

    const hash = await computeCmsEnglishHash(
      extractTranslatableSource(data, originalDoc)
    );

    if (!isPublishingEnglish) {
      // The draft carries its own localized fingerprint. Other locales still
      // compare against the last published English revision.
      return {
        ...data,
        englishSourceHash: originalDoc?.englishSourceHash,
        syncedEnglishHash: hash,
      };
    }

    return {
      ...data,
      englishSourceHash: hash,
      syncedEnglishHash: hash,
    };
  }

  const nextData: Partial<Page> = { ...data };
  const currentEnglishHash = await publishedSourceForTranslation(args);

  if (isNonEmptyString(currentEnglishHash)) {
    nextData.englishSourceHash = currentEnglishHash;
  }

  const explicitSyncHash =
    isNonEmptyString(data.syncedEnglishHash) &&
    data.syncedEnglishHash !== originalDoc?.syncedEnglishHash;

  if (explicitSyncHash) {
    return nextData;
  }

  const mergedCanonical = canonicalizeCmsEnglishSource(
    extractTranslatableSource(data, originalDoc)
  );

  const previousCanonical = canonicalizeCmsEnglishSource(
    extractDocTranslatableSource(originalDoc)
  );

  const localizedContentChanged = mergedCanonical !== previousCanonical;

  const publishingWithoutSync =
    !isNonEmptyString(originalDoc?.syncedEnglishHash) &&
    data._status === "published";

  if (
    isNonEmptyString(currentEnglishHash) &&
    (localizedContentChanged || publishingWithoutSync)
  ) {
    nextData.syncedEnglishHash = currentEnglishHash;
  }

  return nextData;
};

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    preview: ({ slug }, { locale }) => getPagePreviewPath(slug, locale),
    components: {
      edit: {
        PreviewButton: "/cms/admin/page-preview-button#PagePreviewButton",
      },
    },
  },
  access: {
    create: signedInEditor,
    update: signedInEditor,
    delete: signedInEditor,
    readVersions: signedInEditor,
    read: ({ req }) => {
      if (req.user?.collection === "users") {
        return true;
      }

      if (
        isAnonymousReadBlocked({
          data: req.data,
          fallbackLocale: req.fallbackLocale,
          locale: req.locale,
          query: req.query,
          searchParams: req.searchParams,
        })
      ) {
        return false;
      }

      const published = { _status: { equals: "published" } };

      return canIndexSite()
        ? { and: [published, { isFixture: { equals: false } }] }
        : published;
    },
  },
  hooks: {
    beforeChange: [syncTranslationFreshness],
    beforeOperation: [defaultMissingRestLocale],
  },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    {
      name: "slug",
      type: "slug",
      useAsSlug: "title",
      required: true,
      slugify: ({ valueToSlugify }) => slugifyPageSlug(valueToSlugify),
      hooks: {
        beforeValidate: [
          ({ req, value }) => {
            if (isNonEmptyString(value) && !isPageSlug(value)) {
              throw new ValidationError(
                {
                  errors: [{ message: invalidSlugMessage, path: "slug" }],
                },
                req.t
              );
            }
          },
        ],
      },
      validate: (value: string | null | undefined) =>
        isPageSlug(value) || invalidSlugMessage,
    },
    { name: "summary", type: "textarea", required: true, localized: true },
    {
      name: "illustration",
      type: "select",
      options: illustrations,
      admin: {
        description: "Choose a local illustration or leave the page text-only.",
      },
    },
    {
      name: "illustrationAlt",
      label: "Illustration alt text",
      type: "text",
      localized: true,
      admin: {
        description:
          "Describe the scene in a short sentence before publishing.",
      },
      validate: (
        value: string | null | undefined,
        { siblingData }: { siblingData: Partial<Page> }
      ) =>
        siblingData.illustration === undefined ||
        siblingData.illustration === null ||
        hasAltText(value) ||
        "Add alt text for the selected illustration.",
    },
    { name: "body", type: "richText", required: true, localized: true },
    {
      name: "relatedReading",
      type: "relationship",
      relationTo: "pages",
      maxDepth: 0,
      filterOptions: ({ id }) => ({
        isFixture: { equals: false },
        ...(id !== undefined && { id: { not_equals: id } }),
      }),
      admin: {
        description: "The link appears only while the other page is published.",
      },
    },
    {
      name: "seo",
      label: "SEO",
      type: "group",
      fields: [
        { name: "title", type: "text", localized: true },
        { name: "description", type: "textarea", localized: true },
      ],
    },
    {
      name: "isFixture",
      label: "Local fixture",
      type: "checkbox",
      defaultValue: false,
      required: true,
      admin: {
        description: "Keep this demonstration page out of the sitemap.",
        position: "sidebar",
      },
    },
    {
      name: "englishSourceHash",
      label: "English source hash",
      type: "text",
      admin: {
        hidden: true,
        readOnly: true,
      },
    },
    {
      name: "syncedEnglishHash",
      label: "Synced English hash",
      type: "text",
      localized: true,
      admin: {
        description:
          "SHA-256 fingerprint of the English revision this locale was translated from.",
        position: "sidebar",
        readOnly: true,
      },
    },
    createCreatedByField({
      overrides: { access: { read: signedInEditorField } },
    }),
    createUpdatedByField({
      overrides: { access: { read: signedInEditorField } },
    }),
  ],
};
