import assert from "node:assert/strict";
import test from "node:test";

import {
  getLocalizedCredentials,
  getLocalizedPolicies,
  getLocalizedRegions,
  getLocalizedStories,
  getLocalizedTrips,
  projectTrip,
} from "../apps/web/src/i18n/catalog.ts";
import { siteLocales } from "../apps/web/src/i18n/locales.ts";
import { trips } from "../apps/web/src/lib/trips.ts";

await test("getLocalizedTrips('en') preserves all 54 trips and canonical factual fields", async () => {
  const enTrips = await getLocalizedTrips("en");

  assert.equal(enTrips.length, 54);
  assert.deepEqual(
    enTrips.map((trip) => trip.slug),
    trips.map((trip) => trip.slug)
  );
});

await test("projectTrip overlays display text while keeping immutable numeric and canonical facts intact", () => {
  const ebc = trips.find((trip) => trip.slug === "everest-base-camp");
  assert.ok(ebc);

  const projected = projectTrip(
    ebc,
    {
      name: "Everest-Basislager-Trek",
      landmark: "Kala Patthar",
      elevationFeature: "Kala Patthar",
      angle: "Klassischer Khumbu-Trail",
      summary: "Zusammenfassung auf Deutsch.",
      stages: ebc.stages.map(([place, body]) => [
        `DE: ${place}`,
        `DE: ${body}`,
      ]),
      preparation: "Vorbereitung auf Deutsch.",
      includes: ["Genehmigungen"],
      excludes: ["Internationale Flüge"],
      question: "Welche Akklimatisierungstage sind enthalten?",
    },
    {
      regionLabel: "Everest",
      activityLabel: "Trekking",
      gradeLabel: "Moderat",
      seasonLabel: "März–Mai, September–November",
    }
  );

  assert.equal(projected.slug, ebc.slug);
  assert.equal(projected.days, ebc.days);
  assert.equal(projected.elevation.metres, ebc.elevation.metres);
  assert.equal(projected.elevation.kind, ebc.elevation.kind);
  assert.equal(projected.regionId, ebc.regionId);
  assert.equal(projected.activityId, ebc.activityId);
  assert.equal(projected.gradeId, ebc.gradeId);
  assert.equal(projected.durationId, ebc.durationId);
  assert.equal(projected.englishName, ebc.englishName);
  assert.equal(projected.mapQuery, ebc.mapQuery);
  assert.equal(projected.name, "Everest-Basislager-Trek");
  assert.equal(projected.grade, "Moderat");
  assert.equal(projected.seasons, "März–Mai, September–November");
});

await test("all 11 locales load complete trips, regions, stories, credentials, and policies catalogs", async () => {
  await Promise.all(
    siteLocales.map(async (locale) => {
      const [localizedTrips, regions, stories, credentials, policies] =
        await Promise.all([
          getLocalizedTrips(locale),
          getLocalizedRegions(locale),
          getLocalizedStories(locale),
          getLocalizedCredentials(locale),
          getLocalizedPolicies(locale),
        ]);

      assert.equal(localizedTrips.length, trips.length, `${locale} trips`);
      assert.equal(regions.length, 12, `${locale} regions`);
      assert.equal(stories.length, 5, `${locale} stories`);
      assert.ok(
        credentials.legalRegistrations.length > 0,
        `${locale} credentials`
      );
      assert.equal(policies.pricingBands.length, 12, `${locale} pricing bands`);
    })
  );
});
