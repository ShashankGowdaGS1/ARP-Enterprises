import type { PropertyAreaUnit } from "./property";

export type EnquiryType =
  | "general"
  | "property"
  | "site-visit-request"
  | "sell-property"
  | "construction"
  | "management"
  | "staffing"
  | "service";

/**
 * Common public enquiry payload contract.
 * Do not collect Aadhaar, bank details, or private title documents in open forms.
 */
export interface EnquiryPayload {
  name: string;
  phone: string;
  enquiryType: EnquiryType;
  pageContext?: string;
  propertyId?: string;
  propertyTitle?: string;
  email?: string;
  location?: string;
  message?: string;
}

export interface SellPropertyEnquiryPayload extends EnquiryPayload {
  enquiryType: "sell-property";
  propertyType: string;
  location: string;
  extentAmount: number;
  extentUnit: PropertyAreaUnit;
  expectedPriceInr?: number;
}

export type EnquiryApiResponse =
  | { ok: true; message: string }
  | {
      ok: false;
      code: "VALIDATION_ERROR" | "NOT_CONFIGURED" | "DELIVERY_FAILED";
      message: string;
      fieldErrors?: Partial<Record<string, string>>;
    };
