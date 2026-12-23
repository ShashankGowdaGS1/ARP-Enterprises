import Link from "next/link";
import { getCategoryBySlug, getPropertyTypeLabel } from "@/data/properties";
import { cn } from "@/lib/cn";
import {
  AVAILABILITY_LABELS,
  buildPropertyEnquiryHref,
  formatPropertyExtent,
  formatPropertyLocation,
  formatPropertyPrice,
  REVIEW_STATUS_LABELS,
} from "@/lib/properties";
import type { PropertyRecord } from "@/types/property";
import { PropertyCard } from "./PropertyCard";
import { PropertyDetailMotion } from "./PropertyDetailMotion";
import { PropertyGallery } from "./PropertyGallery";
import styles from "./PropertyDetail.module.css";

interface PropertyDetailViewProps {
  property: PropertyRecord;
  relatedProperties: readonly PropertyRecord[];
  isUnavailable?: boolean;
}

export function PropertyDetailView({
  property,
  relatedProperties,
  isUnavailable = false,
}: PropertyDetailViewProps) {
  const category = getCategoryBySlug(property.category);
  const propertyTypeLabel =
    getPropertyTypeLabel(property.propertyType) ?? property.propertyType;
  const locationText = formatPropertyLocation(property);
  const extentText = formatPropertyExtent(property.extent);
  const price = formatPropertyPrice(property);
  const availabilityLabel = AVAILABILITY_LABELS[property.availability];

  const availabilityClass =
    property.availability === "available"
      ? styles.availabilityAvailable
      : property.availability === "under-review"
        ? styles.availabilityReview
        : styles.availabilityMuted;

  const essentialFacts: Array<{ label: string; value: string }> = [
    { label: "Property ID", value: property.id },
    { label: "Property type", value: propertyTypeLabel },
    ...(locationText ? [{ label: "Location", value: locationText }] : []),
    { label: "Total area", value: extentText },
    {
      label: "Asking price",
      value: price.basisLabel
        ? `${price.primary} ${price.basisLabel}`
        : price.primary,
    },
    { label: "Availability", value: availabilityLabel },
  ];

  const infrastructureItems: Array<{ label: string; value: string }> = [];
  if (property.siteDetails) {
    const details = property.siteDetails;
    if (details.roadAccess) {
      infrastructureItems.push({
        label: "Road access",
        value: details.roadAccess,
      });
    }
    if (details.water) {
      infrastructureItems.push({ label: "Water", value: details.water });
    }
    if (details.power) {
      infrastructureItems.push({ label: "Electricity", value: details.power });
    }
    if (details.terrain) {
      infrastructureItems.push({ label: "Terrain", value: details.terrain });
    }
    if (details.cropsOrInfrastructure) {
      infrastructureItems.push({
        label: "Crops / infrastructure",
        value: details.cropsOrInfrastructure,
      });
    }
    if (details.boundaries) {
      infrastructureItems.push({
        label: "Boundaries",
        value: details.boundaries,
      });
    }
    if (details.buildings) {
      infrastructureItems.push({
        label: "Buildings",
        value: details.buildings,
      });
    }
    if (details.landUseApproval) {
      infrastructureItems.push({
        label: "Land use approval",
        value: details.landUseApproval,
      });
    }
  }

  const hasReviews = Boolean(
    property.inspectionReview || property.documentationReview,
  );

  if (isUnavailable) {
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
                  {property.title}
                </li>
              </ol>
            </nav>

            <h1 className={styles.title}>{property.title}</h1>

            <div className={styles.unavailablePanel}>
              <span className={styles.unavailableRule} aria-hidden="true" />
              <p className={styles.unavailableText}>
                This property listing (ID: {property.id}) is currently
                unavailable and is not open for active viewing. Browse other
                published properties or contact ARP Enterprises with your
                requirement.
              </p>
              <div className={styles.unavailableActions}>
                <Link href="/properties" className={styles.primaryCta}>
                  Browse Properties
                </Link>
                <Link
                  href={buildPropertyEnquiryHref(property, "enquiry")}
                  className={styles.secondaryCta}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <PropertyDetailMotion className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.topSection}>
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
              {category && (
                <>
                  <li className={styles.breadcrumbSep} aria-hidden="true">
                    /
                  </li>
                  <li>
                    <Link href={category.href} className={styles.breadcrumbLink}>
                      {category.label}
                    </Link>
                  </li>
                </>
              )}
              <li className={styles.breadcrumbSep} aria-hidden="true">
                /
              </li>
              <li className={styles.breadcrumbCurrent} aria-current="page">
                {property.title}
              </li>
            </ol>
          </nav>

          <div className={styles.headerMeta}>
            {category && (
              <Link href={category.href} className={styles.categoryLink}>
                {category.label}
              </Link>
            )}
            <span className={cn(styles.availabilityTag, availabilityClass)}>
              {availabilityLabel}
            </span>
          </div>

          <h1 className={styles.title}>{property.title}</h1>

          <div className={styles.locationRow}>
            {locationText && (
              <span className={styles.locationItem}>
                <svg
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  width={16}
                  height={16}
                >
                  <path
                    d="M9 15.5s5-3.9 5-7.7a5 5 0 1 0-10 0c0 3.8 5 7.7 5 7.7Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="9"
                    cy="7.8"
                    r="1.75"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <span>{locationText}</span>
              </span>
            )}
            <span className={styles.propertyIdMeta}>ID: {property.id}</span>
          </div>
        </header>

        {property.media.length > 0 && (
          <PropertyGallery
            media={property.media}
            propertyTitle={property.title}
          />
        )}

        <div className={styles.contentLayout}>
          <div className={styles.mainColumn}>
            <section
              className={cn(styles.detailBlock, styles.detailBlockFirst)}
              aria-labelledby="property-facts-heading"
              data-detail-section
            >
              <h2 id="property-facts-heading" className={styles.sectionHeading}>
                Key Details
              </h2>
              <dl className={styles.factsGrid}>
                {essentialFacts.map((fact) => (
                  <div key={fact.label} className={styles.factItem}>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {property.description && (
              <section
                className={styles.detailBlock}
                aria-labelledby="property-description-heading"
                data-detail-section
              >
                <h2
                  id="property-description-heading"
                  className={styles.sectionHeading}
                >
                  Overview
                </h2>
                <p className={styles.description}>{property.description}</p>
              </section>
            )}

            {(infrastructureItems.length > 0 ||
              (property.attributes && property.attributes.length > 0)) && (
              <section
                className={styles.detailBlock}
                aria-labelledby="property-features-heading"
                data-detail-section
              >
                <h2
                  id="property-features-heading"
                  className={styles.sectionHeading}
                >
                  Features & Infrastructure
                </h2>

                {infrastructureItems.length > 0 && (
                  <dl className={styles.factsGrid}>
                    {infrastructureItems.map((item) => (
                      <div key={item.label} className={styles.factItem}>
                        <dt className={styles.factLabel}>{item.label}</dt>
                        <dd className={styles.factValue}>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {property.attributes && property.attributes.length > 0 && (
                  <ul className={styles.attributesList}>
                    {property.attributes.map((attr) => (
                      <li key={attr} className={styles.attributeItem}>
                        {attr}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {hasReviews && (
              <section
                className={styles.detailBlock}
                aria-labelledby="property-verification-heading"
                data-detail-section
              >
                <h2
                  id="property-verification-heading"
                  className={styles.sectionHeading}
                >
                  Review Records
                </h2>
                <div className={styles.reviewGrid}>
                  {property.inspectionReview && (
                    <div className={styles.reviewItem}>
                      <span className={styles.reviewTitle}>
                        Site inspection
                      </span>
                      <span className={styles.reviewStatus}>
                        {REVIEW_STATUS_LABELS[property.inspectionReview.status]}
                      </span>
                      {(property.inspectionReview.scope ||
                        property.inspectionReview.date) && (
                        <span className={styles.reviewMeta}>
                          {[
                            property.inspectionReview.scope,
                            property.inspectionReview.date,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      )}
                    </div>
                  )}

                  {property.documentationReview && (
                    <div className={styles.reviewItem}>
                      <span className={styles.reviewTitle}>
                        Documentation review
                      </span>
                      <span className={styles.reviewStatus}>
                        {
                          REVIEW_STATUS_LABELS[
                            property.documentationReview.status
                          ]
                        }
                      </span>
                      {(property.documentationReview.scope ||
                        property.documentationReview.date) && (
                        <span className={styles.reviewMeta}>
                          {[
                            property.documentationReview.scope,
                            property.documentationReview.date,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside
            className={styles.enquiryColumn}
            aria-label="Property enquiry"
          >
            <div className={styles.enquiryPanel}>
              <div className={styles.enquiryPriceBlock}>
                <span className={styles.enquiryPriceLabel}>Asking price</span>
                <span className={styles.enquiryPriceValue}>
                  {price.primary}
                </span>
                {price.basisLabel && (
                  <span className={styles.enquiryPriceBasis}>
                    {price.basisLabel}
                  </span>
                )}
              </div>

              <div className={styles.enquiryActions}>
                <Link
                  href={buildPropertyEnquiryHref(property, "enquiry")}
                  className={styles.primaryCta}
                >
                  Enquire About This Property
                </Link>
                <Link
                  href={buildPropertyEnquiryHref(property, "site-visit")}
                  className={styles.secondaryCta}
                >
                  Request a Site Visit
                </Link>
              </div>

              <p className={styles.enquiryNote}>
                Reference ID: <strong>{property.id}</strong>. Site visit
                requests are subject to confirmation and are not confirmed
                appointments.
              </p>
            </div>
          </aside>
        </div>

        {relatedProperties.length > 0 && (
          <section
            className={styles.relatedSection}
            aria-labelledby="related-properties-heading"
            data-detail-section
          >
            <h2
              id="related-properties-heading"
              className={styles.sectionHeading}
            >
              Related Properties
            </h2>
            <ul className={styles.relatedGrid}>
              {relatedProperties.map((item) => (
                <li key={item.id} className={styles.relatedItem}>
                  <PropertyCard property={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </PropertyDetailMotion>
  );
}
