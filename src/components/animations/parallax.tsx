"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils/cn";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "vertical" | "horizontal";
}

export function Parallax({
  children,
  className,
  speed = 10,
  direction = "vertical",
}: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const content = contentRef.current;

      if (!container || !content) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const isVertical = direction === "vertical";

          gsap.fromTo(
            content,
            {
              xPercent: isVertical ? 0 : -speed,
              yPercent: isVertical ? -speed : 0,
            },
            {
              xPercent: isVertical ? 0 : speed,
              yPercent: isVertical ? speed : 0,

              ease: "none",

              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
                invalidateOnRefresh: true,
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
      scope: containerRef,
      dependencies: [speed, direction],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden",
        className
      )}
    >
      <div
        ref={contentRef}
        className="h-full w-full"
      >
        {children}
      </div>
    </div>
  );
}