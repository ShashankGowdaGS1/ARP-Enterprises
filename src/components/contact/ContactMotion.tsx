"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

interface ContactMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Restrained entrance strictly on the Contact intro copy.
 * Contact details and form inputs remain immediately accessible and un-animated.
 */
export function ContactMotion({ children, className }: ContactMotionProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;
      const items = root.querySelectorAll("[data-contact-intro]");
      if (items.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          y: 12,
          duration: 0.5,
          stagger: 0.07,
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
