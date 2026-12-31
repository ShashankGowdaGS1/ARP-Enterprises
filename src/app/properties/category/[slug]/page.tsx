import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PropertiesListingView } from "@/components/properties/PropertiesListingView";
import { PropertiesLoadingView } from "@/components/properties/PropertiesLoadingView";
import {
  getCategoryBySlug,
  PROPERTY_CATEGORIES,
  PROPERTY_INVENTORY,
  type PropertyCategoryInfo,
} from "@/data/properties";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getPublishedInventory,
  matchesPropertyCategory,
  parsePropertyQuery,
  type RawSearchParams,
} from "@/lib/properties";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildPropertyItemListJsonLd,
  hasActiveQueryParams,
  hasPublishedProperties,
} from "@/lib/seo";

const CATEGORY_FILTER_KEYS = [
  "q",
  "type",
  "location",
  "sort",
  "priceBasis",
  "minPrice",
  "maxPrice",
  "areaUnit",
  "minArea",
  "maxArea",
  "page",
] as const;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<RawSearchParams>;
}

const CATEGORY_SEO_TITLES: Record<string, string> = {
  "coffee-estate": "Coffee Estate for Sale in Karnataka",
  "tea-estate": "Tea Estate for Sale in Karnataka",
  "agricultural-land": "Agricultural Land for Sale in Karnataka",
  "commercial-institutional": "Commercial Properties for Sale in Karnataka",
  "residential-hospitality": "Home & Resort Properties for Sale in Karnataka",
};

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "coffee-estate":
    "Explore small and large coffee estates for sale across Chikkamagaluru, Balehonnur, Mudigere, and Sakleshpur in Karnataka, with transparent area and pricing notes.",
  "tea-estate":
    "Discover tea estates for sale in Karnataka, including mixed tea and coffee estate holdings in Chikkamagaluru District with clear verification details.",
  "agricultural-land":
    "Browse agricultural land, plantation land, and nature parcels for sale across Chikkamagaluru, Balehonnur, Mudigere, and Sakleshpur in Karnataka.",
  "commercial-institutional":
    "Explore commercial properties and highway-approach land opportunities in Karnataka with transparent pricing and area verification notes.",
  "residential-hospitality":
    "Browse homestays, resorts, and estate hospitality properties for sale across Chikkamagaluru, Balehonnur, Mudigere, and Sakleshpur in Karnataka.",
};

export function generateStaticParams() {
  return PROPERTY_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };

  const rawParams = await searchParams;
  const isFiltered = hasActiveQueryParams(rawParams, CATEGORY_FILTER_KEYS);

  return buildPageMetadata({
    title: CATEGORY_SEO_TITLES[category.slug] ?? category.label,
    description:
      CATEGORY_DESCRIPTIONS[category.slug] ??
      `Browse ${category.label} listings across Karnataka.`,
    path: category.href,
    allowIndex: hasPublishedProperties(category.slug) && !isFiltered,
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

  const categoryProperties = getPublishedInventory(PROPERTY_INVENTORY).filter(
    (item) => matchesPropertyCategory(item, category.slug),
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: category.label, path: category.href },
        ])}
      />
      {categoryProperties.length > 0 && (
        <JsonLd
          data={buildPropertyItemListJsonLd(
            categoryProperties,
            `${category.label} in Karnataka`,
            category.href,
          )}
        />
      )}
      <Suspense fallback={<PropertiesLoadingView heading={category.label} />}>
        <CategoryContent category={category} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
