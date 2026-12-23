import Image from "next/image";
import Link from "next/link";
import {
  EXPERTISE_ITEMS,
  EXPERTISE_MEDIA,
  type ExpertiseIconId,
} from "@/data/expertise";
import { ExpertiseMotion } from "./ExpertiseMotion";
import styles from "./ExpertiseSection.module.css";

function ExpertiseIcon({
  icon,
  className,
}: {
  icon: ExpertiseIconId;
  className?: string;
}) {
  switch (icon) {
    case "assistance":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8.5L14 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.5V8.5h4.5M9 14l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "development":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M3.5 7.5 9 4.5l6 3 5.5-3v12l-5.5 3-6-3-5.5 3v-12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 4.5v12M15 7.5v12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "construction":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M4 20h16M6 20V8.5L12 4l6 4.5V20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 20v-5.5h5V20M9.5 10.5h5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "management":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12 3.5 5 6.5v5c0 4.6 3 7.8 7 9 4-1.2 7-4.4 7-9v-5l-7-3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m9.25 12 2 2 3.75-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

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

export function ExpertiseSection() {
  return (
    <ExpertiseMotion className={styles.section}>
      <div className={styles.inner}>
        <h2 id="our-expertise-heading" className={styles.heading}>
          Expertise at{" "}
          <span className={styles.headingAccent}>every step.</span>
        </h2>

        <figure className={styles.panoramaFigure} data-expertise-media>
          <div className={styles.panoramaFrame}>
            <div className={styles.panoramaMask} data-expertise-mask>
              <div
                className={styles.panoramaParallax}
                data-expertise-parallax
              >
                <Image
                  src={EXPERTISE_MEDIA.src}
                  alt={EXPERTISE_MEDIA.alt}
                  fill
                  sizes="(min-width: 1440px) 1312px, 100vw"
                  className={styles.panoramaImage}
                />
              </div>
            </div>
          </div>
          <figcaption className={styles.panoramaCaption}>
            Illustrative imagery — not a completed project or active listing.
          </figcaption>
        </figure>

        <ul className={styles.cardGrid} data-expertise-grid>
          {EXPERTISE_ITEMS.map((item) => (
            <li key={item.id} data-expertise-card className={styles.cardItem}>
              <Link href={item.href} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <ExpertiseIcon icon={item.icon} className={styles.icon} />
                  </span>
                  <ArrowUpRight className={styles.arrow} />
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDescriptor}>{item.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ExpertiseMotion>
  );
}
