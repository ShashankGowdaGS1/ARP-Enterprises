export type PropertyCategoryGroup =
  | "estates-agricultural"
  | "residential-hospitality"
  | "commercial-institutional"
  | "development-investment";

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
  propertyType: string;
  attributes?: string[];
  locality: string;
  region: string;
  extent: {
    amount: number;
    unit: PropertyAreaUnit;
  };
  price: {
    currency: "INR";
    basis: PropertyPriceBasis;
    amount?: number;
  };
  availability: PropertyAvailability;
  published: boolean;
  updatedAt: string;
  media: PropertyMedia[];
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
