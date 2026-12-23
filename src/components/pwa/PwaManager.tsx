"use client";

import { useEffect, useSyncExternalStore } from "react";

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOnlineSnapshot() {
  return navigator.onLine;
}

function getServerOnlineSnapshot() {
  return true;
}

/**
 * Registers the production service worker (no push notifications or background
 * sync) and surfaces a discreet non-blocking offline notice when disconnected.
 */
export function PwaManager() {
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getServerOnlineSnapshot,
  );

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    function registerWorker() {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => {
          // Silent fallback: site remains fully usable without SW
        });
    }

    if (document.readyState === "complete") {
      registerWorker();
    } else {
      window.addEventListener("load", registerWorker, { once: true });
      return () => window.removeEventListener("load", registerWorker);
    }
  }, []);

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full border-b border-gold/40 bg-forest px-4 py-2.5 text-center text-xs font-medium text-ivory sm:text-sm"
    >
      You&apos;re offline. Live property availability and enquiry submissions
      require an internet connection.
    </div>
  );
}
