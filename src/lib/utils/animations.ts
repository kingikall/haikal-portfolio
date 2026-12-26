export const ANIMATION = {
  duration: {
    instant: 0.15,
    fast: 0.3,
    normal: 0.6,
    slow: 0.9,
    cinematic: 1.4,
    immersive: 2,
  },

  ease: {
    smooth: "power3.out",
    reveal: "power4.out",
    cinematic: "expo.inOut",
    entrance: "expo.out",
    exit: "power3.in",
    elastic: "elastic.out(1, 0.5)",
  },

  stagger: {
    fast: 0.03,
    normal: 0.06,
    slow: 0.12,
    cinematic: 0.18,
  },

  distance: {
    small: 20,
    medium: 50,
    large: 100,
    immersive: 150,
  },
} as const;

export const MOTION_EASE = {
  smooth: [0.22, 1, 0.36, 1],
  cinematic: [0.76, 0, 0.24, 1],
  entrance: [0.16, 1, 0.3, 1],
  exit: [0.7, 0, 0.84, 0],
} as const;