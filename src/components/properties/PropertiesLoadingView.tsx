import styles from "./PropertiesListing.module.css";

interface PropertiesLoadingViewProps {
  heading?: string;
}

export function PropertiesLoadingView({
  heading = "Explore Properties",
}: PropertiesLoadingViewProps) {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <p className={styles.heading} aria-hidden="true">
            {heading}
          </p>
          <div className={styles.statusBox} role="status" aria-live="polite">
            <span className={styles.spinner} aria-hidden="true" />
            <span>Loading properties…</span>
          </div>
        </div>
      </section>
    </main>
  );
}
