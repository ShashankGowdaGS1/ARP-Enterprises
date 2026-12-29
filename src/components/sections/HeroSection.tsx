import Image from "next/image";
import Link from "next/link";
import { PROPERTY_CATEGORIES } from "@/data/properties";
import { HeroMotion } from "./HeroMotion";
import styles from "./HeroSection.module.css";

const HERO_IMAGE = {
  src: "/images/hero/western-ghats-estate.webp",
  alt: "Early morning mist over a Karnataka Western Ghats coffee estate featuring a contemporary stone, timber, and glass residence nestled among terraced greenery",
} as const;

interface HeroSectionProps {
  propertiesHref?: string;
  categoryBasePath?: string;
}

export function HeroSection({
  propertiesHref = "/properties",
  categoryBasePath = "/properties/category",
}: HeroSectionProps = {}) {
  return (
    <HeroMotion className={styles.hero}>
      <div className={styles.layout} data-hero-stage>
        <div className={styles.content}>
          <h1 id="hero-heading" className={styles.headline}>
            <span className={styles.lineMask}>
              <span className={styles.lineInner} data-hero-line>
                Building Trust.
              </span>
            </span>
            <span className={styles.lineMask}>
              <span
                className={`${styles.lineInner} ${styles.headlineAccent}`}
                data-hero-line
              >
                Creating Opportunities.
              </span>
            </span>
          </h1>

          <p className={styles.supportingText} data-hero-copy>
            Discover exceptional properties, land and development opportunities
            across Karnataka.
          </p>

          <div className={styles.actions} data-hero-actions>
            <Link href={propertiesHref} className={styles.primaryCta}>
              <span>Browse All Properties</span>
              <svg
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className={styles.ctaArrow}
              >
                <path
                  d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <Link href="/sell-property" className={styles.secondaryLink}>
              Sell Your Property
            </Link>
          </div>
        </div>

        <figure className={styles.mediaColumn}>
          <div className={styles.mediaFrame}>
            <div className={styles.mediaReveal} data-hero-media-reveal>
              <div className={styles.mediaParallax} data-hero-parallax>
                <div className={styles.mediaScale} data-hero-media-scale>
                  <Image
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className={styles.mediaImage}
                  />
                </div>
              </div>
            </div>
          </div>
          <figcaption className={styles.mediaCaption} data-hero-caption>
            Illustrative imagery — not an active property listing.
          </figcaption>
        </figure>
      </div>

      {/* Compact category navigation panel bridging hero to Warm Ivory */}
      <div className={styles.heroSearchBand}>
        <div className={styles.heroSearchInner}>
          <div
            className={styles.categoryDock}
            role="region"
            aria-labelledby="browse-property-types-heading"
          >
            <div className={styles.categoryDockHeader}>
              <h2
                id="browse-property-types-heading"
                className={styles.categoryDockHeading}
              >
                Browse by Property Type
              </h2>
              <Link href={propertiesHref} className={styles.categoryDockAllLink}>
                <span>All Properties</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  width={14}
                  height={14}
                  className={styles.tileArrow}
                >
                  <path
                    d="M3.5 8h9M8.75 4.25 12.5 8l-3.75 3.75"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>

            <ul className={styles.categoryTileGrid}>
              {PROPERTY_CATEGORIES.map((category) => (
                <li key={category.slug} className={styles.categoryTileItem}>
                  <Link
                    href={`${categoryBasePath}/${category.slug}`}
                    className={styles.categoryTile}
                  >
                    <span className={styles.tileThumb}>
                      <Image
                        src={category.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 84px, 72px"
                        className={styles.tileThumbImage}
                      />
                    </span>
                    <span className={styles.tileTitle}>{category.label}</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      width={16}
                      height={16}
                      className={styles.tileArrow}
                    >
                      <path
                        d="M3.5 8h9M8.75 4.25 12.5 8l-3.75 3.75"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </HeroMotion>
  );
}
