"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import {
  cancelScheduledScrollTriggerRefresh,
  scheduleScrollTriggerRefresh,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Ensures forward route transitions land instantaneously at scroll top (y = 0)
 * before paint and refreshes ScrollTrigger geometry cleanly after layout and
 * fonts settle — even on streamed Suspense routes, mobile Safari, and PWAs.
 *
 * Preserves:
 * - Normal browser back/forward scroll restoration (`popstate`).
 * - Intentional same-page hash/anchor link scrolling.
 * - Scroll position during query-parameter filter changes (pathname unchanged).
 */
export function RouteScrollManager() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    function handlePopState() {
      isPopStateRef.current = true;
    }

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) scheduleScrollTriggerRefresh(40);
      });
    }
    return () => {
      active = false;
      cancelScheduledScrollTriggerRefresh();
    };
  }, []);

  useLayoutEffect(() => {
    const previous = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    // Preserve browser/hash restoration on initial document load.
    if (previous === null) return;
    // Ignore re-runs when only search params changed on the same route.
    if (previous === pathname) return;

    const fromPopState = isPopStateRef.current;
    isPopStateRef.current = false;

    const hasHash = Boolean(window.location.hash);

    if (!fromPopState && !hasHash) {
      const root = document.documentElement;
      const inlineBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      root.style.scrollBehavior = inlineBehavior;
    }

    scheduleScrollTriggerRefresh(60);

    return () => {
      cancelScheduledScrollTriggerRefresh();
    };
  }, [pathname]);

  return null;
}
