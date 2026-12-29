import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PropertiesListingView } from "@/components/properties/PropertiesListingView";
import { PropertiesLoadingView } from "@/components/properties/PropertiesLoadingView";
import {
  getCategoryBySlug,
  PROPERTY_CATEGORIES,
  type PropertyCategoryInfo,
} from "@/data/properties";
import { JsonLd } from "@/components/seo/JsonLd";
import { parsePropertyQuery, type RawSearchParams } from "@/lib/properties";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  hasPublishedProperties,
} from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<RawSearchParams>;
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "estates-agricultural":
    "Explore coffee estates, tea estates, agricultural land and plantation opportunities across Karnataka.",
  "residential-hospitality":
    "Browse luxury villas, villa projects, homestays and resort properties across Karnataka.",
  "commercial-institutional":
    "Discover commercial properties, rental income assets, IT parks and institutional properties.",
  "development-investment":
    "Review development land and investment property opportunities across Karnataka.",
};

export function generateStaticParams() {
  return PROPERTY_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };

  return buildPageMetadata({
    title: category.label,
    description:
      CATEGORY_DESCRIPTIONS[category.slug] ??
      `Browse ${category.label} listings across Karnataka.`,
    path: category.href,
    allowIndex: hasPublishedProperties(category.slug),
  });
}

async function CategoryContent({
  category,
  searchParams,
}: {
  category: PropertyCategoryInfo;
  searchParams: Promise<RawSearchParams>;
}) {
  const rawParams = await searchParams;
  const queryState = parsePropertyQuery(rawParams, category.slug);

  return (
    <PropertiesListingView
      heading={category.label}
      description={CATEGORY_DESCRIPTIONS[category.slug]}
      basePath={category.href}
      queryState={queryState}
      category={category}
      compactNoPhotoCards
    />
  );
}

export default async function PropertyCategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: category.label, path: category.href },
        ])}
      />
      <Suspense fallback={<PropertiesLoadingView heading={category.label} />}>
        <CategoryContent category={category} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
