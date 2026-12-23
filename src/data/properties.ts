import type { PropertyCategoryGroup, PropertyRecord } from "@/types/property";

export interface PropertyCategoryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PropertyCategoryInfo {
  slug: PropertyCategoryGroup;
  label: string;
  href: `/properties/category/${PropertyCategoryGroup}`;
  image: PropertyCategoryImage;
  featured?: boolean;
}

export interface PropertyTypeOption {
  value: string;
  label: string;
  category: PropertyCategoryGroup;
}

export interface LocationOption {
  value: string;
  label: string;
}

export const PROPERTY_CATEGORIES: readonly PropertyCategoryInfo[] = [
  {
    slug: "estates-agricultural",
    label: "Estates & Agricultural Land",
    href: "/properties/category/estates-agricultural",
    featured: true,
    image: {
      src: "/images/properties/estates-agricultural.webp",
      alt: "Terraced green coffee plantation beneath mature shade trees with morning mist over distant hills",
      width: 627,
      height: 627,
    },
  },
  {
    slug: "residential-hospitality",
    label: "Residential & Hospitality",
    href: "/properties/category/residential-hospitality",
    image: {
      src: "/images/properties/residential-hospitality.webp",
      alt: "Contemporary tropical villa with tiled roof, natural stone walls, timber-framed glass verandah, and lush garden",
      width: 627,
      height: 627,
    },
  },
  {
    slug: "commercial-institutional",
    label: "Commercial Properties",
    href: "/properties/category/commercial-institutional",
    image: {
      src: "/images/properties/commercial-properties.webp",
      alt: "Contemporary stone-clad commercial office building with wide glass windows, landscaped plaza, and avenue trees",
      width: 627,
      height: 627,
    },
  },
  {
    slug: "development-investment",
    label: "Development Land",
    href: "/properties/category/development-investment",
    image: {
      src: "/images/properties/development-land.webp",
      alt: "Expansive green development land with a winding dirt track, shade trees, natural boulders, and rolling hills",
      width: 627,
      height: 627,
    },
  },
] as const;

export const PROPERTY_TYPE_OPTIONS: readonly PropertyTypeOption[] = [
  {
    value: "coffee-estates",
    label: "Coffee Estates",
    category: "estates-agricultural",
  },
  {
    value: "tea-estates",
    label: "Tea Estates",
    category: "estates-agricultural",
  },
  {
    value: "agricultural-land",
    label: "Agricultural Land",
    category: "estates-agricultural",
  },
  {
    value: "plantation-land",
    label: "Plantation Land",
    category: "estates-agricultural",
  },
  {
    value: "luxury-villas",
    label: "Luxury Villas",
    category: "residential-hospitality",
  },
  {
    value: "villa-projects",
    label: "Villa Projects",
    category: "residential-hospitality",
  },
  {
    value: "homestays",
    label: "Homestays",
    category: "residential-hospitality",
  },
  {
    value: "resorts",
    label: "Resorts",
    category: "residential-hospitality",
  },
  {
    value: "commercial",
    label: "Commercial Properties",
    category: "commercial-institutional",
  },
  {
    value: "rental-income",
    label: "Rental Income Properties",
    category: "commercial-institutional",
  },
  {
    value: "it-parks",
    label: "IT Parks",
    category: "commercial-institutional",
  },
  {
    value: "institutional",
    label: "Institutional Properties",
    category: "commercial-institutional",
  },
  {
    value: "development-land",
    label: "Development Land",
    category: "development-investment",
  },
  {
    value: "investment-properties",
    label: "Investment Properties",
    category: "development-investment",
  },
] as const;

/**
 * Approved selectable locations derived from ARP design documentation.
 * Do not imply active inventory availability until verified listings are supplied.
 */
export const APPROVED_LOCATIONS: readonly LocationOption[] = [
  { value: "mudigere", label: "Mudigere" },
  { value: "hassan", label: "Hassan" },
  { value: "bengaluru", label: "Bengaluru" },
] as const;

/**
 * Real approved property inventory will be populated here once supplied by ARP.
 * Never populate with fictional or placeholder listings.
 */
export const PROPERTY_INVENTORY: readonly PropertyRecord[] = [];

export function getCategoryBySlug(slug: string): PropertyCategoryInfo | undefined {
  return PROPERTY_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getPropertyTypeLabel(value: string): string | undefined {
  return PROPERTY_TYPE_OPTIONS.find((opt) => opt.value === value)?.label;
}

export function getLocationLabel(value: string): string | undefined {
  return APPROVED_LOCATIONS.find((opt) => opt.value === value)?.label;
}
