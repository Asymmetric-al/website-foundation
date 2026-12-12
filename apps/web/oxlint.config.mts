import { defineConfig } from "oxlint";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";

import root from "../../oxlint.config.mts";

export default defineConfig({
  env: root.env,
  extends: [root, react, next],
  ignorePatterns: [
    ...(root.ignorePatterns ?? []),
    "next-env.d.ts",
    "src/payload-types.ts",
    "src/app/(payload)/admin/importMap.js",
    "src/cms/migrations/**",
  ],
});
