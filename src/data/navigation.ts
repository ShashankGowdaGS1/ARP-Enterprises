import { INSIGHT_ARTICLES } from "@/data/insights";
import { getPublishedInsights } from "@/lib/insights";
import type { SiteRoute } from "@/types/brand";

export interface NavItem {
  label: string;
  href: SiteRoute;
  /** Route prefixes that mark this nav item active for nested routes */
  matchPrefixes?: readonly string[];
}

export interface PropertyDropdownItem {
  label: string;
  href: string;
  /** Visually separates utility action from categories when needed */
  separated?: boolean;
}

const HAS_PUBLISHED_INSIGHTS =
  getPublishedInsights(INSIGHT_ARTICLES).length > 0;

/**
 * Primary navigation rendered immediately after the Properties dropdown.
 * - Sell Property is a visible top-level route.
 * - Insights is temporarily omitted when no published articles exist (its
 *   route remains live and reappears automatically once content is published).
 */
export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Sell Property",
    href: "/sell-property",
    matchPrefixes: ["/sell-property"],
  },
  { label: "Services", href: "/services", matchPrefixes: ["/services"] },
  {
    label: "Construction",
    href: "/construction",
    matchPrefixes: ["/construction"],
  },
  { label: "About", href: "/about", matchPrefixes: ["/about"] },
  ...(HAS_PUBLISHED_INSIGHTS
    ? ([
        {
          label: "Insights",
          href: "/insights",
          matchPrefixes: ["/insights"],
        },
      ] as const)
    : []),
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
] as const;

export const CONTACT_CTA = {
  label: "Contact Us",
  href: "/contact" satisfies SiteRoute,
} as const;
