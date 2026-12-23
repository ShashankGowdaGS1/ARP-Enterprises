"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ConstructionMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-driven narrative for the Construction & Development page.
 * - Scrubbed hero image depth & scrubbed vertical process progress line.
 * - Progressive stage highlight using active data attributes (all text legible
 *   at full contrast even when motion is disabled).
 * - No pinning, forced snapping, or scroll-jacking.
 */
export function ConstructionMotion({
  children,
  className,
}: ConstructionMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const heroBg = root.querySelector("[data-construction-hero-bg]");
      const capabilityMasks = root.querySelectorAll("[data-cap-mask]");
      const progressLine = root.querySelector("[data-process-progress]");
      const stages = root.querySelectorAll<HTMLElement>("[data-process-stage]");
      const mm = gsap.matchMedia();

      // Desktop: subtle hero parallax, crisp architectural masks, scrubbed vertical progress
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (heroBg) {
            gsap.fromTo(
              heroBg,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-construction-hero]",
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }

          capabilityMasks.forEach((mask, index) => {
            gsap.from(mask, {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.85,
              delay: (index % 2) * 0.08,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: mask,
                start: "top 86%",
                once: true,
              },
            });
          });

          if (progressLine) {
            gsap.fromTo(
              progressLine,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-process-list]",
                  start: "top 78%",
                  end: "bottom 58%",
                  scrub: true,
                },
              },
            );
          }

          stages.forEach((stage) => {
            ScrollTrigger.create({
              trigger: stage,
              start: "top 72%",
              onEnter: () => stage.setAttribute("data-stage-active", "true"),
              onLeaveBack: () =>
                stage.setAttribute("data-stage-active", "false"),
            });

            gsap.from(stage, {
              x: -10,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: stage,
                start: "top 85%",
                once: true,
              },
            });
          });
        },
      );

      // Mobile & tablet: lightweight natural vertical reveals without parallax
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          capabilityMasks.forEach((mask) => {
            gsap.from(mask, {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.55,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: mask,
                start: "top 88%",
                once: true,
              },
            });
          });

          stages.forEach((stage) => {
            ScrollTrigger.create({
              trigger: stage,
              start: "top 78%",
              onEnter: () => stage.setAttribute("data-stage-active", "true"),
              onLeaveBack: () =>
                stage.setAttribute("data-stage-active", "false"),
            });
          });
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef },
  );

  return (
    <main ref={scopeRef} id="main-content" className={className}>
      {children}
    </main>
  );
}
