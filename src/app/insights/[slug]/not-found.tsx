import Link from "next/link";
import styles from "@/components/insights/Insights.module.css";

export default function ArticleNotFound() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.bodySection}>
        <div className={styles.inner}>
          <div className={styles.emptyState}>
            <span className={styles.emptyRule} aria-hidden="true" />
            <h1 className={styles.emptyTitle}>Article not found</h1>
            <p className={styles.emptyCopy}>
              The article you requested is not published or could not be found.
            </p>
            <div className={styles.emptyActions}>
              <Link href="/insights" className={styles.primaryCta}>
                Back to Property Insights
              </Link>
              <Link href="/properties" className={styles.secondaryLink}>
                Explore Properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
