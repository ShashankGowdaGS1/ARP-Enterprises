"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface HeroMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Client motion boundary for the homepage hero.
 * Uses gsap.matchMedia to separate desktop scroll-linked parallax from
 * lightweight mobile entrances and respect prefers-reduced-motion.
 */
export function HeroMotion({ children, className }: HeroMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: refined masked entrance + subtle linear scroll-linked image parallax
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl.from("[data-hero-line]", {
            yPercent: 108,
            duration: 0.9,
            stagger: 0.12,
            clearProps: "transform",
          })
            .from(
              "[data-hero-copy]",
              {
                opacity: 0,
                y: 18,
                duration: 0.7,
                ease: "power2.out",
                clearProps: "opacity,transform",
              },
              "-=0.52",
            )
            .from(
              "[data-hero-actions]",
              {
                opacity: 0,
                y: 16,
                duration: 0.65,
                ease: "power2.out",
                clearProps: "opacity,transform",
              },
              "-=0.5",
            )
            .from(
              "[data-hero-media-reveal]",
              {
                clipPath: "inset(0% 0% 0% 100%)",
                duration: 1.05,
                ease: "power3.inOut",
                clearProps: "clipPath",
              },
              0.08,
            )
            .from(
              "[data-hero-media-scale]",
              {
                scale: 1.08,
                duration: 1.25,
                ease: "power2.out",
                clearProps: "transform",
              },
              0.08,
            )
            .from(
              "[data-hero-caption]",
              {
                opacity: 0,
                duration: 0.5,
                ease: "power1.out",
                clearProps: "opacity",
              },
              "-=0.35",
            );

          // Linear scrubbed parallax inside the cropped right media frame (no pinning)
          gsap.fromTo(
            "[data-hero-parallax]",
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: scopeRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        },
      );

      // Mobile & tablet: brief, lightweight entrance without scroll parallax or pinning
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

          tl.from("[data-hero-line]", {
            yPercent: 100,
            duration: 0.65,
            stagger: 0.09,
            clearProps: "transform",
          })
            .from(
              "[data-hero-copy]",
              {
                opacity: 0,
                y: 12,
                duration: 0.5,
                clearProps: "opacity,transform",
              },
              "-=0.38",
            )
            .from(
              "[data-hero-actions]",
              {
                opacity: 0,
                y: 10,
                duration: 0.45,
                clearProps: "opacity,transform",
              },
              "-=0.34",
            )
            .from(
              "[data-hero-media-reveal]",
              {
                clipPath: "inset(100% 0% 0% 0%)",
                duration: 0.75,
                ease: "power3.out",
                clearProps: "clipPath",
              },
              "-=0.3",
            )
            .from(
              "[data-hero-caption]",
              {
                opacity: 0,
                duration: 0.4,
                clearProps: "opacity",
              },
              "-=0.2",
            );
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
      aria-labelledby="hero-heading"
      className={className}
    >
      {children}
    </section>
  );
}
