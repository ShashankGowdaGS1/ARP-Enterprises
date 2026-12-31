export type PropertyCategoryGroup =
  | "coffee-estate"
  | "tea-estate"
  | "agricultural-land"
  | "commercial-institutional"
  | "residential-hospitality";

export type PropertyPriceBasis =
  | "total"
  | "per-acre"
  | "per-gunta"
  | "per-sq-ft"
  | "on-request";

export type PropertyAreaUnit = "acre" | "gunta" | "sq-ft" | "sq-m";

export type PropertyAvailability =
  | "available"
  | "under-review"
  | "sold"
  | "withdrawn";

export interface PropertyVideo {
  url: string;
  posterUrl: string;
  title?: string;
  durationSec?: number;
  orientation?: "landscape" | "portrait" | "square";
  alt?: string;
}

export interface PropertyDistance {
  landmark: string;
  km: number;
  note?: string;
}

export interface PropertyLocationDetails {
  district?: string;
  nearbyTowns?: string[];
  distances?: PropertyDistance[];
  mapUrl?: string;
}

export interface PropertyMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ReviewRecord {
  status: "completed" | "in-progress" | "pending" | "not-performed";
  scope?: string;
  date?: string;
}

export interface PropertyRecord {
  id: string;
  slug: string;
  title: string;
  category: PropertyCategoryGroup;
  secondaryCategories?: PropertyCategoryGroup[];
  propertyType: string;
  attributes?: string[];
  locality: string;
  region: string;
  extent: {
    amount: number;
    unit: PropertyAreaUnit;
  };
  boundaryExtent?: {
    amount: number;
    unit: PropertyAreaUnit;
  };
  recordedExtent?: {
    amount: number;
    unit: PropertyAreaUnit;
  };
  originalAreaNotation?: string;
  originalPriceNotation?: string;
  condition?: PropertyCondition;
  featured?: boolean;
  featuredOrder?: number;
  price: {
    currency: "INR";
    basis: PropertyPriceBasis;
    amount?: number;
  };
  availability: PropertyAvailability;
  published: boolean;
  updatedAt: string;
  media: PropertyMedia[];
  /**
   * Optional illustrative category thumbnail shown strictly inside private
   * review cards while actual listing photographs are pending confirmation.
   * Never rendered as genuine listing photography inside detail galleries.
   */
  illustrativeThumbnail?: PropertyMedia;
  videos?: PropertyVideo[];
  highlights?: string[];
  locationDetails?: PropertyLocationDetails;
  description: string;
  siteDetails?: {
    terrain?: string;
    roadAccess?: string;
    water?: string;
    power?: string;
    boundaries?: string;
    buildings?: string;
    cropsOrInfrastructure?: string;
    landUseApproval?: string;
  };
  inspectionReview?: ReviewRecord;
  documentationReview?: ReviewRecord;
  publicContact?: string;
  permittedLocationLabel?: string;
}

export type DraftApprovalStatus =
  | "draft"
  | "pending-verification"
  | "on-hold"
  | "approved"
  | "rejected";

export type PropertyCondition =
  | "well-maintained"
  | "moderate"
  | "neglected"
  | "developed"
  | "operational"
  | "unspecified";

export interface DraftMediaCandidate {
  sourceArchive: string;
  filename: string;
  confidence: "high" | "medium" | "low" | "promotional-ai-flagged";
  note?: string;
}

export interface DraftPropertyRecord {
  id: string;
  slug: string;
  title: string;
  category: PropertyCategoryGroup;
  secondaryCategories: PropertyCategoryGroup[];
  propertyType: string;
  location: {
    locality?: string;
    talukOrArea?: string;
    district?: string;
    state: string;
    distances: Array<{ landmark: string; km: number; note?: string }>;
  };
  area: {
    boundaryAmount?: number;
    recordedAmount?: number;
    taxPaidAmount?: number;
    unit: PropertyAreaUnit;
    originalNotation: string;
    additionalNotes?: string;
  };
  price: {
    currency: "INR";
    basis: PropertyPriceBasis;
    amount?: number;
    alternateAmount?: number;
    originalNotation: string;
    isNegotiable?: boolean;
  };
  condition: PropertyCondition;
  description: string;
  highlights: string[];
  cropsAndInfrastructure: {
    crops?: string[];
    infrastructure?: string[];
    waterAndAccess?: string[];
    timberValuationNote?: string;
    revenueOrIncomeNote?: string;
    suitability?: string[];
  };
  mediaCandidates: DraftMediaCandidate[];
  videoCandidates: DraftMediaCandidate[];
  availability: PropertyAvailability;
  approvalStatus: DraftApprovalStatus;
  published: false;
  sourceInfo: {
    documentName: string;
    offerOrder: number;
    rawHeading: string;
  };
  lastReviewedDate: string;
  conflicts: string[];
  missingInfo: string[];
  unsupportedOrSensitiveClaims: string[];
}
