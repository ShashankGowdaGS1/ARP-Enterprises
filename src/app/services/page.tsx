import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServicesMotion } from "@/components/services/ServicesMotion";
import styles from "@/components/services/ServicesPage.module.css";
import {
  buildServiceEnquiryHref,
  SERVICE_GROUPS,
  type ServiceGroup,
} from "@/data/services";
import { cn } from "@/lib/cn";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServicesListJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Property Inspection & Management Services",
  description:
    "Property inspection, documentation and transaction coordination, estate management, maintenance, and staffing support across Karnataka.",
  path: "/services",
});

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceEnquiryCta({ group }: { group: ServiceGroup }) {
  return (
    <Link href={buildServiceEnquiryHref(group)} className={styles.enquiryAction}>
      <span>{group.enquiryLabel}</span>
      <ArrowRight className={styles.enquiryArrow} />
    </Link>
  );
}

function ServiceDetails({ group }: { group: ServiceGroup }) {
  return (
    <details className={styles.details}>
      <summary className={styles.detailsSummary}>
        <span>{group.detailsSummary}</span>
        <ChevronDown className={styles.detailsChevron} />
      </summary>
      <p className={styles.detailsBody}>{group.detailsContent}</p>
    </details>
  );
}

function ServiceMediaFigure({ group }: { group: ServiceGroup }) {
  if (!group.media) return null;
  return (
    <figure className={styles.mediaFigure}>
      <div className={styles.mediaFrame}>
        <div className={styles.mediaMask} data-service-mask>
          <div className={styles.mediaParallax} data-service-parallax>
            <Image
              src={group.media.src}
              alt={group.media.alt}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className={styles.mediaImage}
            />
          </div>
        </div>
      </div>
      <figcaption className={styles.mediaCaption}>
        {group.media.caption}
      </figcaption>
    </figure>
  );
}

function ServiceBand({ group }: { group: ServiceGroup }) {
  if (group.layout === "image-left" || group.layout === "image-right") {
    return (
      <section
        id={group.anchor}
        aria-labelledby={`${group.id}-heading`}
        className={styles.serviceBand}
      >
        <div className={styles.inner}>
          <div
            className={cn(
              styles.splitLayout,
              group.layout === "image-right" && styles.splitReversed,
            )}
          >
            <ServiceMediaFigure group={group} />

            <div className={styles.contentCol} data-service-block>
              <h2 id={`${group.id}-heading`} className={styles.serviceTitle}>
                {group.title}
              </h2>
              <p className={styles.serviceSummary}>{group.summary}</p>

              <ul className={styles.capabilityList}>
                {group.capabilities.map((item) => (
                  <li key={item} className={styles.capabilityItem}>
                    <span className={styles.capabilityDot} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {group.note && <p className={styles.serviceNote}>{group.note}</p>}

              <ServiceDetails group={group} />
              <ServiceEnquiryCta group={group} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (group.layout === "ledger") {
    return (
      <section
        id={group.anchor}
        aria-labelledby={`${group.id}-heading`}
        className={cn(styles.serviceBand, styles.serviceBandSoft)}
      >
        <div className={styles.inner}>
          <div className={styles.ledgerLayout}>
            <div className={styles.contentCol} data-service-block>
              <h2 id={`${group.id}-heading`} className={styles.serviceTitle}>
                {group.title}
              </h2>
              <p className={styles.serviceSummary}>{group.summary}</p>
              {group.note && <p className={styles.serviceNote}>{group.note}</p>}
              <ServiceDetails group={group} />
              <ServiceEnquiryCta group={group} />
            </div>

            <div data-service-block>
              <ul className={styles.ledgerList}>
                {group.capabilities.map((item) => (
                  <li key={item} className={styles.ledgerItem}>
                    <span className={styles.capabilityDot} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={group.anchor}
      aria-labelledby={`${group.id}-heading`}
      className={cn(styles.serviceBand, styles.serviceBandBorderTop)}
    >
      <div className={styles.inner}>
        <div className={styles.ledgerLayout}>
          <div className={styles.contentCol} data-service-block>
            <h2 id={`${group.id}-heading`} className={styles.serviceTitle}>
              {group.title}
            </h2>
            <p className={styles.serviceSummary}>{group.summary}</p>
            <ServiceDetails group={group} />
            <ServiceEnquiryCta group={group} />
          </div>

          <div data-service-block>
            <ul className={styles.directoryGrid}>
              {group.capabilities.map((item) => (
                <li key={item} className={styles.directoryItem}>
                  <span className={styles.capabilityDot} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <ServicesMotion className={styles.page}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={buildServicesListJsonLd(
          SERVICE_GROUPS.map((group) => ({
            name: group.title,
            description: group.summary,
          })),
          "/services",
        )}
      />
      <section
        data-surface="forest"
        aria-labelledby="services-heading"
        className={styles.heroBand}
      >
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
                Services
              </li>
            </ol>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <h1 id="services-heading" className={styles.heading}>
                Property services,{" "}
                <span className={styles.headingAccent}>
                  beyond the transaction.
                </span>
              </h1>

              <p className={styles.lead}>
                Practical assistance for property buyers, sellers and owners
                across Karnataka.
              </p>

              <nav aria-label="Service groups" className={styles.jumpNav}>
                <ul className={styles.jumpList}>
                  {SERVICE_GROUPS.map((group) => (
                    <li key={group.id}>
                      <a href={`#${group.anchor}`} className={styles.jumpLink}>
                        {group.shortLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <figure className={styles.heroVisual}>
              <div className={styles.heroVisualFrame}>
                <Image
                  src="/images/services/property-expertise.webp"
                  alt="Illustrative hillside estate development in Karnataka with stone retaining walls, terraced lawns, and timber-framed pavilions"
                  fill
                  preload
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className={styles.mediaImage}
                />
              </div>
              <figcaption className={styles.heroVisualCaption}>
                Illustrative Karnataka estate imagery.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {SERVICE_GROUPS.map((group) => (
        <ServiceBand key={group.id} group={group} />
      ))}

      <section
        className={styles.crossLinkSection}
        aria-labelledby="construction-crosslink-heading"
      >
        <div className={styles.inner}>
          <div
            data-surface="forest"
            className={styles.crossLinkCard}
            data-service-block
          >
            <h2
              id="construction-crosslink-heading"
              className={styles.crossLinkTitle}
            >
              Planning a construction or development project?
            </h2>
            <Link href="/construction" className={styles.crossLinkCta}>
              <span>Explore Construction & Development</span>
              <ArrowRight className={styles.enquiryArrow} />
            </Link>
          </div>
        </div>
      </section>
    </ServicesMotion>
  );
}
