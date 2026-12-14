import assert from "node:assert/strict";
import test from "node:test";

import {
  computeShelfFrameLayouts,
  normalizeOpennessWeights,
  REGION_SHELF_PANEL_COUNT,
  resolveShelfTargetIndex,
  stepShelfSprings,
} from "../apps/web/src/lib/region-shelf-math.ts";

await test("normalized spring shelf preserves exact gutter spacing, outer bounds, and non-overlapping text across interrupted sweeps", () => {
  const metricsLtr = {
    shelfWidth: 1280,
    gutter: 14.4,
    direction: 1 as const,
  };

  const metricsRtl = {
    shelfWidth: 1280,
    gutter: 14.4,
    direction: -1 as const,
  };

  const values = [1, 0, 0, 0, 0];
  const velocities = [0, 0, 0, 0, 0];

  // Sweep 0 -> 4, interrupt mid-flight to 2, interrupt again to 1, then settle.
  const schedule = [
    { frames: 8, target: 4 },
    { frames: 8, target: 2 },
    { frames: 45, target: 1 },
  ] as const;

  let finalTarget = 0;

  for (const leg of schedule) {
    finalTarget = leg.target;

    for (let frame = 0; frame < leg.frames; frame += 1) {
      stepShelfSprings(values, velocities, leg.target, 1 / 60);

      const normalized = normalizeOpennessWeights(values, leg.target);
      const ltrFrames = computeShelfFrameLayouts(normalized, metricsLtr);
      const rtlFrames = computeShelfFrameLayouts(normalized, metricsRtl);

      assert.equal(ltrFrames.length, REGION_SHELF_PANEL_COUNT);
      assert.ok(
        Math.abs(ltrFrames[0].left) < 0.001,
        "first panel left edge stays pinned to 0"
      );

      const last = ltrFrames[REGION_SHELF_PANEL_COUNT - 1];

      assert.ok(
        Math.abs(last.left + last.width - metricsLtr.shelfWidth) < 0.001,
        "last panel right edge stays pinned to shelfWidth"
      );

      for (let index = 0; index < REGION_SHELF_PANEL_COUNT; index += 1) {
        const panel = ltrFrames[index];
        const rtlPanel = rtlFrames[index];

        assert.ok(
          Math.abs(panel.shiftPx + rtlPanel.shiftPx) < 0.001,
          `panel ${index} shift mirrors cleanly in RTL`
        );

        assert.ok(
          !(panel.captionOpacity > 0 && panel.spineOpacity > 0),
          `panel ${index} never overlaps expanded caption and collapsed spine`
        );

        if (panel.captionOpacity > 0) {
          assert.ok(
            panel.insetPx < 27,
            `panel ${index} caption only appears once clip inset (${panel.insetPx.toFixed(1)}px) clears horizontal padding`
          );
        }

        if (index + 1 < REGION_SHELF_PANEL_COUNT) {
          const nextPanel = ltrFrames[index + 1];
          const gap = nextPanel.left - (panel.left + panel.width);

          assert.ok(
            Math.abs(gap - metricsLtr.gutter) < 0.001,
            `gap between panel ${index} and ${index + 1} equals gutter (${gap})`
          );
        }
      }
    }
  }

  // Final state converges cleanly onto target 1 without overshoot.
  assert.ok(Math.abs(values[finalTarget] - 1) < 0.002);
  assert.ok(values.every((value) => value >= -0.001 && value <= 1.001));
});

await test("resolveShelfTargetIndex ignores panel gutter cracks and prevents seam oscillation", () => {
  const shelfWidth = 1280;
  const gutter = 14;
  const trackWidth = (shelfWidth - 6 * gutter) / 7;
  const trackPitch = trackWidth + gutter;

  // With panel 2 (Langtang) active:
  // Panel 0: [0, T], Panel 1: [u, u+T], Panel 2: [2u, 5u-G], Panel 3: [5u, 5u+T], Panel 4: [6u, 6u+T]
  const currentTarget = 2;

  // Resting right on the right seam of the active panel stays sticky on panel 2.
  const activeRightSeam = 5 * trackPitch - gutter + gutter * 0.4;

  assert.equal(
    resolveShelfTargetIndex({
      xFromStart: activeRightSeam,
      shelfWidth,
      gutter,
      currentTarget,
    }),
    2
  );

  // Moving into the crack between panel 3 (Manaslu) and panel 4 (Mustang)
  // returns null so the shelf keeps currentTarget instead of snapping to panel 0.
  const crackBetween3And4 = 6 * trackPitch - gutter * 0.5;

  assert.equal(
    resolveShelfTargetIndex({
      xFromStart: crackBetween3And4,
      shelfWidth,
      gutter,
      currentTarget,
    }),
    null
  );

  // Center of panel 4 resolves cleanly to 4.
  assert.equal(
    resolveShelfTargetIndex({
      xFromStart: 6 * trackPitch + trackWidth * 0.5,
      shelfWidth,
      gutter,
      currentTarget,
    }),
    4
  );

  // Center of panel 0 resolves cleanly to 0.
  assert.equal(
    resolveShelfTargetIndex({
      xFromStart: trackWidth * 0.5,
      shelfWidth,
      gutter,
      currentTarget,
    }),
    0
  );
});
