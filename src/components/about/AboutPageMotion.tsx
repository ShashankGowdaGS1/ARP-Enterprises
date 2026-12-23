"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface AboutPageMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Restrained ScrollTrigger choreography for the About Us page:
 * - Editorial masked heading reveal on load.
 * - Image-mask transitions & subtle scrubbed parallax.
 * - Purposeful regional corridor reveal.
 * All content remains readable without animation and respects reduced motion.
 */
export function AboutPageMotion({ children, className }: AboutPageMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const lines = root.querySelectorAll("[data-about-hero-line]");
      const masks = root.querySelectorAll("[data-about-page-mask]");
      const parallaxes = root.querySelectorAll("[data-about-page-parallax]");
      const corridorLine = root.querySelector("[data-corridor-line]");
      const blocks = root.querySelectorAll("[data-about-page-block]");

      const mm = gsap.matchMedia();

      // Desktop: editorial line reveal, masks, subtle linear parallax, corridor line reveal
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (lines.length > 0) {
            gsap.from(lines, {
              yPercent: 105,
              duration: 0.85,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            });
          }

          masks.forEach((mask) => {
            gsap.from(mask, {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: mask,
                start: "top 86%",
                once: true,
              },
            });
          });

          parallaxes.forEach((layer) => {
            gsap.fromTo(
              layer,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: layer.parentElement ?? layer,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

          if (corridorLine) {
            gsap.fromTo(
              corridorLine,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-presence-section]",
                  start: "top 80%",
                  end: "center 58%",
                  scrub: true,
                },
              },
            );
          }

          blocks.forEach((block) => {
            gsap.from(block, {
              y: 16,
              duration: 0.6,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: block,
                start: "top 86%",
                once: true,
              },
            });
          });
        },
      );

      // Mobile & tablet: lightweight entrances without parallax or scrubbing
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (lines.length > 0) {
            gsap.from(lines, {
              yPercent: 100,
              duration: 0.6,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform",
            });
          }

          masks.forEach((mask) => {
            gsap.from(mask, {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.6,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: mask,
                start: "top 88%",
                once: true,
              },
            });
          });

          blocks.forEach((block) => {
            gsap.from(block, {
              y: 12,
              duration: 0.45,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: block,
                start: "top 88%",
                once: true,
              },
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
