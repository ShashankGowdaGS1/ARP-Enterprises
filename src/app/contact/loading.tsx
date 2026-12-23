import styles from "@/components/contact/Contact.module.css";

export default function ContactLoading() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.statusBox} role="status" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          <span>Loading contact page…</span>
        </div>
      </div>
    </main>
  );
}
