export interface DeviceCapabilitySnapshot {
  coarsePointer: boolean;
  saveData: boolean;
  effectiveType?: string;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  reducedMotion: boolean;
  legacyMobileOs?: boolean;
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
 * Flags older mobile OS versions (Android <= 11 or iOS/iPadOS <= 15) where
 * WebGL shaders and multi-layer spring animations commonly cause frame drops.
 */
export function isLegacyMobileUserAgent(ua: string): boolean {
  const androidMatch = ua.match(/Android\s+(\d+)/i);
  if (androidMatch) {
    const major = Number(androidMatch[1]);
    if (Number.isFinite(major) && major <= 11) return true;
  }

  const iosMatch = ua.match(/(?:iPhone|CPU(?:\s+iPhone)?)\s+OS\s+(\d+)/i);
  if (iosMatch) {
    const major = Number(iosMatch[1]);
    if (Number.isFinite(major) && major <= 15) return true;
  }

  return false;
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
  if (snapshot.legacyMobileOs) return true;
  if (snapshot.effectiveType === "3g") return true;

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
    legacyMobileOs: isLegacyMobileUserAgent(nav.userAgent ?? ""),
  });
}
