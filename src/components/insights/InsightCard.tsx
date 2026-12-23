import Image from "next/image";
import Link from "next/link";
import { getInsightCategoryBySlug } from "@/data/insights";
import { formatInsightDate } from "@/lib/insights";
import type { InsightArticle } from "@/types/insight";
import styles from "./Insights.module.css";

interface InsightCardProps {
  article: InsightArticle;
}

export function InsightCard({ article }: InsightCardProps) {
  const category = getInsightCategoryBySlug(article.category);
  const formattedDate = formatInsightDate(article.publishedAt);

  return (
    <article className="flex h-full w-full min-w-0">
      <Link href={`/insights/${article.slug}`} className={styles.articleCard}>
        {article.coverImage && (
          <div className={styles.cardMedia}>
            <Image
              src={article.coverImage.src}
              alt={article.coverImage.alt}
              fill
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
              className={styles.coverImage}
            />
          </div>
        )}

        <div className={styles.cardBody}>
          <div className={styles.cardMetaRow}>
            <span className={styles.cardCategory}>
              {category?.label ?? article.category}
            </span>
            {formattedDate && (
              <time
                dateTime={article.publishedAt}
                className={styles.cardDate}
              >
                {formattedDate}
              </time>
            )}
          </div>

          <h3 className={styles.cardTitle}>{article.title}</h3>
          <p className={styles.cardSummary}>{article.summary}</p>
        </div>
      </Link>
    </article>
  );
}
