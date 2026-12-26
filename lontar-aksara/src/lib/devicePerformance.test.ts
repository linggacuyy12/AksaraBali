import { describe, expect, it } from "vitest";
import { isLowPowerDevice } from "./devicePerformance";

describe("isLowPowerDevice", () => {
  it("keeps high-spec desktop devices at full fidelity", () => {
    expect(
      isLowPowerDevice({
        coarsePointer: false,
        saveData: false,
        effectiveType: "4g",
        deviceMemory: 16,
        hardwareConcurrency: 12,
        reducedMotion: false,
      }),
    ).toBe(false);
  });

  it("treats reduced motion or data saver as low-power even on desktop", () => {
    expect(
      isLowPowerDevice({
        coarsePointer: false,
        saveData: false,
        deviceMemory: 16,
        hardwareConcurrency: 12,
        reducedMotion: true,
      }),
    ).toBe(true);

    expect(
      isLowPowerDevice({
        coarsePointer: false,
        saveData: true,
        deviceMemory: 16,
        hardwareConcurrency: 12,
        reducedMotion: false,
      }),
    ).toBe(true);
  });

  it("flags 2g and slow-2g connections as low-power", () => {
    expect(
      isLowPowerDevice({
        coarsePointer: false,
        saveData: false,
        effectiveType: "2g",
        reducedMotion: false,
      }),
    ).toBe(true);

    expect(
      isLowPowerDevice({
        coarsePointer: true,
        saveData: false,
        effectiveType: "slow-2g",
        deviceMemory: 8,
        hardwareConcurrency: 8,
        reducedMotion: false,
      }),
    ).toBe(true);
  });

  it("keeps flagship touch devices at full fidelity", () => {
    expect(
      isLowPowerDevice({
        coarsePointer: true,
        saveData: false,
        effectiveType: "4g",
        deviceMemory: 8,
        hardwareConcurrency: 8,
        reducedMotion: false,
      }),
    ).toBe(false);
  });

  it("flags low-RAM or low-CPU touch devices as low-power", () => {
    expect(
      isLowPowerDevice({
        coarsePointer: true,
        saveData: false,
        deviceMemory: 4,
        hardwareConcurrency: 8,
        reducedMotion: false,
      }),
    ).toBe(true);

    expect(
      isLowPowerDevice({
        coarsePointer: true,
        saveData: false,
        deviceMemory: 8,
        hardwareConcurrency: 4,
        reducedMotion: false,
      }),
    ).toBe(true);
  });

  it("does not misclassify browsers that omit deviceMemory and connection APIs", () => {
    expect(
      isLowPowerDevice({
        coarsePointer: true,
        saveData: false,
        hardwareConcurrency: 6,
        reducedMotion: false,
      }),
    ).toBe(false);
  });
});
