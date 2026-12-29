import Image from "next/image";
import Link from "next/link";
import { getInsightCategoryBySlug, INSIGHT_ARTICLES } from "@/data/insights";
import { cn } from "@/lib/cn";
import {
  buildInsightHref,
  estimateReadingTime,
  queryInsights,
  type InsightQueryState,
} from "@/lib/insights";
import type { InsightArticle } from "@/types/insight";
import { InsightCard } from "./InsightCard";
import { InsightsMotion } from "./InsightsMotion";
import { InsightsSearchBar } from "./InsightsSearchBar";
import styles from "./Insights.module.css";

interface InsightsListingViewProps {
  queryState: InsightQueryState;
  /** Optional override strictly for isolated local dev previews. */
  previewArticles?: readonly InsightArticle[];
  articleBaseHref?: string;
}

export function InsightsListingView({
  queryState,
  previewArticles,
  articleBaseHref = "/insights",
}: InsightsListingViewProps) {
  const isPreview = Boolean(previewArticles && previewArticles.length > 0);
  const result = isPreview
    ? {
        leadArticle:
          previewArticles!.find((a) => a.featured) ?? previewArticles![0],
        items: previewArticles!.filter(
          (a) =>
            a.slug !==
            (previewArticles!.find((f) => f.featured) ?? previewArticles![0])
              .slug,
        ),
        totalCount: previewArticles!.length,
        totalPublished: previewArticles!.length,
        availableCategories: [],
        page: 1,
        totalPages: 0,
        hasActiveFilters: false,
      }
    : queryInsights(INSIGHT_ARTICLES, queryState);

  const countLabel =
    result.totalPublished === 0
      ? "0 published articles"
      : result.totalCount === 1
        ? "1 article"
        : `${result.totalCount} articles`;

  return (
    <InsightsMotion className={styles.page}>
      <section className={styles.headerBand} aria-labelledby="insights-heading">
        <div className={styles.inner}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol className={styles.breadcrumbList}>
              <li>
                <Link href="/" className={styles.breadcrumbLink}>
                  Home
                </Link>
              </li>
              <li className={styles.breadcrumbSep} aria-hidden="true">
                /
              </li>
              <li className={styles.breadcrumbCurrent} aria-current="page">
                Insights
              </li>
            </ol>
          </nav>

          <h1 id="insights-heading" className={styles.heading} data-insights-reveal>
            Property Insights
          </h1>
          <p className={styles.lead} data-insights-reveal>
            Practical information for buying, selling, developing and managing
            property.
          </p>

          {!isPreview && result.totalPublished > 0 && (
            <div className={styles.discoveryRow}>
              <InsightsSearchBar
                key={`${queryState.q}|${queryState.category}`}
                initialQuery={queryState.q}
                activeCategory={queryState.category}
              />

              {result.availableCategories.length > 0 && (
                <nav aria-label="Insight categories">
                  <ul className={styles.filterList}>
                    <li>
                      <Link
                        href={buildInsightHref(queryState, {
                          category: "",
                          page: 1,
                        })}
                        aria-current={!queryState.category ? "page" : undefined}
                        className={cn(
                          styles.filterPill,
                          !queryState.category && styles.filterPillActive,
                        )}
                      >
                        <span>All</span>
                        <span className={styles.filterCount}>
                          {result.totalPublished}
                        </span>
                      </Link>
                    </li>
                    {result.availableCategories.map((cat) => {
                      const active = queryState.category === cat.slug;
                      return (
                        <li key={cat.slug}>
                          <Link
                            href={buildInsightHref(queryState, {
                              category: cat.slug,
                              page: 1,
                            })}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              styles.filterPill,
                              active && styles.filterPillActive,
                            )}
                          >
                            <span>{cat.label}</span>
                            <span className={styles.filterCount}>
                              {cat.count}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              )}
            </div>
          )}
        </div>
      </section>

      <section className={styles.bodySection} aria-label="Published articles">
        <div className={styles.inner}>
          {result.totalPublished === 0 ? (
            <div className={styles.emptyState} data-insights-reveal>
              <span className={styles.emptyRule} aria-hidden="true" />
              <h2 className={styles.emptyTitle}>
                No articles are published yet
              </h2>
              <p className={styles.emptyCopy}>
                Reviewed guides on buying and selling, estates and agricultural
                land, property documentation, construction and property
                management will be published here once approved.
              </p>
              <div className={styles.emptyActions}>
                <Link href="/properties" className={styles.primaryCta}>
                  Explore Properties
                </Link>
                <Link href="/services" className={styles.secondaryLink}>
                  View Property Services
                </Link>
              </div>
            </div>
          ) : (
            <>
              {result.hasActiveFilters && (
                <div className={styles.metaBar}>
                  <p className={styles.resultCount} aria-live="polite">
                    {countLabel}
                  </p>
                  <Link href="/insights" className={styles.clearLink}>
                    Clear filters
                  </Link>
                </div>
              )}

              {result.leadArticle && (
                <Link
                  href={`${articleBaseHref}/${result.leadArticle.slug}`}
                  className={cn(
                    styles.leadArticle,
                    !result.leadArticle.coverImage && styles.leadArticleNoImage,
                  )}
                >
                  {result.leadArticle.coverImage && (
                    <div className={styles.leadMedia}>
                      <Image
                        src={result.leadArticle.coverImage.src}
                        alt={result.leadArticle.coverImage.alt}
                        fill
                        preload
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className={styles.coverImage}
                      />
                    </div>
                  )}
                  <div className={styles.leadContent}>
                    <div className={styles.cardMetaRow}>
                      <span className={styles.cardCategory}>
                        {getInsightCategoryBySlug(result.leadArticle.category)
                          ?.label ?? result.leadArticle.category}
                      </span>
                      <span className={styles.cardDate}>
                        {estimateReadingTime(result.leadArticle)} min read
                      </span>
                    </div>
                    <h2 className={styles.leadTitle}>
                      {result.leadArticle.title}
                    </h2>
                    <p className={styles.leadSummary}>
                      {result.leadArticle.summary}
                    </p>
                    <span className={styles.readMoreLink}>
                      <span>Read article</span>
                      <span aria-hidden="true" className={styles.readMoreArrow}>
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              )}

              {result.items.length > 0 ? (
                <>
                  {result.leadArticle && (
                    <h2 className={styles.latestHeading}>Latest Insights</h2>
                  )}
                  <ul className={styles.articleGrid}>
                    {result.items.map((article) => (
                      <li key={article.slug} className="flex min-w-0">
                        <InsightCard
                          article={article}
                          baseHref={articleBaseHref}
                          readingTimeMinutes={estimateReadingTime(article)}
                        />
                      </li>
                    ))}
                  </ul>
                </>
              ) : !result.leadArticle ? (
                <div className={styles.emptyState}>
                  <span className={styles.emptyRule} aria-hidden="true" />
                  <h2 className={styles.emptyTitle}>
                    No articles match your search
                  </h2>
                  <p className={styles.emptyCopy}>
                    Try another keyword or clear the active category filter.
                  </p>
                  <div className={styles.emptyActions}>
                    <Link href="/insights" className={styles.primaryCta}>
                      Clear filters
                    </Link>
                  </div>
                </div>
              ) : null}

              {result.totalPages > 1 && (
                <nav aria-label="Pagination" className={styles.pagination}>
                  <ul className={styles.paginationList}>
                    {Array.from(
                      { length: result.totalPages },
                      (_, idx) => idx + 1,
                    ).map((pageNum) => (
                      <li key={pageNum}>
                        <Link
                          href={buildInsightHref(queryState, { page: pageNum })}
                          aria-current={
                            pageNum === result.page ? "page" : undefined
                          }
                          className={cn(
                            styles.pageLink,
                            pageNum === result.page && styles.pageLinkCurrent,
                          )}
                        >
                          {pageNum}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </InsightsMotion>
  );
}
