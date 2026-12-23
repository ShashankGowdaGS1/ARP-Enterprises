/**
 * Framework-neutral motion tokens synchronized with src/styles/tokens.css.
 * Prepared for future GSAP ScrollTrigger and Framer Motion integration.
 * Do not import animation libraries here until explicitly added in a later phase.
 */
export const MOTION_DURATION_MS = {
  fast: 150,
  ui: 220,
  reveal: 650,
} as const;

export const MOTION_DURATION_S = {
  fast: MOTION_DURATION_MS.fast / 1000,
  ui: MOTION_DURATION_MS.ui / 1000,
  reveal: MOTION_DURATION_MS.reveal / 1000,
} as const;

export const MOTION_EASE = {
  ui: [0.2, 0.7, 0.2, 1] as const,
  reveal: [0.2, 0.65, 0.25, 1] as const,
  cssUi: "cubic-bezier(0.2, 0.7, 0.2, 1)",
  cssReveal: "cubic-bezier(0.2, 0.65, 0.25, 1)",
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)" as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
