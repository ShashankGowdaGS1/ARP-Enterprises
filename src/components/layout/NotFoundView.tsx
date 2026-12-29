import Link from "next/link";
import { ARP_BRAND } from "@/lib/brand";

interface NotFoundViewProps {
  homeHref?: string;
  propertiesHref?: string;
  contextNote?: string;
}

export function NotFoundView({
  homeHref = "/",
  propertiesHref = "/properties",
  contextNote,
}: NotFoundViewProps) {
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center bg-ivory px-6 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-3xl">
        <div className="grid grid-cols-1 items-center gap-8 border-y border-border py-12 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-12 sm:py-16">
          <div className="flex flex-col items-start gap-2 sm:border-r sm:border-border sm:pr-12">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text">
              Error
            </span>
            <p
              className="font-serif text-7xl font-medium leading-none tracking-tight text-forest sm:text-8xl"
              aria-hidden="true"
            >
              404
            </p>
            <span className="mt-1 block h-[2px] w-10 bg-gold" aria-hidden="true" />
          </div>

          <div className="flex flex-col items-start gap-4">
            <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-forest sm:text-4xl">
              This page could not be found.
            </h1>
            <p className="max-w-md text-base leading-relaxed text-muted">
              The page or property listing you are looking for may have moved,
              been withdrawn, or is not currently published on {ARP_BRAND.name}.
            </p>
            {contextNote && (
              <p className="text-xs font-medium text-gold-text">{contextNote}</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Link
                href={homeHref}
                className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-primary px-6 text-sm font-semibold text-ivory transition-colors duration-200 hover:bg-primary-hover active:bg-primary-active"
              >
                Back to Home
              </Link>
              <Link
                href={propertiesHref}
                className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-control-border bg-surface px-6 text-sm font-semibold text-forest transition-colors duration-200 hover:border-primary"
              >
                Browse Properties
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
