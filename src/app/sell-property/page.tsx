import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { SellPropertyForm } from "@/components/sell-property/SellPropertyForm";
import { SellPropertyMotion } from "@/components/sell-property/SellPropertyMotion";
import styles from "@/components/sell-property/SellProperty.module.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { isEnquiryDeliveryConfigured } from "@/lib/enquiry-config";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sell Your Property in Karnataka",
  description:
    "Submit a property selling enquiry with ARP Enterprises for estates, agricultural land, residential, hospitality, commercial, or development property across Karnataka.",
  path: "/sell-property",
});

const PROCESS_STEPS = [
  "Share initial property information",
  "Discuss your requirements with ARP",
  "Arrange a property assessment if applicable",
  "Agree on further steps",
] as const;

async function SellPropertyFormLoader() {
  await connection();
  const submissionEnabled = isEnquiryDeliveryConfigured();
  return <SellPropertyForm submissionEnabled={submissionEnabled} />;
}

export default function SellPropertyPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Sell Your Property", path: "/sell-property" },
        ])}
      />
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

        <SellPropertyMotion className={styles.topBand}>
          <div className={styles.intro} data-sell-intro>
            <h1 className={styles.heading}>
              Ready to sell{" "}
              <span className={styles.headingAccent}>your property?</span>
            </h1>

            <p className={styles.lead}>
              Share your property details with ARP Enterprises to discuss the
              next steps.
            </p>
          </div>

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
        </SellPropertyMotion>

        <div className={styles.layout}>
          <Suspense fallback={<SellPropertyForm submissionEnabled={false} />}>
            <SellPropertyFormLoader />
          </Suspense>

          <aside className={styles.guidanceAside} aria-label="Seller guidance">
            <div className={styles.guidanceCard}>
              <h2 className={styles.guidanceHeading}>Helpful details to share</h2>
              <ul className={styles.guidanceList}>
                <li>Approximate extent and unit (acres, gunta, or sq ft).</li>
                <li>Locality, taluk, or district across Karnataka.</li>
                <li>Whether boundary and recorded areas differ, if known.</li>
                <li>Existing crops, buildings, road access, or water sources.</li>
              </ul>
            </div>

            <div className={styles.guidanceCard}>
              <h2 className={styles.guidanceHeading}>No fixed commitments</h2>
              <p className={styles.stepTitle}>
                Submitting an enquiry starts a review discussion only. It does
                not guarantee a sale, valuation, or fixed timeline.
              </p>
            </div>

            <p className={styles.privacyNote}>
              Please do not include Aadhaar numbers, bank details, or private
              ownership documents in this form.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
