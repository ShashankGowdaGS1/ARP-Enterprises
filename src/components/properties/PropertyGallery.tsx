"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { cn } from "@/lib/cn";
import type { PropertyMedia } from "@/types/property";
import styles from "./PropertyDetail.module.css";

interface PropertyGalleryProps {
  media: readonly PropertyMedia[];
  propertyTitle: string;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

export function PropertyGallery({
  media,
  propertyTitle,
}: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const total = media.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const activePhoto = media[safeIndex];

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  function openLightbox(trigger: HTMLButtonElement | null) {
    lastTriggerRef.current = trigger;
    setLightboxOpen(true);
  }

  function closeLightbox() {
    setLightboxOpen(false);
    lastTriggerRef.current?.focus();
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (total <= 1 || touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta > 0) goPrev();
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
        setActiveIndex((prev) => (prev - 1 + total) % total);
        return;
      }

      if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % total);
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
  }, [lightboxOpen, total]);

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
            aria-label={`Open fullscreen photo viewer for ${propertyTitle}, photo ${safeIndex + 1} of ${total}`}
            className={styles.primaryButton}
          >
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              preload
              sizes="(min-width: 1024px) 78vw, 100vw"
              className={styles.galleryImage}
            />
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
              {safeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={(event) => openLightbox(event.currentTarget)}
              className={styles.viewAllButton}
            >
              <span>{total > 1 ? `View All Photos (${total})` : "View Photo"}</span>
            </button>
          </div>
        </div>

        {total > 1 && (
          <ul className={styles.thumbStrip} aria-label="Property thumbnails">
            {desktopThumbs.map((photo, index) => (
              <li key={`${photo.src}-${index}`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show photo ${index + 1} of ${total}`}
                  aria-current={index === safeIndex ? "true" : undefined}
                  className={cn(
                    styles.thumbButton,
                    index === safeIndex && styles.thumbButtonActive,
                  )}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 220px, 96px"
                    className={styles.galleryImage}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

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
              {safeIndex + 1} / {total}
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
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className={styles.lightboxImage}
              />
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
