import type { PropertyCategoryGroup, PropertyRecord } from "@/types/property";

export interface PropertyCategoryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PropertyCategoryInfo {
  slug: PropertyCategoryGroup;
  label: string;
  href: `/properties/category/${PropertyCategoryGroup}`;
  image: PropertyCategoryImage;
  featured?: boolean;
}

export interface PropertyTypeOption {
  value: string;
  label: string;
  category: PropertyCategoryGroup;
}

export interface LocationOption {
  value: string;
  label: string;
}

export const PROPERTY_CATEGORIES: readonly PropertyCategoryInfo[] = [
  {
    slug: "coffee-estate",
    label: "Coffee Estate",
    href: "/properties/category/coffee-estate",
    featured: true,
    image: {
      src: "/images/properties/estates-agricultural.webp",
      alt: "Terraced green coffee estate beneath mature shade trees with morning mist over distant hills",
      width: 627,
      height: 627,
    },
  },
  {
    slug: "tea-estate",
    label: "Tea Estate",
    href: "/properties/category/tea-estate",
    image: {
      src: "/images/properties/arp-prop-015/cover.webp",
      alt: "Estate road winding past sloped green tea bushes and tall shade trees in Chikkamagaluru",
      width: 1024,
      height: 768,
    },
  },
  {
    slug: "agricultural-land",
    label: "Agricultural Land",
    href: "/properties/category/agricultural-land",
    image: {
      src: "/images/properties/development-land.webp",
      alt: "Expansive green agricultural land with a winding track, shade trees, and rolling hills in Karnataka",
      width: 627,
      height: 627,
    },
  },
  {
    slug: "commercial-institutional",
    label: "Commercial Properties",
    href: "/properties/category/commercial-institutional",
    image: {
      src: "/images/properties/commercial-properties.webp",
      alt: "Contemporary stone-clad commercial building with wide glass windows and landscaped plaza",
      width: 627,
      height: 627,
    },
  },
  {
    slug: "residential-hospitality",
    label: "Home & Resort",
    href: "/properties/category/residential-hospitality",
    image: {
      src: "/images/properties/residential-hospitality.webp",
      alt: "Contemporary hillside home and resort villa with tiled roof, natural stone walls, and lush garden",
      width: 627,
      height: 627,
    },
  },
] as const;

export const PROPERTY_TYPE_OPTIONS: readonly PropertyTypeOption[] = [
  { value: "coffee-estates", label: "Coffee Estates", category: "coffee-estate" },
  { value: "tea-estates", label: "Tea Estates", category: "tea-estate" },
  { value: "agricultural-land", label: "Agricultural Land", category: "agricultural-land" },
  { value: "plantation-land", label: "Plantation Land", category: "agricultural-land" },
  { value: "development-land", label: "Development Land", category: "agricultural-land" },
  { value: "investment-properties", label: "Investment Properties", category: "agricultural-land" },
  { value: "commercial", label: "Commercial Properties", category: "commercial-institutional" },
  { value: "rental-income", label: "Rental Income Properties", category: "commercial-institutional" },
  { value: "it-parks", label: "IT Parks", category: "commercial-institutional" },
  { value: "institutional", label: "Institutional Properties", category: "commercial-institutional" },
  { value: "luxury-villas", label: "Luxury Villas", category: "residential-hospitality" },
  { value: "villa-projects", label: "Villa Projects", category: "residential-hospitality" },
  { value: "homestays", label: "Homestays", category: "residential-hospitality" },
  { value: "resorts", label: "Resorts", category: "residential-hospitality" },
] as const;

export const APPROVED_LOCATIONS: readonly LocationOption[] = [
  { value: "chikkamagaluru", label: "Chikkamagaluru" },
  { value: "mudigere", label: "Mudigere" },
  { value: "balehonnur", label: "Balehonnur" },
  { value: "sakleshpur", label: "Sakleshpur" },
  { value: "hassan", label: "Hassan" },
  { value: "bengaluru", label: "Bengaluru" },
] as const;

/**
 * Public property catalog integrated from the approved Phase 2 review experience.
 *
 * SAFEGUARDS:
 * - Commercial IT park mandate-hold offer is STRICTLY EXCLUDED.
 * - Unresolved prices (ARP-PROP-003, 005, 008, 013) show "Pending confirmation".
 * - Boundary vs recorded area figures remain explicitly separated.
 * - AI-generated covers (001–008) carry conspicuous non-photograph disclosures.
 * - ARP-PROP-015 real candidate media carries a pending-confirmation notice.
 */
export const PROPERTY_INVENTORY: readonly PropertyRecord[] = [
  {
    "id": "ARP-PROP-001",
    "slug": "130-acre-robusta-coffee-plantation-chikkamagaluru",
    "title": "130-Acre Robusta Coffee Plantation",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land"
    ],
    "propertyType": "coffee-estates",
    "locality": "Chikkamagaluru District",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 130,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 130,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 90,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Boundary: 130 Acres | Recorded Land: 90 Acres",
    "originalPriceNotation": "₹44 Lakhs per acre",
    "condition": "well-maintained",
    "price": {
      "currency": "INR",
      "basis": "per-acre",
      "amount": 4400000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-001.webp",
        "alt": "AI-generated illustration of a rolling Robusta coffee plantation with pepper vines and arecanut palms — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "130 acres boundary area (90 acres recorded)",
      "Robusta coffee, black pepper, and 12,000 arecanut plants",
      "Good tar road approach, 10 km from National Highway",
      "29 km from Chikkamagaluru Town"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": [
        {
          "landmark": "Chikkamagaluru Town",
          "km": 29
        },
        {
          "landmark": "National Highway",
          "km": 10
        }
      ]
    },
    "description": "Well-maintained Robusta coffee plantation in Chikkamagaluru District with black pepper and young arecanut intercropping and tar road approach.",
    "siteDetails": {
      "cropsOrInfrastructure": "Robusta coffee: 1,600 bags of cherry (annual figure stated in source); Black pepper: 2 tons; Arecanut: 12,000 plants (stated as 10 years old – new crop)",
      "water": "Good tar road approach"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-002",
    "slug": "115-acre-robusta-coffee-estate-balehonnur",
    "title": "115-Acre Robusta Coffee Estate near Balehonnur",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land"
    ],
    "propertyType": "coffee-estates",
    "locality": "Near Balehonnur",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 115,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 115,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 103,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Land Area: 115 Acres (103 Acres Recorded)",
    "originalPriceNotation": "₹45 Lakh per acre",
    "condition": "well-maintained",
    "price": {
      "currency": "INR",
      "basis": "per-acre",
      "amount": 4500000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-002.webp",
        "alt": "AI-generated illustration of a working Robusta coffee estate with planter house, drying yard, and tar approach road — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "115 acres boundary area (103 acres recorded)",
      "Owner's residential house, labour quarters, and drying yard",
      "Direct tar-road approach and natural viewpoints",
      "15 km from Balehonnur; 245 km from Bengaluru"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": [
        {
          "landmark": "Balehonnur Town",
          "km": 15
        },
        {
          "landmark": "Bengaluru",
          "km": 245
        }
      ]
    },
    "description": "Established Robusta coffee plantation near Balehonnur with owner's residence, labour quarters, drying yard, water sources, natural viewpoint, and direct tar road access.",
    "siteDetails": {
      "cropsOrInfrastructure": "Robusta coffee (approx. 2,000 bags stated); Black pepper plantation; Arecanut plantation; Owner's residential house; Labour quarters; Fully established coffee drying yard",
      "water": "Direct tar-road approach; Water sources stated as excellent (exact count/type missing)"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-003",
    "slug": "multi-division-estate-portfolio-abc-karnataka",
    "title": "Multi-Division Estate Portfolio (Divisions A, B & C)",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land",
      "residential-hospitality"
    ],
    "propertyType": "coffee-estates",
    "locality": "Karnataka",
    "region": "Karnataka",
    "extent": {
      "amount": 750,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 750,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 640,
      "unit": "acre"
    },
    "originalAreaNotation": "A: ~250 boundary / ~200 recorded; B: ~260 / ~220; C: ~280 / ~220. Summary line: TOTAL BOUNDARY 750 ACKRS RECORDED 640 ACKRS",
    "originalPriceNotation": "PENDING CONFIRMATION — Source states: SELLING PRICE 34 LACK PAR ACKR",
    "condition": "moderate",
    "price": {
      "currency": "INR",
      "basis": "on-request"
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-003.webp",
        "alt": "AI-generated illustration of a multi-division Western Ghats estate portfolio — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "Three divisions totaling 640 recorded acres (750 vs 790 boundary conflict)",
      "Bungalows, homestays, coffee dryers, vehicles, and underground water lines",
      "Suitable for resorts, villas, or hospitality development (subject to approvals)"
    ],
    "locationDetails": {
      "distances": []
    },
    "description": "Three-division estate portfolio (A, B, and C) with bungalows, homestays, coffee dryers, underground main water lines, vehicles, and operational facilities suitable for agricultural and hospitality use.",
    "siteDetails": {
      "cropsOrInfrastructure": "Bungalows; Vehicles; Coffee dryers; Underground main water lines; Homestays; Other operational facilities (unspecified)"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "HOLD — Critical conflicts must be resolved before active listing confirmation."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-004",
    "slug": "8-acre-coffee-estate-sakleshpur",
    "title": "8-Acre Coffee Estate near Sakleshpur",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land",
      "residential-hospitality"
    ],
    "propertyType": "coffee-estates",
    "locality": "Near Sakleshpur",
    "region": "Karnataka",
    "extent": {
      "amount": 8,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 8,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 4.2,
      "unit": "acre"
    },
    "originalAreaNotation": "8 Acres Boundary Area | 4.20 Acres Recorded",
    "originalPriceNotation": "SELLING PRICE: ₹2,95,00,000/-",
    "condition": "unspecified",
    "price": {
      "currency": "INR",
      "basis": "total",
      "amount": 29500000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-004.webp",
        "alt": "AI-generated illustration of a sloped coffee and arecanut estate with farm pond — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "8 acres boundary (4.20 acres recorded)",
      "Robusta coffee and arecanut plantation",
      "Direct road approach and natural viewpoints",
      "190 km from Bengaluru"
    ],
    "locationDetails": {
      "distances": [
        {
          "landmark": "Sakleshpur (ambiguous label: '13 KM – Location Access')",
          "km": 13
        },
        {
          "landmark": "Bengaluru",
          "km": 190
        }
      ]
    },
    "description": "8-acre boundary (4.20 acres recorded) Robusta coffee and arecanut estate near Sakleshpur with direct road approach, water source, and scenic viewpoints.",
    "siteDetails": {
      "cropsOrInfrastructure": "Robusta coffee plantation; Arecanut plantation",
      "water": "Direct road approach; Water source stated as excellent"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-005",
    "slug": "18-acre-coffee-estate-running-homestay-balehonnur",
    "title": "18-Acre Coffee Estate with Running Homestay near Balehonnur",
    "category": "residential-hospitality",
    "secondaryCategories": [
      "coffee-estate",
      "agricultural-land"
    ],
    "propertyType": "homestays",
    "locality": "Near Balehonnur",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 18,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 18,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 10,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Area: 18 Acres | Recorded Land: 10 Acres | 1 Acre DC Conversion Completed",
    "originalPriceNotation": "PENDING CONFIRMATION — Source states: Top: ₹6.69 Crores | Bottom: ₹6.50 Crores (Negotiable for Serious Buyers)",
    "condition": "operational",
    "price": {
      "currency": "INR",
      "basis": "on-request"
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-005.webp",
        "alt": "AI-generated illustration of a modest Malnad tiled-roof homestay surrounded by coffee bushes, arecanut palms, and banana plants near Balehonnur — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "18 acres total (10 acres recorded, 1 acre DC conversion stated)",
      "Operational homestay (stated capacity up to 100 guests)",
      "Direct road access, year-round water, and valley viewpoints",
      "Coffee, arecanut, banana, and fruit trees"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": []
    },
    "description": "Well-maintained 18-acre coffee estate (10 acres recorded, 1 acre DC converted) near Balehonnur operating a homestay with stated capacity up to 100 guests.",
    "siteDetails": {
      "cropsOrInfrastructure": "Coffee plantation; Arecanut plantation; Banana cultivation; Fruit-bearing trees; Operational homestay (100-guest capacity stated)",
      "water": "Direct road access; Abundant year-round water stated"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-006",
    "slug": "1-acre-neglected-coffee-estate-sakleshpur",
    "title": "1-Acre Neglected Coffee Estate near Sakleshpur",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land",
      "residential-hospitality"
    ],
    "propertyType": "coffee-estates",
    "locality": "Near Sakleshpur",
    "region": "Karnataka",
    "extent": {
      "amount": 1,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 1,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 32,
      "unit": "gunta"
    },
    "originalAreaNotation": "1 Acre Boundary Area | 32 Guntas Recorded Land",
    "originalPriceNotation": "SELLING PRICE: ₹49 LAKHS",
    "condition": "neglected",
    "price": {
      "currency": "INR",
      "basis": "total",
      "amount": 4900000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-006.webp",
        "alt": "AI-generated illustration of a small neglected coffee plot beside a rural tar road and rocky stream near Sakleshpur — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "1 acre boundary (32 guntas recorded)",
      "Direct tar road approach",
      "Attached natural stream and nature viewpoint",
      "13 km from Sakleshpur"
    ],
    "locationDetails": {
      "distances": [
        {
          "landmark": "Sakleshpur",
          "km": 13
        },
        {
          "landmark": "Bengaluru",
          "km": 190,
          "note": "Marked '(as provided)' in source"
        }
      ]
    },
    "description": "Small 1-acre boundary (32 guntas recorded) neglected coffee estate near Sakleshpur with direct tar road access, attached natural stream, and scenic surroundings.",
    "siteDetails": {
      "cropsOrInfrastructure": "Neglected coffee plantation",
      "water": "Direct tar road approach; Attached natural stream"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-007",
    "slug": "100-acre-firm-registration-estate-chikkamagaluru",
    "title": "100-Acre Firm-Registration Estate in Chikkamagaluru",
    "category": "agricultural-land",
    "secondaryCategories": [],
    "propertyType": "plantation-land",
    "locality": "Chikkamagaluru District",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 100,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 100,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 86,
      "unit": "acre"
    },
    "originalAreaNotation": "100 acares boundary. 86 acars recorded.",
    "originalPriceNotation": "Price 69 CRORES",
    "condition": "well-maintained",
    "price": {
      "currency": "INR",
      "basis": "total",
      "amount": 690000000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-007.webp",
        "alt": "AI-generated illustration of a plantation estate with rocky river frontage and rural tar road approach in Chikkamagaluru — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "100 acres boundary (86 acres recorded)",
      "Firm-registration ownership structure stated",
      "River and tar road approach"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": []
    },
    "description": "Well-maintained firm-registration estate in Chikkamagaluru District with river frontage and tar road approach.",
    "siteDetails": {
      "water": "River approach; Tar road approach"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-008",
    "slug": "280-acre-coffee-estate-chikkamagaluru",
    "title": "280-Acre Coffee Estate with Timber & Rubber in Chikkamagaluru",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land"
    ],
    "propertyType": "coffee-estates",
    "locality": "Chikkamagaluru District",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 280,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 280,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 203,
      "unit": "acre"
    },
    "originalAreaNotation": "TOTAL BOUNDARY 280 ACKRS (203 ACKRS RECORDED)",
    "originalPriceNotation": "PENDING CONFIRMATION — Source states: 34 LACK PAR ACKR (listed by owner 2025-26) | LATEST SELLING PRICE 68 CRORES",
    "condition": "well-maintained",
    "price": {
      "currency": "INR",
      "basis": "on-request"
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-008.webp",
        "alt": "AI-generated illustration of a large mixed coffee, pepper, arecanut, and rubber estate with irrigation ponds and concrete drying yard — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "280 acres boundary (203 acres recorded)",
      "Robusta coffee, arecanut, black pepper, and rubber",
      "Owner house, labour quarters, and drying yard",
      "5 ponds, 1 borewell, and natural mountain stream"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": [
        {
          "landmark": "Chikkamagaluru Town",
          "km": 55
        },
        {
          "landmark": "Bengaluru",
          "km": 249
        },
        {
          "landmark": "Shivamogga Airport",
          "km": 70
        }
      ]
    },
    "description": "Large established coffee, arecanut, black pepper, and rubber estate in Chikkamagaluru District with owner's house, labour quarters, drying yard, five ponds, borewell, and mountain stream.",
    "siteDetails": {
      "cropsOrInfrastructure": "Robusta cherry: 2,500 × 50 kg bags (source math: ₹13,000 × 2,500 = ₹3.25 Cr); Black pepper: 15,000 kg (source math: ₹700 × 15,000 = ₹1.05 Cr); Arecanut dry ready: 18,000 kg (source math: ₹670 × 18,000 = ₹1.206 Cr); Rubber plantation (extra income stated, amount omitted); Owner house; Labour quarters; Drying yard",
      "water": "5 ponds; 1 borewell; Natural mountain stream (365 days claimed)"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-009",
    "slug": "8-acre-highway-approach-land-balehonnur-sringeri-road",
    "title": "8-Acre Highway-Approach Land on Balehonnur–Sringeri Road",
    "category": "commercial-institutional",
    "secondaryCategories": [
      "agricultural-land",
      "residential-hospitality"
    ],
    "propertyType": "development-land",
    "locality": "Balehonnur–Sringeri Road",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 8,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 8,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 7.2,
      "unit": "acre"
    },
    "originalAreaNotation": "8 ACKRS BOUNDARY | 7.20 ACKRS RECORDED",
    "originalPriceNotation": "SELLING PRICE 2.35 CR (URGENT SALE OFFER PRICE)",
    "condition": "unspecified",
    "price": {
      "currency": "INR",
      "basis": "total",
      "amount": 23500000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-009.webp",
        "alt": "AI-generated illustration of an open undeveloped highway-frontage land parcel overlooking green Western Ghats ridges along Balehonnur–Sringeri Road — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "8 acres boundary (7.20 acres recorded)",
      "Highway approach along Balehonnur–Sringeri Road",
      "Nature viewpoint from property"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": []
    },
    "description": "8-acre boundary (7.20 acres recorded) highway-approach land along the Balehonnur–Sringeri Road with natural viewpoints, positioned for resort, homestay, or commercial use.",
    "siteDetails": {
      "water": "Highway approach (exact frontage width missing)"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-011",
    "slug": "170-acre-neglected-coffee-estate-chikkamagaluru",
    "title": "170-Acre Neglected Coffee Estate in Chikkamagaluru",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land",
      "commercial-institutional"
    ],
    "propertyType": "coffee-estates",
    "locality": "Chikkamagaluru District",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 170,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 170,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 155,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Boundary Area: 170 Acres | Recorded Area: 155 Acres (~70% Flat Land)",
    "originalPriceNotation": "30,00,000 per Acre",
    "condition": "neglected",
    "price": {
      "currency": "INR",
      "basis": "per-acre",
      "amount": 3000000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-011.webp",
        "alt": "AI-generated illustration of a large mostly flat neglected coffee estate with overgrown bushes and native jungle wood trees beside a tar approach road in Chikkamagaluru — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "170 acres boundary (155 acres recorded)",
      "Approximately 70% flat land",
      "Direct tar road approach and natural water sources",
      "35 km from Chikkamagaluru; 259 km from Bengaluru"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": [
        {
          "landmark": "Chikkamagaluru Town",
          "km": 35
        },
        {
          "landmark": "Bengaluru",
          "km": 259
        }
      ]
    },
    "description": "Large 170-acre boundary (155 acres recorded) neglected coffee estate in Chikkamagaluru District with approx. 70% flat terrain, jungle wood trees, water sources, and direct tar road access.",
    "siteDetails": {
      "cropsOrInfrastructure": "Neglected coffee estate; Jungle wood trees",
      "water": "Direct tar road approach; Natural water sources (details missing)"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-012",
    "slug": "17-acre-waterfall-riverside-property-mudigere",
    "title": "17-Acre Waterfall & Riverside Property near Mudigere",
    "category": "agricultural-land",
    "secondaryCategories": [
      "residential-hospitality"
    ],
    "propertyType": "development-land",
    "locality": "Near Mudigere",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 17,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 17,
      "unit": "acre"
    },
    "originalAreaNotation": "Total land area: 17 Acres (recorded area NOT specified)",
    "originalPriceNotation": "₹45 LAKH PER ACRE",
    "condition": "unspecified",
    "price": {
      "currency": "INR",
      "basis": "per-acre",
      "amount": 4500000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-012.webp",
        "alt": "AI-generated illustration of a natural boulder-strewn river and cascading tiered waterfall surrounded by Western Ghats forest near Mudigere — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "17 acres total area (recorded extent pending)",
      "Natural waterfall and river access",
      "Near Mudigere, ~250 km from Bengaluru"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": [
        {
          "landmark": "Bengaluru",
          "km": 250
        }
      ]
    },
    "description": "17-acre nature property near Mudigere featuring natural waterfall and river access, positioned for resort, homestay, farmhouse, or nature retreat development.",
    "siteDetails": {
      "water": "Natural waterfall; River access"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-013",
    "slug": "854-acre-coffee-pepper-areca-cocoa-estate-seetha-river",
    "title": "854-Acre Heritage Coffee, Pepper, Areca & Cocoa Estate",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land",
      "residential-hospitality"
    ],
    "propertyType": "coffee-estates",
    "locality": "Balehonnur–Jayapura Road (towards Basrikatte / Horanadu Road)",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 862.03,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 862.03,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 854,
      "unit": "acre"
    },
    "originalAreaNotation": "Headline: 850 acres | Record: 854.00 ac | Tax Paid: 764.29 ac | Extra: 89.74 ac | 1998 add-on: 8 ac | Total in possession: 862.03 ac | Crop breakdown sum: 887.47 ac",
    "originalPriceNotation": "PENDING CONFIRMATION — Source states: SELLING PRICE 45 LACK (unit 'per acre' omitted in source — confirm!)",
    "condition": "well-maintained",
    "price": {
      "currency": "INR",
      "basis": "on-request"
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-013.webp",
        "alt": "AI-generated illustration of an aerial view of a vast multi-crop heritage estate with irrigation tanks, river edge, and tiled estate buildings — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "854.00 acres recorded / 862.03 acres total possession (conflicts flagged)",
      "Seetha River frontage along two divisions plus 3 irrigation tanks",
      "Separate Arabica & Robusta pulping units, godowns, and 2 drying grounds",
      "Detailed estate housing: 4 manager bungalows, 9 staff quarters, 32 labour lines"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": []
    },
    "description": "Multi-crop heritage estate along the Seetha River on Balehonnur–Jayapura Road (family-held since 1943 per source) with Arabica/Robusta coffee, pepper, areca, cocoa, bungalows, labour lines, pulping units, godowns, and irrigation tanks.",
    "siteDetails": {
      "cropsOrInfrastructure": "Arabica coffee: 229.91 ac (~20 tons stated); Robusta coffee: 571.63 ac (~110 tons stated); Pepper: ~12.5 tons stated (intercropped); Areca: 26.95 ac (~4 tons stated); Cocoa: ~0.5 tons stated; Group Manager 4-BR bungalow (1); Sr. Manager bungalow (1 — bedroom count pending verification); Manager 2-BR bungalow (1), Asst. Manager 2-BR bungalow (1); Club (1), Estate Office (1), Dispensary (1), Creches (3), Temples (3); Staff quarters (9), Drivers/non-staff quarters (7), Labour lines (32), Recreation club (1); Division musters (4), Stores (4), Coffee & Pepper godowns (1 each); Drying grounds (2), Pulp house (1, separate Arabica & Robusta units); Areca processing shed (1), Pump houses (7), Tractor shed/workshop (1)",
      "water": "Seetha River frontage along two divisions; 2 old + 1 new year-round irrigation tanks; Irrigation engines & pipes; Annual rainfall recorded 2019–24: 138\", 119\", 127\", 161\", 101\""
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-014",
    "slug": "55-acre-coffee-estate-sakleshpur",
    "title": "55-Acre Coffee Estate near Sakleshpur",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land",
      "residential-hospitality"
    ],
    "propertyType": "coffee-estates",
    "locality": "Near Sakleshpur Town",
    "region": "Karnataka",
    "extent": {
      "amount": 55,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 55,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 48,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Area: 55 Acres (48 Acres Recorded)",
    "originalPriceNotation": "₹45 Lakhs per Acre",
    "condition": "unspecified",
    "price": {
      "currency": "INR",
      "basis": "per-acre",
      "amount": 4500000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-014.webp",
        "alt": "AI-generated illustration of a red-earth internal road curving through coffee bushes and pepper vines toward a hill viewpoint near Sakleshpur — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "55 acres total (48 acres recorded)",
      "Direct road approach and nature viewpoint",
      "20 km from Sakleshpur; 200 km from Bengaluru"
    ],
    "locationDetails": {
      "distances": [
        {
          "landmark": "Sakleshpur Town",
          "km": 20
        },
        {
          "landmark": "Bengaluru",
          "km": 200
        }
      ]
    },
    "description": "55-acre total (48 acres recorded) coffee estate near Sakleshpur with direct road approach, water source, and scenic viewpoints.",
    "siteDetails": {
      "cropsOrInfrastructure": "Coffee estate (Arabica/Robusta unspecified)",
      "water": "Direct road approach; Good water source stated (type missing)"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-015",
    "slug": "1250-acre-tea-coffee-estate-chikkamagaluru",
    "title": "1,250-Acre Tea & Coffee Estate with Operational Tea Factory",
    "category": "tea-estate",
    "secondaryCategories": [
      "coffee-estate",
      "agricultural-land"
    ],
    "propertyType": "tea-estates",
    "locality": "Chikkamagaluru District",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 1250,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 1250,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 950,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Land Area: 1,250 Acres | Recorded Land Area: 950 Acres",
    "originalPriceNotation": "EXPECTED SELLING PRICE: ₹260 CRORES",
    "condition": "operational",
    "featured": true,
    "featuredOrder": 1,
    "price": {
      "currency": "INR",
      "basis": "total",
      "amount": 2600000000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/arp-prop-015/cover.webp",
        "alt": "Tea estate road and shade trees in Chikkamagaluru (candidate photography — pending confirmation)",
        "width": 1032,
        "height": 774,
        "caption": "Pending confirmation: high-confidence candidate photography for ARP-PROP-015 (only tea estate offer)."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-01.webp",
        "alt": "Tea estate landscape photograph 1 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-02.webp",
        "alt": "Tea estate landscape photograph 2 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-03.webp",
        "alt": "Tea estate landscape photograph 3 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-04.webp",
        "alt": "Tea estate landscape photograph 4 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-05.webp",
        "alt": "Tea estate landscape photograph 5 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-06.webp",
        "alt": "Tea estate landscape photograph 6 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-07.webp",
        "alt": "Tea estate landscape photograph 7 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      },
      {
        "src": "/images/properties/arp-prop-015/gallery-08.webp",
        "alt": "Tea estate landscape photograph 8 (candidate photography — pending confirmation for ARP-PROP-015)",
        "width": 1032,
        "height": 774,
        "caption": "Candidate photography pending final property confirmation."
      }
    ],
    "videos": [
      {
        "url": "/videos/arp-prop-015/walkthrough-01.mp4",
        "posterUrl": "/images/properties/arp-prop-015/video-poster.webp",
        "title": "Tea estate walkthrough (45s preview — pending confirmation)",
        "durationSec": 45,
        "orientation": "square",
        "alt": "Poster frame from tea estate walkthrough footage"
      }
    ],
    "highlights": [
      "1,250 acres total (950 acres recorded)",
      "Operational tea factory included",
      "Owner's & manager's residences, labour quarters, and drying yard",
      "Approx. 230 km from Bengaluru"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": [
        {
          "landmark": "Bengaluru",
          "km": 230
        }
      ]
    },
    "description": "Large-scale established tea and coffee estate in Chikkamagaluru District with an operational tea factory, arecanut, black pepper, timber trees, residences, labour quarters, and drying yard.",
    "siteDetails": {
      "cropsOrInfrastructure": "Tea plantation; Coffee plantation; Arecanut; Black pepper; Timber trees; Operational tea factory; Owner's residence; Manager's residence; Labour quarters; Coffee drying yard",
      "water": "Direct road approach; Natural water sources (details missing)"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-016",
    "slug": "1000-acre-boundary-coffee-estate-balehonnur-jayapura",
    "title": "1,000-Acre Boundary Coffee Estate near Balehonnur & Jayapura",
    "category": "coffee-estate",
    "secondaryCategories": [
      "agricultural-land"
    ],
    "propertyType": "coffee-estates",
    "locality": "Near Balehonnur and Jayapura Towns",
    "region": "Chikkamagaluru District",
    "extent": {
      "amount": 1000,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 1000,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 657,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Boundary Area: 1,000 Acres | Recorded Land Area: 657 Acres",
    "originalPriceNotation": "₹35 LAKHS PER ACRE",
    "condition": "unspecified",
    "price": {
      "currency": "INR",
      "basis": "per-acre",
      "amount": 3500000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-016.webp",
        "alt": "AI-generated illustration of an expansive coffee estate surrounded by dense evergreen forest ridges with a natural earthen pond and stream — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "1,000 acres boundary (657 acres recorded)",
      "Natural forest surroundings, streams, and water ponds",
      "Direct road approach and viewpoints",
      "70 km from Shivamogga Airport; 250 km from Bengaluru"
    ],
    "locationDetails": {
      "district": "Chikkamagaluru",
      "distances": [
        {
          "landmark": "Bengaluru",
          "km": 250
        },
        {
          "landmark": "Shivamogga Airport",
          "km": 70
        }
      ]
    },
    "description": "Large 1,000-acre boundary (657 acres recorded) coffee estate surrounded by natural forest near Balehonnur and Jayapura, with mountain streams, ponds, jungle wood trees, and viewpoints.",
    "siteDetails": {
      "cropsOrInfrastructure": "Coffee plantation (variety unspecified); Jungle wood trees",
      "water": "Natural mountain streams; Water ponds; Direct road approach"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-017",
    "slug": "4-acre-nature-viewpoint-land-sakleshpur",
    "title": "4-Acre Nature Viewpoint Land near Sakleshpur",
    "category": "agricultural-land",
    "secondaryCategories": [
      "residential-hospitality"
    ],
    "propertyType": "development-land",
    "locality": "Near Sakleshpur",
    "region": "Karnataka",
    "extent": {
      "amount": 4,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 4,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 2.32,
      "unit": "acre"
    },
    "originalAreaNotation": "Total boundary area: 4 Acres | Recorded land: 2.32 Acres",
    "originalPriceNotation": "Selling Price: ₹99 LAKHS",
    "condition": "unspecified",
    "price": {
      "currency": "INR",
      "basis": "total",
      "amount": 9900000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-017.webp",
        "alt": "AI-generated illustration of an undeveloped grassy hilltop viewpoint parcel overlooking layered valleys near Sakleshpur — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "4 acres boundary (2.32 acres recorded)",
      "Nature viewpoint in Sakleshpur region",
      "13 km from Sakleshpur; 185 km from Bengaluru"
    ],
    "locationDetails": {
      "distances": [
        {
          "landmark": "Sakleshpur",
          "km": 13
        },
        {
          "landmark": "Bengaluru",
          "km": 185
        }
      ]
    },
    "description": "4-acre boundary (2.32 acres recorded) nature viewpoint parcel near Sakleshpur suited for private retreat, villa, homestay, or farmhouse development subject to approvals.",
    "siteDetails": {},
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  },
  {
    "id": "ARP-PROP-018",
    "slug": "20-acre-coffee-estate-resort-mudigere-sakleshpur",
    "title": "20-Acre Coffee Estate with Developed Resort (Mudigere–Sakleshpur)",
    "category": "residential-hospitality",
    "secondaryCategories": [
      "coffee-estate",
      "agricultural-land"
    ],
    "propertyType": "resorts",
    "locality": "Between Mudigere and Sakleshpur",
    "region": "Karnataka",
    "extent": {
      "amount": 20,
      "unit": "acre"
    },
    "boundaryExtent": {
      "amount": 20,
      "unit": "acre"
    },
    "recordedExtent": {
      "amount": 16,
      "unit": "acre"
    },
    "originalAreaNotation": "Total Property: 20 Acres | Recorded Land: 16 Acres | Resort Conversion: 2 Acres Completed",
    "originalPriceNotation": "Selling Price: ₹35 Crores",
    "condition": "operational",
    "price": {
      "currency": "INR",
      "basis": "total",
      "amount": 350000000
    },
    "availability": "under-review",
    "published": true,
    "updatedAt": "2026-12-28",
    "media": [
      {
        "src": "/images/properties/illustrative/arp-prop-018.webp",
        "alt": "AI-generated illustration of a modest hillside boutique resort with stone-decked swimming pool and tiled cottages inside a coffee estate — not a photograph of this property.",
        "width": 1280,
        "height": 800,
        "caption": "AI-generated illustration — not a photograph of this property."
      }
    ],
    "highlights": [
      "20 acres total (16 acres recorded, 2 acres resort conversion stated)",
      "Developed resort with swimming pool and coffee estate setting",
      "20 km from Mudigere, 18 km from Sakleshpur, 210 km from Bengaluru"
    ],
    "locationDetails": {
      "distances": [
        {
          "landmark": "Mudigere",
          "km": 20
        },
        {
          "landmark": "Sakleshpur",
          "km": 18
        },
        {
          "landmark": "Bengaluru",
          "km": 210
        }
      ]
    },
    "description": "20-acre coffee estate (16 acres recorded, 2 acres converted for resort use) situated between Mudigere and Sakleshpur with developed resort facilities, swimming pool, and mountain views.",
    "siteDetails": {
      "cropsOrInfrastructure": "Well-maintained coffee estate; Developed resort; Swimming pool"
    },
    "inspectionReview": {
      "status": "pending",
      "scope": "Physical site inspection required to confirm boundaries, access, water, and condition."
    },
    "documentationReview": {
      "status": "pending",
      "scope": "Title, survey, EC, RTC, and pricing basis pending independent verification."
    }
  }
];

export function getCategoryBySlug(slug: string): PropertyCategoryInfo | undefined {
  return PROPERTY_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getPropertyTypeLabel(value: string): string | undefined {
  return PROPERTY_TYPE_OPTIONS.find((opt) => opt.value === value)?.label;
}

export function getLocationLabel(value: string): string | undefined {
  return APPROVED_LOCATIONS.find((opt) => opt.value === value)?.label;
}
