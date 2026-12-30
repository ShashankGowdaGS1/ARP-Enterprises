import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { PropertyDetailView } from "@/components/properties/PropertyDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCategoryBySlug, PROPERTY_INVENTORY } from "@/data/properties";
import {
  findPropertyBySlugOrId,
  formatPropertyExtent,
  getPublishedInventory,
  getRelatedProperties,
} from "@/lib/properties";
import {
  buildBreadcrumbJsonLd,
  buildMetaDescription,
  buildPageMetadata,
  buildPropertyListingJsonLd,
  buildPropertySeoTitle,
} from "@/lib/seo";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPublishedInventory(PROPERTY_INVENTORY).map((property) => ({
    slug: property.slug,
  }));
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
  const title = buildPropertySeoTitle(record);
  const pricePending =
    record.price.basis === "on-request" ||
    !record.price.amount ||
    Boolean(record.originalPriceNotation?.startsWith("PENDING CONFIRMATION"));
  const areaHint =
    record.boundaryExtent && record.recordedExtent
      ? `Boundary: ${formatPropertyExtent(record.boundaryExtent)}; Recorded: ${formatPropertyExtent(record.recordedExtent)}.`
      : `Extent: ${formatPropertyExtent(record.extent)}.`;
  const priceHint = pricePending ? " Price pending confirmation." : "";
  const description = buildMetaDescription(
    `${record.description} ${areaHint}${priceHint}`,
    158,
  );
  const cover = record.media[0];

  return buildPageMetadata({
    title,
    description,
    path: `/properties/${record.slug}`,
    image: cover
      ? {
          url: cover.src,
          width: cover.width,
          height: cover.height,
          alt: cover.alt,
        }
      : undefined,
  });
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const lookup = findPropertyBySlugOrId(PROPERTY_INVENTORY, slug);

  // Unknown, unpublished, and withdrawn/unavailable records return a genuine HTTP 404.
  if (!lookup || lookup.isUnavailable) {
    notFound();
  }

  // Non-canonical aliases (e.g. property IDs) return a genuine HTTP 308 permanent redirect.
  if (!lookup.isCanonicalSlug) {
    permanentRedirect(`/properties/${lookup.record.slug}`);
  }

  const relatedProperties = getRelatedProperties(
    PROPERTY_INVENTORY,
    lookup.record,
    3,
  );
  const category = getCategoryBySlug(lookup.record.category);
  const categoryLabel = category?.label ?? lookup.record.category;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          ...(category
            ? [{ name: category.label, path: category.href }]
            : []),
          {
            name: lookup.record.title,
            path: `/properties/${lookup.record.slug}`,
          },
        ])}
      />
      <JsonLd
        data={buildPropertyListingJsonLd(lookup.record, categoryLabel)}
      />
      <PropertyDetailView
        property={lookup.record}
        relatedProperties={relatedProperties}
      />
    </>
  );
}
