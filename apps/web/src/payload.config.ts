import { once } from "node:events";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor, LinkFeature } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import type { EmailAdapter } from "payload";

import { Pages } from "./cms/collections/pages";
import { Users } from "./cms/collections/users";
import { getDatabaseURL } from "./cms/database";
import { isSafeLinkUrl, trimLinkUrl } from "./cms/safe-url";
import { defaultLocale, getLocaleConfig, siteLocales } from "./i18n/locales";
import { getSiteOrigin } from "./lib/site";

// Next's webpack build does not expose import.meta.dirname.
// oxlint-disable-next-line unicorn/prefer-import-meta-properties
const sourceRoot = path.dirname(fileURLToPath(import.meta.url));
const secret = process.env.PAYLOAD_SECRET;

if (secret === undefined || secret.trim().length < 32) {
  throw new Error(
    "Set PAYLOAD_SECRET to a secret of at least 32 characters in apps/web/.env.local."
  );
}

const siteOrigin = getSiteOrigin();

// Local review has no outbound mail. Never log a recipient or a reset link.
const localReviewEmail: EmailAdapter<void> = () => ({
  name: "local-review",
  defaultFromAddress: "cms@localhost.invalid",
  defaultFromName: "Frontier Treks local review",
  sendEmail: async () => {
    const ready = process.stdout.write(
      "Local CMS email requested. No message was sent.\n"
    );

    if (!ready) {
      await once(process.stdout, "drain");
    }
  },
});

const payloadLocales = siteLocales.map((code) => {
  const localeConfig = getLocaleConfig(code);

  return {
    code,
    label: localeConfig.nativeLabel,
    rtl: localeConfig.dir === "rtl",
  };
});

export default buildConfig({
  admin: {
    avatar: "default",
    user: Users.slug,
    importMap: { baseDir: sourceRoot },
  },
  email: siteOrigin === null ? localReviewEmail : undefined,
  csrf: siteOrigin === null ? [] : [siteOrigin],
  serverURL: siteOrigin ?? "",
  localization: {
    defaultLocale,
    fallback: false,
    locales: payloadLocales,
  },
  collections: [Pages, Users],
  db: sqliteAdapter({
    client: { url: getDatabaseURL(path.resolve(sourceRoot, "..")) },
    migrationDir: path.resolve(sourceRoot, "cms/migrations"),
    push: false,
  }),
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures.filter(
        ({ key }) => !["upload", "relationship", "link"].includes(key)
      ),
      LinkFeature({
        enabledCollections: [],
        fields: ({ defaultFields }) =>
          defaultFields.map((field) => {
            if (
              "name" in field &&
              field.name === "url" &&
              field.type === "text" &&
              field.hasMany !== true
            ) {
              return {
                ...field,
                hooks: {
                  ...field.hooks,
                  beforeValidate: [({ value }) => trimLinkUrl(value)],
                  // Lexical's default url hook encodes relative/query/anchor URLs on re-save.
                  beforeChange: [],
                },
                validate: (value: string | null | undefined) =>
                  isSafeLinkUrl(value) ||
                  "Use an https, http, mailto, tel, relative (/), or anchor (#) link.",
              };
            }

            return field;
          }),
      }),
    ],
  }),
  graphQL: { disable: true },
  secret,
  telemetry: false,
  typescript: { outputFile: path.resolve(sourceRoot, "payload-types.ts") },
});
