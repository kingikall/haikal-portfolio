"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

import { usePerformance } from "@/hooks/use-performance";

interface PerformanceProviderProps {
  children: ReactNode;
}

export function PerformanceProvider({
  children,
}: PerformanceProviderProps) {
  const { tier } = usePerformance();

  useEffect(() => {
    const root = document.documentElement;

    root.dataset.performance = tier;

    if (process.env.NODE_ENV === "development") {
      console.info(
        "[Portfolio] Performance tier:",
        tier
      );
    }

    return () => {
      delete root.dataset.performance;
    };
  }, [tier]);

  return <>{children}</>;
}