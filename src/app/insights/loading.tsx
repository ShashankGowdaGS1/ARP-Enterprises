import styles from "@/components/insights/Insights.module.css";

export default function InsightsLoading() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <h1 className={styles.heading}>Property Blog</h1>
          <div className={styles.statusBox} role="status" aria-live="polite">
            <span className={styles.spinner} aria-hidden="true" />
            <span>Loading posts…</span>
          </div>
        </div>
      </section>
    </main>
  );
}
