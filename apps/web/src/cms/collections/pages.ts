import type { Access, CollectionConfig } from "payload";

import { canIndexSite } from "../../lib/site";
import { getPagePreviewPath, isPageSlug } from "../page-slug";

const signedInEditor: Access = ({ req }) => req.user?.collection === "users";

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

      if (req.query?.draft === true || req.query?.draft === "true") {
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
      type: "text",
      required: true,
      unique: true,
      validate: (value: string | null | undefined) =>
        isPageSlug(value) ||
        "Use up to 100 lowercase letters, numbers, and single hyphens.",
    },
    { name: "summary", type: "textarea", required: true },
    { name: "body", type: "richText", required: true },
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
  ],
};
