import Link from "next/link";
import { ARP_CONTACT } from "@/data/contact";
import {
  buildContextWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/communication";
import styles from "./StickyContactBar.module.css";

interface StickyContactBarProps {
  /** Override the default general WhatsApp link (e.g., property-specific message). Pass null to suppress. */
  whatsappHref?: string | null;
  /** Override the default Call Now link. Pass null to suppress. */
  phoneHref?: string | null;
  /** Accessible label for the contact landmark region. */
  ariaLabel?: string;
  /** Set on `/properties/[slug]` so the global bar in layout.tsx yields to this instance. */
  propertyScoped?: boolean;
  /** Optional fallback link when WhatsApp is intentionally suppressed (e.g., local review mode). */
  fallbackHref?: string;
  fallbackLabel?: string;
}

/**
 * Full-width fixed bottom communication bar across desktop, tablet, and mobile.
 * - Left: WhatsApp (ARP green)
 * - Right: Call Now (ARP gold)
 * - The global instance in layout.tsx automatically yields on `/properties/[slug]`
 *   where the property-scoped instance supplies a property-specific WhatsApp message.
 */
export function StickyContactBar({
  whatsappHref,
  phoneHref,
  ariaLabel = "Quick contact actions",
  propertyScoped = false,
  fallbackHref,
  fallbackLabel = "Enquire",
}: StickyContactBarProps = {}) {
  const resolvedPhone =
    phoneHref === undefined ? ARP_CONTACT.phoneHref : phoneHref;
  const resolvedWhatsapp =
    whatsappHref === undefined
      ? buildWhatsAppUrl(
          ARP_CONTACT.whatsapp,
          buildContextWhatsAppMessage("general"),
        )
      : whatsappHref;

  const showFallback = !resolvedWhatsapp && Boolean(fallbackHref);
  if (!showFallback && !resolvedWhatsapp && !resolvedPhone) return null;

  return (
    <div
      className={styles.bar}
      role="region"
      aria-label={ariaLabel}
      {...(propertyScoped
        ? { "data-mobile-sticky-bar": true }
        : { "data-global-sticky-contact": true })}
    >
      {resolvedWhatsapp ? (
        <a
          href={resolvedWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.action} ${styles.whatsapp}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            width={19}
            height={19}
            className={styles.icon}
          >
            <path
              d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.2a8.5 8.5 0 1 1 15.6-4.6Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M9.4 9.1c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.5-.5c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.3.5-.1.6-.6 1.2-1.2 1.4-.6.2-1.5.1-2.8-.5-1.5-.7-2.9-2-3.7-3.4-.7-1.1-1-2.2-.7-3 .1-.3.2-.5.4-.7Z"
              fill="currentColor"
            />
          </svg>
          <span>WhatsApp</span>
        </a>
      ) : showFallback && fallbackHref ? (
        <Link
          href={fallbackHref}
          className={`${styles.action} ${styles.whatsapp}`}
        >
          <span>{fallbackLabel}</span>
        </Link>
      ) : null}

      {resolvedPhone && (
        <a href={resolvedPhone} className={`${styles.action} ${styles.call}`}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            width={18}
            height={18}
            className={styles.icon}
          >
            <path
              d="M5.5 4h3.2c.4 0 .8.3.9.7l.7 2.9c.1.4 0 .8-.3 1l-1.5 1.2a13.5 13.5 0 0 0 5.7 5.7l1.2-1.5c.3-.3.7-.4 1-.3l2.9.7c.4.1.7.5.7.9v3.2c0 .6-.5 1.1-1.1 1.1C11 19.6 4.4 13 4.4 5.1c0-.6.5-1.1 1.1-1.1Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
          <span>Call Now</span>
        </a>
      )}
    </div>
  );
}
