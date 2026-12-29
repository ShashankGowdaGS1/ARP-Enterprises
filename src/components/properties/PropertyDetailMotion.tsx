"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { scheduleScrollTriggerRefresh } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface PropertyDetailMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Restrained motion boundary for the Property Detail page.
 * Transform-only subtle entrances; never pins content or delays enquiry access.
 */
export function PropertyDetailMotion({
  children,
  className,
}: PropertyDetailMotionProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const hasGallery = Boolean(root.querySelector("[data-detail-gallery]"));
      const sections = root.querySelectorAll("[data-detail-section]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (hasGallery) {
          gsap.from("[data-detail-gallery]", {
            y: 14,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
          });
        }

        sections.forEach((section) => {
          gsap.from(section, {
            y: 12,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              once: true,
            },
          });
        });
      });

      scheduleScrollTriggerRefresh(60);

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
