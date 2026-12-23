import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactMotion } from "@/components/contact/ContactMotion";
import styles from "@/components/contact/Contact.module.css";
import { ARP_CONTACT } from "@/data/contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/cn";
import { isEnquiryDeliveryConfigured } from "@/lib/enquiry-config";
import { parseContactEnquiryParams } from "@/lib/enquiries";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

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
  const hasDirectContact = Boolean(
    ARP_CONTACT.phone || ARP_CONTACT.email || ARP_CONTACT.whatsapp,
  );

  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <div className={styles.split}>
        <section
          data-surface="forest"
          aria-labelledby="contact-heading"
          className={styles.leftPanel}
        >
          <div className={styles.leftInner}>
            <nav aria-label="Breadcrumb">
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

            <figure className={styles.visualFigure}>
              <div className={styles.visualFrame}>
                <Image
                  src="/images/about/karnataka-stone-timber-detail.webp"
                  alt="Illustrative architectural detail of dressed granite masonry, oiled teak louvres, and estate greenery in Karnataka"
                  fill
                  preload
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className={styles.visualImage}
                />
              </div>
              <figcaption className={styles.visualCaption}>
                Illustrative architectural imagery.
              </figcaption>
            </figure>

            {(ARP_CONTACT.phoneHref || ARP_CONTACT.whatsappHref) && (
              <div className={styles.directActions}>
                {ARP_CONTACT.phoneHref && ARP_CONTACT.phone && (
                  <a href={ARP_CONTACT.phoneHref} className={styles.directLink}>
                    Call {ARP_CONTACT.phone}
                  </a>
                )}
                {ARP_CONTACT.whatsappHref && (
                  <a
                    href={ARP_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(styles.directLink, styles.directLinkSecondary)}
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            )}

            <div className={styles.detailsBlock}>
              <h2 className={styles.blockHeading}>Direct Contact</h2>
              {hasDirectContact ? (
                <ul className={styles.contactList}>
                  {ARP_CONTACT.phone && (
                    <li className={styles.contactRow}>
                      <span className={styles.contactLabel}>Phone</span>
                      <a
                        href={ARP_CONTACT.phoneHref ?? `tel:${ARP_CONTACT.phone}`}
                        className={styles.contactValue}
                      >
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
              ) : (
                <p className={styles.contactNote}>
                  Verified phone, email, WhatsApp and business hours are pending
                  publication prior to launch.
                </p>
              )}
            </div>

            <div className={styles.detailsBlock}>
              <h2 className={styles.blockHeading}>Regional Presence</h2>
              <ul className={styles.officesGrid}>
                {ARP_CONTACT.offices.map((office) => (
                  <li key={office.city} className={styles.officeItem}>
                    <h3 className={styles.officeCity}>{office.city}</h3>
                    <p className={styles.officeMeta}>{office.state}</p>
                    <p className={styles.officeMeta}>
                      {office.address ?? office.statusNote}
                    </p>
                    {office.address && office.mapUrl && (
                      <a
                        href={office.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.officeMapLink}
                      >
                        View location
                      </a>
                    )}
                  </li>
                ))}
              </ul>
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
        </section>
      </div>
    </main>
  );
}
