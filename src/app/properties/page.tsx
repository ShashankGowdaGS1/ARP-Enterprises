import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertiesListingView } from "@/components/properties/PropertiesListingView";
import { PropertiesLoadingView } from "@/components/properties/PropertiesLoadingView";
import { JsonLd } from "@/components/seo/JsonLd";
import { parsePropertyQuery, type RawSearchParams } from "@/lib/properties";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  hasPublishedProperties,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Explore Properties in Karnataka",
  description:
    "Search estates, agricultural land, residential, hospitality, commercial, and development property opportunities across Karnataka.",
  path: "/properties",
  allowIndex: hasPublishedProperties(),
});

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
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
        ])}
      />
      <Suspense fallback={<PropertiesLoadingView heading="Explore Properties" />}>
        <PropertiesContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
