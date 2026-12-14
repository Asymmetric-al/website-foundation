import assert from "node:assert/strict";
import { test } from "node:test";

import {
  isAnonymousReadBlocked,
  isPageSlug,
  slugifyPageSlug,
} from "../apps/web/src/cms/page-slug.ts";
import { isSafeLinkUrl } from "../apps/web/src/cms/safe-url.ts";
import {
  stripLocalePrefix,
  toLocalePath,
} from "../apps/web/src/i18n/locales.ts";

await test("isSafeLinkUrl allows safe schemes and blocks executable, control-char, or local URI schemes", () => {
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
    "/\t/evil.example/phish",
    "/\n/evil.example/phish",
    "",
    "   ",
    null,
    undefined,
  ];

  for (const url of blocked) {
    assert.equal(isSafeLinkUrl(url), false, String(url));
  }

  assert.equal(
    isAnonymousReadBlocked({ query: { draft: { "0": true } } }),
    true
  );
  assert.equal(
    isAnonymousReadBlocked({ query: { flattenLocales: { "0": false } } }),
    true
  );
  assert.equal(
    isAnonymousReadBlocked({ query: { draft: ["false", { nested: true }] } }),
    true
  );

  assert.equal(
    stripLocalePrefix("//evil.example/trips").pathname,
    "/evil.example/trips"
  );
  assert.equal(toLocalePath("//evil.example", "en"), "/evil.example");

  assert.equal(
    slugifyPageSlug("Everest & Makalu — 2026!"),
    "everest-makalu-2026"
  );
  const longSlug = slugifyPageSlug("a ".repeat(80));
  assert.ok(longSlug.length <= 100);
  assert.equal(isPageSlug(longSlug), true);
});
