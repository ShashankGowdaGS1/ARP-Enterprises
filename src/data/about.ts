import type { SiteRoute } from "@/types/brand";

export interface AboutSectionMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface AboutSectionContent {
  headingLines: readonly [string, string];
  description: string;
  founder: {
    name: string;
    role: string;
  };
  cta: {
    label: string;
    href: Extract<SiteRoute, "/about">;
  };
  media?: AboutSectionMedia;
}

/**
 * Approved homepage About ARP Enterprises content.
 * Uses an illustrative architectural detail photograph (never a fictional founder
 * portrait). Replace `media` when an authentic approved founder or company
 * photograph is supplied.
 */
export const ABOUT_CONTENT: AboutSectionContent = {
  headingLines: ["Rooted in", "Karnataka."],
  description:
    "ARP Enterprises helps you buy, sell, develop and manage property, with support throughout the ownership journey.",
  founder: {
    name: "Ranjith H N",
    role: "Founder & CEO",
  },
  cta: {
    label: "About ARP Enterprises",
    href: "/about",
  },
  media: {
    src: "/images/about/home-about-estate.webp",
    alt: "Illustrative Malnad heritage estate bungalow with traditional Mangalore terracotta-tiled roofs, natural stone plinth, and timber verandas nestled within a lush Karnataka coffee plantation in morning light",
    width: 864,
    height: 1080,
    caption: "Illustrative estate imagery — not an active listing.",
  },
};
