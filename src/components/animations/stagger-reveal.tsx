"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils/cn";

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  stagger?: number;
  distance?: number;
  once?: boolean;
}

export function StaggerReveal({
  children,
  className,
  duration = 0.9,
  delay = 0,
  stagger = 0.1,
  distance = 40,
  once = true,
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const items = Array.from(container.children);

          if (!items.length) return;

          gsap.fromTo(
            items,
            {
              opacity: 0,
              y: distance,
            },
            {
              opacity: 1,
              y: 0,
              duration,
              delay,
              stagger,
              ease: "power4.out",

              scrollTrigger: {
                trigger: container,
                start: "top 85%",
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
      scope: containerRef,
      dependencies: [
        duration,
        delay,
        stagger,
        distance,
        once,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={cn(className)}
    >
      {children}
    </div>
  );
}