import type { Metadata } from "next";
import { Suspense } from "react";
import { InsightsListingView } from "@/components/insights/InsightsListingView";
import styles from "@/components/insights/Insights.module.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { parseInsightQuery, type RawInsightParams } from "@/lib/insights";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  hasActiveQueryParams,
  hasPublishedInsights,
} from "@/lib/seo";

const INSIGHT_FILTER_KEYS = ["q", "category", "page"] as const;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<RawInsightParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const isFiltered = hasActiveQueryParams(params, INSIGHT_FILTER_KEYS);

  return buildPageMetadata({
    title: "Property Blog — Coffee Estates & Land Guides",
    description:
      "Practical guides on buying a coffee estate in Karnataka, boundary vs recorded land area, agricultural land checklists, homestay planning, and preparing property for sale.",
    path: "/insights",
    allowIndex: hasPublishedInsights() && !isFiltered,
  });
}

function InsightsLoadingFallback() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <p className={styles.heading} aria-hidden="true">
            Property Blog
          </p>
          <div className={styles.statusBox} role="status" aria-live="polite">
            <span className={styles.spinner} aria-hidden="true" />
            <span>Loading posts…</span>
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
          { name: "Property Blog", path: "/insights" },
        ])}
      />
      <Suspense fallback={<InsightsLoadingFallback />}>
        <InsightsContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
