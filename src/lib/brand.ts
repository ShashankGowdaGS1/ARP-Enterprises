/**
 * Centralized ARP brand identity and approved logo metadata.
 * Keep factual and confirm trading/company name details prior to launch.
 */
export const ARP_BRAND = {
  name: "ARP Enterprises",
  wordmark: "ARP Properties",
  tagline: "Building Trust. Creating Opportunities.",
  description:
    "Real estate, land development, construction, and property management.",
} as const;

/**
 * Original supplied transparent raster cutout (unmodified).
 * Render predominantly on a Deep Forest (#0A2012) or controlled dark background.
 */
export const ARP_LOGO = {
  src: "/brand/arp-properties-logo.png",
  width: 768,
  height: 692,
  minWidthPx: 110,
  alt: "ARP Properties logo",
} as const;
