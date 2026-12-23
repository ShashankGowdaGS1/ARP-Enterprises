"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

interface InsightsMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle transform-only entrance for the Insights listing page.
 * Never hides content and is intentionally omitted on article detail pages.
 */
export function InsightsMotion({ children, className }: InsightsMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;
      const items = root.querySelectorAll("[data-insights-reveal]");
      if (items.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          y: 12,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        });
      });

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
