import assert from "node:assert/strict";
import { test } from "node:test";

import { isPageSlug, slugifyPageSlug } from "../apps/web/src/cms/page-slug.ts";
import { isSafeLinkUrl } from "../apps/web/src/cms/safe-url.ts";

await test("isSafeLinkUrl allows safe schemes and blocks executable or local URI schemes", () => {
  const allowed = [
    "https://frontiertreks.com/trips",
    "http://example.com",
    "mailto:frontiertreks4@gmail.com",
    "tel:+9779851245346",
    "/trips/everest-base-camp",
    "#preparation",
  ];

  for (const url of allowed) {
    assert.equal(isSafeLinkUrl(url), true, url);
  }

  const blocked = [
    ["javascript", "alert(1)"].join(":"),
    ["JAVASCRIPT", "alert(1)"].join(":"),
    "data:text/html,<script>alert(1)</script>",
    "file:///etc/passwd",
    "vbscript:msgbox(1)",
    "//evil.example/phish",
    "/\\evil.example/phish",
    "",
    "   ",
    null,
    undefined,
  ];

  for (const url of blocked) {
    assert.equal(isSafeLinkUrl(url), false, String(url));
  }

  assert.equal(
    slugifyPageSlug("Everest & Makalu — 2026!"),
    "everest-makalu-2026"
  );
  const longSlug = slugifyPageSlug("a ".repeat(80));
  assert.ok(longSlug.length <= 100);
  assert.equal(isPageSlug(longSlug), true);
});
