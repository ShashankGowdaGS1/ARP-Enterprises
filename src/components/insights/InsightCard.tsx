import Image from "next/image";
import Link from "next/link";
import { getInsightCategoryBySlug } from "@/data/insights";
import { formatInsightDate } from "@/lib/insights";
import type { InsightArticle } from "@/types/insight";
import styles from "./Insights.module.css";

interface InsightCardProps {
  article: InsightArticle;
  baseHref?: string;
}

export function InsightCard({
  article,
  baseHref = "/insights",
  readingTimeMinutes,
}: InsightCardProps & { readingTimeMinutes?: number }) {
  const category = getInsightCategoryBySlug(article.category);
  const formattedDate = formatInsightDate(article.publishedAt);

  return (
    <article className="flex h-full w-full min-w-0">
      <Link href={`${baseHref}/${article.slug}`} className={styles.articleCard}>
        {article.coverImage && (
          <div className={styles.cardMedia}>
            <Image
              src={article.coverImage.src}
              alt={article.coverImage.alt}
              fill
              sizes="(min-width: 1024px) 46vw, (min-width: 640px) 47vw, 100vw"
              className={styles.coverImage}
            />
          </div>
        )}

        <div className={styles.cardBody}>
          <div className={styles.cardMetaRow}>
            <span className={styles.cardCategory}>
              {category?.label ?? article.category}
            </span>
            <div className="flex items-center gap-2 text-muted">
              {readingTimeMinutes ? (
                <span className={styles.cardDate}>
                  {readingTimeMinutes} min read
                </span>
              ) : null}
              {formattedDate && (
                <time dateTime={article.publishedAt} className={styles.cardDate}>
                  {formattedDate}
                </time>
              )}
            </div>
          </div>

          <h3 className={styles.cardTitle}>{article.title}</h3>
          <p className={styles.cardSummary}>{article.summary}</p>
          <span className={styles.readMoreLink}>
            <span>Read article</span>
            <span aria-hidden="true" className={styles.readMoreArrow}>
              →
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
