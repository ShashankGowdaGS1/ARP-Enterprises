import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutPageMotion } from "@/components/about/AboutPageMotion";
import styles from "@/components/about/AboutPage.module.css";
import { BrandArtworkViewer } from "@/components/about/BrandArtworkViewer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ABOUT_HERO_MEDIA,
  ABOUT_LEADERSHIP,
  ABOUT_OFFICES,
  ABOUT_PRINCIPLES,
  ABOUT_STORY_MEDIA,
  ABOUT_STORY_PARAGRAPHS,
  APPROVED_COMPANY_STATS,
  SERVICE_COVERAGE_REGIONS,
} from "@/data/about-page";
import { cn } from "@/lib/cn";
import {
  buildAboutPageJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About ARP Enterprises",
  description:
    "ARP Enterprises supports buyers, sellers, and landowners with coffee estates, agricultural land, development, construction, and property management across Chikkamagaluru, Mudigere, Sakleshpur, and Bengaluru.",
  path: "/about",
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

export default function AboutPage() {
  return (
    <AboutPageMotion className={styles.page}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <JsonLd data={buildAboutPageJsonLd()} />
      <section
        aria-labelledby="about-hero-heading"
        className={styles.heroSection}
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
                About Us
              </li>
            </ol>
          </nav>

          <div className={styles.heroHeaderGrid}>
            <h1 id="about-hero-heading" className={styles.heroHeading}>
              <span className={styles.lineMask}>
                <span className={styles.lineInner} data-about-hero-line>
                  Rooted in Karnataka.{" "}
                </span>
              </span>
              <span className={styles.lineMask}>
                <span
                  className={cn(styles.lineInner, styles.heroAccent)}
                  data-about-hero-line
                >
                  Built on trust.
                </span>
              </span>
            </h1>

            <p className={styles.heroLead}>
              ARP Enterprises provides real estate, land development,
              construction and property management services across Karnataka.
            </p>
          </div>

          <figure className={styles.heroFigure}>
            <div className={styles.heroFrame}>
              <div className={styles.mediaMask} data-about-page-mask>
                <div className={styles.mediaParallax} data-about-page-parallax>
                  <Image
                    src={ABOUT_HERO_MEDIA.src}
                    alt={ABOUT_HERO_MEDIA.alt}
                    fill
                    preload
                    sizes="(min-width: 1440px) 1312px, 100vw"
                    className={styles.mediaImage}
                  />
                </div>
              </div>
            </div>
            <figcaption className={styles.mediaCaption}>
              {ABOUT_HERO_MEDIA.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        id="story"
        aria-labelledby="story-heading"
        className={styles.storySection}
      >
        <div className={styles.inner}>
          <div className={styles.storyLayout}>
            <div className={styles.storyVisualCol} data-about-page-block>
              <h2 id="story-heading" className={styles.sectionHeading}>
                About ARP Enterprises
              </h2>
              <BrandArtworkViewer
                src={ABOUT_STORY_MEDIA.src}
                alt={ABOUT_STORY_MEDIA.alt}
                width={ABOUT_STORY_MEDIA.width}
                height={ABOUT_STORY_MEDIA.height}
              />
            </div>

            <div className={styles.storyNarrative} data-about-page-block>
              {ABOUT_STORY_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? styles.storyLeadParagraph
                      : styles.storyParagraph
                  }
                >
                  {paragraph}
                </p>
              ))}

              <div
                id="leadership"
                className={styles.inlineLeadership}
                aria-labelledby="leadership-heading"
              >
                <span className={styles.founderRule} aria-hidden="true" />
                <p id="leadership-heading" className={styles.founderLabel}>
                  Leadership
                </p>
                <p className={styles.founderName}>{ABOUT_LEADERSHIP.name}</p>
                <p className={styles.founderMeta}>
                  {ABOUT_LEADERSHIP.role} — {ABOUT_LEADERSHIP.organization}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="approach"
        data-surface="forest"
        aria-labelledby="approach-heading"
        className={styles.approachSection}
      >
        <div className={styles.inner}>
          <h2 id="approach-heading" className={styles.approachHeading}>
            Our <span className={styles.approachAccent}>approach.</span>
          </h2>

          <ul className={styles.principlesGrid}>
            {ABOUT_PRINCIPLES.map((principle) => (
              <li
                key={principle.id}
                className={styles.principleItem}
                data-about-page-block
              >
                <span className={styles.principleAccent} aria-hidden="true" />
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleDescription}>
                  {principle.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="presence"
        data-presence-section
        aria-labelledby="presence-heading"
        className={styles.presenceSection}
      >
        <div className={styles.inner}>
          <div className={styles.presenceLayout}>
            <div data-about-page-block>
              <h2 id="presence-heading" className={styles.sectionHeading}>
                Focused on Karnataka.
              </h2>
              <p className={styles.presenceCopy}>
                ARP Enterprises focuses on estate, residential, hospitality,
                commercial and development opportunities across Karnataka, with
                offices in Mudigere and Bengaluru.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                <strong className="text-forest font-semibold">
                  Service coverage:
                </strong>{" "}
                {SERVICE_COVERAGE_REGIONS.join(" · ")}
              </p>
              {APPROVED_COMPANY_STATS.length > 0 && (
                <dl className="mt-6 flex flex-wrap gap-8 border-t border-border pt-5">
                  {APPROVED_COMPANY_STATS.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-xs uppercase tracking-wider text-muted">
                        {stat.label}
                      </dt>
                      <dd className="font-serif text-3xl font-medium text-forest">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div className={styles.corridorWrap} data-about-page-block>
              <ul className={styles.officesGrid}>
                {ABOUT_OFFICES.map((office) => (
                  <li key={office.city} className={styles.officeItem}>
                    <h3 className={styles.officeCity}>{office.city}</h3>
                    <p className={styles.officeRegion}>{office.regionLabel}</p>
                    <p className={styles.officeNote}>{office.statusNote}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.ctaSection}
        aria-labelledby="about-cta-heading"
      >
        <div className={styles.inner}>
          <div className={styles.ctaBanner}>
            <h2 id="about-cta-heading" className={styles.ctaHeading}>
              Let&apos;s discuss your property goals.
            </h2>

            <Link href="/contact" className={styles.primaryCta}>
              <span>Get in Touch</span>
              <ArrowRight className={styles.ctaArrow} />
            </Link>
          </div>
        </div>
      </section>
    </AboutPageMotion>
  );
}
