"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { PropertyVideo } from "@/types/property";
import styles from "./PropertyDetail.module.css";

interface PropertyVideoWalkthroughProps {
  videos: readonly PropertyVideo[];
  propertyTitle: string;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function PropertyVideoWalkthrough({
  videos,
  propertyTitle,
}: PropertyVideoWalkthroughProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (videos.length === 0) return null;

  const safeIndex = Math.min(activeIndex, videos.length - 1);
  const video = videos[safeIndex];
  const orientation = video.orientation ?? "landscape";
  const hasRealSource = Boolean(video.url && video.url !== "#");

  function selectVideo(index: number) {
    setActiveIndex(index);
    setPlaying(false);
    setHasError(false);
  }

  return (
    <section
      className={styles.detailBlock}
      aria-labelledby="property-video-heading"
      data-detail-section
    >
      <h2 id="property-video-heading" className={styles.sectionHeading}>
        Video Walkthrough
      </h2>

      <div
        className={cn(
          styles.videoFrame,
          orientation === "portrait" && styles.videoFramePortrait,
          orientation === "square" && styles.videoFrameSquare,
        )}
      >
        {playing && hasRealSource && !hasError ? (
          <video
            src={video.url}
            poster={video.posterUrl}
            controls
            playsInline
            preload="none"
            autoPlay
            onError={() => setHasError(true)}
            className={styles.videoElement}
            aria-label={video.title ?? `${propertyTitle} video walkthrough`}
          >
            Your browser does not support video playback.
          </video>
        ) : (
          <div className={styles.videoPosterWrap}>
            <Image
              src={video.posterUrl}
              alt={video.alt ?? `${propertyTitle} walkthrough preview frame`}
              fill
              unoptimized={video.posterUrl.startsWith("/api/private-review/")}
              sizes="(min-width: 1024px) 62vw, 100vw"
              className={styles.galleryImage}
            />
            <div className={styles.videoOverlay}>
              {hasError ? (
                <p className={styles.videoErrorText} role="alert">
                  Video preview could not be loaded right now.
                </p>
              ) : !hasRealSource ? (
                <p className={styles.videoErrorText}>
                  Video walkthrough poster preview (video playback disabled in
                  sample mode).
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setHasError(false);
                    setPlaying(true);
                  }}
                  aria-label={`Play ${video.title ?? "property walkthrough video"}`}
                  className={styles.videoPlayButton}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    width={22}
                    height={22}
                  >
                    <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />
                  </svg>
                  <span>
                    Play walkthrough
                    {video.durationSec
                      ? ` (${formatDuration(video.durationSec)})`
                      : ""}
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {videos.length > 1 && (
        <div className={styles.videoTabs} role="tablist" aria-label="Videos">
          {videos.map((item, index) => (
            <button
              key={`${item.posterUrl}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === safeIndex}
              onClick={() => selectVideo(index)}
              className={cn(
                styles.videoTab,
                index === safeIndex && styles.videoTabActive,
              )}
            >
              {item.title ?? `Video ${index + 1}`}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
