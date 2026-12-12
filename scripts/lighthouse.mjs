import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import lighthouse from "lighthouse";
import { chromium } from "playwright-core";
import { launch } from "puppeteer-core";

const target = new URL(
  process.argv[2] ?? "http://127.0.0.1:3100/pages/foundation"
);

if (target.protocol !== "http:" || target.hostname !== "127.0.0.1") {
  throw new Error("Use the loopback URL of the production review build.");
}

const browser = await launch({
  executablePath: chromium.executablePath(),
  args: ["--no-sandbox"],
  defaultViewport: null,
  ignoreDefaultArgs: ["--enable-automation"],
});

try {
  const page = await browser.newPage();

  const result = await lighthouse(
    target.href,
    { logLevel: "error" },
    undefined,
    page
  );

  if (!result) {
    throw new Error("Lighthouse did not return a report.");
  }

  const report = result.lhr;
  const reportPath = "artifacts/lighthouse.json";
  mkdirSync(path.dirname(reportPath), { recursive: true });
  writeFileSync(reportPath, JSON.stringify(report, null, 2));

  for (const category of Object.values(report.categories)) {
    process.stdout.write(`${category.title}: ${category.score}\n`);
  }

  for (const name of [
    "largest-contentful-paint",
    "total-blocking-time",
    "cumulative-layout-shift",
  ]) {
    process.stdout.write(
      `${name}: ${report.audits[name]?.displayValue ?? "unavailable"}\n`
    );
  }

  for (const name of [
    "document-title",
    "meta-description",
    "meta-viewport",
    "http-status-code",
  ]) {
    if (report.audits[name]?.score !== 1) {
      throw new Error(`Lighthouse check failed: ${name}.`);
    }
  }

  process.stdout.write(`Report: ${reportPath}\n`);
} finally {
  await browser.close();
}
