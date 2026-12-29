"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ServicesMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Restrained ScrollTrigger choreography for the Services directory.
 * Applies image-mask reveals, subtle desktop parallax, and editorial text
 * transitions without opacity hiding, pinning, or scroll-jacking.
 */
export function ServicesMotion({ children, className }: ServicesMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const masks = root.querySelectorAll("[data-service-mask]");
      const parallaxes = root.querySelectorAll("[data-service-parallax]");
      const blocks = root.querySelectorAll("[data-service-block]");
      const mm = gsap.matchMedia();

      // Desktop: image mask reveals + subtle scrubbed parallax + crisp text shift
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          masks.forEach((mask) => {
            gsap.from(mask, {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.85,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: mask,
                start: "top 85%",
                once: true,
              },
            });
          });

          parallaxes.forEach((layer) => {
            const triggerEl =
              layer.closest("figure") ?? layer.parentElement ?? layer;
            gsap.fromTo(
              layer,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: triggerEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

          blocks.forEach((block, index) => {
            gsap.from(block, {
              x: index % 2 === 0 ? 16 : -16,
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

      // Mobile & tablet: lightweight mask + brief transform-only text shifts
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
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
