import styles from "@/components/insights/Insights.module.css";

export default function InsightsLoading() {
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
