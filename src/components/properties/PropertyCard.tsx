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
}

export function PropertyCard({ property }: PropertyCardProps) {
  const category = getCategoryBySlug(property.category);
  const locationText = formatPropertyLocation(property);
  const extentText = formatPropertyExtent(property.extent);
  const price = formatPropertyPrice(property);
  const coverImage = property.media[0];

  return (
    <article className="flex w-full h-full min-w-0">
      <Link href={`/properties/${property.slug}`} className={styles.card}>
        {coverImage && (
          <div className={styles.cardMedia}>
            <Image
              src={coverImage.src}
              alt={coverImage.alt}
              fill
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
              className={styles.cardImage}
            />
          </div>
        )}

        <div className={styles.cardBody}>
          <div className={styles.cardMetaRow}>
            <span>{category?.label ?? property.category}</span>
            {property.id && (
              <span className={styles.cardId}>ID: {property.id}</span>
            )}
          </div>

          <h3 className={styles.cardTitle}>{property.title}</h3>

          {locationText && (
            <p className={styles.cardLocation}>
              <svg
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                width={15}
                height={15}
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

          <div className={styles.cardSpecs}>
            <div className={styles.cardSpec}>
              <span className={styles.cardSpecLabel}>Extent</span>
              <span className={styles.cardSpecValue}>{extentText}</span>
            </div>
            <div className={styles.cardSpec}>
              <span className={styles.cardSpecLabel}>Asking price</span>
              <span className={styles.cardSpecValue}>
                {price.primary}
                {price.basisLabel && (
                  <span className={styles.cardPriceBasis}>
                    {" "}
                    {price.basisLabel}
                  </span>
                )}
              </span>
            </div>
          </div>

          <div className={styles.cardFooter}>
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
          </div>
        </div>
      </Link>
    </article>
  );
}
