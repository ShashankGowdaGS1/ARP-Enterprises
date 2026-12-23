import Link from "next/link";
import { ARP_BRAND } from "@/lib/brand";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div className="flex flex-col items-center gap-4 max-w-md">
        <p className="arp-eyebrow">404</p>
        <h1 className="text-3xl sm:text-4xl">Page not found</h1>
        <p className="arp-type-ui text-muted">
          The requested page does not exist on {ARP_BRAND.name}.
        </p>
        <Link
          href="/"
          className="mt-2 inline-flex min-h-12 items-center justify-center rounded-control bg-primary px-6 text-sm font-semibold text-ivory transition-colors duration-200 hover:bg-primary-hover active:bg-primary-active"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
