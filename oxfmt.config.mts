import { defineConfig } from "oxfmt";
import core from "ultracite/oxfmt";

export default defineConfig({
  ...core,
  ignorePatterns: [
    ...(core.ignorePatterns ?? []),
    "**/artifacts/**",
    "**/next-env.d.ts",
    "apps/web/src/payload-types.ts",
    "apps/web/src/app/(payload)/admin/importMap.js",
    "apps/web/src/cms/migrations/**",
    "scripts/knowledge/vendor/okf/LICENSE.md",
    "apps/web/src/components/ui/LICENSE.md",
    ".agents/skills/**",
    "!.agents/skills/foundation-verify/**",
  ],
});
