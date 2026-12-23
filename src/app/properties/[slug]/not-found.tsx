import Link from "next/link";
import styles from "@/components/properties/PropertyDetail.module.css";

export default function PropertyNotFound() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.topSection}>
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
              <li>
                <Link href="/properties" className={styles.breadcrumbLink}>
                  Properties
                </Link>
              </li>
              <li className={styles.breadcrumbSep} aria-hidden="true">
                /
              </li>
              <li className={styles.breadcrumbCurrent} aria-current="page">
                Property not found
              </li>
            </ol>
          </nav>

          <h1 className={styles.title}>Property not found</h1>

          <div className={styles.unavailablePanel}>
            <span className={styles.unavailableRule} aria-hidden="true" />
            <p className={styles.unavailableText}>
              The property record you requested is not published or could not be
              found. Browse available listings or contact ARP Enterprises for
              assistance.
            </p>
            <div className={styles.unavailableActions}>
              <Link href="/properties" className={styles.primaryCta}>
                Browse Properties
              </Link>
              <Link href="/contact" className={styles.secondaryCta}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
