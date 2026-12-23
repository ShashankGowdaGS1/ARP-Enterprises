"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface SellPropertyMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle GSAP entrance scoped solely to the Sell Property intro copy.
 * Keeps the form immediately visible and completely free of motion interference.
 */
export function SellPropertyMotion({
  children,
  className,
}: SellPropertyMotionProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const items = root.querySelectorAll("[data-sell-intro]");
      if (items.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          y: 14,
          duration: 0.55,
          stagger: 0.08,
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
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
