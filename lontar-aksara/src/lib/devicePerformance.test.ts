import { describe, expect, it } from "vitest";
import { isLegacyMobileUserAgent, isLowPowerDevice } from "./devicePerformance";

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

  it("flags 3g touch connections and legacy mobile OS versions as low-power", () => {
    expect(
      isLowPowerDevice({
        coarsePointer: true,
        saveData: false,
        effectiveType: "3g",
        deviceMemory: 8,
        hardwareConcurrency: 8,
        reducedMotion: false,
      }),
    ).toBe(true);

    expect(
      isLowPowerDevice({
        coarsePointer: true,
        saveData: false,
        effectiveType: "4g",
        deviceMemory: 8,
        hardwareConcurrency: 8,
        reducedMotion: false,
        legacyMobileOs: true,
      }),
    ).toBe(true);
  });
});

describe("isLegacyMobileUserAgent", () => {
  it("flags Android <= 11 and iOS <= 15 while keeping modern devices full-fidelity", () => {
    expect(
      isLegacyMobileUserAgent(
        "Mozilla/5.0 (Linux; Android 10; Redmi Note 8) AppleWebKit/537.36 Chrome/120.0.0.0 Mobile Safari/537.36",
      ),
    ).toBe(true);
    expect(
      isLegacyMobileUserAgent(
        "Mozilla/5.0 (Linux; Android 11; SM-A505F) AppleWebKit/537.36 Chrome/120.0.0.0 Mobile Safari/537.36",
      ),
    ).toBe(true);
    expect(
      isLegacyMobileUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 14_7 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
      ),
    ).toBe(true);
    expect(
      isLegacyMobileUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 15_8 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
      ),
    ).toBe(true);
    expect(
      isLegacyMobileUserAgent(
        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36",
      ),
    ).toBe(false);
    expect(
      isLegacyMobileUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
      ),
    ).toBe(false);
  });
});
