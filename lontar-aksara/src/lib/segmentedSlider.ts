export interface SegmentRect {
  left: number;
  width: number;
}

export interface DragThumbMetrics {
  left: number;
  width: number;
  targetIndex: number;
  overshootRatio: number;
}

const RUBBER_BAND_DECAY = 24;
const OVERSHOOT_RATIO_SPAN = 40;

/**
 * Asymptotic iOS-style edge resistance. Smoothly rises toward `maxShift`
 * without ever reaching or exceeding it.
 */
export function applyRubberBand(overshoot: number, maxShift = 4): number {
  if (overshoot <= 0 || maxShift <= 0) return 0;
  return maxShift * (1 - Math.exp(-overshoot / RUBBER_BAND_DECAY));
}

/**
 * Linearly interpolates the active pill width between neighboring segment
 * centers so dragging across variable-width tabs feels seamless.
 */
export function interpolateSegmentWidth(
  segments: readonly SegmentRect[],
  centerX: number,
): number {
  if (segments.length === 0) return 0;
  if (segments.length === 1) return segments[0].width;

  const first = segments[0];
  const firstCenter = first.left + first.width / 2;
  if (centerX <= firstCenter) return first.width;

  const last = segments[segments.length - 1];
  const lastCenter = last.left + last.width / 2;
  if (centerX >= lastCenter) return last.width;

  for (let i = 0; i < segments.length - 1; i++) {
    const a = segments[i];
    const b = segments[i + 1];
    const aCenter = a.left + a.width / 2;
    const bCenter = b.left + b.width / 2;
    if (centerX >= aCenter && centerX <= bCenter) {
      const span = bCenter - aCenter;
      if (span <= 0) return b.width;
      const t = (centerX - aCenter) / span;
      return a.width + (b.width - a.width) * t;
    }
  }

  return last.width;
}

/**
 * Continuous gap-free hit testing using midpoints between adjacent segments.
 */
export function findSegmentIndexAtX(
  segments: readonly SegmentRect[],
  x: number,
): number {
  if (segments.length === 0) return -1;
  if (segments.length === 1) return 0;

  for (let i = 0; i < segments.length - 1; i++) {
    const currentRight = segments[i].left + segments[i].width;
    const nextLeft = segments[i + 1].left;
    const boundary = (currentRight + nextLeft) / 2;
    if (x < boundary) return i;
  }

  return segments.length - 1;
}

/**
 * Computes clamped pill geometry, edge rubber-banding, and target index
 * for a desired horizontal center position inside the segmented track.
 */
export function computeDragThumb(
  segments: readonly SegmentRect[],
  desiredCenterX: number,
  maxOvershoot = 3,
): DragThumbMetrics {
  if (segments.length === 0) {
    return { left: 0, width: 0, targetIndex: -1, overshootRatio: 0 };
  }

  const width = interpolateSegmentWidth(segments, desiredCenterX);
  const rawLeft = desiredCenterX - width / 2;
  const minLeft = segments[0].left;
  const last = segments[segments.length - 1];
  const maxLeft = Math.max(minLeft, last.left + last.width - width);

  let left = rawLeft;
  let overshootRatio = 0;

  if (rawLeft < minLeft) {
    const overshoot = minLeft - rawLeft;
    left = minLeft - applyRubberBand(overshoot, maxOvershoot);
    overshootRatio = -Math.min(1, overshoot / OVERSHOOT_RATIO_SPAN);
  } else if (rawLeft > maxLeft) {
    const overshoot = rawLeft - maxLeft;
    left = maxLeft + applyRubberBand(overshoot, maxOvershoot);
    overshootRatio = Math.min(1, overshoot / OVERSHOOT_RATIO_SPAN);
  }

  const clampedCenter = Math.max(
    minLeft,
    Math.min(last.left + last.width, left + width / 2),
  );
  const targetIndex = findSegmentIndexAtX(segments, clampedCenter);

  return { left, width, targetIndex, overshootRatio };
}

/**
 * Maps a pill center coordinate inside the segmented track into a clamped [0, 1]
 * progress value between the first and last segment centers.
 */
export function computeNormalizedProgress(
  segments: readonly SegmentRect[],
  centerX: number,
): number {
  if (segments.length <= 1) return 0;

  const first = segments[0];
  const last = segments[segments.length - 1];
  const firstCenter = first.left + first.width / 2;
  const lastCenter = last.left + last.width / 2;
  const span = lastCenter - firstCenter;
  if (span <= 0) return 0;

  return Math.max(0, Math.min(1, (centerX - firstCenter) / span));
}

/**
 * Converts normalized slider progress [0, 1] into a horizontal track X offset.
 */
export function computeTrackOffset(
  progress: number,
  totalSlides: number,
  stride: number,
): number {
  if (totalSlides <= 1 || stride <= 0) return 0;
  const clamped = Math.max(0, Math.min(1, progress));
  return -clamped * (totalSlides - 1) * stride;
}

/**
 * Clamps a draggable carousel track X offset with iOS-style rubber-band resistance
 * beyond either end.
 */
export function computeRubberBandedTrackX(
  rawX: number,
  minX: number,
  maxX: number,
  maxOvershoot = 44,
): number {
  if (rawX > maxX) {
    return maxX + applyRubberBand(rawX - maxX, maxOvershoot);
  }
  if (rawX < minX) {
    return minX - applyRubberBand(minX - rawX, maxOvershoot);
  }
  return rawX;
}

const FLICK_VELOCITY_THRESHOLD = 350;
const DRAG_STEP_THRESHOLD_RATIO = 0.18;

/**
 * Resolves the destination slide index after a card swipe/flick gesture.
 */
export function resolveSwipeTargetIndex(
  currentIndex: number,
  totalSlides: number,
  deltaX: number,
  velocityX: number,
  stride: number,
): number {
  const maxIndex = Math.max(0, totalSlides - 1);
  if (maxIndex === 0) return 0;

  const safeCurrent = Math.max(0, Math.min(maxIndex, currentIndex));

  if (Math.abs(velocityX) >= FLICK_VELOCITY_THRESHOLD) {
    return Math.max(0, Math.min(maxIndex, safeCurrent - Math.sign(velocityX)));
  }

  if (stride > 0 && Math.abs(deltaX) > stride * 0.5) {
    return Math.max(
      0,
      Math.min(maxIndex, safeCurrent + Math.round(-deltaX / stride)),
    );
  }

  if (stride > 0 && Math.abs(deltaX) >= stride * DRAG_STEP_THRESHOLD_RATIO) {
    return Math.max(0, Math.min(maxIndex, safeCurrent - Math.sign(deltaX)));
  }

  return safeCurrent;
}
