import {
  getInsightCategoryBySlug,
  isValidInsightCategory,
} from "@/data/insights";
import type {
  InsightArticle,
  InsightCategorySlug,
} from "@/types/insight";

export const INSIGHTS_PAGE_SIZE = 9;

export interface InsightQueryState {
  q: string;
  category: InsightCategorySlug | "";
  page: number;
}

export interface RawInsightParams {
  [key: string]: string | string[] | undefined;
}

export interface InsightTocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface InsightQueryResult {
  leadArticle: InsightArticle | null;
  items: InsightArticle[];
  totalCount: number;
  totalPublished: number;
  availableCategories: Array<{
    slug: InsightCategorySlug;
    label: string;
    count: number;
  }>;
  page: number;
  totalPages: number;
  hasActiveFilters: boolean;
}

function readParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

export function parseInsightQuery(raw: RawInsightParams): InsightQueryState {
  const q = readParam(raw.q);
  const rawCategory = readParam(raw.category);
  const category = isValidInsightCategory(rawCategory) ? rawCategory : "";
  const rawPage = Number(readParam(raw.page));
  const page =
    Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  return { q, category, page };
}

export function buildInsightHref(
  current: InsightQueryState,
  overrides: Partial<{
    q: string;
    category: InsightCategorySlug | "";
    page: number;
  }>,
): string {
  const merged = { ...current, ...overrides };
  const params = new URLSearchParams();
  if (merged.q.trim()) params.set("q", merged.q.trim());
  if (merged.category) params.set("category", merged.category);
  if (merged.page > 1) params.set("page", String(merged.page));
  const qs = params.toString();
  return qs ? `/insights?${qs}` : "/insights";
}

/**
 * Only returns genuinely published articles with a valid publication date.
 * Draft, in-review, and archived articles are strictly excluded.
 */
export function getPublishedInsights(
  articles: readonly InsightArticle[],
): InsightArticle[] {
  return articles
    .filter((article) => {
      if (article.status !== "published" || !article.publishedAt) return false;
      if (Number.isNaN(Date.parse(article.publishedAt))) return false;
      if (article.requiresExpertReview && !article.reviewedAt) return false;
      return true;
    })
    .sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
    );
}

export function queryInsights(
  articles: readonly InsightArticle[],
  state: InsightQueryState,
  pageSize: number = INSIGHTS_PAGE_SIZE,
): InsightQueryResult {
  const published = getPublishedInsights(articles);

  const categoryCounts = new Map<InsightCategorySlug, number>();
  for (const article of published) {
    categoryCounts.set(
      article.category,
      (categoryCounts.get(article.category) ?? 0) + 1,
    );
  }

  const availableCategories = Array.from(categoryCounts.entries()).map(
    ([slug, count]) => ({
      slug,
      label: getInsightCategoryBySlug(slug)?.label ?? slug,
      count,
    }),
  );

  const hasActiveFilters = Boolean(state.q.trim() || state.category);
  const needle = state.q.trim().toLowerCase();

  const filtered = published.filter((article) => {
    if (state.category && article.category !== state.category) return false;
    if (needle) {
      const catLabel = getInsightCategoryBySlug(article.category)?.label ?? "";
      const haystack = `${article.title} ${article.summary} ${catLabel}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });

  // Feature an approved lead article prominently on unfiltered page 1 only
  let leadArticle: InsightArticle | null = null;
  let pool = filtered;
  if (!hasActiveFilters && state.page === 1 && filtered.length > 0) {
    const featured = filtered.find((a) => a.featured) ?? filtered[0];
    leadArticle = featured;
    pool = filtered.filter((a) => a.slug !== featured.slug);
  }

  const totalCount = filtered.length;
  const totalPages = pool.length > 0 ? Math.ceil(pool.length / pageSize) : 1;
  const safePage = Math.min(state.page, totalPages);
  const start = (safePage - 1) * pageSize;
  const items = pool.slice(start, start + pageSize);

  return {
    leadArticle,
    items,
    totalCount,
    totalPublished: published.length,
    availableCategories,
    page: safePage,
    totalPages: pool.length > 0 ? totalPages : 0,
    hasActiveFilters,
  };
}

export function findPublishedInsightBySlug(
  articles: readonly InsightArticle[],
  slug: string,
): InsightArticle | null {
  const needle = slug.trim().toLowerCase();
  if (!needle) return null;
  return (
    getPublishedInsights(articles).find(
      (article) => article.slug.toLowerCase() === needle,
    ) ?? null
  );
}

export function getRelatedInsights(
  articles: readonly InsightArticle[],
  current: InsightArticle,
  limit = 3,
): InsightArticle[] {
  const pool = articles.filter((article) => article.slug !== current.slug);
  if (current.relatedSlugs && current.relatedSlugs.length > 0) {
    const bySlug = new Map(pool.map((a) => [a.slug, a]));
    const picked: InsightArticle[] = [];
    for (const slug of current.relatedSlugs) {
      const hit = bySlug.get(slug);
      if (hit) picked.push(hit);
      if (picked.length >= limit) return picked;
    }
    const pickedSlugs = new Set(picked.map((a) => a.slug));
    for (const item of pool) {
      if (picked.length >= limit) break;
      if (!pickedSlugs.has(item.slug) && item.category === current.category) {
        picked.push(item);
      }
    }
    return picked;
  }

  return pool
    .filter((article) => article.category === current.category)
    .slice(0, limit);
}

export function estimateReadingTime(article: InsightArticle): number {
  if (
    typeof article.readingTimeMinutes === "number" &&
    article.readingTimeMinutes >= 1
  ) {
    return Math.round(article.readingTimeMinutes);
  }
  const words = article.content
    .map((block) => {
      if (block.type === "list") return block.items.join(" ");
      return block.text;
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatInsightDate(isoDate?: string): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/**
 * Generates a table of contents only for longer articles with structured headings.
 */
export function extractTableOfContents(
  article: InsightArticle,
): InsightTocEntry[] {
  const headings = article.content.filter(
    (
      block,
    ): block is {
      type: "heading";
      level: 2 | 3;
      id: string;
      text: string;
    } => block.type === "heading",
  );

  const wordCount = article.content
    .map((block) => {
      if (block.type === "paragraph" || block.type === "quote" || block.type === "note") {
        return block.text;
      }
      if (block.type === "list") return block.items.join(" ");
      return block.text;
    })
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  if (headings.length < 3 || wordCount < 350) {
    return [];
  }

  return headings.map((h) => ({ id: h.id, text: h.text, level: h.level }));
}

/**
 * Emits schema.org BlogPosting JSON-LD strictly when required factual fields exist.
 */
export function buildArticleJsonLd(
  article: InsightArticle,
  baseUrl?: string,
): Record<string, unknown> | null {
  if (!article.publishedAt || !article.author?.name || !article.title) {
    return null;
  }

  const normalizedBase = baseUrl?.replace(/\/$/, "");
  const pageUrl = normalizedBase
    ? `${normalizedBase}/insights/${article.slug}`
    : undefined;
  const imageUrl = article.coverImage
    ? article.coverImage.src.startsWith("http")
      ? article.coverImage.src
      : normalizedBase
        ? `${normalizedBase}${article.coverImage.src}`
        : article.coverImage.src
    : undefined;
  const category = getInsightCategoryBySlug(article.category);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    inLanguage: "en-IN",
    ...(category ? { articleSection: category.label } : {}),
    ...(pageUrl ? { url: pageUrl, mainEntityOfPage: pageUrl } : {}),
    author: {
      "@type": "Organization",
      name: article.author.name,
    },
    ...(normalizedBase
      ? { publisher: { "@id": `${normalizedBase}/#organization` } }
      : {}),
    ...(imageUrl ? { image: imageUrl } : {}),
  };
}
