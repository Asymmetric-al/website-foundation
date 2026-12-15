import assert from "node:assert/strict";
import test from "node:test";

import { siteLocales } from "../apps/web/src/i18n/locales.ts";
import { fitsNepalEnquiry } from "../apps/web/src/lib/enquiry-pdfs.ts";
import { redirects } from "../apps/web/src/lib/redirects.ts";
import { trips } from "../apps/web/src/lib/trips.ts";

await test("former worksheet bookmarks open the form chooser in the reader’s language", () => {
  for (const locale of siteLocales) {
    const path =
      locale === "en" ? "/planning-brief.pdf" : `/planning-brief-${locale}.pdf`;

    const prefix = locale === "en" ? "" : `/${locale}`;
    const redirect = redirects.find(({ source }) => source === path);

    assert.equal(redirect?.destination, `${prefix}/plan#enquiry-forms`, path);
  }
});

await test("Nepal forms suit treks and climbing teams, excluding overseas and flight enquiries", () => {
  const eligible = new Set(
    trips.filter(fitsNepalEnquiry).map(({ slug }) => slug)
  );

  assert.ok(eligible.has("everest-base-camp"));
  assert.ok(eligible.has("everest-expedition"));
  assert.ok(!eligible.has("everest-helicopter"));
  assert.ok(!eligible.has("k2"));
});
