import Image from "next/image";
import Link from "next/link";
import { InstallAppButton } from "@/components/pwa/InstallAppButton";
import { ARP_CONTACT } from "@/data/contact";
import { LEGAL_PAGES_APPROVED } from "@/data/legal";
import { ARP_BRAND, ARP_LOGO } from "@/lib/brand";
import { cn } from "@/lib/cn";
import styles from "./SiteFooter.module.css";

interface FooterLink {
  label: string;
  href: string;
  emphasis?: boolean;
}

const PROPERTY_LINKS: readonly FooterLink[] = [
  { label: "Browse All Properties", href: "/properties", emphasis: true },
  {
    label: "Estates & Farmland",
    href: "/properties/category/estates-agricultural",
  },
  {
    label: "Homes & Resorts",
    href: "/properties/category/residential-hospitality",
  },
  {
    label: "Commercial Properties",
    href: "/properties/category/commercial-institutional",
  },
  {
    label: "Land for Development",
    href: "/properties/category/development-investment",
  },
  { label: "Sell Your Property", href: "/sell-property", emphasis: true },
];

const SERVICES_LINKS: readonly FooterLink[] = [
  { label: "Property Services", href: "/services", emphasis: true },
  { label: "Property Inspection", href: "/services#inspection" },
  { label: "Property Management", href: "/services#management" },
  { label: "Staffing Support", href: "/services#staffing" },
  { label: "Construction & Development", href: "/construction" },
];

const COMPANY_LINKS: readonly FooterLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Property Blog", href: "/insights" },
  { label: "Contact Us", href: "/contact", emphasis: true },
];

/**
 * Keep legal draft documents discoverable for review while clearly labeling
 * them as drafts until `LEGAL_PAGES_APPROVED` is set to `true`.
 */
const LEGAL_LINKS: readonly FooterLink[] = LEGAL_PAGES_APPROVED
  ? [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ]
  : [
      { label: "Privacy Policy (Draft)", href: "/privacy-policy" },
      { label: "Terms & Conditions (Draft)", href: "/terms-and-conditions" },
    ];

const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  const officeNames = ARP_CONTACT.offices
    .map((office) => office.city)
    .join(" · ");

  return (
    <footer data-surface="forest" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link
              href="/"
              aria-label={`${ARP_BRAND.name} — Home`}
              className={styles.brandLink}
            >
              <Image
                src={ARP_LOGO.src}
                alt=""
                width={ARP_LOGO.width}
                height={ARP_LOGO.height}
                sizes="112px"
                className={styles.brandLogo}
              />
            </Link>
            <p className={styles.tagline}>{ARP_BRAND.tagline}</p>
            <p className={styles.brandDescription}>
              Real estate, land development, construction and property
              management across Karnataka.
            </p>
          </div>

          <nav aria-label="Footer properties navigation" className={styles.navCol}>
            <h2 className={styles.colHeading}>Properties</h2>
            <ul className={styles.linkList}>
              {PROPERTY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(styles.link, item.emphasis && styles.linkEmphasis)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services navigation" className={styles.navCol}>
            <h2 className={styles.colHeading}>Services & Build</h2>
            <ul className={styles.linkList}>
              {SERVICES_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(styles.link, item.emphasis && styles.linkEmphasis)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.navCol}>
            <nav aria-label="Footer company navigation">
              <h2 className={styles.colHeading}>Company</h2>
              <ul className={styles.linkList}>
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(styles.link, item.emphasis && styles.linkEmphasis)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.officeBlock}>
              <span className={styles.officeTitle}>Karnataka Presence</span>
              <span>{officeNames}</span>
              {ARP_CONTACT.phone && (
                <a
                  href={ARP_CONTACT.phoneHref ?? `tel:${ARP_CONTACT.phone}`}
                  className={styles.contactValueLink}
                >
                  {ARP_CONTACT.phone}
                </a>
              )}
              {ARP_CONTACT.email && (
                <a
                  href={`mailto:${ARP_CONTACT.email}`}
                  className={styles.contactValueLink}
                >
                  {ARP_CONTACT.email}
                </a>
              )}
              {ARP_CONTACT.whatsapp && ARP_CONTACT.whatsappHref && (
                <a
                  href={ARP_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactValueLink}
                >
                  WhatsApp: {ARP_CONTACT.whatsapp}
                </a>
              )}
              {ARP_CONTACT.businessHours && (
                <span>8:00 AM – 10:00 PM IST · Daily</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {COPYRIGHT_YEAR} {ARP_BRAND.name}. All rights reserved.
          </p>

          <div className={styles.bottomActions}>
            {LEGAL_LINKS.length > 0 && (
              <nav aria-label="Legal navigation">
                <ul className={styles.legalList}>
                  {LEGAL_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={styles.legalLink}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <InstallAppButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
