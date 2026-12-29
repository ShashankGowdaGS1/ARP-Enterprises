"use client";

import { useState } from "react";
import styles from "./PropertyDetail.module.css";

interface SharePropertyButtonProps {
  title: string;
  shareUrl?: string;
}

export function SharePropertyButton({
  title,
  shareUrl,
}: SharePropertyButtonProps) {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">("idle");

  async function handleShare() {
    const url = shareUrl ?? window.location.href;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share sheet unavailable — fall back silently
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setFeedback("copied");
      window.setTimeout(() => setFeedback("idle"), 2500);
    } catch {
      setFeedback("failed");
      window.setTimeout(() => setFeedback("idle"), 2500);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className={styles.shareButton}
      aria-live="polite"
    >
      <svg
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        width={15}
        height={15}
      >
        <circle cx="13.5" cy="4.25" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="4.5" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="13.5" cy="13.75" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M6.3 8.1l5.4-2.9M6.3 9.9l5.4 2.9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span>
        {feedback === "copied"
          ? "Link copied"
          : feedback === "failed"
            ? "Copy unavailable"
            : "Share property"}
      </span>
    </button>
  );
}
