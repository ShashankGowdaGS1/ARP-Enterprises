import { PROPERTY_TYPE_OPTIONS } from "@/data/properties";
import { SERVICE_GROUPS } from "@/data/services";
import type {
  EnquiryApiResponse,
  EnquiryPayload,
  EnquiryType,
  SellPropertyEnquiryPayload,
} from "@/types/enquiry";
import type { PropertyAreaUnit } from "@/types/property";

export interface EnquiryTypeOption {
  value: Exclude<EnquiryType, "staffing">;
  label: string;
}

export const ENQUIRY_TYPE_OPTIONS: readonly EnquiryTypeOption[] = [
  { value: "general", label: "General enquiry" },
  { value: "property", label: "Buy a property" },
  { value: "sell-property", label: "Sell a property" },
  { value: "site-visit-request", label: "Request a site visit" },
  { value: "service", label: "Property services" },
  { value: "construction", label: "Construction and development" },
  { value: "management", label: "Property management" },
] as const;

export interface SellPropertyFormValues {
  name: string;
  phone: string;
  email: string;
  propertyType: string;
  location: string;
  extentAmount: string;
  extentUnit: string;
  expectedPriceInr: string;
  message: string;
  website?: string;
}

export type SellPropertyFieldErrors = Partial<
  Record<keyof SellPropertyFormValues, string>
>;

export interface GeneralEnquiryFormValues {
  name: string;
  phone: string;
  email: string;
  enquiryType: Exclude<EnquiryType, "staffing">;
  propertyId: string;
  propertyTitle: string;
  serviceContext: string;
  location: string;
  message: string;
  website?: string;
}

export type GeneralEnquiryFieldErrors = Partial<
  Record<keyof GeneralEnquiryFormValues, string>
>;

export interface ContactQueryContext {
  enquiryType: Exclude<EnquiryType, "staffing">;
  propertyId: string;
  propertyTitle: string;
  serviceId: string;
  serviceLabel: string;
}

export const VALID_AREA_UNITS: readonly PropertyAreaUnit[] = [
  "acre",
  "gunta",
  "sq-ft",
  "sq-m",
] as const;

export function isValidAreaUnit(value: string): value is PropertyAreaUnit {
  return (VALID_AREA_UNITS as readonly string[]).includes(value);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAFE_ID_PATTERN = /^[a-zA-Z0-9._-]{1,64}$/;

function readString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function getServiceLabelById(id: string): string | undefined {
  return SERVICE_GROUPS.find((group) => group.id === id)?.title;
}

/**
 * Validates and normalizes incoming URL query parameters for /contact so
 * contextual links from Property Detail, Services, Construction, and Sell
 * Property prefill cleanly without trusting arbitrary query input.
 */
export function parseContactEnquiryParams(
  raw: Record<string, string | string[] | undefined>,
): ContactQueryContext {
  const rawIntent = readString(raw.intent).toLowerCase();
  const rawPropertyId = readString(raw.propertyId);
  const propertyId = SAFE_ID_PATTERN.test(rawPropertyId) ? rawPropertyId : "";
  const propertyTitle = propertyId
    ? sanitizeText(readString(raw.propertyTitle), 140)
    : "";

  const rawService = readString(raw.service).toLowerCase();
  const matchedService = SERVICE_GROUPS.find(
    (group) => group.id === rawService,
  );
  const serviceId = matchedService?.id ?? "";
  const serviceLabel = matchedService?.title ?? "";

  let enquiryType: Exclude<EnquiryType, "staffing"> = "general";
  if (rawIntent === "site-visit" || rawIntent === "site-visit-request") {
    enquiryType = "site-visit-request";
  } else if (
    rawIntent === "property" ||
    (rawIntent === "enquiry" && Boolean(propertyId))
  ) {
    enquiryType = "property";
  } else if (rawIntent === "sell-property") {
    enquiryType = "sell-property";
  } else if (rawIntent === "construction") {
    enquiryType = "construction";
  } else if (rawIntent === "management") {
    enquiryType = "management";
  } else if (rawIntent === "service" || rawIntent === "staffing") {
    enquiryType = "service";
  } else if (propertyId) {
    enquiryType = "property";
  } else if (serviceId === "property-management") {
    enquiryType = "management";
  } else if (serviceId) {
    enquiryType = "service";
  }

  return {
    enquiryType,
    propertyId,
    propertyTitle,
    serviceId,
    serviceLabel,
  };
}

export function validateSellPropertyForm(values: SellPropertyFormValues): {
  errors: SellPropertyFieldErrors;
  payload: SellPropertyEnquiryPayload | null;
} {
  const errors: SellPropertyFieldErrors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = "Enter your full name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Enter a phone number so our team can reach you.";
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone number (7 to 15 digits).";
  }

  const email = values.email.trim();
  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address or leave this field blank.";
  }

  const propertyType = values.propertyType.trim();
  const isKnownType = PROPERTY_TYPE_OPTIONS.some(
    (opt) => opt.value === propertyType,
  );
  if (!propertyType || !isKnownType) {
    errors.propertyType = "Select a property type.";
  }

  const location = values.location.trim();
  if (!location) {
    errors.location = "Enter the property location (town, village or area).";
  }

  const rawExtent = values.extentAmount.trim();
  const extentNumber = Number(rawExtent);
  if (!rawExtent || !Number.isFinite(extentNumber) || extentNumber <= 0) {
    errors.extentAmount = "Enter a valid extent greater than 0.";
  }

  const rawUnit = values.extentUnit.trim();
  if (!isValidAreaUnit(rawUnit)) {
    errors.extentUnit = "Select a measurement unit.";
  }

  const rawPrice = values.expectedPriceInr.trim();
  let expectedPriceInr: number | undefined;
  if (rawPrice) {
    const parsedPrice = Number(rawPrice);
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      errors.expectedPriceInr =
        "Enter a valid asking price in INR or leave this field blank.";
    } else {
      expectedPriceInr = parsedPrice;
    }
  }

  const message = values.message.trim();

  if (Object.keys(errors).length > 0 || !isValidAreaUnit(rawUnit)) {
    return { errors, payload: null };
  }

  const payload: SellPropertyEnquiryPayload = {
    enquiryType: "sell-property",
    pageContext: "/sell-property",
    name,
    phone,
    ...(email ? { email } : {}),
    propertyType,
    location,
    extentAmount: extentNumber,
    extentUnit: rawUnit,
    ...(expectedPriceInr !== undefined ? { expectedPriceInr } : {}),
    ...(message ? { message } : {}),
  };

  return { errors: {}, payload };
}

export function validateGeneralEnquiryForm(values: GeneralEnquiryFormValues): {
  errors: GeneralEnquiryFieldErrors;
  payload: EnquiryPayload | null;
} {
  const errors: GeneralEnquiryFieldErrors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = "Enter your full name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Enter a phone number so our team can reach you.";
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone number (7 to 15 digits).";
  }

  const email = values.email.trim();
  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address or leave this field blank.";
  }

  const isAllowedType = ENQUIRY_TYPE_OPTIONS.some(
    (opt) => opt.value === values.enquiryType,
  );
  if (!isAllowedType) {
    errors.enquiryType = "Select an enquiry type.";
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = "Share a brief message describing your requirement.";
  } else if (message.length < 8) {
    errors.message = "Please add a little more detail (at least 8 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, payload: null };
  }

  const propertyId = SAFE_ID_PATTERN.test(values.propertyId.trim())
    ? values.propertyId.trim()
    : "";
  const propertyTitle = propertyId
    ? sanitizeText(values.propertyTitle, 140)
    : "";
  const location = sanitizeText(values.location, 120);
  const serviceLabel = getServiceLabelById(values.serviceContext.trim());

  const payload: EnquiryPayload = {
    enquiryType: values.enquiryType,
    pageContext: serviceLabel
      ? `/contact?service=${values.serviceContext.trim()}`
      : "/contact",
    name,
    phone,
    ...(email ? { email } : {}),
    ...(propertyId ? { propertyId } : {}),
    ...(propertyTitle ? { propertyTitle } : {}),
    ...(location ? { location } : {}),
    message: serviceLabel ? `[${serviceLabel}] ${message}` : message,
  };

  return { errors: {}, payload };
}

/**
 * Centralized client-side enquiry submission service shared by /contact and
 * /sell-property. Never stores PII in browser storage and never simulates success.
 */
export async function submitEnquiry(
  payload: (EnquiryPayload | SellPropertyEnquiryPayload) & { website?: string },
): Promise<EnquiryApiResponse> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    headers["Idempotency-Key"] = crypto.randomUUID();
  }

  try {
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as EnquiryApiResponse;
    if (!response.ok || !data.ok) {
      return !data.ok
        ? data
        : {
            ok: false,
            code: "DELIVERY_FAILED",
            message:
              "Your enquiry could not be submitted. Your entered details have been kept.",
          };
    }

    return data;
  } catch {
    return {
      ok: false,
      code: "DELIVERY_FAILED",
      message:
        "Unable to reach the submission service. Your entered details have been kept so you can try again.",
    };
  }
}
