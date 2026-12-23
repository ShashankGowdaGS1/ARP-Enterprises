import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertiesListingView } from "@/components/properties/PropertiesListingView";
import { PropertiesLoadingView } from "@/components/properties/PropertiesLoadingView";
import { parsePropertyQuery, type RawSearchParams } from "@/lib/properties";

export const metadata: Metadata = {
  title: "Explore Properties",
  description:
    "Search estates, agricultural land, residential, hospitality, commercial, and development properties across Karnataka.",
  alternates: {
    canonical: "/properties",
  },
};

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
      description="Search estates, land, residential, hospitality, commercial and development opportunities across Karnataka."
      basePath="/properties"
      queryState={queryState}
    />
  );
}

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <Suspense fallback={<PropertiesLoadingView heading="Explore Properties" />}>
      <PropertiesContent searchParams={searchParams} />
    </Suspense>
  );
}
