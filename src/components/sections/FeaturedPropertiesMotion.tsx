"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { scheduleScrollTriggerRefresh } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FeaturedPropertiesMotionProps {
  children: ReactNode;
  className?: string;
  headingId: string;
  count: number;
}

/**
 * ScrollTrigger choreography matched to the original Phase 1 style:
 * - Desktop: image-mask reveal (`clipPath: inset(0% 0% 100% 0%)`, inheriting
 *   the container's native `border-radius` so corners never pop) + card lift.
 * - Mobile & tablet: lightweight lift preserving horizontal swipe.
 */
export function FeaturedPropertiesMotion({
  children,
  className,
  headingId,
  count,
}: FeaturedPropertiesMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const mediaFrames = root.querySelectorAll("[data-featured-media]");
      const cards = root.querySelectorAll("[data-featured-card]");
      if (mediaFrames.length === 0 && cards.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (mediaFrames.length > 0) {
            gsap.from(mediaFrames, {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: root,
                start: "top 86%",
                once: true,
              },
            });
          }

          if (cards.length > 0) {
            gsap.from(cards, {
              y: 16,
              duration: 0.6,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: root,
                start: "top 86%",
                once: true,
              },
            });
          }
        },
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (cards.length > 0) {
            gsap.from(cards, {
              y: 12,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: root,
                start: "top 90%",
                once: true,
              },
            });
          }
        },
      );

      scheduleScrollTriggerRefresh(60);

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef },
  );

  return (
    <section
      ref={scopeRef}
      aria-labelledby={headingId}
      className={className}
      data-featured-count={count}
    >
      {children}
    </section>
  );
}
