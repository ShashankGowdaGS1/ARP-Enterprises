import type { Metadata } from "next";
import { Suspense } from "react";
import { InsightsListingView } from "@/components/insights/InsightsListingView";
import styles from "@/components/insights/Insights.module.css";
import { parseInsightQuery, type RawInsightParams } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Property Insights",
  description:
    "Practical information for buying, selling, developing, and managing property across Karnataka.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Property Insights",
    description:
      "Practical information for buying, selling, developing, and managing property across Karnataka.",
    type: "website",
  },
};

function InsightsLoadingFallback() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <h1 className={styles.heading}>Property Insights</h1>
          <div className={styles.statusBox} role="status" aria-live="polite">
            <span className={styles.spinner} aria-hidden="true" />
            <span>Loading insights…</span>
          </div>
        </div>
      </section>
    </main>
  );
}

async function InsightsContent({
  searchParams,
}: {
  searchParams: Promise<RawInsightParams>;
}) {
  const params = await searchParams;
  const queryState = parseInsightQuery(params);
  return <InsightsListingView queryState={queryState} />;
}

export default function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<RawInsightParams>;
}) {
  return (
    <Suspense fallback={<InsightsLoadingFallback />}>
      <InsightsContent searchParams={searchParams} />
    </Suspense>
  );
}
