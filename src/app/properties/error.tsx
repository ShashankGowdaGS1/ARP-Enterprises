"use client";

import Link from "next/link";
import { useEffect } from "react";
import styles from "@/components/properties/PropertiesListing.module.css";

interface PropertiesErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PropertiesError({ error, reset }: PropertiesErrorProps) {
  useEffect(() => {
    console.error("Properties page error:", error);
  }, [error]);

  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <div className={styles.emptyState} role="alert">
            <div className={styles.emptyMain}>
              <span className={styles.emptyAccentRule} aria-hidden="true" />
              <h1 className={styles.emptyTitle}>
                Unable to load property listings
              </h1>
              <p className={styles.emptyCopy}>
                An unexpected error occurred while preparing property listings.
                Please try again or contact ARP Enterprises directly.
              </p>
              <div className={styles.emptyActions}>
                <button
                  type="button"
                  onClick={() => reset()}
                  className={styles.emptyPrimaryCta}
                >
                  Try again
                </button>
                <Link href="/contact" className={styles.emptySecondaryCta}>
                  Contact Us
                </Link>
                <Link href="/" className={styles.emptySecondaryCta}>
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
