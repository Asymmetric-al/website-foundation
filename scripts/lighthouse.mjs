import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import lighthouse from "lighthouse";
import { chromium } from "playwright-core";
import { launch } from "puppeteer-core";

const repoRoot = path.resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
let multilingualMode = false;
let rawTarget = "http://127.0.0.1:3100/";
let seenTarget = false;

for (const arg of args) {
  if (arg === "--multilingual") {
    multilingualMode = true;
  } else if (arg.startsWith("--")) {
    throw new Error(`Unknown flag "${arg}". Supported flags: --multilingual`);
  } else if (seenTarget) {
    throw new Error(`Unexpected extra argument "${arg}".`);
  } else {
    rawTarget = arg;
    seenTarget = true;
  }
}

const target = new URL(rawTarget);

if (target.protocol !== "http:" || target.hostname !== "127.0.0.1") {
  throw new Error("Use the loopback URL of the production review build.");
}

const targets = multilingualMode
  ? [
      { key: "en-home", url: new URL("/", target.origin).href },
      { key: "de-trips", url: new URL("/de/trips", target.origin).href },
      {
        key: "zh-trip",
        url: new URL("/zh/trips/everest-base-camp", target.origin).href,
      },
      { key: "ru-policies", url: new URL("/ru/policies", target.origin).href },
      { key: "ar-home", url: new URL("/ar", target.origin).href },
    ]
  : [{ key: "target", url: target.href }];

const browser = await launch({
  executablePath: chromium.executablePath(),
  args: ["--no-sandbox"],
  defaultViewport: null,
  ignoreDefaultArgs: ["--enable-automation"],
});

try {
  const page = await browser.newPage();

  /** @type {Record<string, { url: string; scores: Record<string, number | null>; metrics: Record<string, string> }>} */
  const summary = {};

  await Array.fromAsync(targets, async ({ key, url }) => {
    const result = await lighthouse(
      url,
      { logLevel: "error" },
      undefined,
      page
    );

    if (!result) {
      throw new Error(`Lighthouse did not return a report for ${url}.`);
    }

    const report = result.lhr;

    if (key === "target" || key === "en-home") {
      const reportPath = path.join(repoRoot, "artifacts", "lighthouse.json");
      mkdirSync(path.dirname(reportPath), { recursive: true });
      writeFileSync(reportPath, JSON.stringify(report, null, 2));
    }

    /** @type {Record<string, number | null>} */
    const scores = {};

    for (const [id, category] of Object.entries(report.categories)) {
      scores[id] = category.score;
      process.stdout.write(`[${key}] ${category.title}: ${category.score}\n`);
    }

    /** @type {Record<string, string>} */
    const metrics = {};

    for (const name of [
      "largest-contentful-paint",
      "total-blocking-time",
      "cumulative-layout-shift",
    ]) {
      const displayValue = report.audits[name]?.displayValue ?? "unavailable";
      metrics[name] = displayValue;
      process.stdout.write(`[${key}] ${name}: ${displayValue}\n`);
    }

    for (const name of [
      "document-title",
      "meta-description",
      "meta-viewport",
      "http-status-code",
    ]) {
      if (report.audits[name]?.score !== 1) {
        throw new Error(`Lighthouse check failed on ${key}: ${name}.`);
      }
    }

    summary[key] = { url, scores, metrics };
  });

  if (multilingualMode) {
    const multiPath = path.join(
      repoRoot,
      "artifacts",
      "lighthouse-multilingual.json"
    );

    mkdirSync(path.dirname(multiPath), { recursive: true });
    writeFileSync(multiPath, JSON.stringify(summary, null, 2));
    process.stdout.write(`Multilingual report: ${multiPath}\n`);
  } else {
    process.stdout.write("Report: artifacts/lighthouse.json\n");
  }
} finally {
  await browser.close();
}
