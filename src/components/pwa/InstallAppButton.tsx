"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type InstallPlatform =
  | "ios-safari"
  | "ios-other"
  | "android-chromium"
  | "desktop-edge"
  | "desktop-chrome"
  | "desktop-safari"
  | "desktop-firefox"
  | "generic";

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

function detectInstallPlatform(): InstallPlatform {
  if (typeof navigator === "undefined") return "generic";
  const ua = navigator.userAgent;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isIos) {
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    return isSafari ? "ios-safari" : "ios-other";
  }

  if (/Android/.test(ua)) {
    return "android-chromium";
  }

  if (/Edg\//.test(ua)) {
    return "desktop-edge";
  }

  if (/Firefox\//.test(ua)) {
    return "desktop-firefox";
  }

  if (/Safari\//.test(ua) && !/Chrome\/|Chromium\/|Edg\/|OPR\//.test(ua)) {
    return "desktop-safari";
  }

  if (/Chrome\/|Chromium\/|Comet|OPR\/|Brave/i.test(ua)) {
    return "desktop-chrome";
  }

  return "generic";
}

function getInstallInstructions(platform: InstallPlatform): {
  title: string;
  intro: string;
  steps: readonly string[];
  note?: string;
} {
  switch (platform) {
    case "ios-safari":
      return {
        title: "Add to Home Screen",
        intro: "To install ARP Properties on your iPhone or iPad:",
        steps: [
          "Tap the Share icon in Safari's toolbar.",
          "Scroll down and select Add to Home Screen.",
          "Tap Add to confirm.",
        ],
      };
    case "ios-other":
      return {
        title: "Install on iPhone or iPad",
        intro: "Your current browser does not offer direct web app installation on iOS.",
        steps: [
          "Open https://arp-enterprises.vercel.app/ in Safari.",
          "Tap the Share icon and choose Add to Home Screen.",
          "Tap Add to place ARP Properties on your Home Screen.",
        ],
      };
    case "android-chromium":
      return {
        title: "Install ARP Properties",
        intro: "If the automatic prompt does not appear, install directly from your browser menu:",
        steps: [
          "Tap the browser menu button (⋮) in the top corner.",
          "Select Install app or Add to Home screen.",
          "Confirm Install when prompted.",
        ],
        note: "If your browser already shows Open app instead of Install app, ARP Properties is already installed.",
      };
    case "desktop-edge":
      return {
        title: "Install ARP Properties",
        intro: "If the native install prompt is unavailable right now, you can install from Edge:",
        steps: [
          "Look for the App available icon in the right side of the address bar.",
          "Or open Settings and more (···) → Apps → Install this site as an app.",
          "Click Install to launch ARP Properties in its own window.",
        ],
      };
    case "desktop-chrome":
      return {
        title: "Install ARP Properties",
        intro: "If the native install prompt is unavailable right now, you can install directly from your browser:",
        steps: [
          "Click the Install icon inside the right side of the address bar, if shown.",
          "Or open the browser menu (⋮) → Cast, save, and share → Install page as app.",
          "Confirm Install to add ARP Properties to your apps or desktop.",
        ],
        note: "Some Chromium-based browsers (such as Comet) or recently dismissed prompts wait before showing an automatic button. If you see Open in app, ARP Properties is already installed.",
      };
    case "desktop-safari":
      return {
        title: "Add to Dock",
        intro: "Install ARP Properties as a standalone app from macOS Safari:",
        steps: [
          "Open the File menu in Safari's top menu bar (or click Share).",
          "Select Add to Dock…",
          "Click Add to confirm.",
        ],
      };
    case "desktop-firefox":
      return {
        title: "Browser Install Support",
        intro: "Firefox desktop does not currently support standalone web app installation.",
        steps: [
          "Bookmark this page in Firefox for quick access.",
          "Or open https://arp-enterprises.vercel.app/ in Chrome, Edge, or Safari to install ARP Properties as an app.",
        ],
      };
    default:
      return {
        title: "Install ARP Properties",
        intro: "Use your browser's menu to install or bookmark ARP Properties:",
        steps: [
          "Look for an Install app or Add to Home Screen option in your browser menu or address bar.",
          "If unavailable, open this site in Chrome, Edge, or Safari for full app installation.",
        ],
      };
  }
}

/**
 * Discreet gold-outlined "Install App" button in the footer.
 * - Hidden strictly when already running in standalone display mode (or right
 *   after the browser confirms `appinstalled` in the current session).
 * - Triggers the native `beforeinstallprompt` dialog whenever available.
 * - Falls back to accurate browser-specific installation instructions instead
 *   of disappearing silently when a browser withholds `beforeinstallprompt`.
 */
export function InstallAppButton() {
  const isStandalone = useSyncExternalStore(
    subscribeDisplayMode,
    getStandaloneSnapshot,
    getServerStandaloneSnapshot,
  );
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installedInSession, setInstalledInSession] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [platform, setPlatform] = useState<InstallPlatform>("generic");
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setPlatform(detectInstallPlatform());
    });

    function handleBeforeInstall(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    }

    function handleInstalled() {
      setDeferredPrompt(null);
      setShowGuide(false);
      setInstalledInSession(true);
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showGuide) return;
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowGuide(false);
        triggerRef.current?.focus();
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showGuide]);

  if (isStandalone || installedInSession) {
    return null;
  }

  async function handleClick() {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setDeferredPrompt(null);
          return;
        }
        // Prompt was dismissed — keep user informed accurately without claiming install
        setDeferredPrompt(null);
        return;
      } catch {
        setDeferredPrompt(null);
      }
    }

    setPlatform(detectInstallPlatform());
    setShowGuide(true);
  }

  const instructions = getInstallInstructions(platform);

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

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-[120] flex items-end justify-center bg-forest/75 pt-[max(16px,env(safe-area-inset-top))] pr-[max(16px,env(safe-area-inset-right))] pb-[max(16px,env(safe-area-inset-bottom))] pl-[max(16px,env(safe-area-inset-left))] sm:items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowGuide(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-border bg-ivory p-6 text-charcoal shadow-2xl">
            <h3
              id="pwa-install-guide-title"
              className="font-serif text-2xl font-medium text-forest"
            >
              {instructions.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {instructions.intro}
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-charcoal">
              {instructions.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            {instructions.note && (
              <p className="mt-3 rounded-[10px] border border-border bg-ivory-soft px-3 py-2 text-xs leading-relaxed text-muted">
                {instructions.note}
              </p>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={() => {
                setShowGuide(false);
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
