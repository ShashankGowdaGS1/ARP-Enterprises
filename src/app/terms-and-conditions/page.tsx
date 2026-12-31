import type { Metadata } from "next";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/legal/LegalDocumentLayout";
import { LEGAL_PAGES_APPROVED } from "@/data/legal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: LEGAL_PAGES_APPROVED
    ? "Terms & Conditions"
    : "Terms & Conditions (Draft)",
  description:
    "Draft terms and conditions and property information disclaimer for the ARP Enterprises website.",
  path: "/terms-and-conditions",
  allowIndex: LEGAL_PAGES_APPROVED,
  follow: LEGAL_PAGES_APPROVED,
});

const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    id: "purpose-and-use",
    heading: "1. Website Purpose & Acceptable Use",
    paragraphs: [
      "This website provides general information about ARP Enterprises (ARP Properties), its property services, land development and construction support, and approved property opportunities across Karnataka. Users agree not to misuse forms, scrape private endpoints, impersonate others, or disrupt website availability.",
    ],
  },
  {
    id: "business-role",
    heading: "2. Role of ARP Enterprises",
    paragraphs: [
      "Pending final legal verification, ARP Enterprises' exact legal capacity (facilitator, intermediary, registered real estate agent, property manager, or developer) for each engagement is governed by written agreements executed separately between the relevant parties.",
      "Any applicable registration details under the Real Estate (Regulation and Development) Act, 2016 (RERA) / Karnataka RERA (K-RERA) must be confirmed with legal counsel before publishing residential/commercial project schemes or managed farmland layouts.",
    ],
  },
  {
    id: "property-disclaimer",
    heading: "3. Property Information Disclaimer",
    paragraphs: [
      "Published property details are provided for general informational purposes and do not replace formal due diligence, independent legal opinion, or certified physical surveys:",
    ],
    bullets: [
      "Availability & Pricing: Listings, availability status, and asking prices (including per-acre vs. total pricing bases) remain subject to confirmation and change without notice.",
      "Boundary vs. Recorded Area: Physical boundary area and recorded revenue extent are displayed separately when known and must never be assumed identical without certified survey verification.",
      "Document Verification & Condition: Descriptions reflect available records and observable conditions; buyers should perform independent title, Encumbrance Certificate (EC), RTC, and physical inspections through qualified professionals.",
      "Illustrative Imagery: Editorial, category, or architectural concept imagery is explicitly labeled as illustrative and does not represent actual active listings, completed ARP projects, or staff.",
      "Development Proposals: Mention of suitability (such as resort, homestay, or commercial use) is indicative only and does not represent approved zoning, conversion, or statutory permissions.",
    ],
  },
  {
    id: "site-visits-and-enquiries",
    heading: "4. Site Visit Requests & Enquiries",
    paragraphs: [
      "Submitting an enquiry form or preparing a WhatsApp site visit request does not constitute a confirmed appointment, binding offer, brokerage mandate, or property reservation. Site visits and discussions are subject to explicit confirmation by ARP Enterprises.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "5. Intellectual Property",
    paragraphs: [
      "Original website copy, layout design, ARP Properties brand artwork, and authorized photographs remain the property of ARP Enterprises or their respective licensors and may not be reproduced commercially without written permission.",
    ],
  },
  {
    id: "third-party-links",
    heading: "6. Third-Party Links & External Services",
    paragraphs: [
      "This website may link to official government portals (such as Bhoomi, Kaveri 2.0, or Karnataka Tourism), mapping services, or WhatsApp. ARP Enterprises does not control or assume responsibility for external website availability or content.",
    ],
  },
  {
    id: "consumer-rights-and-disputes",
    heading: "7. Applicable Law & Consumer Rights",
    paragraphs: [
      "Nothing in these terms seeks to exclude, restrict, or waive mandatory statutory rights available to consumers or property buyers under applicable Indian law, including the Consumer Protection Act, 2019 and RERA where applicable. Governing law, jurisdiction (Karnataka courts), and dispute-resolution wording must be finalized by legal counsel prior to publication.",
    ],
  },
  {
    id: "updates",
    heading: "8. Updates & Contact",
    paragraphs: [
      "These draft terms may be revised before and after launch. Approved contact details, registered office address, and effective date will be added upon client and legal sign-off.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      breadcrumbLabel="Terms & Conditions"
      title="Terms & Conditions"
      statusLabel="Draft status — pending legal review & effective date approval"
      draftNotice="DRAFT DOCUMENT: Prepared for client and qualified legal review. Contains placeholders for ARP's confirmed legal entity capacity, K-RERA applicability, and dispute-resolution wording. Not linked publicly until approved."
      illustration={{
        src: "/images/illustrations/terms-conditions.svg",
        width: 500,
        height: 500,
      }}
      sections={TERMS_SECTIONS}
    />
  );
}
