import type { LenisOptions } from "lenis";

export const lenisConfig: LenisOptions = {
  orientation: "vertical",

  gestureOrientation: "vertical",

  smoothWheel: true,

  syncTouch: false,

  lerp: 0.085,

  wheelMultiplier: 0.9,

  touchMultiplier: 1,

  infinite: false,

  autoResize: true,

  autoRaf: false,

  anchors: true,
};