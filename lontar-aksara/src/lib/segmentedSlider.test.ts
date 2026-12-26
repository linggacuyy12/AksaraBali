import { describe, expect, it } from "vitest";
import {
  applyRubberBand,
  computeDragThumb,
  computeNormalizedProgress,
  computeRubberBandedTrackX,
  computeTrackOffset,
  findSegmentIndexAtX,
  interpolateSegmentWidth,
  resolveSwipeTargetIndex,
  type SegmentRect,
} from "./segmentedSlider";

// Mirrors variable-width preset tabs: Semua | Bali | Sari | Kasur (4px gap)
const VARIABLE_SEGMENTS: SegmentRect[] = [
  { left: 4, width: 80 }, // center: 44, right: 84
  { left: 88, width: 56 }, // center: 116, right: 144
  { left: 148, width: 56 }, // center: 176, right: 204
  { left: 208, width: 72 }, // center: 244, right: 280
];

describe("applyRubberBand", () => {
  it("returns 0 for non-positive overshoot", () => {
    expect(applyRubberBand(0, 4)).toBe(0);
    expect(applyRubberBand(-12, 4)).toBe(0);
  });

  it("increases monotonically and never exceeds maxShift", () => {
    const small = applyRubberBand(6, 4);
    const medium = applyRubberBand(30, 4);
    const huge = applyRubberBand(1000, 4);

    expect(small).toBeGreaterThan(0);
    expect(medium).toBeGreaterThan(small);
    expect(medium).toBeLessThan(4);
    expect(huge).toBeGreaterThan(medium);
    expect(huge).toBeLessThanOrEqual(4);
  });
});

describe("interpolateSegmentWidth", () => {
  it("handles empty and single-element arrays", () => {
    expect(interpolateSegmentWidth([], 50)).toBe(0);
    expect(interpolateSegmentWidth([{ left: 10, width: 64 }], 200)).toBe(64);
  });

  it("returns exact widths at segment centers", () => {
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, 44)).toBeCloseTo(80);
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, 116)).toBeCloseTo(56);
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, 176)).toBeCloseTo(56);
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, 244)).toBeCloseTo(72);
  });

  it("interpolates linearly between unequal neighboring tabs", () => {
    // Midpoint between Semua center (44, w=80) and Bali center (116, w=56) is 80 -> w=68
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, 80)).toBeCloseTo(68);
    // Midpoint between Sari center (176, w=56) and Kasur center (244, w=72) is 210 -> w=64
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, 210)).toBeCloseTo(64);
  });

  it("clamps width beyond outer segment centers", () => {
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, -100)).toBe(80);
    expect(interpolateSegmentWidth(VARIABLE_SEGMENTS, 500)).toBe(72);
  });
});

describe("findSegmentIndexAtX", () => {
  it("returns -1 for empty input", () => {
    expect(findSegmentIndexAtX([], 20)).toBe(-1);
  });

  it("maps interior positions accurately", () => {
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 20)).toBe(0);
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 110)).toBe(1);
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 180)).toBe(2);
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 250)).toBe(3);
  });

  it("splits gaps cleanly at midpoint boundaries", () => {
    // Gap between Semua (right 84) and Bali (left 88) has midpoint 86
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 85.9)).toBe(0);
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 86.1)).toBe(1);
    // Gap between Sari (right 204) and Kasur (left 208) has midpoint 206
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 205.5)).toBe(2);
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 206.5)).toBe(3);
  });

  it("clamps positions outside track bounds", () => {
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, -500)).toBe(0);
    expect(findSegmentIndexAtX(VARIABLE_SEGMENTS, 999)).toBe(3);
  });
});

describe("computeDragThumb", () => {
  it("aligns cleanly with zero jump at the active segment center", () => {
    const start = computeDragThumb(VARIABLE_SEGMENTS, 44, 3);
    expect(start.left).toBeCloseTo(4);
    expect(start.width).toBeCloseTo(80);
    expect(start.targetIndex).toBe(0);
    expect(start.overshootRatio).toBe(0);
  });

  it("interpolates width and switches target across midpoint boundary", () => {
    const before = computeDragThumb(VARIABLE_SEGMENTS, 80, 3);
    expect(before.width).toBeCloseTo(68);
    expect(before.targetIndex).toBe(0);

    const after = computeDragThumb(VARIABLE_SEGMENTS, 92, 3);
    expect(after.width).toBeLessThan(68);
    expect(after.width).toBeGreaterThan(56);
    expect(after.targetIndex).toBe(1);
  });

  it("applies bounded negative overshootRatio when dragged past left edge", () => {
    const leftEdge = computeDragThumb(VARIABLE_SEGMENTS, -80, 3);
    expect(leftEdge.left).toBeLessThan(4);
    expect(leftEdge.left).toBeGreaterThan(1);
    expect(leftEdge.targetIndex).toBe(0);
    expect(leftEdge.overshootRatio).toBe(-1);
  });

  it("applies bounded positive overshootRatio when dragged past right edge", () => {
    const rightEdge = computeDragThumb(VARIABLE_SEGMENTS, 400, 3);
    expect(rightEdge.left + rightEdge.width).toBeGreaterThan(280);
    expect(rightEdge.left + rightEdge.width).toBeLessThan(283);
    expect(rightEdge.targetIndex).toBe(3);
    expect(rightEdge.overshootRatio).toBe(1);
  });
});

describe("computeNormalizedProgress", () => {
  it("returns 0 for empty or single-segment arrays", () => {
    expect(computeNormalizedProgress([], 50)).toBe(0);
    expect(computeNormalizedProgress([{ left: 4, width: 80 }], 120)).toBe(0);
  });

  it("maps first and last centers to 0 and 1 and interpolates linearly", () => {
    // firstCenter = 44, lastCenter = 244, span = 200
    expect(computeNormalizedProgress(VARIABLE_SEGMENTS, 44)).toBeCloseTo(0);
    expect(computeNormalizedProgress(VARIABLE_SEGMENTS, 144)).toBeCloseTo(0.5);
    expect(computeNormalizedProgress(VARIABLE_SEGMENTS, 244)).toBeCloseTo(1);
  });

  it("clamps positions outside outer centers", () => {
    expect(computeNormalizedProgress(VARIABLE_SEGMENTS, -40)).toBe(0);
    expect(computeNormalizedProgress(VARIABLE_SEGMENTS, 500)).toBe(1);
  });
});

describe("computeTrackOffset", () => {
  it("returns 0 for single slide or non-positive stride", () => {
    expect(computeTrackOffset(0.5, 1, 600)).toBe(0);
    expect(computeTrackOffset(0.5, 5, 0)).toBe(0);
  });

  it("computes clamped negative track translation", () => {
    expect(computeTrackOffset(-0.3, 5, 600)).toBeCloseTo(0);
    expect(computeTrackOffset(0.25, 5, 600)).toBeCloseTo(-600);
    expect(computeTrackOffset(1, 5, 600)).toBeCloseTo(-2400);
    expect(computeTrackOffset(1.4, 5, 600)).toBeCloseTo(-2400);
  });
});

describe("computeRubberBandedTrackX", () => {
  it("passes values through unchanged inside bounds", () => {
    expect(computeRubberBandedTrackX(-600, -2400, 0, 44)).toBe(-600);
    expect(computeRubberBandedTrackX(0, -2400, 0, 44)).toBe(0);
    expect(computeRubberBandedTrackX(-2400, -2400, 0, 44)).toBe(-2400);
  });

  it("applies bounded resistance past both edges", () => {
    const pastStart = computeRubberBandedTrackX(200, -2400, 0, 44);
    expect(pastStart).toBeGreaterThan(0);
    expect(pastStart).toBeLessThanOrEqual(44);

    const pastEnd = computeRubberBandedTrackX(-2600, -2400, 0, 44);
    expect(pastEnd).toBeLessThan(-2400);
    expect(pastEnd).toBeGreaterThanOrEqual(-2444);
  });
});

describe("resolveSwipeTargetIndex", () => {
  it("advances one slide on fast flick and clamps to bounds", () => {
    expect(resolveSwipeTargetIndex(1, 5, -20, -450, 600)).toBe(2);
    expect(resolveSwipeTargetIndex(1, 5, 20, 450, 600)).toBe(0);
    expect(resolveSwipeTargetIndex(0, 5, 20, 500, 600)).toBe(0);
    expect(resolveSwipeTargetIndex(4, 5, -20, -500, 600)).toBe(4);
  });

  it("steps when dragged past 18% threshold and stays otherwise", () => {
    expect(resolveSwipeTargetIndex(2, 5, -60, 0, 600)).toBe(2);
    expect(resolveSwipeTargetIndex(2, 5, -120, 0, 600)).toBe(3);
    expect(resolveSwipeTargetIndex(2, 5, 120, 0, 600)).toBe(1);
  });

  it("supports multi-slide jumps when dragged far", () => {
    expect(resolveSwipeTargetIndex(0, 5, -1100, 0, 600)).toBe(2);
    expect(resolveSwipeTargetIndex(4, 5, 1250, 0, 600)).toBe(2);
  });

  it("handles single-slide carousels safely", () => {
    expect(resolveSwipeTargetIndex(0, 1, -400, -800, 600)).toBe(0);
  });
});
