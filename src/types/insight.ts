export type InsightCategorySlug =
  | "buying-selling"
  | "estates-agricultural"
  | "property-documentation"
  | "construction-development"
  | "property-management";

export type InsightPublishStatus =
  | "draft"
  | "in-review"
  | "published"
  | "archived";

export interface InsightCategoryInfo {
  slug: InsightCategorySlug;
  label: string;
  description: string;
}

export interface InsightAuthor {
  name: string;
  role?: string;
  credentials?: string;
}

export interface InsightCoverImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface InsightSourceReference {
  label: string;
  publisher?: string;
  url?: string;
  reviewedDate?: string;
}

export type InsightContentBlock =
  | {
      type: "heading";
      level: 2 | 3;
      id: string;
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      style: "bullet" | "ordered";
      items: readonly string[];
    }
  | {
      type: "quote";
      text: string;
      attribution?: string;
    }
  | {
      type: "note";
      title?: string;
      text: string;
    };

/**
 * Typed CMS-ready article record.
 * Legal, documentation, financial, or investment articles must cite reliable
 * references and complete qualified review before switching status to "published".
 */
export interface InsightArticle {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  category: InsightCategorySlug;
  status: InsightPublishStatus;
  featured?: boolean;
  publishedAt?: string;
  updatedAt?: string;
  readingTimeMinutes?: number;
  author?: InsightAuthor;
  coverImage?: InsightCoverImage;
  content: readonly InsightContentBlock[];
  sources?: readonly InsightSourceReference[];
  requiresExpertReview?: boolean;
  reviewedBy?: string;
  reviewedAt?: string;
  relatedSlugs?: readonly string[];
  relatedServiceHref?: string;
  relatedServiceLabel?: string;
}
