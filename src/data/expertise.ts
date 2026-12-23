import type { SiteRoute } from "@/types/brand";

export type ExpertiseIconId =
  | "assistance"
  | "development"
  | "construction"
  | "management";

export interface ExpertiseItem {
  id: string;
  icon: ExpertiseIconId;
  title: string;
  description: string;
  href: Extract<SiteRoute, "/services" | "/construction">;
}

export interface ExpertiseMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const EXPERTISE_ITEMS: readonly ExpertiseItem[] = [
  {
    id: "property-assistance",
    icon: "assistance",
    title: "Property Assistance",
    description: "Buying, selling & documentation",
    href: "/services",
  },
  {
    id: "land-development",
    icon: "development",
    title: "Land Development",
    description: "Land planning & infrastructure",
    href: "/construction",
  },
  {
    id: "construction",
    icon: "construction",
    title: "Construction",
    description: "Residential & commercial projects",
    href: "/construction",
  },
  {
    id: "property-management",
    icon: "management",
    title: "Property Management",
    description: "Staffing & maintenance",
    href: "/services",
  },
] as const;

/**
 * Illustrative panoramic estate-development photograph (not a completed
 * project or active listing).
 */
export const EXPERTISE_MEDIA: ExpertiseMedia = {
  src: "/images/services/property-expertise.webp",
  alt: "Panoramic late-afternoon view of a hillside estate development in Karnataka with dressed granite retaining walls, terraced lawns, mature shade trees, stone-and-timber low-rise pavilions, and a timber-framed pavilion under construction",
  width: 1344,
  height: 756,
};
