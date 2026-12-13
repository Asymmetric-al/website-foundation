import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import playwright from "ultracite/oxlint/playwright";

export default defineConfig({
  env: core.env,
  extends: [core, antiSlop, playwright],
  ignorePatterns: [
    ...(core.ignorePatterns ?? []),
    "**/artifacts/**",
    ".agents/skills/**",
    "!.agents/skills/foundation-verify/**",
  ],
  options: { typeAware: true },
});
