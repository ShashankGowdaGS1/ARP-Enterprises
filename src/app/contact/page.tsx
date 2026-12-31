import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactMotion } from "@/components/contact/ContactMotion";
import { StorysetIllustration } from "@/components/ui/StorysetIllustration";
import styles from "@/components/contact/Contact.module.css";
import { SERVICE_COVERAGE_REGIONS } from "@/data/about-page";
import {
  ARP_CONTACT,
  getContactChannelAvailability,
} from "@/data/contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/cn";
import {
  buildCallHref,
  buildContextWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/communication";
import { isEnquiryDeliveryConfigured } from "@/lib/enquiry-config";
import { parseContactEnquiryParams } from "@/lib/enquiries";
import {
  buildBreadcrumbJsonLd,
  buildContactPageJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact ARP Enterprises",
  description:
    "Contact ARP Enterprises for real estate, land development, construction, and property management enquiries across Karnataka, including Mudigere and Bengaluru.",
  path: "/contact",
});

type RawContactParams = Record<string, string | string[] | undefined>;

function ContactLoadingFallback() {
  return (
    <div className={styles.formWrap}>
      <div className={styles.statusBox} role="status" aria-live="polite">
        <span className={styles.spinner} aria-hidden="true" />
        <span>Loading enquiry form…</span>
      </div>
    </div>
  );
}

async function ContactFormLoader({
  searchParams,
}: {
  searchParams: Promise<RawContactParams>;
}) {
  await connection();
  const submissionEnabled = isEnquiryDeliveryConfigured();
  const params = await searchParams;
  const context = parseContactEnquiryParams(params);
  const key = `${context.enquiryType}|${context.propertyId}|${context.serviceId}`;

  return (
    <ContactForm
      key={key}
      initialContext={context}
      submissionEnabled={submissionEnabled}
    />
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<RawContactParams>;
}) {
  const channels = getContactChannelAvailability(ARP_CONTACT);
  const callHref = buildCallHref(ARP_CONTACT.phone);
  const whatsappUrl = buildWhatsAppUrl(
    ARP_CONTACT.whatsapp,
    buildContextWhatsAppMessage("general"),
  );
  const hasDirectContact = channels.anyDirect;

  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <JsonLd data={buildContactPageJsonLd()} />
      <div className={styles.split}>
        <section
          data-surface="forest"
          aria-labelledby="contact-heading"
          className={styles.leftPanel}
        >
          <div className={styles.leftInner}>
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
                  Contact Us
                </li>
              </ol>
            </nav>

            <ContactMotion>
              <h1
                id="contact-heading"
                className={styles.heading}
                data-contact-intro
              >
                Let&apos;s start a{" "}
                <span className={styles.headingAccent}>conversation.</span>
              </h1>
              <p className={styles.lead} data-contact-intro>
                Reach out to discuss properties, land development, construction
                or estate management across Karnataka.
              </p>
            </ContactMotion>

            {(callHref || whatsappUrl) && (
              <div className={styles.directActions}>
                {callHref && ARP_CONTACT.phone && (
                  <a href={callHref} className={styles.directLink}>
                    Call {ARP_CONTACT.phone}
                  </a>
                )}
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(styles.directLink, styles.directLinkSecondary)}
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            )}

            {hasDirectContact && (
              <div className={styles.detailsBlock}>
                <h2 className={styles.blockHeading}>Direct Contact</h2>
                <ul className={styles.contactList}>
                  {ARP_CONTACT.phone && callHref && (
                    <li className={styles.contactRow}>
                      <span className={styles.contactLabel}>Phone</span>
                      <a href={callHref} className={styles.contactValue}>
                        {ARP_CONTACT.phone}
                      </a>
                    </li>
                  )}
                  {ARP_CONTACT.whatsapp && (
                    <li className={styles.contactRow}>
                      <span className={styles.contactLabel}>WhatsApp</span>
                      <span className={styles.contactValue}>
                        {ARP_CONTACT.whatsapp}
                      </span>
                    </li>
                  )}
                  {ARP_CONTACT.email && (
                    <li className={styles.contactRow}>
                      <span className={styles.contactLabel}>Email</span>
                      <a
                        href={`mailto:${ARP_CONTACT.email}`}
                        className={styles.contactValue}
                      >
                        {ARP_CONTACT.email}
                      </a>
                    </li>
                  )}
                  {ARP_CONTACT.businessHours && (
                    <li className={styles.contactRow}>
                      <span className={styles.contactLabel}>
                        Business hours
                      </span>
                      <span className={styles.contactValue}>
                        {ARP_CONTACT.businessHours}
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            )}

            <div className={styles.leftFooterMeta}>
              <div className={styles.leftMetaGroup}>
                <span className={styles.leftMetaLabel}>Offices</span>
                <p className={styles.leftMetaValue}>
                  {ARP_CONTACT.offices
                    .map((office) => `${office.city}, ${office.state}`)
                    .join(" · ")}
                </p>
              </div>

              <div className={styles.leftMetaGroup}>
                <span className={styles.leftMetaLabel}>How We Respond</span>
                <p className={styles.leftMetaNote}>
                  Call or message us on WhatsApp during business hours (8:00 AM
                  to 10:00 PM IST, 365 days a year) to discuss your requirement,
                  preferred location, or project scope. Direct email is pending
                  approval.
                </p>
              </div>

              <a href="#contact-offices-heading" className={styles.leftMetaJump}>
                <span>View offices &amp; service coverage</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section
          aria-label="Enquiry form"
          className={styles.rightPanel}
        >
          <Suspense fallback={<ContactLoadingFallback />}>
            <ContactFormLoader searchParams={searchParams} />
          </Suspense>

          <div className={styles.illustrationWrap}>
            <StorysetIllustration
              src="/images/illustrations/contact-enquiry.svg"
              width={750}
              height={500}
              className={styles.illustration}
            />
          </div>
        </section>
      </div>

      {/* Separately structured regional offices & Karnataka service coverage band */}
      <section
        aria-labelledby="contact-offices-heading"
        className={styles.presenceBand}
      >
        <div className={styles.presenceInner}>
          <div>
            <h2 id="contact-offices-heading" className={styles.presenceHeading}>
              Offices &amp; Service Coverage
            </h2>
            <p className={styles.presenceLead}>
              Offices in Mudigere and Bengaluru support clients across eight key
              regions of Karnataka.
            </p>
          </div>

          <div className={styles.presenceCols}>
            <div className={styles.presenceGroup}>
              <h3 className={styles.presenceLabel}>Office Locations</h3>
              <ul className={styles.presenceOfficeList}>
                {ARP_CONTACT.offices.map((office) => (
                  <li key={office.city} className={styles.presenceOfficeItem}>
                    <strong className={styles.presenceCity}>
                      {office.city}, {office.state}
                    </strong>
                    {office.address && (
                      <span className={styles.presenceAddress}>
                        {office.address}
                        {office.mapUrl && (
                          <>
                            {" "}
                            <a
                              href={office.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.inlineLink}
                            >
                              View map
                            </a>
                          </>
                        )}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.presenceGroup}>
              <h3 className={styles.presenceLabel}>
                Karnataka Service Coverage
              </h3>
              <p className={styles.coverageText}>
                {SERVICE_COVERAGE_REGIONS.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
