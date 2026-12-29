import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleDetailView } from "@/components/insights/ArticleDetailView";
import styles from "@/components/insights/Insights.module.css";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { ARP_BRAND } from "@/lib/brand";
import {
  findPublishedInsightBySlug,
  getPublishedInsights,
  getRelatedInsights,
} from "@/lib/insights";
import { DEFAULT_OG_IMAGE, getMetadataBaseUrl } from "@/lib/seo";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findPublishedInsightBySlug(INSIGHT_ARTICLES, slug);

  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const metadataBaseUrl = getMetadataBaseUrl();
  const ogImages = article.coverImage
    ? [
        {
          url: article.coverImage.src,
          width: article.coverImage.width,
          height: article.coverImage.height,
          alt: article.coverImage.alt,
        },
      ]
    : [DEFAULT_OG_IMAGE];

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      url: `${metadataBaseUrl}/insights/${article.slug}`,
      siteName: ARP_BRAND.wordmark,
      locale: "en_IN",
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
      ...(article.author?.name ? { authors: [article.author.name] } : {}),
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [ogImages[0].url],
    },
  };
}

function ArticleLoadingFallback() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand}>
        <div className={styles.inner}>
          <div className={styles.statusBox} role="status" aria-live="polite">
            <span className={styles.spinner} aria-hidden="true" />
            <span>Loading article…</span>
          </div>
        </div>
      </section>
    </main>
  );
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
    <ArticleDetailView article={article} relatedArticles={relatedArticles} />
  );
}

export default function InsightArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticleLoadingFallback />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}
