export interface AboutPrinciple {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface OfficeLocationInfo {
  city: string;
  regionLabel: string;
  statusNote: string;
}

export interface CompanyStat {
  value: string;
  label: string;
}

/**
 * Approved credibility statistics ONLY.
 * Keep empty until client formally verifies "20+ years experience" and
 * "1,000+ satisfied customers" (see docs/phase-2-audit/DATA_CONFLICTS_AND_VERIFICATION_CHECKLIST.md).
 */
export const APPROVED_COMPANY_STATS: readonly CompanyStat[] = [];

/**
 * Operating service coverage across Karnataka (NOT physical offices).
 */
export const SERVICE_COVERAGE_REGIONS: readonly string[] = [
  "Chikkamagaluru",
  "Mudigere",
  "Sakleshpur",
  "Balehonnur",
  "Hassan",
  "Coorg (Kodagu)",
  "Madikeri",
  "Bengaluru",
];

export const ABOUT_HERO_MEDIA = {
  src: "/images/about/arp-estate-consultation.webp",
  alt: "Illustrative scene of two people in profile reviewing a land development plan overlooking a coffee estate and misty hills in Karnataka",
  width: 1024,
  height: 436,
  caption: "Illustrative property consultation in Karnataka.",
} as const;

export const ABOUT_STORY_MEDIA = {
  src: "/brand/arp-properties-overview.jpg",
  alt: "ARP Properties brand artwork featuring the motto Building Trust. Creating Opportunities., coffee and tea estate hills, and icons for Coffee Estates, Tea Estates, Agricultural Lands, Commercial Properties, Homestays and Resorts, Luxury Villas and Villa Projects, Land Development, and Investment Properties",
  width: 1024,
  height: 682,
} as const;

export const ABOUT_STORY_PARAGRAPHS: readonly string[] = [
  "We work with property buyers, sellers, landowners and estate owners who value practical, grounded support across every stage of ownership.",
  "Rather than treating a transaction as an isolated step, our team focuses on understanding each customer's goals, coordinating requirements clearly and supporting longer-term property needs across Karnataka.",
] as const;

/**
 * Approved leadership metadata only. Do not add a fictional portrait,
 * biography, quotation, or signature.
 */
export const ABOUT_LEADERSHIP = {
  name: "Ranjith H N",
  role: "Founder & CEO",
  organization: "ARP Enterprises",
} as const;

export const ABOUT_PRINCIPLES: readonly AboutPrinciple[] = [
  {
    id: "requirements",
    step: "01",
    title: "Understanding Your Requirements",
    description:
      "Taking time to clarify goals, site context and practical constraints before suggesting next steps.",
  },
  {
    id: "communication",
    step: "02",
    title: "Clear Communication",
    description:
      "Sharing straightforward updates, defined scope notes and factual property information throughout each stage.",
  },
  {
    id: "ownership",
    step: "03",
    title: "Supporting Long-Term Ownership",
    description:
      "Extending practical assistance beyond a transaction into development coordination, maintenance and ongoing care.",
  },
] as const;

/**
 * Approved regional presence cities only.
 * Do not invent street addresses, phone numbers, or map coordinates.
 */
export const ABOUT_OFFICES: readonly OfficeLocationInfo[] = [
  {
    city: "Mudigere",
    regionLabel: "Head Office · Karnataka",
    statusNote: "Exact street address pending publication.",
  },
  {
    city: "Bengaluru",
    regionLabel: "Branch Office · Karnataka",
    statusNote: "Exact street address pending publication.",
  },
] as const;
