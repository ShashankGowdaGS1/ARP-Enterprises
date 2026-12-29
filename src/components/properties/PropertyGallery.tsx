"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { cn } from "@/lib/cn";
import { MOTION_DURATION_MS, prefersReducedMotion } from "@/lib/motion";
import type { PropertyMedia } from "@/types/property";
import styles from "./PropertyDetail.module.css";

interface PropertyGalleryProps {
  media: readonly PropertyMedia[];
  propertyTitle: string;
}

interface IncomingState {
  index: number;
  reqId: number;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

export function PropertyGallery({
  media,
  propertyTitle,
}: PropertyGalleryProps) {
  const total = media.length;

  // `displayedIndex` stays visible until `incoming` finishes decoding.
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [incoming, setIncoming] = useState<IncomingState | null>(null);
  const [incomingReady, setIncomingReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const requestIdRef = useRef(0);
  const commitTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const safeDisplayedIndex =
    total > 0 ? Math.min(displayedIndex, total - 1) : 0;
  const activePhoto = media[safeDisplayedIndex];
  const incomingPhoto =
    incoming !== null && incoming.index < total ? media[incoming.index] : null;

  // Highlight requested thumbnail/counter immediately for responsive feedback
  const selectedIndex =
    incoming !== null && incoming.index < total
      ? incoming.index
      : safeDisplayedIndex;

  const clearCommitTimer = useCallback(() => {
    if (commitTimerRef.current !== null) {
      window.clearTimeout(commitTimerRef.current);
      commitTimerRef.current = null;
    }
  }, []);

  const navigateTo = useCallback(
    (targetIndex: number) => {
      if (total <= 1) return;
      const normalized = ((targetIndex % total) + total) % total;
      if (normalized === safeDisplayedIndex && incoming === null) return;

      clearCommitTimer();
      requestIdRef.current += 1;
      const nextReqId = requestIdRef.current;
      setLoadError(null);

      // Re-selecting the currently displayed photo cancels any pending load
      if (normalized === safeDisplayedIndex) {
        setIncoming(null);
        setIncomingReady(false);
        return;
      }

      setIncomingReady(false);
      setIncoming({ index: normalized, reqId: nextReqId });
    },
    [total, safeDisplayedIndex, incoming, clearCommitTimer],
  );

  const goPrev = useCallback(() => {
    navigateTo(selectedIndex - 1);
  }, [navigateTo, selectedIndex]);

  const goNext = useCallback(() => {
    navigateTo(selectedIndex + 1);
  }, [navigateTo, selectedIndex]);

  const handleIncomingLoad = useCallback(
    (reqId: number, targetIdx: number, imgEl: HTMLImageElement) => {
      const finalize = () => {
        if (requestIdRef.current !== reqId) return;

        if (prefersReducedMotion()) {
          setDisplayedIndex(targetIdx);
          setIncoming(null);
          setIncomingReady(false);
          return;
        }

        // Paint hidden incoming frame first, then transition opacity cleanly
        window.requestAnimationFrame(() => {
          if (requestIdRef.current !== reqId) return;
          setIncomingReady(true);
          clearCommitTimer();
          commitTimerRef.current = window.setTimeout(() => {
            if (requestIdRef.current !== reqId) return;
            setDisplayedIndex(targetIdx);
            setIncoming(null);
            setIncomingReady(false);
          }, MOTION_DURATION_MS.gallery);
        });
      };

      if (typeof imgEl.decode === "function") {
        imgEl.decode().then(finalize).catch(finalize);
      } else {
        finalize();
      }
    },
    [clearCommitTimer],
  );

  const handleIncomingError = useCallback((reqId: number) => {
    if (requestIdRef.current !== reqId) return;
    setIncoming(null);
    setIncomingReady(false);
    setLoadError(
      "Could not load the selected photo. Showing the previous image.",
    );
  }, []);

  // Preload ONLY adjacent slides (prev & next), never the entire gallery
  useEffect(() => {
    if (total <= 1 || typeof window === "undefined") return;
    const prevIdx = (safeDisplayedIndex - 1 + total) % total;
    const nextIdx = (safeDisplayedIndex + 1) % total;
    const preloadUrls = new Set<string>();
    if (media[prevIdx]?.src) preloadUrls.add(media[prevIdx].src);
    if (media[nextIdx]?.src) preloadUrls.add(media[nextIdx].src);

    preloadUrls.forEach((src) => {
      const preloader = new window.Image();
      preloader.src = src;
    });
  }, [safeDisplayedIndex, total, media]);

  useEffect(() => {
    return () => {
      clearCommitTimer();
    };
  }, [clearCommitTimer]);

  function openLightbox(trigger: HTMLButtonElement | null) {
    lastTriggerRef.current = trigger;
    setLightboxOpen(true);
  }

  function closeLightbox() {
    setLightboxOpen(false);
    lastTriggerRef.current?.focus();
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    touchStartXRef.current = touch?.clientX ?? null;
    touchStartYRef.current = touch?.clientY ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (
      total <= 1 ||
      touchStartXRef.current === null ||
      touchStartYRef.current === null
    ) {
      return;
    }
    const touch = event.changedTouches[0];
    const endX = touch?.clientX ?? touchStartXRef.current;
    const endY = touch?.clientY ?? touchStartYRef.current;
    const deltaX = endX - touchStartXRef.current;
    const deltaY = endY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    // Ignore vertical scrolling gestures or tiny taps
    if (Math.abs(deltaX) < 48 || Math.abs(deltaY) > Math.abs(deltaX)) return;
    if (deltaX > 0) goPrev();
    else goNext();
  }

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setLightboxOpen(false);
        lastTriggerRef.current?.focus();
        return;
      }

      if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        goPrev();
        return;
      }

      if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key !== "Tab" || !lightboxRef.current) return;
      const focusables = Array.from(
        lightboxRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (el) =>
          el.getClientRects().length > 0 &&
          window.getComputedStyle(el).visibility !== "hidden",
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, total, goPrev, goNext]);

  if (!activePhoto) {
    return null;
  }

  const desktopThumbs = media.slice(0, 4);

  return (
    <div className={styles.gallerySection} data-detail-gallery>
      <div
        className={cn(styles.galleryGrid, total > 1 && styles.galleryGridMulti)}
      >
        <div
          className={styles.primaryStage}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={(event) => openLightbox(event.currentTarget)}
            aria-label={`Open fullscreen photo viewer for ${propertyTitle}, photo ${selectedIndex + 1} of ${total}`}
            className={styles.primaryButton}
          >
            {/* Base layer: currently visible decoded photo (never unmounted early) */}
            <div className={styles.galleryLayerBase}>
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                preload
                unoptimized={activePhoto.src.startsWith(
                  "/api/private-review/",
                )}
                sizes="(min-width: 1024px) 78vw, 100vw"
                className={styles.galleryImage}
              />
            </div>

            {/* Incoming layer: loads invisibly, crossfades in ONLY after decode */}
            {incomingPhoto && incoming && (
              <div
                key={`in-${incomingPhoto.src}-${incoming.reqId}`}
                className={cn(
                  styles.galleryLayerIncoming,
                  incomingReady && styles.galleryLayerIncomingReady,
                )}
                aria-hidden="true"
              >
                <Image
                  src={incomingPhoto.src}
                  alt=""
                  fill
                  unoptimized={incomingPhoto.src.startsWith(
                    "/api/private-review/",
                  )}
                  sizes="(min-width: 1024px) 78vw, 100vw"
                  className={styles.galleryImage}
                  onLoad={(event) =>
                    handleIncomingLoad(
                      incoming.reqId,
                      incoming.index,
                      event.currentTarget,
                    )
                  }
                  onError={() => handleIncomingError(incoming.reqId)}
                />
              </div>
            )}
          </button>

          {total > 1 && (
            <div className={styles.mobileNavControls}>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className={styles.navArrowButton}
              >
                <svg
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  width={18}
                  height={18}
                >
                  <path
                    d="M11.25 4.5L6.75 9l4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className={styles.navArrowButton}
              >
                <svg
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  width={18}
                  height={18}
                >
                  <path
                    d="M6.75 4.5L11.25 9l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}

          <div className={styles.galleryBar}>
            <span className={styles.counterPill} aria-live="polite">
              {selectedIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={(event) => openLightbox(event.currentTarget)}
              className={styles.viewAllButton}
            >
              <span>
                {total > 1 ? `View All Photos (${total})` : "View Photo"}
              </span>
            </button>
          </div>
        </div>

        {total > 1 && (
          <ul className={styles.thumbStrip} aria-label="Property thumbnails">
            {desktopThumbs.map((photo, index) => (
              <li key={`${photo.src}-${index}`}>
                <button
                  type="button"
                  onClick={() => navigateTo(index)}
                  aria-label={`Show photo ${index + 1} of ${total}`}
                  aria-current={index === selectedIndex ? "true" : undefined}
                  className={cn(
                    styles.thumbButton,
                    index === selectedIndex && styles.thumbButtonActive,
                  )}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized={photo.src.startsWith("/api/private-review/")}
                    sizes="(min-width: 1024px) 220px, 96px"
                    className={styles.galleryImage}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {loadError && (
        <p className={styles.galleryErrorNote} role="status" aria-live="polite">
          {loadError}
        </p>
      )}

      {activePhoto.caption && (
        <p className={styles.galleryCaption}>{activePhoto.caption}</p>
      )}

      {lightboxOpen && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${propertyTitle} photo gallery`}
          className={styles.lightboxBackdrop}
        >
          <div className={styles.lightboxHeader}>
            <span className={styles.lightboxCounter} aria-live="polite">
              {selectedIndex + 1} / {total}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className={styles.lightboxClose}
            >
              <svg
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                width={18}
                height={18}
              >
                <path
                  d="M4.5 4.5l9 9M13.5 4.5l-9 9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div
            className={styles.lightboxStage}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {total > 1 && (
              <div className={styles.mobileNavControls}>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className={styles.navArrowButton}
                >
                  <svg
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                    width={18}
                    height={18}
                  >
                    <path
                      d="M11.25 4.5L6.75 9l4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className={styles.navArrowButton}
                >
                  <svg
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                    width={18}
                    height={18}
                  >
                    <path
                      d="M6.75 4.5L11.25 9l-4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            )}

            <div className={styles.lightboxImageWrap}>
              <div className={styles.galleryLayerBase}>
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  unoptimized={activePhoto.src.startsWith(
                    "/api/private-review/",
                  )}
                  sizes="100vw"
                  className={styles.lightboxImage}
                />
              </div>
              {incomingPhoto && incoming && (
                <div
                  key={`lb-in-${incomingPhoto.src}-${incoming.reqId}`}
                  className={cn(
                    styles.galleryLayerIncoming,
                    incomingReady && styles.galleryLayerIncomingReady,
                  )}
                  aria-hidden="true"
                >
                  <Image
                    src={incomingPhoto.src}
                    alt=""
                    fill
                    unoptimized={incomingPhoto.src.startsWith(
                      "/api/private-review/",
                    )}
                    sizes="100vw"
                    className={styles.lightboxImage}
                  />
                </div>
              )}
            </div>
          </div>

          <div className={styles.lightboxFooter}>
            {activePhoto.caption ?? activePhoto.alt}
          </div>
        </div>
      )}
    </div>
  );
}
