import { randomBytes } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";
const externalOrigin = process.env.TEST_ORIGIN;

const motionBrowsers =
  process.env.MOTION_BROWSERS === "all"
    ? ["Desktop Firefox", "Desktop Safari", "iPhone 13"].map((name) => ({
        name,
        testMatch: "**/transitions.spec.ts",
        use: devices[name],
      }))
    : [];

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  retries: 0,
  workers: process.env.CI !== undefined && process.env.CI !== "" ? 2 : 4,
  use: {
    baseURL: externalOrigin ?? baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    ...motionBrowsers,
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"], reducedMotion: "reduce" } },
  ],
  webServer:
    externalOrigin === undefined
      ? {
          command: "bun run test:serve",
          url: baseURL,
          env: {
            PAYLOAD_SECRET: randomBytes(32).toString("hex"),
            PAYLOAD_DATABASE_URL: pathToFileURL(
              path.join(
                mkdtempSync(path.join(tmpdir(), "website-foundation-")),
                "payload.sqlite"
              )
            ).href,
            SITE_INDEXABLE: "false",
            SITE_URL: "",
          },
          timeout: 120_000,
          reuseExistingServer: false,
          stdout: "pipe",
        }
      : undefined,
});
