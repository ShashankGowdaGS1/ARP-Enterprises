/**
 * Centralized communication utility for WhatsApp click-to-chat, direct calling,
 * and contextual enquiry messages.
 *
 * PRIVACY & SAFETY:
 * - Never sends messages automatically; always builds an explicit URL for the
 *   customer to review and send.
 * - Never persists customer input to storage or analytics.
 * - Returns `null` when an approved phone/WhatsApp number is not configured.
 */

export type CommunicationContext =
  | "general"
  | "property"
  | "site-visit"
  | "sell-property"
  | "services"
  | "construction"
  | "properties-listing";

export interface PropertyWhatsAppMessageInput {
  title: string;
  id: string;
  location?: string;
  canonicalUrl?: string;
  intent?: "enquiry" | "site-visit";
}

export interface SiteVisitFormValues {
  name: string;
  phone: string;
  preferredDate: string;
  requirements: string;
}

export type SiteVisitFieldErrors = Partial<
  Record<keyof SiteVisitFormValues, string>
>;

/**
 * Normalizes a phone string into E.164 digits (without leading `+`).
 * - Strips spaces, dashes, parentheses, and leading `+` / `00`.
 * - Prefixes `91` for 10-digit Indian mobile numbers.
 * - Rejects invalid lengths (<10 or >15 digits).
 */
export function normalizeInternationalPhone(
  raw: string | undefined | null,
): string | null {
  if (!raw) return null;
  let digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("00") && digits.length > 10) {
    digits = digits.slice(2);
  }
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  if (digits.length < 11 || digits.length > 15) {
    return null;
  }
  return digits;
}

/**
 * Builds a `tel:` URI strictly for an approved, valid phone number.
 */
export function buildCallHref(rawPhone: string | undefined | null): string | null {
  const digits = normalizeInternationalPhone(rawPhone);
  if (!digits) return null;
  return `tel:+${digits}`;
}

/**
 * Builds an official WhatsApp click-to-chat URL (`https://wa.me/<digits>?text=...`).
 * Returns `null` if no valid approved WhatsApp number is supplied.
 */
export function buildWhatsAppUrl(
  rawWhatsAppNumber: string | undefined | null,
  message: string,
): string | null {
  const digits = normalizeInternationalPhone(rawWhatsAppNumber);
  if (!digits) return null;
  const trimmed = message.trim();
  if (!trimmed) return `https://wa.me/${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(trimmed)}`;
}

export function buildPropertyWhatsAppMessage({
  title,
  id,
  location,
  canonicalUrl,
  intent = "enquiry",
}: PropertyWhatsAppMessageInput): string {
  const lines = [
    "Hello ARP Properties,",
    intent === "site-visit"
      ? "I would like to request a site visit for the following property:"
      : "I would like to enquire about the following property:",
    "",
    `Property: ${title}`,
    `Reference ID: ${id}`,
  ];
  if (location?.trim()) {
    lines.push(`Location: ${location.trim()}`);
  }
  if (canonicalUrl?.trim()) {
    lines.push(`Link: ${canonicalUrl.trim()}`);
  }
  if (intent === "site-visit") {
    lines.push(
      "",
      "Please share available slots. I understand site visits are subject to confirmation.",
    );
  } else {
    lines.push(
      "",
      "Please share more details or let me know how to arrange a site visit.",
    );
  }
  return lines.join("\n");
}

export function buildSiteVisitWhatsAppMessage(
  property: {
    title: string;
    id: string;
    location?: string;
    canonicalUrl?: string;
  },
  visitor: SiteVisitFormValues,
): string {
  const lines = [
    "Hello ARP Properties,",
    "I would like to request a site visit for the following property:",
    "",
    `Property: ${property.title}`,
    `Reference ID: ${property.id}`,
  ];
  if (property.location?.trim()) {
    lines.push(`Location: ${property.location.trim()}`);
  }
  if (property.canonicalUrl?.trim()) {
    lines.push(`Link: ${property.canonicalUrl.trim()}`);
  }
  lines.push(
    "",
    `Name: ${visitor.name.trim()}`,
    `Phone: ${visitor.phone.trim()}`,
  );
  if (visitor.preferredDate.trim()) {
    lines.push(`Preferred Date: ${visitor.preferredDate.trim()}`);
  }
  if (visitor.requirements.trim()) {
    lines.push(`Notes: ${visitor.requirements.trim().slice(0, 400)}`);
  }
  lines.push(
    "",
    "(Site visit request — subject to confirmation by ARP Enterprises.)",
  );
  return lines.join("\n");
}

export function buildContextWhatsAppMessage(
  context: CommunicationContext,
  details?: string,
): string {
  const opening: Record<CommunicationContext, string> = {
    general:
      "Hello ARP Properties, I would like to connect regarding your property services.",
    property:
      "Hello ARP Properties, I would like more details about a property listing.",
    "site-visit":
      "Hello ARP Properties, I would like to request a site visit (subject to confirmation).",
    "sell-property":
      "Hello ARP Properties, I would like to discuss selling my property.",
    services:
      "Hello ARP Properties, I would like to enquire about property services.",
    construction:
      "Hello ARP Properties, I would like to discuss a construction or land development project.",
    "properties-listing":
      "Hello ARP Properties, I am looking for property opportunities in Karnataka.",
  };

  const base = opening[context];
  return details?.trim() ? `${base}\n\n${details.trim().slice(0, 500)}` : base;
}

/**
 * Returns today's local date formatted as YYYY-MM-DD (used for date input min).
 */
export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateSiteVisitInput(
  values: SiteVisitFormValues,
  todayIso: string = getTodayIsoDate(),
): { valid: boolean; errors: SiteVisitFieldErrors } {
  const errors: SiteVisitFieldErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid 10–15 digit phone number.";
  }

  if (values.preferredDate.trim()) {
    const dateVal = values.preferredDate.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateVal)) {
      errors.preferredDate = "Please select a valid date.";
    } else if (dateVal < todayIso) {
      errors.preferredDate = "Preferred visit date cannot be in the past.";
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
