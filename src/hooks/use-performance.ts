"use client";

import { useSyncExternalStore } from "react";

import {
  performanceConfig,
  type PerformanceTier,
} from "@/config/performance";

import {
  getPerformanceTier,
} from "@/lib/utils/device-performance";

function subscribe(callback: () => void) {
  const mobileQuery = window.matchMedia(
    "(max-width: 767px)"
  );

  const motionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  mobileQuery.addEventListener("change", callback);

  motionQuery.addEventListener("change", callback);

  return () => {
    mobileQuery.removeEventListener("change", callback);

    motionQuery.removeEventListener("change", callback);
  };
}

function getServerSnapshot(): PerformanceTier {
  return "medium";
}

export function usePerformance() {
  const tier = useSyncExternalStore(
    subscribe,
    getPerformanceTier,
    getServerSnapshot
  );

  const settings = performanceConfig[tier];

  return {
    tier,
    settings,

    isLow: tier === "low",
    isMedium: tier === "medium",
    isHigh: tier === "high",
  };
}