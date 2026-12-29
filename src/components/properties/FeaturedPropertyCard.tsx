import Image from "next/image";
import Link from "next/link";
import { getCategoryBySlug } from "@/data/properties";
import {
  formatPropertyExtent,
  formatPropertyLocation,
  formatPropertyPrice,
} from "@/lib/properties";
import type { PropertyRecord } from "@/types/property";
import styles from "@/components/sections/FeaturedPropertiesSection.module.css";

interface FeaturedPropertyCardProps {
  property: PropertyRecord;
  /**
   * When true (isolated dev preview only), prevents linking to a nonexistent
   * `/properties/[slug]` detail route.
   */
  previewOnly?: boolean;
  detailBasePath?: string;
  isSingle?: boolean;
}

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
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      width={15}
      height={15}
      className={styles.locationIcon}
    >
      <path
        d="M9 15.5s5-3.9 5-7.7a5 5 0 1 0-10 0c0 3.8 5 7.7 5 7.7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="7.8" r="1.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function FeaturedPropertyCard({
  property,
  previewOnly = false,
  detailBasePath = "/properties",
  isSingle = false,
}: FeaturedPropertyCardProps) {
  const category = getCategoryBySlug(property.category);
  const locationText = formatPropertyLocation(property);
  const price = formatPropertyPrice(property);
  const coverImage = property.media[0];
  const secondaryThumbs = isSingle ? property.media.slice(1, 4) : [];
  const fallbackThumb = !coverImage ? property.illustrativeThumbnail : undefined;
  const displayImage = coverImage ?? fallbackThumb;
  const isIllustrative = Boolean(!coverImage && fallbackThumb);
  const isIllustrativeConcept = Boolean(
    coverImage?.src.includes("/illustrative-concepts/") ||
      coverImage?.src.includes("/illustrative/"),
  );
  const isPendingMedia = Boolean(
    (coverImage?.src.startsWith("/api/private-review/") ||
      coverImage?.src.includes("/arp-prop-015/")) &&
      !isIllustrativeConcept,
  );
  const priceLabel =
    price.primary === "Price on request" &&
    property.originalPriceNotation?.startsWith("PENDING CONFIRMATION")
      ? "Pending confirmation"
      : price.primary;
  const hasSplitExtent = Boolean(
    property.boundaryExtent || property.recordedExtent,
  );

  const cardContent = (
    <>
      <div className={styles.mediaColumn}>
        {displayImage ? (
          <div className={styles.mediaFrame} data-featured-media>
            <Image
              src={displayImage.src}
              alt={displayImage.alt}
              fill
              unoptimized={displayImage.src.startsWith("/api/private-review/")}
              sizes={
                isSingle
                  ? "(min-width: 1024px) 55vw, 100vw"
                  : "(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 84vw"
              }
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
            {isPendingMedia && (
              <span className={styles.mediaTag}>
                Candidate photography · pending confirmation
              </span>
            )}
          </div>
        ) : (
          <div
            className={styles.mediaFrame}
            data-featured-media
            aria-label="Photography pending confirmation"
          >
            <div className={styles.noPhoto}>Photography pending confirmation</div>
          </div>
        )}

        {isSingle && secondaryThumbs.length > 0 && (
          <div className={styles.thumbRow} aria-hidden="true">
            {secondaryThumbs.map((thumb) => (
              <div key={thumb.src} className={styles.thumbItem}>
                <Image
                  src={thumb.src}
                  alt=""
                  fill
                  unoptimized={thumb.src.startsWith("/api/private-review/")}
                  sizes="(min-width: 1024px) 16vw, 30vw"
                  className={styles.thumbImage}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.cardBody}>
        <p className={styles.categoryLabel}>
          {category?.label ?? property.category}
        </p>

        <h3 className={styles.cardTitle}>{property.title}</h3>

        {locationText && (
          <p className={styles.location}>
            <PinIcon />
            <span>{locationText}</span>
          </p>
        )}

        <dl className={styles.metaGrid}>
          <div className={styles.metaItem}>
            <dt className={styles.metaLabel}>Asking price</dt>
            <dd className={styles.priceValue}>
              {priceLabel}
              {price.basisLabel && (
                <span className={styles.priceBasis}> {price.basisLabel}</span>
              )}
            </dd>
          </div>

          <div className={styles.metaItem}>
            <dt className={styles.metaLabel}>Land area</dt>
            <dd className={styles.areaValues}>
              {hasSplitExtent ? (
                <>
                  {property.boundaryExtent && (
                    <span>
                      <strong className={styles.areaKey}>Boundary:</strong>{" "}
                      {formatPropertyExtent(property.boundaryExtent)}
                    </span>
                  )}
                  {property.recordedExtent && (
                    <span>
                      <strong className={styles.areaKey}>Recorded:</strong>{" "}
                      {formatPropertyExtent(property.recordedExtent)}
                    </span>
                  )}
                </>
              ) : (
                <span>{formatPropertyExtent(property.extent)}</span>
              )}
            </dd>
          </div>
        </dl>

        {isSingle ? (
          <div className={styles.singleActionWrap}>
            <span className={styles.exploreButton}>
              <span>Explore Property</span>
              <ArrowRight className={styles.actionArrow} />
            </span>
            {isPendingMedia && (
              <span className={styles.pendingNote}>
                Draft offer · Unverified details &amp; candidate media
              </span>
            )}
          </div>
        ) : (
          <div className={styles.cardAction}>
            <span>Explore Property</span>
            <ArrowRight className={styles.actionArrow} />
          </div>
        )}
      </div>
    </>
  );

  if (previewOnly) {
    return (
      <article className={styles.cardWrap} data-featured-card>
        <div
          className={styles.card}
          tabIndex={0}
          aria-label={`${property.title} (sample preview)`}
        >
          {cardContent}
        </div>
      </article>
    );
  }

  return (
    <article className={styles.cardWrap} data-featured-card>
      <Link href={`${detailBasePath}/${property.slug}`} className={styles.card}>
        {cardContent}
      </Link>
    </article>
  );
}
