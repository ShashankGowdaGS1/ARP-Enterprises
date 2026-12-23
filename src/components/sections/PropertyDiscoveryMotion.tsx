"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface PropertyDiscoveryMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * ScrollTrigger motion wrapper scoped strictly to the category discovery media.
 * Search controls stay outside this wrapper so interaction is never delayed,
 * and category titles are never masked or concealed by animations.
 */
export function PropertyDiscoveryMotion({
  children,
  className,
}: PropertyDiscoveryMotionProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const hasMasks = root.querySelectorAll("[data-discovery-mask]").length > 0;
      const hasParallax =
        root.querySelectorAll("[data-discovery-parallax]").length > 0;

      if (!hasMasks && !hasParallax) return;

      const mm = gsap.matchMedia();

      // Desktop: staggered image-mask reveal + restrained featured-image parallax
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (hasMasks) {
            gsap.from("[data-discovery-mask]", {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: root,
                start: "top 85%",
                once: true,
              },
            });
          }

          if (hasParallax) {
            gsap.fromTo(
              "[data-discovery-parallax]",
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-discovery-featured]",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
        },
      );

      // Mobile & tablet: brief image-mask reveal only (no parallax)
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (hasMasks) {
            gsap.from("[data-discovery-mask]", {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: root,
                start: "top 90%",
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
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
