import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetailView } from "@/components/insights/ArticleDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { INSIGHT_ARTICLES } from "@/data/insights";
import {
  findPublishedInsightBySlug,
  getPublishedInsights,
  getRelatedInsights,
} from "@/lib/insights";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPublishedInsights(INSIGHT_ARTICLES).map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findPublishedInsightBySlug(INSIGHT_ARTICLES, slug);

  if (!article) {
    return {
      title: "Post Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: article.author?.name ? [article.author.name] : undefined,
    image: article.coverImage
      ? {
          url: article.coverImage.src,
          width: article.coverImage.width,
          height: article.coverImage.height,
          alt: article.coverImage.alt,
        }
      : undefined,
  });
}

export default async function InsightArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const article = findPublishedInsightBySlug(INSIGHT_ARTICLES, slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedInsights(
    getPublishedInsights(INSIGHT_ARTICLES),
    article,
    3,
  );
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
      <ArticleDetailView article={article} relatedArticles={relatedArticles} />
    </>
  );
}
