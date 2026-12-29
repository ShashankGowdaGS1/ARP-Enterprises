"use client";

import { useState } from "react";

interface ShareArticleButtonProps {
  title: string;
}

export function ShareArticleButton({ title }: ShareArticleButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function handleShare() {
    const url = window.location.href;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Cancelled or unavailable — fall back silently
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setStatus("failed");
      window.setTimeout(() => setStatus("idle"), 2500);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-live="polite"
      className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-control-border bg-surface px-4 text-xs font-semibold text-forest transition-colors hover:border-primary hover:bg-ivory-soft"
    >
      <svg
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        width={14}
        height={14}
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
        {status === "copied"
          ? "Link copied"
          : status === "failed"
            ? "Copy unavailable"
            : "Share article"}
      </span>
    </button>
  );
}
