import type { Metadata } from "next";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/legal/LegalDocumentLayout";
import { LEGAL_PAGES_APPROVED } from "@/data/legal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: LEGAL_PAGES_APPROVED ? "Privacy Policy" : "Privacy Policy (Draft)",
  description:
    "Draft privacy policy describing how the ARP Enterprises website handles enquiries, external communications, browser storage, and PWA caching.",
  path: "/privacy-policy",
  allowIndex: LEGAL_PAGES_APPROVED,
  follow: LEGAL_PAGES_APPROVED,
});

const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    id: "operator",
    heading: "1. Website Operator",
    paragraphs: [
      "This website is operated by ARP Enterprises (brand wordmark: ARP Properties) across Karnataka, India. Formal registered legal entity details, postal address, and approved privacy contact information will be inserted here following final client and legal review.",
    ],
  },
  {
    id: "information-collected",
    heading: "2. Information Collected Through This Website",
    paragraphs: [
      "At the time of this draft, the website does not use user accounts, payments, analytics trackers, or persistent databases. Personal information is processed only if you voluntarily submit an enquiry form once online submission is enabled:",
    ],
    bullets: [
      "Full name and phone number (required to respond to an enquiry).",
      "Email address (optional).",
      "Enquiry context such as enquiry type, property reference ID, service area, location, extent, or message content.",
      "Do NOT submit Aadhaar numbers, bank details, PAN cards, or private ownership documents via general website forms.",
    ],
  },
  {
    id: "how-collected-and-purposes",
    heading: "3. Purposes and Basis of Processing",
    paragraphs: [
      "Submitted enquiry details are validated server-side and forwarded solely to respond to your specific request (property enquiry, site visit request, selling discussion, service, or construction enquiry). Online submission uses an anti-spam honeypot and transient in-memory IP hashing for rate limiting.",
      "Processing relies on your voluntary submission / consent for the requested communication. Optional marketing communications are not enabled or preselected on this website.",
    ],
  },
  {
    id: "external-channels",
    heading: "4. WhatsApp, Telephone & Email Communications",
    paragraphs: [
      "When you click a WhatsApp link, telephone link, or email link (once approved contact details are published), you leave this website and interact directly with external providers such as WhatsApp (Meta Platforms), your telecom carrier, or your email service. Information you choose to send inside those external services is governed by their respective privacy policies.",
      "Site visit request modals prepare a message strictly in memory and clear all inputs when closed or dismissed; they do not store personal data in your browser or automatically transmit messages.",
    ],
  },
  {
    id: "hosting-and-third-parties",
    heading: "5. Hosting and Third-Party Services",
    paragraphs: [
      "The website is built for hosting on Vercel over HTTPS. Standard web server infrastructure logs (such as request timestamps and IP addresses) may be processed by the hosting provider for security and reliability.",
      "When server-side enquiry delivery is configured, submitted enquiry details are transmitted directly to the configured transactional email provider (e.g., Resend) or approved HTTPS endpoint without creating a permanent website database.",
    ],
  },
  {
    id: "cookies-and-storage",
    heading: "6. Cookies, Analytics & Browser Storage",
    paragraphs: [
      "This website currently sets zero advertising or analytics cookies and does not use localStorage or sessionStorage for personal data. Because no non-essential tracking cookies are deployed, a cookie consent banner is not required under the current implementation.",
    ],
  },
  {
    id: "pwa-caching",
    heading: "7. Progressive Web App (PWA) Caching",
    paragraphs: [
      "The website registers a lightweight service worker in production builds solely to cache static application assets (styles, scripts, fonts, approved brand/editorial images, and the offline fallback page).",
      "The service worker strictly bypasses and never caches enquiry submissions (POST requests), API endpoints, authenticated responses, HTML navigations, property availability pages, or personal customer information.",
    ],
  },
  {
    id: "retention-and-deletion",
    heading: "8. Data Retention & Deletion",
    paragraphs: [
      "Formal retention periods and deletion workflows for emails received in ARP Enterprises' inbox must be confirmed and inserted by legal counsel prior to publishing this policy.",
    ],
  },
  {
    id: "dpdp-rights",
    heading: "9. Rights Under Indian Data Protection Law",
    paragraphs: [
      "Subject to applicable commencement dates under the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 (G.S.R. 846(E), notified November 13, 2025 — with full Data Fiduciary obligations commencing May 13, 2027), individuals may have rights to access, correct, update, or request erasure of personal data, withdraw consent, and seek grievance redressal.",
    ],
  },
  {
    id: "grievance-and-updates",
    heading: "10. Grievance Contact & Policy Updates",
    paragraphs: [
      "Designation of a privacy / grievance contact person, verified contact email, and response timeline must be completed and approved before publishing this policy. Material updates will be reflected by revising the effective date on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      breadcrumbLabel="Privacy Policy"
      title="Privacy Policy"
      statusLabel="Draft status — pending legal review & effective date approval"
      draftNotice="DRAFT DOCUMENT: Not yet approved for public production compliance. Missing operator address, retention schedule, and grievance contact details must be reviewed and completed by qualified legal counsel before linking publicly."
      illustration={{
        src: "/images/illustrations/privacy-policy.svg",
        width: 500,
        height: 500,
      }}
      sections={PRIVACY_SECTIONS}
    />
  );
}
