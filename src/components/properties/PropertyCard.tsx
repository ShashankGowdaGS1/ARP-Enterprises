import Image from "next/image";
import Link from "next/link";
import { getCategoryBySlug } from "@/data/properties";
import {
  formatPropertyExtent,
  formatPropertyLocation,
  formatPropertyPrice,
} from "@/lib/properties";
import type { PropertyRecord } from "@/types/property";
import styles from "./PropertiesListing.module.css";

interface PropertyCardProps {
  property: PropertyRecord;
  previewOnly?: boolean;
  detailBasePath?: string;
  /**
   * When true, records without real/candidate `property.media` render as a
   * compact, text-first catalogue card without repeating illustrative photos.
   */
  compactNoPhoto?: boolean;
}

export function PropertyCard({
  property,
  previewOnly = false,
  detailBasePath = "/properties",
  compactNoPhoto = false,
}: PropertyCardProps) {
  const category = getCategoryBySlug(property.category);
  const locationText = formatPropertyLocation(property);
  const extentText = formatPropertyExtent(property.extent);
  const hasSplitExtent = Boolean(
    property.boundaryExtent || property.recordedExtent,
  );
  const price = formatPropertyPrice(property);
  const coverImage = property.media[0];
  const fallbackThumb =
    !coverImage && !compactNoPhoto ? property.illustrativeThumbnail : undefined;
  const displayImage = coverImage ?? fallbackThumb;
  const isIllustrative = Boolean(!coverImage && fallbackThumb);
  const isIllustrativeConcept = Boolean(
    coverImage?.src.includes("/illustrative-concepts/") ||
      coverImage?.src.includes("/illustrative/"),
  );
  const isPendingCandidate = Boolean(
    (coverImage?.src.startsWith("/api/private-review/") ||
      coverImage?.src.includes("/arp-prop-015/")) &&
      !isIllustrativeConcept,
  );
  const priceLabel =
    price.primary === "Price on request" &&
    property.originalPriceNotation?.startsWith("PENDING CONFIRMATION")
      ? "Pending confirmation"
      : price.primary;

  const cardInner = (
    <>
      {displayImage ? (
        <div className={styles.cardMedia}>
          <Image
            src={displayImage.src}
            alt={displayImage.alt}
            fill
            unoptimized={displayImage.src.startsWith("/api/private-review/")}
            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
            className={styles.cardImage}
          />
          {isIllustrative && (
            <span className={styles.mediaTag}>Illustrative category image</span>
          )}
          {isIllustrativeConcept && (
            <span className={styles.mediaTag}>
              AI illustration — not actual property
            </span>
          )}
          {isPendingCandidate && (
            <span className={styles.mediaTag}>
              Candidate photo · pending confirmation
            </span>
          )}
        </div>
      ) : !compactNoPhoto ? (
        <div
          className={styles.cardMedia}
          aria-label="Photography pending confirmation"
        >
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center text-muted">
            <span className="text-xs font-medium">
              Photography pending confirmation
            </span>
          </div>
        </div>
      ) : null}

      <div className={styles.cardBody}>
        <div className={styles.cardMetaRow}>
          <span>{category?.label ?? property.category}</span>
          {compactNoPhoto && !coverImage && (
            <span className={styles.photoPendingText}>Awaiting photos</span>
          )}
        </div>

        <h3 className={styles.cardTitle}>{property.title}</h3>

        {locationText && (
          <p className={styles.cardLocation}>
            <svg
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              width={14}
              height={14}
              className="shrink-0 text-gold-text"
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
          </p>
        )}

        <div className={styles.cardPriceBlock}>
          <span className={styles.cardSpecLabel}>Asking price</span>
          <span className={styles.cardPriceValue}>
            {priceLabel}
            {price.basisLabel && (
              <span className={styles.cardPriceBasis}> {price.basisLabel}</span>
            )}
          </span>
        </div>

        <div className={styles.cardSpecs}>
          <div className={styles.cardSpec}>
            <span className={styles.cardSpecLabel}>
              {hasSplitExtent ? "Land area" : "Extent"}
            </span>
            {hasSplitExtent ? (
              <span className={styles.cardSpecValue}>
                {property.boundaryExtent && (
                  <span className="block">
                    <strong className={styles.extentKey}>Boundary:</strong>{" "}
                    {formatPropertyExtent(property.boundaryExtent)}
                  </span>
                )}
                {property.recordedExtent && (
                  <span className="block">
                    <strong className={styles.extentKey}>Recorded:</strong>{" "}
                    {formatPropertyExtent(property.recordedExtent)}
                  </span>
                )}
              </span>
            ) : (
              <span className={styles.cardSpecValue}>{extentText}</span>
            )}
          </div>
        </div>

        <div className={styles.cardFooter}>
          <span className={styles.cardCtaLabel}>
            <span>View Details</span>
            <svg
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              className={styles.cardArrow}
            >
              <path
                d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {property.id && (
            <span className={styles.cardId}>Ref: {property.id}</span>
          )}
        </div>
      </div>
    </>
  );

  if (previewOnly) {
    return (
      <article className="flex w-full h-full min-w-0">
        <div
          className={styles.card}
          tabIndex={0}
          aria-label={`${property.title} (sample preview)`}
        >
          {cardInner}
        </div>
      </article>
    );
  }

  return (
    <article className="flex w-full h-full min-w-0">
      <Link href={`${detailBasePath}/${property.slug}`} className={styles.card}>
        {cardInner}
      </Link>
    </article>
  );
}
