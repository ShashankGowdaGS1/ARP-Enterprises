import type { Metadata } from "next";
import Link from "next/link";
import { SellPropertyForm } from "@/components/sell-property/SellPropertyForm";
import { SellPropertyMotion } from "@/components/sell-property/SellPropertyMotion";
import styles from "@/components/sell-property/SellProperty.module.css";

export const metadata: Metadata = {
  title: "Sell Your Property",
  description:
    "Share your property details with ARP Enterprises to discuss selling assistance across Karnataka.",
  alternates: {
    canonical: "/sell-property",
  },
};

const PROCESS_STEPS = [
  "Share your property details",
  "Our team reviews your requirements",
  "Discuss the next steps",
] as const;

export default function SellPropertyPage() {
  const submissionEnabled = Boolean(process.env.ENQUIRY_WEBHOOK_URL?.trim());

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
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
            <li className={styles.breadcrumbCurrent} aria-current="page">
              Sell Your Property
            </li>
          </ol>
        </nav>

        <div className={styles.layout}>
          <SellPropertyMotion className={styles.intro}>
            <h1 className={styles.heading} data-sell-intro>
              Ready to sell{" "}
              <span className={styles.headingAccent}>your property?</span>
            </h1>

            <p className={styles.lead} data-sell-intro>
              Share your property details with ARP Enterprises to discuss the
              next steps.
            </p>

            <div className={styles.processWrap} data-sell-intro>
              <p className={styles.processLabel}>How it works</p>
              <ol className={styles.processList}>
                {PROCESS_STEPS.map((step, index) => (
                  <li key={step} className={styles.processItem}>
                    <span className={styles.stepDot} aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className={styles.stepTitle}>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <p className={styles.privacyNote} data-sell-intro>
              Please do not include Aadhaar numbers, bank details, or private
              ownership documents in this form.
            </p>
          </SellPropertyMotion>

          <SellPropertyForm submissionEnabled={submissionEnabled} />
        </div>
      </div>
    </main>
  );
}
