import path from "node:path";
import { fileURLToPath } from "node:url";

import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor, LinkFeature } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";

import { Pages } from "./cms/collections/pages";
import { Users } from "./cms/collections/users";
import { getDatabaseURL } from "./cms/database";

// Next's webpack build does not expose import.meta.dirname.
// oxlint-disable-next-line unicorn/prefer-import-meta-properties
const sourceRoot = path.dirname(fileURLToPath(import.meta.url));
const secret = process.env.PAYLOAD_SECRET;

if (secret === undefined || secret.trim().length < 32) {
  throw new Error(
    "Set PAYLOAD_SECRET to a secret of at least 32 characters in apps/web/.env.local."
  );
}

export default buildConfig({
  admin: {
    avatar: "default",
    user: Users.slug,
    importMap: { baseDir: sourceRoot },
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
      LinkFeature({ enabledCollections: [] }),
    ],
  }),
  graphQL: { disable: true },
  secret,
  telemetry: false,
  typescript: { outputFile: path.resolve(sourceRoot, "payload-types.ts") },
});
