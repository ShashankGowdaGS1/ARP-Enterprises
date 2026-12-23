"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function subscribeDisplayMode(callback: () => void) {
  const media = window.matchMedia("(display-mode: standalone)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getStandaloneSnapshot(): boolean {
  const standaloneMedia = window.matchMedia(
    "(display-mode: standalone)",
  ).matches;
  const iosStandalone =
    "standalone" in navigator &&
    Boolean((navigator as { standalone?: boolean }).standalone);
  return standaloneMedia || iosStandalone;
}

function getServerStandaloneSnapshot(): boolean {
  return false;
}

function isIosSafari(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

/**
 * Discreet "Install App" button placed inside the footer.
 * Hidden when already installed, never shows intrusive popups, and provides
 * contextual instructions for iOS Safari when clicked.
 */
export function InstallAppButton() {
  const isStandalone = useSyncExternalStore(
    subscribeDisplayMode,
    getStandaloneSnapshot,
    getServerStandaloneSnapshot,
  );
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [iosSupported, setIosSupported] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleBeforeInstall(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    }

    function handleInstalled() {
      setDeferredPrompt(null);
      setShowIosGuide(false);
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    const frame = requestAnimationFrame(() => {
      setIosSupported(isIosSafari());
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showIosGuide) return;
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowIosGuide(false);
        triggerRef.current?.focus();
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showIosGuide]);

  if (isStandalone || (!deferredPrompt && !iosSupported)) {
    return null;
  }

  async function handleClick() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }

    if (iosSupported) {
      setShowIosGuide(true);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleClick}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-gold/45 bg-transparent px-4 text-xs font-semibold tracking-wide text-gold transition-colors duration-200 hover:border-gold hover:bg-gold/10 lg:min-h-9"
      >
        <svg
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          width={14}
          height={14}
        >
          <path
            d="M9 3v8.5M5.75 8.25 9 11.5l3.25-3.25M3.5 14h11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Install App</span>
      </button>

      {showIosGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-[120] flex items-end justify-center bg-forest/75 p-4 sm:items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowIosGuide(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-border bg-ivory p-6 text-charcoal shadow-2xl">
            <h3
              id="ios-install-title"
              className="font-serif text-2xl font-medium text-forest"
            >
              Add to Home Screen
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              To install <strong>ARP Properties</strong> on your iPhone or iPad:
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-charcoal">
              <li>
                Tap the <strong>Share</strong> icon in Safari&apos;s toolbar.
              </li>
              <li>
                Scroll down and select <strong>Add to Home Screen</strong>.
              </li>
              <li>
                Tap <strong>Add</strong> to confirm.
              </li>
            </ol>
            <button
              ref={closeRef}
              type="button"
              onClick={() => {
                setShowIosGuide(false);
                triggerRef.current?.focus();
              }}
              className="mt-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-ivory hover:bg-primary-hover"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
