import Link from "next/link";
import { ARP_CONTACT, type VerifiedContactInfo } from "@/data/contact";
import { LEGAL_PAGES_APPROVED } from "@/data/legal";
import { getCategoryBySlug, getPropertyTypeLabel } from "@/data/properties";
import { cn } from "@/lib/cn";
import {
  buildCallHref,
  buildPropertyWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/communication";
import {
  AVAILABILITY_LABELS,
  buildPropertyEnquiryHref,
  formatPropertyExtent,
  formatPropertyLocation,
  formatPropertyPrice,
  REVIEW_STATUS_LABELS,
} from "@/lib/properties";
import { getMetadataBaseUrl } from "@/lib/seo";
import type { PropertyRecord } from "@/types/property";
import { PropertyCard } from "./PropertyCard";
import { PropertyDetailMotion } from "./PropertyDetailMotion";
import { PropertyGallery } from "./PropertyGallery";
import { PropertyVideoWalkthrough } from "./PropertyVideoWalkthrough";
import { SharePropertyButton } from "./SharePropertyButton";
import { SiteVisitModal } from "./SiteVisitModal";
import styles from "./PropertyDetail.module.css";

interface PropertyDetailViewProps {
  property: PropertyRecord;
  relatedProperties: readonly PropertyRecord[];
  isUnavailable?: boolean;
  /** True only in isolated local dev previews to avoid broken detail/contact links. */
  previewOnly?: boolean;
  /** Optional base path for related property card links in local review mode. */
  detailBasePath?: string;
  homeHref?: string;
  allPropertiesHref?: string;
  categoryBasePath?: string;
  /** Optional contact fixture strictly for isolated local dev previews. */
  contactOverride?: VerifiedContactInfo;
  /** When true (private local review only), prevents live tel:/wa.me navigation. */
  simulationMode?: boolean;
}

const CONDITION_LABELS: Record<NonNullable<PropertyRecord["condition"]>, string> = {
  "well-maintained": "Well maintained",
  moderate: "Moderate",
  neglected: "Neglected",
  developed: "Developed",
  operational: "Operational",
  unspecified: "Not specified",
};

export function PropertyDetailView({
  property,
  relatedProperties,
  isUnavailable = false,
  previewOnly = false,
  detailBasePath = "/properties",
  homeHref = "/",
  allPropertiesHref = "/properties",
  categoryBasePath = "/properties/category",
  contactOverride,
  simulationMode = false,
}: PropertyDetailViewProps) {
  const category = getCategoryBySlug(property.category);
  const propertyTypeLabel =
    getPropertyTypeLabel(property.propertyType) ?? property.propertyType;
  const locationText = formatPropertyLocation(property);
  const price = formatPropertyPrice(property);
  const priceDisplay =
    price.primary === "Price on request" &&
    property.originalPriceNotation?.startsWith("PENDING CONFIRMATION")
      ? "Pending confirmation"
      : price.primary;
  const availabilityLabel = AVAILABILITY_LABELS[property.availability];
  const isCommercial = property.category === "commercial-institutional";

  const availabilityClass =
    property.availability === "available"
      ? styles.availabilityAvailable
      : property.availability === "under-review"
        ? styles.availabilityReview
        : styles.availabilityMuted;

  const hasSplitExtent = Boolean(
    property.boundaryExtent || property.recordedExtent,
  );

  // Build context-appropriate facts dynamically (never render empty rows)
  const essentialFacts: Array<{ label: string; value: string }> = [
    { label: "Property ID", value: property.id },
    { label: "Property type", value: propertyTypeLabel },
    ...(locationText ? [{ label: "Location", value: locationText }] : []),
    ...(hasSplitExtent
      ? [
          ...(property.boundaryExtent
            ? [
                {
                  label: "Boundary area",
                  value: formatPropertyExtent(property.boundaryExtent),
                },
              ]
            : []),
          ...(property.recordedExtent
            ? [
                {
                  label: "Recorded area",
                  value: formatPropertyExtent(property.recordedExtent),
                },
              ]
            : []),
        ]
      : [{ label: "Total area", value: formatPropertyExtent(property.extent) }]),
    {
      label: "Asking price",
      value: price.basisLabel
        ? `${priceDisplay} ${price.basisLabel}`
        : priceDisplay,
    },
    ...(property.condition && property.condition !== "unspecified"
      ? [{ label: "Condition", value: CONDITION_LABELS[property.condition] }]
      : []),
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
    if (details.terrain && !isCommercial) {
      infrastructureItems.push({ label: "Terrain", value: details.terrain });
    }
    if (details.cropsOrInfrastructure) {
      infrastructureItems.push({
        label: isCommercial ? "Building & infrastructure" : "Crops / infrastructure",
        value: details.cropsOrInfrastructure,
      });
    }
    if (details.boundaries && !isCommercial) {
      infrastructureItems.push({
        label: "Boundaries",
        value: details.boundaries,
      });
    }
    if (details.buildings) {
      infrastructureItems.push({
        label: "Existing buildings",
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
  const hasLocationSection = Boolean(
    property.locationDetails?.district ||
      property.locationDetails?.nearbyTowns?.length ||
      property.locationDetails?.distances?.length ||
      property.locationDetails?.mapUrl,
  );
  const activeContact = contactOverride ?? ARP_CONTACT;
  const canonicalUrl = `${getMetadataBaseUrl()}/properties/${property.slug}`;
  const propertyWaMessage = buildPropertyWhatsAppMessage({
    title: property.title,
    id: property.id,
    location: locationText,
    canonicalUrl,
    intent: "enquiry",
  });
  const verifiedPhone = buildCallHref(activeContact.phone);
  const verifiedWhatsapp = buildWhatsAppUrl(
    activeContact.whatsapp,
    propertyWaMessage,
  );

  if (isUnavailable) {
    return (
      <main id="main-content" className={styles.page}>
        <div className={styles.inner}>
          <div className={styles.topSection}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <ol className={styles.breadcrumbList}>
                <li>
                  <Link href={homeHref} className={styles.breadcrumbLink}>
                    Home
                  </Link>
                </li>
                <li className={styles.breadcrumbSep} aria-hidden="true">
                  /
                </li>
                <li>
                  <Link
                    href={allPropertiesHref}
                    className={styles.breadcrumbLink}
                  >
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
                <Link href={allPropertiesHref} className={styles.primaryCta}>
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
    <PropertyDetailMotion className={cn(styles.page, styles.pageWithMobileBar)}>
      <div className={styles.inner}>
        <header className={styles.topSection}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol className={styles.breadcrumbList}>
              <li>
                <Link href={homeHref} className={styles.breadcrumbLink}>
                  Home
                </Link>
              </li>
              <li className={styles.breadcrumbSep} aria-hidden="true">
                /
              </li>
              <li>
                <Link href={allPropertiesHref} className={styles.breadcrumbLink}>
                  Properties
                </Link>
              </li>
              {category && (
                <>
                  <li className={styles.breadcrumbSep} aria-hidden="true">
                    /
                  </li>
                  <li>
                    <Link
                      href={`${categoryBasePath}/${category.slug}`}
                      className={styles.breadcrumbLink}
                    >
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
              <Link
                href={`${categoryBasePath}/${category.slug}`}
                className={styles.categoryLink}
              >
                {category.label}
              </Link>
            )}
            <span className={cn(styles.availabilityTag, availabilityClass)}>
              {availabilityLabel}
            </span>
          </div>

          <h1 className={styles.title}>{property.title}</h1>

          <div className={styles.locationRow}>
            <div className={styles.locationGroup}>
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
              <span className={styles.propertyIdMeta}>Ref: {property.id}</span>
            </div>

            <SharePropertyButton title={property.title} />
          </div>
        </header>

        {property.media.length > 0 ? (
          <PropertyGallery
            media={property.media}
            propertyTitle={property.title}
          />
        ) : (
          <div
            role="note"
            className="mb-8 rounded-panel border border-border bg-ivory-soft px-6 py-8 text-center"
          >
            <p className="font-serif text-xl font-medium text-forest">
              Photography pending confirmation
            </p>
            <p className="mx-auto mt-1 max-w-xl text-sm text-muted">
              No verified property photographs are attached to this record yet.
              Unrelated or illustrative images are intentionally not substituted
              for real listing photography.
            </p>
          </div>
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
              {(property.originalAreaNotation ||
                property.originalPriceNotation) && (
                <div className={styles.notationBox}>
                  {property.originalAreaNotation && (
                    <p className={styles.notationNote}>
                      <strong>Area notation:</strong>{" "}
                      {property.originalAreaNotation}
                    </p>
                  )}
                  {property.originalPriceNotation && (
                    <p className={styles.notationNote}>
                      <strong>Price notation:</strong>{" "}
                      {property.originalPriceNotation}
                    </p>
                  )}
                </div>
              )}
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
                <div className={styles.descriptionStack}>
                  {property.description
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((para) => (
                      <p key={para.slice(0, 32)} className={styles.description}>
                        {para}
                      </p>
                    ))}
                </div>
              </section>
            )}

            {property.videos && property.videos.length > 0 && (
              <PropertyVideoWalkthrough
                videos={property.videos}
                propertyTitle={property.title}
              />
            )}

            {property.highlights && property.highlights.length > 0 && (
              <section
                className={styles.detailBlock}
                aria-labelledby="property-highlights-heading"
                data-detail-section
              >
                <h2
                  id="property-highlights-heading"
                  className={styles.sectionHeading}
                >
                  Key Highlights
                </h2>
                <ul className={styles.highlightsList}>
                  {property.highlights.map((highlight) => (
                    <li key={highlight} className={styles.highlightItem}>
                      <svg
                        viewBox="0 0 18 18"
                        fill="none"
                        aria-hidden="true"
                        width={16}
                        height={16}
                        className={styles.highlightIcon}
                      >
                        <path
                          d="M4 9.25l3.2 3.2L14 5.5"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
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
                  {isCommercial
                    ? "Specifications & Infrastructure"
                    : "Features & Infrastructure"}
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

            {hasLocationSection && (
              <section
                className={styles.detailBlock}
                aria-labelledby="property-location-heading"
                data-detail-section
              >
                <h2
                  id="property-location-heading"
                  className={styles.sectionHeading}
                >
                  Location & Connectivity
                </h2>

                <dl className={styles.factsGrid}>
                  {property.locality && (
                    <div className={styles.factItem}>
                      <dt className={styles.factLabel}>Locality</dt>
                      <dd className={styles.factValue}>{property.locality}</dd>
                    </div>
                  )}
                  {property.locationDetails?.district && (
                    <div className={styles.factItem}>
                      <dt className={styles.factLabel}>District</dt>
                      <dd className={styles.factValue}>
                        {property.locationDetails.district}
                      </dd>
                    </div>
                  )}
                  {property.locationDetails?.nearbyTowns &&
                    property.locationDetails.nearbyTowns.length > 0 && (
                      <div className={styles.factItem}>
                        <dt className={styles.factLabel}>Nearby towns</dt>
                        <dd className={styles.factValue}>
                          {property.locationDetails.nearbyTowns.join(", ")}
                        </dd>
                      </div>
                    )}
                </dl>

                {property.locationDetails?.distances &&
                  property.locationDetails.distances.length > 0 && (
                    <ul className={styles.distancesList}>
                      {property.locationDetails.distances.map((item) => (
                        <li key={item.landmark} className={styles.distanceItem}>
                          <span className={styles.distanceLabel}>
                            {item.landmark}
                            {item.note ? ` (${item.note})` : ""}
                          </span>
                          <span className={styles.distanceValue}>
                            Approx. {item.km} km
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                {property.locationDetails?.mapUrl && (
                  <p className={styles.mapLinkWrap}>
                    <a
                      href={property.locationDetails.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.mapLink}
                    >
                      View approved map location
                    </a>
                  </p>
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
                  {priceDisplay}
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
                <SiteVisitModal
                  propertyId={property.id}
                  propertyTitle={property.title}
                  location={locationText}
                  canonicalUrl={canonicalUrl}
                  approvedWhatsAppNumber={activeContact.whatsapp}
                  fallbackEnquiryHref={buildPropertyEnquiryHref(
                    property,
                    "site-visit",
                  )}
                  simulationMode={simulationMode}
                />

                {simulationMode ? (
                  <p className={styles.enquiryNote} role="note">
                    <strong>Review simulation:</strong> Live WhatsApp (
                    <code>wa.me</code>) and telephone (<code>tel:</code>) links
                    are intentionally disabled in local review so no messages or
                    calls are triggered.
                  </p>
                ) : (
                  (verifiedWhatsapp || verifiedPhone) && (
                    <div className={styles.directCommRow}>
                      {verifiedWhatsapp && (
                        <a
                          href={verifiedWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.directCommLink}
                        >
                          WhatsApp Enquiry
                        </a>
                      )}
                      {verifiedPhone && (
                        <a href={verifiedPhone} className={styles.directCommLink}>
                          Call Now
                        </a>
                      )}
                    </div>
                  )
                )}
              </div>

              <p className={styles.enquiryNote}>
                Reference ID: <strong>{property.id}</strong>. Site visit
                requests are subject to confirmation. Availability, pricing
                basis, and boundary vs. recorded extents should be verified
                independently through official records.
                {LEGAL_PAGES_APPROVED && (
                  <>
                    {" "}
                    <Link
                      href="/terms-and-conditions#property-disclaimer"
                      className="underline underline-offset-2"
                    >
                      Property disclaimer
                    </Link>
                    .
                  </>
                )}
                {activeContact.phone && verifiedPhone ? (
                  <>
                    {" "}
                    <span className="hidden lg:inline">
                      Direct: {activeContact.phone}.
                    </span>
                  </>
                ) : null}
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
                  <PropertyCard
                    property={item}
                    previewOnly={previewOnly}
                    detailBasePath={detailBasePath}
                  />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Compact mobile sticky enquiry bar (respects safe-area-inset-bottom & simulationMode) */}
      <div
        className={styles.mobileStickyBar}
        data-mobile-sticky-bar
        aria-label="Quick enquiry"
      >
        <div className={styles.mobileStickyPrice}>
          <span className={styles.mobileStickyValue}>{priceDisplay}</span>
          {price.basisLabel && (
            <span className={styles.mobileStickyBasis}>{price.basisLabel}</span>
          )}
        </div>
        <div className={styles.mobileStickyActions}>
          {!simulationMode && verifiedPhone && (
            <a href={verifiedPhone} className={styles.mobileStickySecondary}>
              Call
            </a>
          )}
          {!simulationMode && verifiedWhatsapp ? (
            <a
              href={verifiedWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileStickyPrimary}
            >
              WhatsApp
            </a>
          ) : (
            <Link
              href={buildPropertyEnquiryHref(property, "enquiry")}
              className={styles.mobileStickyPrimary}
            >
              {simulationMode ? "Enquire (Preview)" : "Enquire"}
            </Link>
          )}
        </div>
      </div>
    </PropertyDetailMotion>
  );
}
