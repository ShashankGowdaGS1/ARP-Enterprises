import Link from "next/link";
import { StorysetIllustration } from "@/components/ui/StorysetIllustration";
import { cn } from "@/lib/cn";
import styles from "./LegalDocument.module.css";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface LegalIllustration {
  src: string;
  width: number;
  height: number;
}

interface LegalDocumentLayoutProps {
  breadcrumbLabel: string;
  title: string;
  statusLabel: string;
  draftNotice?: string;
  illustration?: LegalIllustration;
  sections: readonly LegalSection[];
}

export function LegalDocumentLayout({
  breadcrumbLabel,
  title,
  statusLabel,
  draftNotice,
  illustration,
  sections,
}: LegalDocumentLayoutProps) {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol className={styles.breadcrumbList}>
            <li>
              <Link href="/" className={styles.breadcrumbLink}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{breadcrumbLabel}</li>
          </ol>
        </nav>

        <header
          className={cn(
            styles.header,
            illustration && styles.headerWithIllustration,
          )}
        >
          <div className={styles.headerCopy}>
            <h1 className={styles.heading}>{title}</h1>
            <p className={styles.meta}>{statusLabel}</p>
            {draftNotice && (
              <p className={styles.draftBanner} role="note">
                {draftNotice}
              </p>
            )}
          </div>

          {illustration && (
            <div className={styles.headerVisual}>
              <StorysetIllustration
                src={illustration.src}
                width={illustration.width}
                height={illustration.height}
                priority
                className={styles.headerIllustration}
              />
            </div>
          )}
        </header>

        <div className={styles.bodyGrid}>
          <nav aria-label="On this page" className={styles.tocNav}>
            <p className={styles.tocTitle}>Contents</p>
            <ol className={styles.tocList}>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className={styles.tocLink}>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className={styles.prose}>
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={styles.section}
              >
                <h2 className={styles.sectionHeading}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className={styles.list}>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
