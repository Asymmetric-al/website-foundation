import {
  ValidationError,
  createCreatedByField,
  createUpdatedByField,
} from "payload";
import type { Access, CollectionConfig, FieldAccess } from "payload";

import { canIndexSite } from "../../lib/site";
import type { Page } from "../../payload-types";
import { hasAltText, illustrations } from "../illustrations";
import {
  getPagePreviewPath,
  isNonEmptyString,
  isPageSlug,
  slugifyPageSlug,
} from "../page-slug";

const signedInEditor: Access = ({ req }) => req.user?.collection === "users";

const signedInEditorField: FieldAccess = ({ req }) =>
  req.user?.collection === "users";

const draftFlags = new Set<unknown>([true, "true", "1"]);

const invalidSlugMessage =
  "Use up to 100 lowercase letters, numbers, and single hyphens.";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    preview: ({ slug }) => getPagePreviewPath(slug),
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

      const bodyRequestsDraft =
        req.data !== undefined &&
        Object.entries<unknown>(req.data).some(
          ([key, value]) => key === "draft" && draftFlags.has(value)
        );

      if (draftFlags.has(req.query?.draft) || bodyRequestsDraft) {
        return false;
      }

      const published = { _status: { equals: "published" } };

      return canIndexSite()
        ? { and: [published, { isFixture: { equals: false } }] }
        : published;
    },
  },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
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
    { name: "summary", type: "textarea", required: true },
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
    { name: "body", type: "richText", required: true },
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
        { name: "title", type: "text" },
        { name: "description", type: "textarea" },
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
    createCreatedByField({
      overrides: { access: { read: signedInEditorField } },
    }),
    createUpdatedByField({
      overrides: { access: { read: signedInEditorField } },
    }),
  ],
};
