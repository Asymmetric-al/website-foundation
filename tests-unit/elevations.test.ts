import assert from "node:assert/strict";
import { test } from "node:test";

import { routeElevation } from "../apps/web/src/lib/route-elevation.ts";
import { findTrip, trips } from "../apps/web/src/lib/trips.ts";

await test("elevation distinguishes the feature, an estimate and a scenic flight profile", () => {
  const cases = [
    ["everest-expedition", "Summit", "Everest · 8,849 m"],
    ["everest-base-camp", "Viewpoint", "Kala Patthar · 5,545 m"],
    ["makalu-base-camp", "Base camp", "Makalu Base Camp · about 4,870 m"],
    ["manaslu-circuit", "Pass", "Larkya La · 5,160 m"],
    ["dolpo", "Pass", "Kang La (Ngadra La) · 5,350 m"],
    ["upper-mustang", "Pass", "Chogo La (Marang La) · about 4,280 m"],
    ["lower-mustang", "Temple stop", "Muktinath · about 3,800 m"],
    [
      "everest-helicopter",
      "Scenic overflight",
      "EBC & Kala Patthar · about 5,400 m",
    ],
    ["broad-peak", "Summit", "Broad Peak · 8,051 m"],
    ["nuptse", "Summit", "Nuptse I · 7,861 m"],
  ];

  for (const [slug, label, value] of cases) {
    const trip = findTrip(slug);

    if (!trip) {
      throw new Error(`Missing trip ${slug}`);
    }

    assert.deepEqual(routeElevation(trip), { label, value });
  }

  assert.equal(
    trips.every((trip) => trip.elevation.metres > 0),
    true
  );
});
