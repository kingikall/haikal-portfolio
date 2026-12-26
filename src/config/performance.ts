export type PerformanceTier = "low" | "medium" | "high";

export interface PerformanceSettings {
  maxDpr: number;
  enableShadows: boolean;
  enablePostProcessing: boolean;
  enableParticles: boolean;
  particleCount: number;
  enableParallax: boolean;
  enableCustomCursor: boolean;
  enableMagnetic: boolean;
}

export const performanceConfig: Record<
  PerformanceTier,
  PerformanceSettings
> = {
  low: {
    maxDpr: 1,
    enableShadows: false,
    enablePostProcessing: false,
    enableParticles: false,
    particleCount: 0,
    enableParallax: false,
    enableCustomCursor: false,
    enableMagnetic: false,
  },

  medium: {
    maxDpr: 1.5,
    enableShadows: false,
    enablePostProcessing: false,
    enableParticles: true,
    particleCount: 150,
    enableParallax: true,
    enableCustomCursor: true,
    enableMagnetic: true,
  },

  high: {
    maxDpr: 2,
    enableShadows: true,
    enablePostProcessing: true,
    enableParticles: true,
    particleCount: 400,
    enableParallax: true,
    enableCustomCursor: true,
    enableMagnetic: true,
  },
};