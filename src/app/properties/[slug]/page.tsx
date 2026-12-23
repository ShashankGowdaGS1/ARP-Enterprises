import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { PropertiesLoadingView } from "@/components/properties/PropertiesLoadingView";
import { PropertyDetailView } from "@/components/properties/PropertyDetailView";
import { PROPERTY_INVENTORY } from "@/data/properties";
import {
  findPropertyBySlugOrId,
  formatPropertyLocation,
  getRelatedProperties,
} from "@/lib/properties";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lookup = findPropertyBySlugOrId(PROPERTY_INVENTORY, slug);

  if (!lookup) {
    return {
      title: "Property Not Found",
      robots: { index: false, follow: false },
    };
  }

  const { record, isUnavailable } = lookup;
  const location = formatPropertyLocation(record);
  const canonical = `/properties/${record.slug}`;

  return {
    title: location ? `${record.title} — ${location}` : record.title,
    description: isUnavailable
      ? `Property listing ${record.id} is currently unavailable.`
      : record.description.slice(0, 155),
    alternates: {
      canonical,
    },
    ...(isUnavailable ? { robots: { index: false, follow: true } } : {}),
  };
}

async function PropertyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lookup = findPropertyBySlugOrId(PROPERTY_INVENTORY, slug);

  if (!lookup) {
    notFound();
  }

  if (!lookup.isCanonicalSlug) {
    redirect(`/properties/${lookup.record.slug}`);
  }

  const relatedProperties = lookup.isUnavailable
    ? []
    : getRelatedProperties(PROPERTY_INVENTORY, lookup.record, 3);

  return (
    <PropertyDetailView
      property={lookup.record}
      relatedProperties={relatedProperties}
      isUnavailable={lookup.isUnavailable}
    />
  );
}

export default function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  return (
    <Suspense fallback={<PropertiesLoadingView heading="Property Details" />}>
      <PropertyDetailContent params={params} />
    </Suspense>
  );
}
