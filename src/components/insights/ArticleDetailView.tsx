import Image from "next/image";
import Link from "next/link";
import { getInsightCategoryBySlug } from "@/data/insights";
import { cn } from "@/lib/cn";
import {
  buildArticleJsonLd,
  estimateReadingTime,
  extractTableOfContents,
  formatInsightDate,
} from "@/lib/insights";
import { getMetadataBaseUrl } from "@/lib/seo";
import type { InsightArticle, InsightContentBlock } from "@/types/insight";
import { InsightCard } from "./InsightCard";
import { ShareArticleButton } from "./ShareArticleButton";
import styles from "./Insights.module.css";

interface ArticleDetailViewProps {
  article: InsightArticle;
  relatedArticles: readonly InsightArticle[];
  baseHref?: string;
  homeHref?: string;
  propertiesHref?: string;
}

function renderBlock(block: InsightContentBlock, index: number) {
  switch (block.type) {
    case "heading":
      if (block.level === 2) {
        return (
          <h2 key={`${block.id}-${index}`} id={block.id} className={styles.proseH2}>
            {block.text}
          </h2>
        );
      }
      return (
        <h3 key={`${block.id}-${index}`} id={block.id} className={styles.proseH3}>
          {block.text}
        </h3>
      );
    case "paragraph":
      return <p key={index}>{block.text}</p>;
    case "list":
      if (block.style === "ordered") {
        return (
          <ol key={index} className={styles.proseList}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      }
      return (
        <ul key={index} className={styles.proseList}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={index} className={styles.proseQuote}>
          <p>{block.text}</p>
          {block.attribution && (
            <footer className="mt-2 font-sans text-sm not-italic text-muted">
              — {block.attribution}
            </footer>
          )}
        </blockquote>
      );
    case "note":
      return (
        <aside key={index} className={styles.proseNote}>
          {block.title && (
            <strong className="block mb-1 text-forest">{block.title}</strong>
          )}
          <p>{block.text}</p>
        </aside>
      );
  }
}

export function ArticleDetailView({
  article,
  relatedArticles,
  baseHref = "/insights",
  homeHref = "/",
  propertiesHref = "/properties",
}: ArticleDetailViewProps) {
  const category = getInsightCategoryBySlug(article.category);
  const publishedDate = formatInsightDate(article.publishedAt);
  const updatedDate =
    article.updatedAt && article.updatedAt !== article.publishedAt
      ? formatInsightDate(article.updatedAt)
      : "";
  const readingTime = estimateReadingTime(article);
  const toc = extractTableOfContents(article);
  const jsonLd = buildArticleJsonLd(article, getMetadataBaseUrl());

  return (
    <main id="main-content" className={cn(styles.page, styles.articlePage)}>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <div className={styles.inner}>
        <article>
          <header className={styles.articleHeader}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <ol className={styles.breadcrumbList}>
                <li>
                  <Link href={homeHref} className={styles.breadcrumbLink}>
                    Home
                  </Link>
                </li>
                <li className={styles.breadcrumbSep} aria-hidden="true">
                  /
                </li>
                <li>
                  <Link href={baseHref} className={styles.breadcrumbLink}>
                    Blog
                  </Link>
                </li>
                <li className={styles.breadcrumbSep} aria-hidden="true">
                  /
                </li>
                <li className={styles.breadcrumbCurrent} aria-current="page">
                  {category?.label ?? article.category}
                </li>
              </ol>
            </nav>

            <span className={styles.cardCategory}>
              {category?.label ?? article.category}
            </span>

            <h1 className={styles.articleTitle}>{article.title}</h1>
            <p className={styles.articleSummary}>{article.summary}</p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className={styles.articleMeta}>
                {article.author && (
                  <span>
                    <span className={styles.authorName}>
                      {article.author.name}
                    </span>
                    {article.author.role && ` — ${article.author.role}`}
                  </span>
                )}
                {publishedDate && (
                  <span>
                    Published{" "}
                    <time dateTime={article.publishedAt}>{publishedDate}</time>
                  </span>
                )}
                {updatedDate && (
                  <span>
                    Updated{" "}
                    <time dateTime={article.updatedAt}>{updatedDate}</time>
                  </span>
                )}
                <span>{readingTime} min read</span>
              </div>
              <ShareArticleButton title={article.title} />
            </div>
          </header>

          {article.coverImage && (
            <figure className={styles.articleCoverFigure}>
              <div className={styles.articleCoverFrame}>
                <Image
                  src={article.coverImage.src}
                  alt={article.coverImage.alt}
                  fill
                  preload
                  sizes="(min-width: 1440px) 1312px, 100vw"
                  className={styles.coverImage}
                />
              </div>
              {article.coverImage.caption && (
                <figcaption className={styles.articleCoverCaption}>
                  {article.coverImage.caption}
                </figcaption>
              )}
            </figure>
          )}

          <div
            className={cn(
              styles.articleBodyGrid,
              toc.length > 0 && styles.articleBodyGridWithToc,
            )}
          >
            {toc.length > 0 && (
              <nav aria-label="Table of contents" className={styles.tocNav}>
                <p className={styles.tocTitle}>In this post</p>
                <ol className={styles.tocList}>
                  {toc.map((entry) => (
                    <li key={entry.id}>
                      <a
                        href={`#${entry.id}`}
                        className={cn(
                          styles.tocLink,
                          entry.level === 3 && styles.tocLinkNested,
                        )}
                      >
                        {entry.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div>
              <div className={styles.prose}>
                {article.content.map((block, index) =>
                  renderBlock(block, index),
                )}
              </div>

              {article.sources && article.sources.length > 0 && (
                <section
                  aria-labelledby="article-sources-heading"
                  className={styles.sourcesSection}
                >
                  <h2 id="article-sources-heading" className={styles.sourcesTitle}>
                    Sources & References
                  </h2>
                  <ul className={styles.sourcesList}>
                    {article.sources.map((source) => (
                      <li key={source.label}>
                        {source.url ? (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.sourcesLink}
                          >
                            {source.label}
                          </a>
                        ) : (
                          <span>{source.label}</span>
                        )}
                        {source.publisher && ` — ${source.publisher}`}
                        {source.reviewedDate && ` (reviewed ${source.reviewedDate})`}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section
                aria-labelledby="article-enquiry-heading"
                className={styles.contextualCta}
              >
                <h2 id="article-enquiry-heading" className={styles.contextualTitle}>
                  Need assistance with your property requirement?
                </h2>
                <div className={styles.emptyActions}>
                  <Link
                    href={article.relatedServiceHref ?? "/contact"}
                    className={styles.primaryCta}
                  >
                    {article.relatedServiceLabel ?? "Contact ARP Enterprises"}
                  </Link>
                  {article.category === "construction-development" ? (
                    <Link
                      href="/properties/category/residential-hospitality"
                      className={styles.secondaryLink}
                    >
                      Homes &amp; Resorts
                    </Link>
                  ) : article.category === "property-documentation" ? (
                    <Link
                      href="/properties/category/estates-agricultural"
                      className={styles.secondaryLink}
                    >
                      Estates &amp; Farmland
                    </Link>
                  ) : (
                    <Link href={propertiesHref} className={styles.secondaryLink}>
                      Explore Properties
                    </Link>
                  )}
                </div>
              </section>
            </div>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-insights-heading"
            className={styles.relatedSection}
          >
            <h2 id="related-insights-heading" className={styles.relatedHeading}>
              Related Posts
            </h2>
            <ul className={styles.articleGrid}>
              {relatedArticles.map((item) => (
                <li key={item.slug} className="flex min-w-0">
                  <InsightCard article={item} baseHref={baseHref} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
