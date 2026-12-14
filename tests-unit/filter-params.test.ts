import assert from "node:assert/strict";
import { test } from "node:test";

import {
  durationIdForDays,
  encodeFilterParams,
  isAbroadRegion,
  normalizeActivityId,
  normalizeCustomTopicId,
  normalizeDurationId,
  normalizeElevationKindId,
  normalizeFilterParams,
  normalizeGradeId,
  normalizeRegionId,
} from "../apps/web/src/lib/canonical-ids.ts";

await test("canonical ID normalizers resolve both canonical IDs and legacy English labels identically", () => {
  assert.equal(normalizeRegionId("everest"), "everest");
  assert.equal(normalizeRegionId("Everest"), "everest");
  assert.equal(normalizeRegionId("Kanchenjunga"), "kanchenjunga");
  assert.equal(normalizeRegionId("unknown-region"), "");

  assert.equal(normalizeActivityId("peak-climbing"), "peak-climbing");
  assert.equal(normalizeActivityId("Peak climbing"), "peak-climbing");
  assert.equal(normalizeActivityId("Helicopter tour"), "helicopter-tour");
  assert.equal(normalizeActivityId("Trekking"), "trekking");
  assert.equal(normalizeActivityId("Expedition"), "expedition");

  assert.equal(normalizeDurationId("13-17"), "13-17");
  assert.equal(normalizeDurationId("13–17 days"), "13-17");
  assert.equal(normalizeDurationId("Up to 12 days"), "up-to-12");
  assert.equal(normalizeDurationId("18–24 days"), "18-24");
  assert.equal(normalizeDurationId("25+ days"), "25-plus");

  assert.equal(normalizeGradeId("by-air"), "by-air");
  assert.equal(normalizeGradeId("By air"), "by-air");
  assert.equal(normalizeGradeId("Moderate"), "moderate");
  assert.equal(normalizeGradeId("Difficult"), "difficult");

  assert.equal(
    normalizeElevationKindId("scenic-overflight"),
    "scenic-overflight"
  );
  assert.equal(
    normalizeElevationKindId("Scenic overflight"),
    "scenic-overflight"
  );
  assert.equal(normalizeElevationKindId("Base camp"), "base-camp");
  assert.equal(normalizeElevationKindId("Temple stop"), "temple-stop");

  assert.equal(normalizeCustomTopicId("beyond-nepal"), "beyond-nepal");
  assert.equal(normalizeCustomTopicId("Beyond Nepal"), "beyond-nepal");
  assert.equal(
    normalizeCustomTopicId("Custom Nepal itinerary"),
    "custom-nepal"
  );

  assert.equal(durationIdForDays(1), "up-to-12");
  assert.equal(durationIdForDays(12), "up-to-12");
  assert.equal(durationIdForDays(13), "13-17");
  assert.equal(durationIdForDays(17), "13-17");
  assert.equal(durationIdForDays(18), "18-24");
  assert.equal(durationIdForDays(25), "25-plus");

  assert.equal(isAbroadRegion("tibet"), true);
  assert.equal(isAbroadRegion("pakistan"), true);
  assert.equal(isAbroadRegion("china"), true);
  assert.equal(isAbroadRegion("everest"), false);
});

await test("normalizeFilterParams and encodeFilterParams emit language-invariant query strings", () => {
  const fromLegacy = normalizeFilterParams({
    region: "Everest",
    activity: "Peak climbing",
    duration: "13–17 days",
    q: "  Island Peak  ",
    view: "list",
  });

  const fromCanonical = normalizeFilterParams({
    region: "everest",
    activity: "peak-climbing",
    duration: "13-17",
    q: "Island Peak",
    view: "list",
  });

  assert.deepEqual(fromLegacy, fromCanonical);
  assert.deepEqual(fromCanonical, {
    region: "everest",
    activity: "peak-climbing",
    duration: "13-17",
    q: "Island Peak",
    view: "list",
  });

  const encoded = encodeFilterParams(fromCanonical);
  assert.equal(
    encoded.toString(),
    "q=Island+Peak&region=everest&activity=peak-climbing&duration=13-17&view=list"
  );

  const defaultView = encodeFilterParams({
    region: "annapurna",
    view: "highlights",
  });

  assert.equal(defaultView.toString(), "region=annapurna");
});
