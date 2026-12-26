"use client";

import type { ReactNode } from "react";

import {
  ThemeProvider,
} from "./theme-provider";

import {
  SmoothScrollProvider,
} from "./smooth-scroll-provider";

import {
  PerformanceProvider,
} from "./performance-provider";

import {
  CustomCursor,
} from "@/components/animations/custom-cursor";

import {
  usePerformance,
} from "@/hooks/use-performance";

import "@/styles/cursor.css";

interface ProvidersProps {
  children: ReactNode;
}

function InteractiveEffects() {
  const { settings } = usePerformance();

  if (!settings.enableCustomCursor) {
    return null;
  }

  return <CustomCursor />;
}

export function Providers({
  children,
}: ProvidersProps) {
  return (
    <ThemeProvider>

      <PerformanceProvider>

        <SmoothScrollProvider>

          <InteractiveEffects />

          {children}

        </SmoothScrollProvider>

      </PerformanceProvider>

    </ThemeProvider>
  );
}