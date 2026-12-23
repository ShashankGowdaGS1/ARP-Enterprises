import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OfflineReloadButton } from "@/components/pwa/OfflineReloadButton";
import { ARP_BRAND, ARP_LOGO } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Offline",
  description: "No internet connection is currently available.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center bg-ivory px-6 py-16 text-center"
    >
      <div className="flex max-w-md flex-col items-center gap-5">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-forest p-2.5">
          <Image
            src={ARP_LOGO.src}
            alt={ARP_LOGO.alt}
            width={ARP_LOGO.width}
            height={ARP_LOGO.height}
            sizes="64px"
            className="h-auto w-full object-contain"
          />
        </div>

        <h1 className="text-3xl sm:text-4xl text-forest">
          You are currently offline.
        </h1>

        <p className="text-base leading-relaxed text-muted">
          An active internet connection is required to view current property
          availability and submit enquiries to {ARP_BRAND.name}. Reconnect and
          try again.
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <OfflineReloadButton />
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
