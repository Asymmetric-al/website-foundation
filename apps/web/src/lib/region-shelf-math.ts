export const REGION_SHELF_PANEL_COUNT = 5;
export const REGION_SHELF_TRACK_COUNT = 7;

export interface ShelfMetrics {
  shelfWidth: number;
  gutter: number;
  direction: 1 | -1;
}

export interface PanelFrameLayout {
  width: number;
  left: number;
  shiftPx: number;
  insetPx: number;
  captionOpacity: number;
  captionOffsetY: number;
  spineOpacity: number;
  imageScale: number;
}

export interface SpringStepResult {
  settled: boolean;
}

export interface ResolveShelfTargetParams {
  xFromStart: number;
  shelfWidth: number;
  gutter: number;
  currentTarget: number;
  panelCount?: number;
}

const SPRING_STIFFNESS = 220;
const SPRING_DAMPING = 30;
const MAX_STEP_SECONDS = 0.008;
const SETTLE_POSITION_EPSILON = 0.0005;
const SETTLE_VELOCITY_EPSILON = 0.002;

const clamp01 = (value: number): number => {
  if (value <= 0) {
    return 0;
  }

  if (value >= 1) {
    return 1;
  }

  return value;
};

export const smoothstep = (edge0: number, edge1: number, x: number): number => {
  if (edge0 === edge1) {
    return x < edge0 ? 0 : 1;
  }

  const t = clamp01((x - edge0) / (edge1 - edge0));

  return t * t * (3 - 2 * t);
};

export const normalizeOpennessWeights = (
  rawWeights: readonly number[],
  fallbackIndex: number
): number[] => {
  const clamped = rawWeights.map((value) => Math.max(value, 0));
  const sum = clamped.reduce((total, value) => total + value, 0);

  if (sum <= 1e-6) {
    return clamped.map((_, index) => (index === fallbackIndex ? 1 : 0));
  }

  return clamped.map((value) => value / sum);
};

export const stepShelfSprings = (
  values: number[],
  velocities: number[],
  targetIndex: number,
  deltaSeconds: number
): SpringStepResult => {
  const safeDt = Math.min(Math.max(deltaSeconds, 0), 0.032);
  const substeps = Math.max(1, Math.ceil(safeDt / MAX_STEP_SECONDS));
  const stepDt = safeDt / substeps;

  for (let step = 0; step < substeps; step += 1) {
    for (let index = 0; index < values.length; index += 1) {
      const target = index === targetIndex ? 1 : 0;
      const value = values[index] ?? 0;
      const velocity = velocities[index] ?? 0;

      const acceleration =
        SPRING_STIFFNESS * (target - value) - SPRING_DAMPING * velocity;

      const nextVelocity = velocity + acceleration * stepDt;
      const nextValue = value + nextVelocity * stepDt;

      values[index] = nextValue;
      velocities[index] = nextVelocity;
    }
  }

  let settled = true;

  for (let index = 0; index < values.length; index += 1) {
    const target = index === targetIndex ? 1 : 0;

    if (
      Math.abs((values[index] ?? 0) - target) > SETTLE_POSITION_EPSILON ||
      Math.abs(velocities[index] ?? 0) > SETTLE_VELOCITY_EPSILON
    ) {
      settled = false;
      break;
    }
  }

  if (settled) {
    for (let index = 0; index < values.length; index += 1) {
      values[index] = index === targetIndex ? 1 : 0;
      velocities[index] = 0;
    }
  }

  return { settled };
};

export const computeShelfFrameLayouts = (
  normalizedWeights: readonly number[],
  metrics: ShelfMetrics
): PanelFrameLayout[] => {
  const { shelfWidth, gutter, direction } = metrics;

  const trackWidth =
    (shelfWidth - (REGION_SHELF_TRACK_COUNT - 1) * gutter) /
    REGION_SHELF_TRACK_COUNT;

  const trackPitch = trackWidth + gutter;
  const cardWidth = 3 * trackWidth + 2 * gutter;

  let cursor = 0;

  return normalizedWeights.map((openness, index) => {
    const width = trackWidth + 2 * trackPitch * openness;
    const left = cursor;
    const center = left + width / 2;

    cursor += width + gutter;

    // Panel i is placed in 0-indexed grid track (i + 1) because ::before holds track 0.
    const baseCenter = (index + 1) * trackPitch + trackWidth / 2;
    const shiftPx = (center - baseCenter) * direction;
    const insetPx = Math.max(0, (cardWidth - width) / 2);

    // Dead-zone choreography:
    // - Expanded label/caption is completely invisible for openness <= 0.86
    //   (before insetPx reaches padding-inline) and glides in smoothly over 0.86..0.99.
    // - Collapsed spine is completely invisible for openness >= 0.22 and fades in over 0.22..0.02.
    // Neither typography layer can ever collide or get clipped mid-word.
    const captionOpacity = smoothstep(0.86, 0.99, openness);
    const captionOffsetY = (1 - captionOpacity) * 6;
    const spineOpacity = smoothstep(0.22, 0.02, openness);
    const imageScale = 1 + (1 - openness) * 0.032;

    return {
      width,
      left,
      shiftPx,
      insetPx,
      captionOpacity,
      captionOffsetY,
      spineOpacity,
      imageScale,
    };
  });
};

export const resolveShelfTargetIndex = ({
  xFromStart,
  shelfWidth,
  gutter,
  currentTarget,
  panelCount = REGION_SHELF_PANEL_COUNT,
}: ResolveShelfTargetParams): number | null => {
  if (shelfWidth <= 0 || xFromStart < 0 || xFromStart > shelfWidth) {
    return null;
  }

  const trackWidth =
    (shelfWidth - (REGION_SHELF_TRACK_COUNT - 1) * gutter) /
    REGION_SHELF_TRACK_COUNT;

  const trackPitch = trackWidth + gutter;
  const activeStart = currentTarget * trackPitch;
  const activeEnd = activeStart + 3 * trackWidth + 2 * gutter;

  // Keep the active panel sticky across its own half-gutter seams so resting
  // near a rounded edge never oscillates between neighbors.
  const activeSeamBuffer = gutter * 0.5;

  if (
    xFromStart >= activeStart - activeSeamBuffer &&
    xFromStart <= activeEnd + activeSeamBuffer
  ) {
    return currentTarget;
  }

  for (let index = 0; index < panelCount; index += 1) {
    if (index === currentTarget) {
      continue;
    }

    const start = (index < currentTarget ? index : index + 2) * trackPitch;
    const end = start + trackWidth;

    if (xFromStart >= start && xFromStart <= end) {
      return index;
    }
  }

  // Pointer is inside a gutter crack between two inactive panels: preserve
  // currentTarget rather than snapping back to panel 0.
  return null;
};
