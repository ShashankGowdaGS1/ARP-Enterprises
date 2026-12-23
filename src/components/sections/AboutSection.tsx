import Image from "next/image";
import Link from "next/link";
import { ABOUT_CONTENT } from "@/data/about";
import { cn } from "@/lib/cn";
import { AboutMotion } from "./AboutMotion";
import styles from "./AboutSection.module.css";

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

export function AboutSection() {
  const { headingLines, description, founder, cta, media } = ABOUT_CONTENT;

  return (
    <AboutMotion className={styles.section}>
      <div className={styles.inner}>
        <div
          className={cn(styles.layout, !media && styles.layoutTextOnly)}
        >
          {media && (
            <figure className={styles.mediaFigure} data-about-media>
              <div className={styles.mediaFrame}>
                <div className={styles.mediaMask} data-about-mask>
                  <div className={styles.mediaParallax} data-about-parallax>
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(min-width: 1024px) 460px, (min-width: 640px) 440px, 100vw"
                      className={styles.mediaImage}
                    />
                  </div>
                </div>
              </div>
              {media.caption && (
                <figcaption className={styles.mediaCaption}>
                  {media.caption}
                </figcaption>
              )}
            </figure>
          )}

          <div className={styles.content} data-about-content>
            <h2 id="about-arp-heading" className={styles.heading}>
              <span className={styles.lineMask}>
                <span className={styles.lineInner} data-about-line>
                  {headingLines[0]}{" "}
                </span>
              </span>
              <span className={styles.lineMask}>
                <span
                  className={cn(styles.lineInner, styles.headingAccent)}
                  data-about-line
                >
                  {headingLines[1]}
                </span>
              </span>
            </h2>

            <p className={styles.description} data-about-item>
              {description}
            </p>

            <div className={styles.founderBlock} data-about-item>
              <span className={styles.founderRule} aria-hidden="true" />
              <p className={styles.founderName}>{founder.name}</p>
              <p className={styles.founderRole}>{founder.role}</p>
            </div>

            <div className={styles.ctaWrap} data-about-item>
              <Link href={cta.href} className={styles.cta}>
                <span>{cta.label}</span>
                <ArrowRight className={styles.ctaArrow} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AboutMotion>
  );
}
