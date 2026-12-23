import type { MetadataRoute } from "next";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { PROPERTY_CATEGORIES, PROPERTY_INVENTORY } from "@/data/properties";
import { getPublishedInsights } from "@/lib/insights";
import { getPublishedInventory } from "@/lib/properties";
import {
  getSiteUrl,
  hasPublishedInsights,
  hasPublishedProperties,
} from "@/lib/seo";

/**
 * Generates sitemap.xml strictly from verified production URLs and
 * genuinely published content. Empty listings/insights routes are excluded
 * until approved content exists.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) {
    return [];
  }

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
      entries.push({
        url: `${siteUrl}/insights/${article.slug}`,
        lastModified: new Date(article.updatedAt ?? article.publishedAt ?? ""),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
