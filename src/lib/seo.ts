import type { Metadata } from "next";
import { ARP_CONTACT } from "@/data/contact";
import { ARP_BRAND, ARP_LOGO } from "@/lib/brand";
import { getPublishedInsights } from "@/lib/insights";
import {
  getPublishedInventory,
  matchesPropertyCategory,
} from "@/lib/properties";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { PROPERTY_INVENTORY } from "@/data/properties";
import type {
  PropertyCategoryGroup,
  PropertyRecord,
} from "@/types/property";

export const DEFAULT_SITE_URL = "https://arp-enterprises.vercel.app";

/**
 * Genuine client-supplied Google Search Console URL-prefix verification token
 * for https://arp-enterprises.vercel.app/ (not a secret — intended for public
 * HTML <head>). Override via GOOGLE_SITE_VERIFICATION when rotating or moving
 * to a custom domain.
 */
export const DEFAULT_GOOGLE_SITE_VERIFICATION =
  "fnC1LHzZTcWFhYIevuvh-KGU1hdJCncoNHyLTkX02yk";

export function getGoogleSiteVerification(): string | undefined {
  const fromEnv = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (fromEnv) return fromEnv;
  if (
    process.env.VERCEL_ENV === "preview" ||
    process.env.VERCEL_ENV === "development"
  ) {
    return undefined;
  }
  return DEFAULT_GOOGLE_SITE_VERIFICATION;
}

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
  return published.some((item) => matchesPropertyCategory(item, category));
}

export function hasPublishedInsights(): boolean {
  return getPublishedInsights(INSIGHT_ARTICLES).length > 0;
}

/**
 * Truncates plain text cleanly on a word boundary for meta descriptions.
 */
export function buildMetaDescription(text: string, maxLength = 158): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const slice = normalized.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trimEnd()}…`;
}

/**
 * Builds a concise, accurate SEO title for an individual property page.
 * Inserts "for Sale" naturally when absent and appends the location only
 * when it is not already present in the title.
 */
export function buildPropertySeoTitle(
  record: Pick<PropertyRecord, "title" | "locality" | "region">,
): string {
  let base = record.title.trim();
  if (!/\bfor sale\b/i.test(base)) {
    const locMatch = base.match(/\s+(near|in|on)\s+/i);
    if (locMatch && locMatch.index !== undefined) {
      base = `${base.slice(0, locMatch.index)} for Sale${base.slice(locMatch.index)}`;
    } else {
      base = `${base} for Sale`;
    }
  }

  const location = record.locality || record.region;
  if (
    location &&
    !base.toLowerCase().includes(location.toLowerCase()) &&
    base.length + location.length + 3 <= 78
  ) {
    return `${base} — ${location}`;
  }
  return base;
}

/**
 * Detects URL query parameters that create filtered/paginated views so we
 * prevent duplicate indexing while preserving clean canonical URLs.
 */
export function hasActiveQueryParams(
  params: Record<string, string | string[] | undefined>,
  keys: readonly string[],
): boolean {
  return keys.some((key) => {
    const raw = params[key];
    const value = Array.isArray(raw) ? raw[0]?.trim() : raw?.trim();
    if (!value) return false;
    if (key === "page") return value !== "1";
    if (key === "sort") return value !== "newest";
    return true;
  });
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

export interface OgImageInput {
  url: string;
  width: number;
  height: number;
  alt: string;
  type?: string;
}

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  allowIndex?: boolean;
  follow?: boolean;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  image?: OgImageInput;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  allowIndex = true,
  follow = true,
  type = "website",
  absoluteTitle = false,
  ogTitle,
  ogDescription,
  image,
  publishedTime,
  modifiedTime,
  authors,
}: BuildPageMetadataOptions): Metadata {
  const shouldIndex = isIndexableDeployment() && allowIndex;
  const baseUrl = getMetadataBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${baseUrl}${normalizedPath}`;
  const ogImage = image
    ? {
        url: image.url.startsWith("http")
          ? image.url
          : `${baseUrl}${image.url.startsWith("/") ? image.url : `/${image.url}`}`,
        width: image.width,
        height: image.height,
        alt: image.alt,
        ...(image.type ? { type: image.type } : {}),
      }
    : DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    robots: {
      index: shouldIndex,
      follow,
    },
    openGraph: {
      type,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      siteName: ARP_BRAND.wordmark,
      locale: "en_IN",
      url: canonicalUrl,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors?.length ? { authors } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [ogImage.url],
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
  const base = getMetadataBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

/**
 * Emits verified Organization + RealEstateAgent + WebSite graph only.
 * Optional contact fields (telephone, email, street address) are omitted
 * until verified details are configured.
 */
export function buildSiteIdentityJsonLd(): Record<string, unknown> {
  const base = getMetadataBaseUrl();
  const orgId = `${base}/#organization`;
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
      "Real estate, coffee estates, agricultural land, land development, construction, and property management services across Karnataka.",
    url: base,
    founder: {
      "@type": "Person",
      name: "Ranjith H N",
      jobTitle: "Founder & CEO",
    },
    areaServed,
    logo: `${base}${ARP_LOGO.src}`,
    ...(ARP_CONTACT.phone ? { telephone: ARP_CONTACT.phone } : {}),
    ...(ARP_CONTACT.email ? { email: ARP_CONTACT.email } : {}),
    ...(ARP_CONTACT.businessHours
      ? {
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "08:00",
              closes: "22:00",
            },
          ],
        }
      : {}),
    ...(verifiedAddresses.length > 0 ? { address: verifiedAddresses } : {}),
  };

  const webSiteNode: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: ARP_BRAND.name,
    alternateName: ARP_BRAND.wordmark,
    description: ARP_BRAND.description,
    url: base,
    publisher: { "@id": orgId },
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${base}/properties?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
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
  const base = getMetadataBaseUrl();
  const orgId = `${base}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": services.map((service) => ({
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: { "@id": orgId },
      areaServed: { "@type": "State", name: "Karnataka" },
      url: `${base}${pagePath}`,
    })),
  };
}

/**
 * Emits factual Schema.org RealEstateListing JSON-LD for a published property.
 * - Omits Offer when pricing is unresolved / on-request / pending confirmation.
 * - Distinguishes boundary area and recorded area as separate PropertyValue items.
 * - Never fabricates ratings, reviews, street addresses, or unverified claims.
 */
export function buildPropertyListingJsonLd(
  property: PropertyRecord,
  categoryLabel: string,
): Record<string, unknown> {
  const base = getMetadataBaseUrl();
  const url = `${base}/properties/${property.slug}`;
  const isPricePending =
    property.price.basis === "on-request" ||
    !property.price.amount ||
    Boolean(
      property.originalPriceNotation?.startsWith("PENDING CONFIRMATION"),
    );

  const images = property.media.map((m) =>
    m.src.startsWith("http") ? m.src : `${base}${m.src}`,
  );

  const additionalProperty: Array<Record<string, unknown>> = [];
  if (property.boundaryExtent) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Boundary area",
      value: `${property.boundaryExtent.amount} ${property.boundaryExtent.unit}`,
    });
  }
  if (property.recordedExtent) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Recorded area",
      value: `${property.recordedExtent.amount} ${property.recordedExtent.unit}`,
    });
  }
  if (!property.boundaryExtent && !property.recordedExtent) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Total area",
      value: `${property.extent.amount} ${property.extent.unit}`,
    });
  }

  let offer: Record<string, unknown> | undefined;
  if (!isPricePending && property.price.amount) {
    if (property.price.basis === "total") {
      offer = {
        "@type": "Offer",
        priceCurrency: property.price.currency,
        price: property.price.amount,
        url,
        seller: { "@id": `${base}/#organization` },
      };
    } else if (
      property.price.basis === "per-acre" ||
      property.price.basis === "per-gunta" ||
      property.price.basis === "per-sq-ft"
    ) {
      const unitText =
        property.price.basis === "per-acre"
          ? "acre"
          : property.price.basis === "per-gunta"
            ? "gunta"
            : "sq ft";
      offer = {
        "@type": "Offer",
        priceCurrency: property.price.currency,
        url,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceCurrency: property.price.currency,
          price: property.price.amount,
          unitText,
        },
        seller: { "@id": `${base}/#organization` },
      };
    }
  }

  const addressLocality = property.locationDetails?.district
    ? `${property.locationDetails.district} District`
    : property.locality || undefined;

  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": `${url}#listing`,
    name: property.title,
    description: buildMetaDescription(property.description, 280),
    url,
    mainEntityOfPage: url,
    isPartOf: { "@id": `${base}/#website` },
    identifier: property.id,
    dateModified: property.updatedAt,
    category: categoryLabel,
    ...(images.length > 0 ? { image: images } : {}),
    about: {
      "@type": "Place",
      name: property.locality || property.region,
      address: {
        "@type": "PostalAddress",
        ...(addressLocality ? { addressLocality } : {}),
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
    ...(offer ? { offers: offer } : {}),
  };
}

/**
 * Emits factual Schema.org ItemList JSON-LD for property listing & category
 * pages using only published canonical property records.
 */
export function buildPropertyItemListJsonLd(
  properties: readonly PropertyRecord[],
  listName: string,
  pagePath: string,
): Record<string, unknown> {
  const base = getMetadataBaseUrl();
  const normalizedPath = pagePath.startsWith("/") ? pagePath : `/${pagePath}`;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${base}${normalizedPath}#itemlist`,
    name: listName,
    url: `${base}${normalizedPath}`,
    numberOfItems: properties.length,
    itemListElement: properties.map((property, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: property.title,
      url: `${base}/properties/${property.slug}`,
    })),
  };
}

/**
 * Emits factual Schema.org AboutPage JSON-LD referencing the canonical
 * Organization / RealEstateAgent node.
 */
export function buildAboutPageJsonLd(): Record<string, unknown> {
  const base = getMetadataBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${base}/about#webpage`,
    name: `About ${ARP_BRAND.name}`,
    url: `${base}/about`,
    isPartOf: { "@id": `${base}/#website` },
    about: { "@id": `${base}/#organization` },
    inLanguage: "en-IN",
  };
}

/**
 * Emits factual Schema.org ContactPage JSON-LD referencing the canonical
 * Organization / RealEstateAgent node and ONLY approved public channels.
 */
export function buildContactPageJsonLd(): Record<string, unknown> {
  const base = getMetadataBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${base}/contact#webpage`,
    name: `Contact ${ARP_BRAND.name}`,
    url: `${base}/contact`,
    isPartOf: { "@id": `${base}/#website` },
    mainEntity: {
      "@id": `${base}/#organization`,
    },
    inLanguage: "en-IN",
  };
}
