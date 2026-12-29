import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { PropertiesLoadingView } from "@/components/properties/PropertiesLoadingView";
import { PropertyDetailView } from "@/components/properties/PropertyDetailView";
import { PROPERTY_INVENTORY } from "@/data/properties";
import { ARP_BRAND } from "@/lib/brand";
import {
  findPropertyBySlugOrId,
  formatPropertyLocation,
  getRelatedProperties,
} from "@/lib/properties";
import { DEFAULT_OG_IMAGE, getMetadataBaseUrl } from "@/lib/seo";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lookup = findPropertyBySlugOrId(PROPERTY_INVENTORY, slug);

  if (!lookup || lookup.isUnavailable) {
    return {
      title: "Property Not Found",
      robots: { index: false, follow: false },
    };
  }

  const { record } = lookup;
  const location = formatPropertyLocation(record);
  const title = location ? `${record.title} — ${location}` : record.title;
  const description = record.description.slice(0, 155);
  const baseUrl = getMetadataBaseUrl();
  const canonicalUrl = `${baseUrl}/properties/${record.slug}`;
  const cover = record.media[0];
  const ogImages = cover
    ? [
        {
          url: cover.src.startsWith("http") ? cover.src : `${baseUrl}${cover.src}`,
          width: cover.width,
          height: cover.height,
          alt: cover.alt,
        },
      ]
    : [DEFAULT_OG_IMAGE];

  return {
    title,
    description,
    alternates: {
      canonical: `/properties/${record.slug}`,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonicalUrl,
      siteName: ARP_BRAND.wordmark,
      locale: "en_IN",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImages[0].url],
    },
  };
}

async function PropertyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lookup = findPropertyBySlugOrId(PROPERTY_INVENTORY, slug);

  // Unknown, unpublished, and withdrawn/unavailable records return a genuine 404.
  if (!lookup || lookup.isUnavailable) {
    notFound();
  }

  if (!lookup.isCanonicalSlug) {
    redirect(`/properties/${lookup.record.slug}`);
  }

  const relatedProperties = getRelatedProperties(
    PROPERTY_INVENTORY,
    lookup.record,
    3,
  );

  return (
    <PropertyDetailView
      property={lookup.record}
      relatedProperties={relatedProperties}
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
