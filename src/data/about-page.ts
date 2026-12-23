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

export const ABOUT_HERO_MEDIA = {
  src: "/images/services/property-inspection.webp",
  alt: "Illustrative morning landscape of a shade-grown coffee estate and graded laterite track in the Western Ghats, Karnataka",
  width: 1152,
  height: 864,
  caption:
    "Illustrative Karnataka landscape imagery — not an ARP office or client property.",
} as const;

export const ABOUT_STORY_MEDIA = {
  src: "/images/about/karnataka-stone-timber-detail.webp",
  alt: "Illustrative architectural corner detail of dressed granite masonry, oiled teak louvres, and estate vegetation in Karnataka",
  width: 864,
  height: 1152,
  caption: "Illustrative architectural imagery.",
} as const;

export const ABOUT_STORY_PARAGRAPHS: readonly string[] = [
  "ARP Enterprises brings together real estate, land development, construction and property management under one roof for customers across Karnataka.",
  "We work with property buyers, sellers, landowners and estate owners who need practical, grounded support — from identifying suitable land and properties to coordinating documentation, development planning and ongoing care.",
  "Rather than treating a transaction as an isolated step, our end-to-end approach focuses on understanding the property, its setting and the owner's longer-term requirements.",
  "Our work is anchored across Karnataka, spanning estates and agricultural regions alongside residential, hospitality, commercial and development corridors.",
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
    regionLabel: "Karnataka",
    statusNote: "Verified office address and direct contact details pending publication.",
  },
  {
    city: "Bengaluru",
    regionLabel: "Karnataka",
    statusNote: "Verified office address and direct contact details pending publication.",
  },
] as const;
