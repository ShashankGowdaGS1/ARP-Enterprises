import type { MetadataRoute } from "next";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { LEGAL_PAGES_APPROVED } from "@/data/legal";
import { PROPERTY_CATEGORIES, PROPERTY_INVENTORY } from "@/data/properties";
import { getPublishedInsights } from "@/lib/insights";
import { getPublishedInventory } from "@/lib/properties";
import {
  getMetadataBaseUrl,
  hasPublishedInsights,
  hasPublishedProperties,
} from "@/lib/seo";

/**
 * Generates sitemap.xml strictly from canonical production URLs and
 * genuinely published content. Internal review routes, draft legal pages,
 * and filtered query URLs are always excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getMetadataBaseUrl();

  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${siteUrl}/construction`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/sell-property`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];

  if (hasPublishedProperties()) {
    entries.push({
      url: `${siteUrl}/properties`,
      changeFrequency: "daily",
      priority: 0.9,
    });

    for (const category of PROPERTY_CATEGORIES) {
      if (hasPublishedProperties(category.slug)) {
        entries.push({
          url: `${siteUrl}${category.href}`,
          changeFrequency: "weekly",
          priority: 0.8,
        });
      }
    }

    for (const property of getPublishedInventory(PROPERTY_INVENTORY)) {
      entries.push({
        url: `${siteUrl}/properties/${property.slug}`,
        lastModified: new Date(property.updatedAt),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  if (hasPublishedInsights()) {
    entries.push({
      url: `${siteUrl}/insights`,
      changeFrequency: "weekly",
      priority: 0.8,
    });

    for (const article of getPublishedInsights(INSIGHT_ARTICLES)) {
      const dateStr = article.updatedAt ?? article.publishedAt;
      const parsedDate = dateStr ? new Date(dateStr) : null;
      const validDate =
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate
          : undefined;
      entries.push({
        url: `${siteUrl}/insights/${article.slug}`,
        ...(validDate ? { lastModified: validDate } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  if (LEGAL_PAGES_APPROVED) {
    entries.push(
      {
        url: `${siteUrl}/privacy-policy`,
        changeFrequency: "yearly",
        priority: 0.3,
      },
      {
        url: `${siteUrl}/terms-and-conditions`,
        changeFrequency: "yearly",
        priority: 0.3,
      },
    );
  }

  return entries;
}
