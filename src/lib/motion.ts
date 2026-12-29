/**
 * Centralized motion tokens synchronized with src/styles/tokens.css.
 * Imported across GSAP ScrollTrigger wrappers so timings, easing, and
 * refresh scheduling stay consistent across the entire website.
 */
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const MOTION_DURATION_MS = {
  micro: 160,
  hover: 220,
  gallery: 280,
  editorial: 520,
  headline: 620,
} as const;

export const MOTION_DURATION_S = {
  micro: MOTION_DURATION_MS.micro / 1000,
  hover: MOTION_DURATION_MS.hover / 1000,
  gallery: MOTION_DURATION_MS.gallery / 1000,
  editorial: MOTION_DURATION_MS.editorial / 1000,
  headline: MOTION_DURATION_MS.headline / 1000,
} as const;

export const MOTION_EASE = {
  ui: [0.2, 0.7, 0.2, 1] as const,
  reveal: [0.2, 0.65, 0.25, 1] as const,
  cssUi: "cubic-bezier(0.2, 0.7, 0.2, 1)",
  cssReveal: "cubic-bezier(0.2, 0.65, 0.25, 1)",
} as const;

export const GSAP_EASE = {
  ui: "power2.out",
  reveal: "power3.out",
  scrub: "none",
} as const;

export const MOTION_MEDIA = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  any: "(prefers-reduced-motion: no-preference)",
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)" as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

let pendingRefreshTimer: number | null = null;
let pendingRefreshFrame: number | null = null;

/**
 * Coalesces multiple ScrollTrigger.refresh() requests into a single frame
 * after streamed content or font loading settles. Safe to call on unmount.
 */
export function scheduleScrollTriggerRefresh(delayMs = 0): void {
  if (typeof window === "undefined") return;

  if (pendingRefreshTimer !== null) {
    window.clearTimeout(pendingRefreshTimer);
    pendingRefreshTimer = null;
  }
  if (pendingRefreshFrame !== null) {
    window.cancelAnimationFrame(pendingRefreshFrame);
    pendingRefreshFrame = null;
  }

  const run = () => {
    pendingRefreshFrame = window.requestAnimationFrame(() => {
      pendingRefreshFrame = null;
      ScrollTrigger.refresh();
    });
  };

  if (delayMs > 0) {
    pendingRefreshTimer = window.setTimeout(() => {
      pendingRefreshTimer = null;
      run();
    }, delayMs);
  } else {
    run();
  }
}

export function cancelScheduledScrollTriggerRefresh(): void {
  if (typeof window === "undefined") return;
  if (pendingRefreshTimer !== null) {
    window.clearTimeout(pendingRefreshTimer);
    pendingRefreshTimer = null;
  }
  if (pendingRefreshFrame !== null) {
    window.cancelAnimationFrame(pendingRefreshFrame);
    pendingRefreshFrame = null;
  }
}
