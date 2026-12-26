export interface DeviceCapabilitySnapshot {
  coarsePointer: boolean;
  saveData: boolean;
  effectiveType?: string;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  reducedMotion: boolean;
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithCapabilities extends Navigator {
  connection?: NetworkInformationLike;
  deviceMemory?: number;
}

/**
 * Determines whether heavy optional effects (WebGL shaders, per-letter blurs,
 * idle ambient loops) should step down to lightweight CSS/static equivalents.
 * Desktop devices stay full-fidelity unless reduced-motion or data-saver is on.
 */
export function isLowPowerDevice(snapshot: DeviceCapabilitySnapshot): boolean {
  if (snapshot.reducedMotion || snapshot.saveData) return true;
  if (
    snapshot.effectiveType === "slow-2g" ||
    snapshot.effectiveType === "2g"
  ) {
    return true;
  }
  if (!snapshot.coarsePointer) return false;

  if (
    typeof snapshot.deviceMemory === "number" &&
    snapshot.deviceMemory <= 4
  ) {
    return true;
  }
  if (
    typeof snapshot.hardwareConcurrency === "number" &&
    snapshot.hardwareConcurrency <= 4
  ) {
    return true;
  }
  return false;
}

/**
 * Safely samples browser hardware and network hints without throwing on
 * browsers that omit optional APIs (such as iOS Safari).
 */
export function readDeviceCapability(reducedMotion: boolean): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return reducedMotion;
  }

  const nav = navigator as NavigatorWithCapabilities;
  const coarsePointer =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(pointer: coarse)").matches
      : false;

  return isLowPowerDevice({
    coarsePointer,
    saveData: Boolean(nav.connection?.saveData),
    effectiveType: nav.connection?.effectiveType,
    deviceMemory: nav.deviceMemory,
    hardwareConcurrency: nav.hardwareConcurrency,
    reducedMotion,
  });
}
