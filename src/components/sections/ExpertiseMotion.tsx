"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ExpertiseMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * ScrollTrigger motion wrapper scoped to the "Our Expertise" section.
 * Keeps all service cards fully legible regardless of scroll progress.
 */
export function ExpertiseMotion({ children, className }: ExpertiseMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const hasMask = Boolean(root.querySelector("[data-expertise-mask]"));
      const hasParallax = Boolean(
        root.querySelector("[data-expertise-parallax]"),
      );
      const hasCards =
        root.querySelectorAll("[data-expertise-card]").length > 0;

      const mm = gsap.matchMedia();

      // Desktop: panorama mask + restrained parallax + staggered card reveal
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (hasMask) {
            gsap.from("[data-expertise-mask]", {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: "[data-expertise-media]",
                start: "top 84%",
                once: true,
              },
            });
          }

          if (hasParallax) {
            gsap.fromTo(
              "[data-expertise-parallax]",
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-expertise-media]",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }

          if (hasCards) {
            gsap.from("[data-expertise-card]", {
              y: 18,
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: "[data-expertise-grid]",
                start: "top 86%",
                once: true,
              },
            });
          }
        },
      );

      // Mobile & tablet: lightweight scroll reveals (no parallax)
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (hasMask) {
            gsap.from("[data-expertise-mask]", {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.65,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: "[data-expertise-media]",
                start: "top 88%",
                once: true,
              },
            });
          }

          if (hasCards) {
            gsap.from("[data-expertise-card]", {
              y: 12,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: "[data-expertise-grid]",
                start: "top 88%",
                once: true,
              },
            });
          }
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef },
  );

  return (
    <section
      ref={scopeRef}
      data-surface="forest"
      aria-labelledby="our-expertise-heading"
      className={className}
    >
      {children}
    </section>
  );
}
