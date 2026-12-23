"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface AboutMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * ScrollTrigger motion wrapper scoped to the "About ARP Enterprises" section.
 * Guards optional media selectors and keeps copy visible regardless of scroll
 * position or interrupted animations.
 */
export function AboutMotion({ children, className }: AboutMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const hasMask = Boolean(root.querySelector("[data-about-mask]"));
      const hasParallax = Boolean(root.querySelector("[data-about-parallax]"));
      const hasLines = root.querySelectorAll("[data-about-line]").length > 0;
      const hasItems = root.querySelectorAll("[data-about-item]").length > 0;

      const mm = gsap.matchMedia();

      // Desktop: image-mask reveal, slight linear parallax, staggered headline/content
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (hasMask) {
            gsap.from("[data-about-mask]", {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: "[data-about-media]",
                start: "top 84%",
                once: true,
              },
            });
          }

          if (hasParallax) {
            gsap.fromTo(
              "[data-about-parallax]",
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-about-media]",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }

          if (hasLines) {
            gsap.from("[data-about-line]", {
              yPercent: 105,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: "[data-about-content]",
                start: "top 84%",
                once: true,
              },
            });
          }

          if (hasItems) {
            gsap.from("[data-about-item]", {
              y: 16,
              duration: 0.6,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: "[data-about-content]",
                start: "top 82%",
                once: true,
              },
            });
          }
        },
      );

      // Mobile & tablet: lightweight mask + understated staggered reveal (no parallax)
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (hasMask) {
            gsap.from("[data-about-mask]", {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.65,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: "[data-about-media]",
                start: "top 88%",
                once: true,
              },
            });
          }

          if (hasLines) {
            gsap.from("[data-about-line]", {
              yPercent: 100,
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: "[data-about-content]",
                start: "top 88%",
                once: true,
              },
            });
          }

          if (hasItems) {
            gsap.from("[data-about-item]", {
              y: 12,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: "[data-about-content]",
                start: "top 86%",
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
      aria-labelledby="about-arp-heading"
      className={className}
    >
      {children}
    </section>
  );
}
