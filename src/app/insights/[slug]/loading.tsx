import styles from "@/components/insights/Insights.module.css";

export default function ArticleLoading() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <div className={styles.statusBox} role="status" aria-live="polite">
            <span className={styles.spinner} aria-hidden="true" />
            <span>Loading article…</span>
          </div>
        </div>
      </section>
    </main>
  );
}
