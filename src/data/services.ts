import type { EnquiryType } from "@/types/enquiry";

export interface ServiceMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface ServiceGroup {
  id: string;
  anchor: string;
  shortLabel: string;
  title: string;
  summary: string;
  capabilities: readonly string[];
  note?: string;
  detailsSummary: string;
  detailsContent: string;
  enquiryIntent: EnquiryType;
  enquiryLabel: string;
  layout: "image-left" | "ledger" | "image-right" | "directory";
  media?: ServiceMedia;
}

export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    id: "property-inspection",
    anchor: "inspection",
    shortLabel: "Property Inspection",
    title: "Property Inspection",
    summary:
      "On-ground physical assessments covering access, terrain, water, boundaries and existing site assets before or after purchase.",
    capabilities: [
      "Site inspection",
      "Road access and terrain assessment",
      "Water availability and boundaries",
      "Existing plantation, infrastructure and development potential assessment",
    ],
    detailsSummary: "What an inspection review covers",
    detailsContent:
      "Findings reflect observable site conditions noted during the visit. Specific technical surveys, soil testing or statutory boundary demarcations are coordinated separately where required.",
    enquiryIntent: "service",
    enquiryLabel: "Enquire About Property Inspection",
    layout: "image-left",
    media: {
      src: "/images/services/property-inspection.webp",
      alt: "Granite stone boundary wall, drainage culvert, and graded laterite access road winding through a shade-grown coffee estate in Karnataka",
      width: 1152,
      height: 864,
      caption: "Illustrative landscape imagery — not a client property.",
    },
  },
  {
    id: "documentation-transaction",
    anchor: "documentation",
    shortLabel: "Documentation & Transaction",
    title: "Documentation & Transaction Assistance",
    summary:
      "Structured coordination for property records, agreements, registration workflows and orderly handover between parties.",
    capabilities: [
      "Ownership, title, EC and revenue record coordination",
      "Legal opinion and approval documentation coordination",
      "Sale agreement, sale deed and registration assistance",
      "Transaction and handover support",
    ],
    note: "Assistance is coordination-focused and does not constitute independent legal certification or guaranteed legal clearance.",
    detailsSummary: "Scope of coordination",
    detailsContent:
      "ARP Enterprises helps organize documentation steps and coordinate with buyers, sellers and authorized professionals. Independent legal verification should always be carried out through a qualified legal advocate.",
    enquiryIntent: "service",
    enquiryLabel: "Enquire About Documentation Assistance",
    layout: "ledger",
  },
  {
    id: "property-management",
    anchor: "management",
    shortLabel: "Property Management",
    title: "Property Management & Maintenance",
    summary:
      "Consistent supervision and ongoing upkeep tailored for estates, residential holdings and land owners across Karnataka.",
    capabilities: [
      "Ongoing property care",
      "Estate maintenance",
      "Property supervision",
      "Maintenance contract enquiries",
    ],
    note: "Contract terms, schedules and service scope are subject to actual site assessment and mutual approval.",
    detailsSummary: "How maintenance scope is structured",
    detailsContent:
      "Ongoing care plans are scoped around property size, terrain, seasonal requirements and owner involvement rather than fixed one-size-fits-all packages.",
    enquiryIntent: "management",
    enquiryLabel: "Enquire About Property Management",
    layout: "image-right",
    media: {
      src: "/images/services/property-management.webp",
      alt: "Maintained Karnataka estate courtyard with granite pathway, trimmed tropical hedges, green lawn terraces, mature rain trees, and stone-and-timber bungalow verandah",
      width: 1152,
      height: 864,
      caption: "Illustrative landscape imagery — not a client property.",
    },
  },
  {
    id: "staffing-support",
    anchor: "staffing",
    shortLabel: "Staffing Support",
    title: "Staffing Support",
    summary:
      "Practical staffing assistance to support day-to-day estate operations, site oversight and property security.",
    capabilities: [
      "Estate workers",
      "Supervisors",
      "Property managers",
      "Security staffing",
    ],
    detailsSummary: "Staffing enquiry notes",
    detailsContent:
      "Role availability, deployment schedules and engagement terms depend on property location, operational needs and actual scope approval.",
    enquiryIntent: "staffing",
    enquiryLabel: "Enquire About Staffing Support",
    layout: "directory",
  },
] as const;

export function buildServiceEnquiryHref(group: ServiceGroup): string {
  const params = new URLSearchParams();
  params.set("intent", group.enquiryIntent);
  params.set("service", group.id);
  return `/contact?${params.toString()}`;
}
