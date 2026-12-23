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
  "Share your property details",
  "Our team reviews your requirements",
  "Discuss the next steps",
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

          <Suspense fallback={<SellPropertyForm submissionEnabled={false} />}>
            <SellPropertyFormLoader />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
