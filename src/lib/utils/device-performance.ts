import {
  performanceConfig,
  type PerformanceTier,
} from "@/config/performance";

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;

  connection?: {
    saveData?: boolean;
  };
}

export function getPerformanceTier(): PerformanceTier {
  if (typeof window === "undefined") {
    return "medium";
  }

  const device = navigator as NavigatorWithMemory;

  const cores = device.hardwareConcurrency ?? 4;
  const memory = device.deviceMemory;

  const isMobile = window.matchMedia(
    "(max-width: 767px)"
  ).matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const saveData = device.connection?.saveData ?? false;

  if (reducedMotion || saveData) {
    return "low";
  }

  if (
    cores <= 2 ||
    (memory !== undefined && memory <= 2)
  ) {
    return "low";
  }

  if (isMobile) {
    return "medium";
  }

  if (
    cores >= 12 &&
    memory !== undefined &&
    memory >= 8
  ) {
    return "high";
  }

  return "medium";
}

export function getPerformanceSettings() {
  const tier = getPerformanceTier();

  return performanceConfig[tier];
}

export function getDevicePixelRatio(): number {
  if (typeof window === "undefined") {
    return 1;
  }

  const settings = getPerformanceSettings();

  return Math.min(
    window.devicePixelRatio || 1,
    settings.maxDpr
  );
}