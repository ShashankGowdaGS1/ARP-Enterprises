"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./AboutPage.module.css";

interface BrandArtworkViewerProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Displays the unmodified 3:2 ARP Properties promotional artwork without
 * cropping, overlays, or filters. Clicking opens a clean fullscreen viewer so
 * embedded category text remains fully legible on smaller screens.
 */
export function BrandArtworkViewer({
  src,
  alt,
  width,
  height,
}: BrandArtworkViewerProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function closeViewer() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <figure className={styles.artworkFigure}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Enlarge ARP Properties brand overview artwork"
        className={styles.artworkTrigger}
      >
        <div className={styles.mediaMask} data-about-page-mask>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 52vw, 100vw"
            className={styles.artworkImage}
          />
        </div>
      </button>

      <figcaption className={styles.artworkCaptionRow}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={styles.enlargeButton}
        >
          Tap to enlarge
        </button>
      </figcaption>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ARP Properties brand overview artwork"
          className={styles.artworkModalBackdrop}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
        >
          <div className={styles.artworkModalHeader}>
            <button
              ref={closeRef}
              type="button"
              onClick={closeViewer}
              aria-label="Close enlarged artwork"
              className={styles.artworkModalClose}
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

          <div className={styles.artworkModalBody}>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="100vw"
              className={styles.artworkModalImage}
            />
          </div>
        </div>
      )}
    </figure>
  );
}
