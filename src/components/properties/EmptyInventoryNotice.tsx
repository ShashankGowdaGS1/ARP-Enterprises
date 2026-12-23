import Link from "next/link";

interface EmptyInventoryNoticeProps {
  heading: string;
  filters?: Array<{ label: string; value: string }>;
  resetHref?: string;
}

/**
 * Minimal honest empty state until real approved property inventory is supplied.
 */
export function EmptyInventoryNotice({
  heading,
  filters = [],
  resetHref,
}: EmptyInventoryNoticeProps) {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-ivory">
      <section className="arp-container py-14 sm:py-20">
        <h1 className="text-4xl sm:text-5xl text-charcoal">{heading}</h1>

        {filters.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {filters.map((filter) => (
              <span
                key={`${filter.label}-${filter.value}`}
                className="inline-flex items-center rounded-full border border-control-border bg-surface px-3.5 py-1.5 text-sm font-medium text-charcoal"
              >
                <span className="text-muted mr-1.5">{filter.label}:</span>
                {filter.value}
              </span>
            ))}
            {resetHref && (
              <Link
                href={resetHref}
                className="inline-flex min-h-9 items-center px-2 text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                Clear filters
              </Link>
            )}
          </div>
        )}

        <div className="mt-10 max-w-xl border-l-[3px] border-gold bg-ivory-soft p-6 sm:p-8">
          <h2 className="text-2xl text-charcoal">
            No published listings available yet
          </h2>
          <p className="mt-3 text-base text-muted">
            Approved property inventory has not been published to the catalogue
            yet. Please check back later or return to explore property
            categories.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-primary px-6 text-sm font-semibold text-ivory transition-colors duration-200 hover:bg-primary-hover active:bg-primary-active"
            >
              Contact Us
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
