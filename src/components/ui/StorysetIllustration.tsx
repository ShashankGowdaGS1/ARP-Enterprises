"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import styles from "./StorysetIllustration.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface StorysetIllustrationProps {
  src: string;
  width: number;
  height: number;
  attributionHref?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

/**
 * Displays a decorative Storyset SVG directly with preserved transparency and
 * vector fidelity, a subtle one-time entrance reveal honoring reduced motion,
 * and a discreet Storyset attribution link.
 */
export function StorysetIllustration({
  src,
  width,
  height,
  attributionHref = "https://storyset.com/",
  className,
  imageClassName,
  priority = false,
}: StorysetIllustrationProps) {
  const figureRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = figureRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el, {
          y: 12,
          scale: 0.985,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: figureRef },
  );

  return (
    <figure ref={figureRef} className={cn(styles.figure, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static vector SVG served directly to preserve transparency and proportions without raster conversion */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={cn(styles.image, imageClassName)}
      />
      <figcaption className={styles.credit}>
        Illustration by{" "}
        <a
          href={attributionHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.creditLink}
        >
          Storyset
        </a>
      </figcaption>
    </figure>
  );
}
