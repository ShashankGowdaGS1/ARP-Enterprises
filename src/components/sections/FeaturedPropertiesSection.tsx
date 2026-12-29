import Link from "next/link";
import { FeaturedPropertyCard } from "@/components/properties/FeaturedPropertyCard";
import type { PropertyRecord } from "@/types/property";
import { FeaturedPropertiesMotion } from "./FeaturedPropertiesMotion";
import styles from "./FeaturedPropertiesSection.module.css";

interface FeaturedPropertiesSectionProps {
  properties: readonly PropertyRecord[];
  headingId?: string;
  previewOnly?: boolean;
  detailBasePath?: string;
  viewAllHref?: string;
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
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Editorial Featured Properties showcase for the homepage.
 * Returns `null` when zero eligible published featured properties exist so no
 * empty section or whitespace appears on the public website.
 */
export function FeaturedPropertiesSection({
  properties,
  headingId = "featured-properties-heading",
  previewOnly = false,
  detailBasePath = "/properties",
  viewAllHref = "/properties",
}: FeaturedPropertiesSectionProps) {
  const visible = properties.slice(0, 3);
  if (visible.length === 0) {
    return null;
  }

  return (
    <FeaturedPropertiesMotion
      headingId={headingId}
      className={styles.section}
      count={visible.length}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <h2 id={headingId} className={styles.heading}>
              Featured Properties
            </h2>
            <p className={styles.subtitle}>
              Selected estates, land and hospitality opportunities across
              Karnataka.
            </p>
          </div>

          <Link href={viewAllHref} className={styles.viewAllLink}>
            <span>View All Properties</span>
            <ArrowRight className={styles.viewAllArrow} />
          </Link>
        </div>

        <div className={styles.track} data-count={visible.length}>
          {visible.map((property) => (
            <FeaturedPropertyCard
              key={property.id}
              property={property}
              previewOnly={previewOnly}
              detailBasePath={detailBasePath}
              isSingle={visible.length === 1}
            />
          ))}
        </div>
      </div>
    </FeaturedPropertiesMotion>
  );
}
