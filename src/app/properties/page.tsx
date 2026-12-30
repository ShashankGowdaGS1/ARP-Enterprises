import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertiesListingView } from "@/components/properties/PropertiesListingView";
import { PropertiesLoadingView } from "@/components/properties/PropertiesLoadingView";
import { JsonLd } from "@/components/seo/JsonLd";
import { PROPERTY_INVENTORY } from "@/data/properties";
import {
  getPublishedInventory,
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

const PROPERTY_FILTER_KEYS = [
  "q",
  "category",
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

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const isFiltered = hasActiveQueryParams(params, PROPERTY_FILTER_KEYS);

  return buildPageMetadata({
    title: "Coffee Estates, Land & Properties for Sale in Karnataka",
    description:
      "Browse coffee estates, tea estates, agricultural land, homestays, resorts, commercial properties, and development land across Chikkamagaluru, Balehonnur, Mudigere, and Sakleshpur.",
    path: "/properties",
    allowIndex: hasPublishedProperties() && !isFiltered,
  });
}

async function PropertiesContent({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = await searchParams;
  const queryState = parsePropertyQuery(params);

  return (
    <PropertiesListingView
      heading="Explore Properties"
      description="Search estates, land, residential, hospitality, commercial and development opportunities across Karnataka. Unconfirmed prices and areas are clearly marked pending verification."
      basePath="/properties"
      queryState={queryState}
      compactNoPhotoCards
    />
  );
}

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const published = getPublishedInventory(PROPERTY_INVENTORY);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
        ])}
      />
      {published.length > 0 && (
        <JsonLd
          data={buildPropertyItemListJsonLd(
            published,
            "Published Properties in Karnataka",
            "/properties",
          )}
        />
      )}
      <Suspense fallback={<PropertiesLoadingView heading="Explore Properties" />}>
        <PropertiesContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
