import type {
  InsightArticle,
  InsightCategoryInfo,
  InsightCategorySlug,
} from "@/types/insight";

export const INSIGHT_CATEGORIES: readonly InsightCategoryInfo[] = [
  {
    slug: "buying-selling",
    label: "Buying & Selling",
    description: "Practical guidance for evaluating and transacting property.",
  },
  {
    slug: "estates-agricultural",
    label: "Estates & Agricultural Land",
    description: "Insights on plantation holdings, access, and agricultural land.",
  },
  {
    slug: "property-documentation",
    label: "Property Documentation",
    description: "Reference guides on land records, coordination, and due diligence.",
  },
  {
    slug: "construction-development",
    label: "Construction & Development",
    description: "Planning, infrastructure, and execution considerations.",
  },
  {
    slug: "property-management",
    label: "Property Management",
    description: "Ongoing upkeep, supervision, and long-term property care.",
  },
] as const;

/**
 * Approved published articles will be populated here (or via CMS adapter).
 * Never add fictional articles, placeholder authors, or unreviewed legal/financial advice.
 */
export const INSIGHT_ARTICLES: readonly InsightArticle[] = [];

export function getInsightCategoryBySlug(
  slug: string,
): InsightCategoryInfo | undefined {
  return INSIGHT_CATEGORIES.find((cat) => cat.slug === slug);
}

export function isValidInsightCategory(
  value: string,
): value is InsightCategorySlug {
  return INSIGHT_CATEGORIES.some((cat) => cat.slug === value);
}
