import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ConstructionMotion } from "@/components/construction/ConstructionMotion";
import styles from "@/components/construction/ConstructionPage.module.css";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CONSTRUCTION_CAPABILITIES,
  CONSTRUCTION_ENQUIRY_HREF,
  CONSTRUCTION_HERO_MEDIA,
  CONSTRUCTION_STAGES,
  type ConstructionCapability,
} from "@/data/construction";
import { cn } from "@/lib/cn";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServicesListJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Construction & Land Development",
  description:
    "Residential, hospitality, commercial, and estate infrastructure construction and land development support across Karnataka.",
  path: "/construction",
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

function CapabilityItem({ item }: { item: ConstructionCapability }) {
  return (
    <article id={item.id} className={styles.capabilityItem}>
      <div
        className={cn(
          styles.capabilityMedia,
          item.wide ? styles.capabilityMediaWide : styles.capabilityMediaNarrow,
        )}
      >
        <div className={styles.capabilityMask} data-cap-mask>
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes={
              item.wide
                ? "(min-width: 1024px) 54vw, (min-width: 768px) 50vw, 100vw"
                : "(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw"
            }
            className={styles.capabilityImage}
          />
        </div>
      </div>

      <div className={styles.capabilityMeta}>
        <h3 className={styles.capabilityTitle}>{item.title}</h3>
        <p className={styles.capabilityDesc}>{item.description}</p>
      </div>
    </article>
  );
}

export default function ConstructionPage() {
  const [residential, hospitality, commercial, estate] =
    CONSTRUCTION_CAPABILITIES;

  return (
    <ConstructionMotion className={styles.page}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Construction & Development", path: "/construction" },
        ])}
      />
      <JsonLd
        data={buildServicesListJsonLd(
          CONSTRUCTION_CAPABILITIES.map((cap) => ({
            name: `${cap.title} Construction & Development`,
            description: cap.description,
          })),
          "/construction",
        )}
      />
      <section
        data-surface="forest"
        data-construction-hero
        aria-labelledby="construction-heading"
        className={styles.hero}
      >
        <div className={styles.heroBgWrap} data-construction-hero-bg>
          <Image
            src={CONSTRUCTION_HERO_MEDIA.src}
            alt={CONSTRUCTION_HERO_MEDIA.alt}
            fill
            preload
            sizes="100vw"
            className={styles.heroImage}
          />
        </div>
        <div className={styles.heroScrim} aria-hidden="true" />

        <div className={cn(styles.inner, styles.heroContent)}>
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
                Construction & Development
              </li>
            </ol>
          </nav>

          <h1 id="construction-heading" className={styles.heroHeading}>
            From vision <span className={styles.heroAccent}>to reality.</span>
          </h1>

          <p className={styles.heroLead}>
            Construction and development support for residential, hospitality,
            commercial and estate projects.
          </p>

          <div className={styles.heroActions}>
            <Link href={CONSTRUCTION_ENQUIRY_HREF} className={styles.goldCta}>
              <span>Discuss Your Project</span>
              <ArrowRight className={styles.ctaArrow} />
            </Link>
          </div>
        </div>

        <p className={styles.heroCaption}>Illustrative architectural imagery.</p>
      </section>

      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className={styles.capabilitiesSection}
      >
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <h2 id="capabilities-heading" className={styles.sectionHeading}>
              Construction capabilities.
            </h2>

            <nav aria-label="Construction capabilities">
              <ul className={styles.jumpList}>
                {CONSTRUCTION_CAPABILITIES.map((cap) => (
                  <li key={cap.id}>
                    <a href={`#${cap.id}`} className={styles.jumpLink}>
                      {cap.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.capabilityRows}>
            <div className={styles.capabilityRow}>
              <CapabilityItem item={residential} />
              <CapabilityItem item={hospitality} />
            </div>

            <div className={styles.capabilityRowReverse}>
              <CapabilityItem item={commercial} />
              <CapabilityItem item={estate} />
            </div>
          </div>

          <p className={styles.illustrativeNote}>
            Images shown are illustrative architectural imagery and do not
            represent completed ARP projects.
          </p>
        </div>
      </section>

      <section
        id="process"
        data-surface="forest"
        aria-labelledby="process-heading"
        className={styles.processSection}
      >
        <div className={styles.inner}>
          <div className={styles.processLayout}>
            <div className={styles.processIntro}>
              <h2 id="process-heading" className={styles.processHeading}>
                From planning{" "}
                <span className={styles.processHeadingAccent}>
                  to handover.
                </span>
              </h2>
              <p className={styles.processCopy}>
                Every engagement is scoped around actual site conditions,
                project requirements and applicable approvals.
              </p>
            </div>

            <div className={styles.processTimeline}>
              <div className={styles.processTrack} aria-hidden="true">
                <div className={styles.processProgress} data-process-progress />
              </div>

              <ol className={styles.stageList} data-process-list>
                {CONSTRUCTION_STAGES.map((stage) => (
                  <li
                    key={stage.id}
                    data-process-stage
                    data-stage-active="false"
                    className={styles.stageItem}
                  >
                    <span className={styles.stageNode} aria-hidden="true" />
                    <div className={styles.stageHeader}>
                      <span className={styles.stageStep}>{stage.step}</span>
                      <h3 className={styles.stageTitle}>{stage.title}</h3>
                    </div>
                    <p className={styles.stageDescription}>
                      {stage.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.ctaSection}
        aria-labelledby="construction-cta-heading"
      >
        <div className={styles.inner}>
          <div className={styles.ctaBanner}>
            <h2 id="construction-cta-heading" className={styles.ctaHeading}>
              Let&apos;s discuss your construction project.
            </h2>

            <Link
              href={CONSTRUCTION_ENQUIRY_HREF}
              className={styles.primaryCta}
            >
              <span>Discuss Your Project</span>
              <ArrowRight className={styles.ctaArrow} />
            </Link>
          </div>
        </div>
      </section>
    </ConstructionMotion>
  );
}
