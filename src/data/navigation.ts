import type { SiteRoute } from "@/types/brand";

export interface NavItem {
  label: string;
  href: SiteRoute;
  /** Route prefixes that mark this nav item active for nested routes */
  matchPrefixes?: string[];
}

export interface PropertyDropdownItem {
  label: string;
  href: string;
  /** Visually separates utility action (e.g. Sell Your Property) from categories */
  separated?: boolean;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Services", href: "/services", matchPrefixes: ["/services"] },
  {
    label: "Construction",
    href: "/construction",
    matchPrefixes: ["/construction"],
  },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights", matchPrefixes: ["/insights"] },
] as const;

export const PROPERTIES_DROPDOWN_ITEMS: readonly PropertyDropdownItem[] = [
  { label: "Browse All Properties", href: "/properties" },
  {
    label: "Estates & Agricultural Land",
    href: "/properties/category/estates-agricultural",
  },
  {
    label: "Residential & Hospitality",
    href: "/properties/category/residential-hospitality",
  },
  {
    label: "Commercial Properties",
    href: "/properties/category/commercial-institutional",
  },
  {
    label: "Development Land",
    href: "/properties/category/development-investment",
  },
  {
    label: "Sell Your Property",
    href: "/sell-property",
    separated: true,
  },
] as const;

export const CONTACT_CTA = {
  label: "Contact Us",
  href: "/contact" satisfies SiteRoute,
} as const;
