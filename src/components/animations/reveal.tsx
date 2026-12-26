"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { ANIMATION } from "@/config/animations";
import { cn } from "@/lib/utils/cn";


interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  delay?: number;
  distance?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className,
  direction = "up",
  duration = ANIMATION.duration.slow,
  delay = 0,
  distance = 40,
  once = true,
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = elementRef.current;

      if (!element) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const directions = {
            up: { x: 0, y: distance },
            down: { x: 0, y: -distance },
            left: { x: distance, y: 0 },
            right: { x: -distance, y: 0 },
            none: { x: 0, y: 0 },
          };

          const position = directions[direction];

          gsap.fromTo(
            element,
            {
              opacity: 0,
              x: position.x,
              y: position.y,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration,
              delay,
              ease: ANIMATION.ease.reveal,

              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once,
                toggleActions: once
                  ? "play none none none"
                  : "play none none reverse",
              },
            }
          );
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      scope: elementRef,
      dependencies: [
        direction,
        duration,
        delay,
        distance,
        once,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={elementRef} className={cn(className)}>
      {children}
    </div>
  );
}