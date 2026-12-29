import type { Metadata } from "next";
import { Suspense } from "react";
import { InsightsListingView } from "@/components/insights/InsightsListingView";
import styles from "@/components/insights/Insights.module.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { parseInsightQuery, type RawInsightParams } from "@/lib/insights";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  hasPublishedInsights,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Property Insights",
  description:
    "Practical information for buying, selling, developing, and managing property across Karnataka.",
  path: "/insights",
  allowIndex: hasPublishedInsights(),
});

function InsightsLoadingFallback() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <p className={styles.heading} aria-hidden="true">
            Property Insights
          </p>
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
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Property Insights", path: "/insights" },
        ])}
      />
      <Suspense fallback={<InsightsLoadingFallback />}>
        <InsightsContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
