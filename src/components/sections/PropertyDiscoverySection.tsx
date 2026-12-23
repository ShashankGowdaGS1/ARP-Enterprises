import Image from "next/image";
import Link from "next/link";
import { PROPERTY_CATEGORIES } from "@/data/properties";
import { PropertyDiscoveryMotion } from "./PropertyDiscoveryMotion";
import { PropertySearchBar } from "./PropertySearchBar";
import styles from "./PropertyDiscoverySection.module.css";

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 13L13 5M13 5H6.5M13 5V11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PropertyDiscoverySection() {
  const [featured, ...secondaryCategories] = PROPERTY_CATEGORIES;

  return (
    <section
      aria-labelledby="explore-properties-heading"
      className={styles.section}
    >
      <div className={styles.inner}>
        <h2 id="explore-properties-heading" className={styles.heading}>
          Explore Properties
        </h2>

        <PropertySearchBar />

        <div className={styles.categoriesBlock}>
          <h3 id="browse-categories-heading" className={styles.categoriesHeading}>
            Browse by Property Type
          </h3>

          <PropertyDiscoveryMotion>
            <div className={styles.categoriesGrid}>
              <Link
                href={featured.href}
                data-discovery-featured
                className={styles.featuredLink}
              >
                <div className={styles.featuredMask} data-discovery-mask>
                  <div
                    className={styles.featuredParallax}
                    data-discovery-parallax
                  >
                    <Image
                      src={featured.image.src}
                      alt={featured.image.alt}
                      fill
                      sizes="(min-width: 1024px) 52vw, 100vw"
                      className={styles.featuredImage}
                    />
                  </div>
                </div>
                <div className={styles.featuredScrim} aria-hidden="true" />
                <div className={styles.featuredFooter}>
                  <span className={styles.featuredTitle}>{featured.label}</span>
                  <span className={styles.featuredArrow} aria-hidden="true">
                    <ArrowUpRight className={styles.arrowSvg} />
                  </span>
                </div>
              </Link>

              <ul className={styles.categoryRows}>
                {secondaryCategories.map((category) => (
                  <li key={category.slug} className={styles.categoryRowItem}>
                    <Link
                      href={category.href}
                      className={styles.categoryRowLink}
                    >
                      <div className={styles.rowMediaFrame}>
                        <div
                          className={styles.rowMediaMask}
                          data-discovery-mask
                        >
                          <Image
                            src={category.image.src}
                            alt={category.image.alt}
                            fill
                            sizes="(min-width: 1024px) 212px, (min-width: 768px) 160px, 108px"
                            className={styles.rowImage}
                          />
                        </div>
                      </div>
                      <span className={styles.rowTitle}>{category.label}</span>
                      <span className={styles.rowArrow} aria-hidden="true">
                        <ArrowUpRight className={styles.arrowSvg} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className={styles.caption}>
              Illustrative category imagery — not active property listings.
            </p>
          </PropertyDiscoveryMotion>
        </div>
      </div>
    </section>
  );
}
