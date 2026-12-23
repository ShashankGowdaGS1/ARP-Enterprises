import type { Metadata } from "next";
import { ARP_CONTACT } from "@/data/contact";
import { ARP_BRAND, ARP_LOGO } from "@/lib/brand";
import { getPublishedInsights } from "@/lib/insights";
import { getPublishedInventory } from "@/lib/properties";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { PROPERTY_INVENTORY } from "@/data/properties";
import type { PropertyCategoryGroup } from "@/types/property";

export const DEFAULT_SITE_URL = "https://arp-enterprises.vercel.app";

/**
 * Returns the verified production origin URL when explicitly configured.
 * Never invents a placeholder domain for sitemap/JSON-LD indexing controls.
 */
export function getSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Resolves the canonical origin used for metadataBase, Open Graph, and social
 * preview URLs so crawlers always receive absolute HTTPS URLs.
 */
export function getMetadataBaseUrl(): string {
  return getSiteUrl() ?? DEFAULT_SITE_URL;
}

export function absoluteUrl(path: string): string | null {
  const base = getSiteUrl();
  if (!base) return null;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

/**
 * Guards against accidental indexing of local, dev, or preview deployments.
 * Requires explicit opt-in via NEXT_PUBLIC_ALLOW_INDEXING=true in production.
 */
export function isIndexableDeployment(): boolean {
  if (process.env.NODE_ENV !== "production") return false;
  if (
    process.env.VERCEL_ENV === "preview" ||
    process.env.VERCEL_ENV === "development"
  ) {
    return false;
  }
  return process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
}

export function hasPublishedProperties(
  category?: PropertyCategoryGroup,
): boolean {
  const published = getPublishedInventory(PROPERTY_INVENTORY);
  if (!category) return published.length > 0;
  return published.some((item) => item.category === category);
}

export function hasPublishedInsights(): boolean {
  return getPublishedInsights(INSIGHT_ARTICLES).length > 0;
}

export const DEFAULT_SOCIAL_TITLE =
  "ARP Properties | Building Trust. Creating Opportunities.";

export const DEFAULT_SOCIAL_DESCRIPTION =
  "Real estate, estate development and property management services across Karnataka.";

const DEFAULT_OG_IMAGE_URL = `${getMetadataBaseUrl()}/brand/arp-social-preview-v2.jpg`;

export const DEFAULT_OG_IMAGE = {
  url: DEFAULT_OG_IMAGE_URL,
  secureUrl: DEFAULT_OG_IMAGE_URL,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ARP Properties — Building Trust. Creating Opportunities.",
} as const;

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  allowIndex?: boolean;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  allowIndex = true,
  type = "website",
  absoluteTitle = false,
}: BuildPageMetadataOptions): Metadata {
  const shouldIndex = isIndexableDeployment() && allowIndex;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${getMetadataBaseUrl()}${normalizedPath}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    robots: {
      index: shouldIndex,
      follow: true,
    },
    openGraph: {
      type,
      title,
      description,
      siteName: ARP_BRAND.wordmark,
      locale: "en_IN",
      url: canonicalUrl,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(
  items: readonly BreadcrumbItem[],
): Record<string, unknown> {
  const base = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(base ? { item: `${base}${item.path}` } : { item: item.path }),
    })),
  };
}

/**
 * Emits verified Organization + RealEstateAgent + WebSite graph only.
 * Optional contact fields (telephone, email, street address, URL) are omitted
 * until verified details are configured.
 */
export function buildSiteIdentityJsonLd(): Record<string, unknown> {
  const base = getSiteUrl();
  const orgId = base ? `${base}/#organization` : "#organization";
  const areaServed = [
    { "@type": "State", name: "Karnataka" },
    ...ARP_CONTACT.offices.map((office) => ({
      "@type": "City",
      name: office.city,
    })),
  ];

  const verifiedAddresses = ARP_CONTACT.offices
    .filter((office) => Boolean(office.address))
    .map((office) => ({
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressRegion: office.state,
      addressCountry: "IN",
    }));

  const orgNode: Record<string, unknown> = {
    "@type": ["Organization", "RealEstateAgent"],
    "@id": orgId,
    name: ARP_BRAND.name,
    alternateName: ARP_BRAND.wordmark,
    slogan: ARP_BRAND.tagline,
    description:
      "Real estate, land development, construction, and property management services across Karnataka.",
    founder: {
      "@type": "Person",
      name: "Ranjith H N",
      jobTitle: "Founder & CEO",
    },
    areaServed,
    ...(base ? { url: base } : {}),
    logo: base ? `${base}${ARP_LOGO.src}` : ARP_LOGO.src,
    ...(ARP_CONTACT.phone ? { telephone: ARP_CONTACT.phone } : {}),
    ...(ARP_CONTACT.email ? { email: ARP_CONTACT.email } : {}),
    ...(verifiedAddresses.length > 0 ? { address: verifiedAddresses } : {}),
  };

  const webSiteNode: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": base ? `${base}/#website` : "#website",
    name: ARP_BRAND.name,
    description: ARP_BRAND.description,
    publisher: { "@id": orgId },
    inLanguage: "en-IN",
    ...(base
      ? {
          url: base,
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${base}/properties?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        }
      : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [orgNode, webSiteNode],
  };
}

export function buildServicesListJsonLd(
  services: ReadonlyArray<{ name: string; description: string }>,
  pagePath: string,
): Record<string, unknown> {
  const base = getSiteUrl();
  const orgId = base ? `${base}/#organization` : "#organization";

  return {
    "@context": "https://schema.org",
    "@graph": services.map((service) => ({
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: { "@id": orgId },
      areaServed: { "@type": "State", name: "Karnataka" },
      ...(base ? { url: `${base}${pagePath}` } : {}),
    })),
  };
}
