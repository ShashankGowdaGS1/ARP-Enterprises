import type {
  InsightArticle,
  InsightCategoryInfo,
  InsightCategorySlug,
} from "@/types/insight";

export const INSIGHT_CATEGORIES: readonly InsightCategoryInfo[] = [
  {
    slug: "buying-selling",
    label: "Buying & Selling",
    description: "Practical guidance for evaluating and transacting property.",
  },
  {
    slug: "estates-agricultural",
    label: "Estates & Agricultural Land",
    description: "Insights on plantation holdings, access, and agricultural land.",
  },
  {
    slug: "property-documentation",
    label: "Property Documentation",
    description: "Reference guides on land records, coordination, and due diligence.",
  },
  {
    slug: "construction-development",
    label: "Construction & Development",
    description: "Planning, infrastructure, and execution considerations.",
  },
  {
    slug: "property-management",
    label: "Property Management",
    description: "Ongoing upkeep, supervision, and long-term property care.",
  },
] as const;

/**
 * Five published editorial articles integrated from the Phase 2 review experience.
 * Articles touching land records, legal rules, or environmental considerations
 * preserve explicit disclaimer notices recommending independent verification.
 */
export const INSIGHT_ARTICLES: readonly InsightArticle[] = [
  {
    "id": "ARP-INS-001",
    "slug": "what-to-know-before-buying-a-coffee-estate-in-karnataka",
    "title": "What to Know Before Buying a Coffee Estate in Karnataka",
    "summary": "A grounded guide to assessing plantation condition, crop mix, water reliability, road access, estate infrastructure, and land records before committing to a coffee estate.",
    "category": "estates-agricultural",
    "status": "published",
    "featured": true,
    "requiresExpertReview": false,
    "coverImage": {
      "src": "/images/insights/coffee-cultivation.webp",
      "alt": "Ripe red Arabica coffee cherries on a branch overlooking a misty Western Ghats estate road (illustrative editorial imagery)",
      "width": 1280,
      "height": 800,
      "caption": "Illustrative coffee cultivation imagery — not an active property listing."
    },
    "relatedSlugs": [
      "boundary-area-vs-recorded-land-area",
      "practical-checklist-buying-agricultural-land-karnataka",
      "planning-homestay-or-resort-western-ghats"
    ],
    "relatedServiceHref": "/properties/category/estates-agricultural",
    "relatedServiceLabel": "Explore Coffee Estates",
    "content": [
      {
        "type": "paragraph",
        "text": "Buying a coffee estate in regions such as Chikkamagaluru, Mudigere, Balehonnur, Sakleshpur, or Kodagu is fundamentally different from purchasing an urban plot or apartment. An estate is a living agricultural asset shaped by rainfall patterns, soil health, shade canopy, water availability, labour logistics, and survey boundaries."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "plantation-condition-crops",
        "text": "1. Evaluate Plantation Condition and Crop Mix"
      },
      {
        "type": "paragraph",
        "text": "Start by walking the estate during daylight with an experienced planter or independent assessor rather than relying solely on summary brochures. Inspect plant age, spacing, pruning history, disease signs, and replanting cycles. Most estates in Karnataka cultivate Arabica, Robusta, or a mix of both alongside intercrops such as black pepper, arecanut, cardamom, or cocoa."
      },
      {
        "type": "list",
        "style": "bullet",
        "items": [
          "Check whether stated yields match multi-year rainfall and harvest records instead of a single peak season.",
          "Inspect shade-tree density, as overly open or neglected canopies increase heat stress and maintenance costs.",
          "Ask which areas are newly planted, mature, or awaiting replanting so you can plan near-term capital expenditure."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "water-and-topography",
        "text": "2. Verify Water Sources and Terrain"
      },
      {
        "type": "paragraph",
        "text": "Blossom and backing showers determine coffee yields, so supplemental irrigation matters. Note whether water comes from natural streams, perennial springs, storage tanks, ponds, or borewells — and verify dry-season levels as well as any river-drawal permissions."
      },
      {
        "type": "paragraph",
        "text": "Slope and topography directly affect vehicle movement, harvesting labour efficiency, drainage during the monsoon, and future development feasibility for housing or estate infrastructure."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "access-and-infrastructure",
        "text": "3. Check Road Access and On-Site Infrastructure"
      },
      {
        "type": "paragraph",
        "text": "Confirm legal public road access up to the estate gate, including road surface (tarred vs. mud track) and monsoon drivability for pick-up vehicles or tractors. Existing operational assets — drying yards, pulping units, godowns, staff or labour quarters, pump houses, and electricity connections — significantly influence operating readiness and post-purchase costs."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "documents-and-boundaries",
        "text": "4. Review Boundaries, Timber Rules, and Land Records"
      },
      {
        "type": "paragraph",
        "text": "Coffee estates frequently display a difference between physical boundary area and recorded revenue area. Before pricing discussions conclude, compare RTC (Pahani) records on Bhoomi, Encumbrance Certificates on Kaveri 2.0, mutation extracts, and certified survey sketches. If the estate borders forest land or cites timber value, verify applicable forest and tree-felling rules separately with qualified professionals."
      },
      {
        "type": "note",
        "title": "General information only",
        "text": "This article provides practical educational information and is not personalized legal, financial, or investment advice. Always engage independent legal advocates and technical surveyors before finalizing any estate transaction."
      }
    ],
    "sources": [
      {
        "label": "Bhoomi — Land Records Portal (RTC & Mutation)",
        "publisher": "Government of Karnataka",
        "url": "https://landrecords.karnataka.gov.in",
        "reviewedDate": "2026-12-28"
      },
      {
        "label": "Kaveri 2.0 — Department of Stamps and Registration (EC & Deeds)",
        "publisher": "Government of Karnataka",
        "url": "https://kaveri.karnataka.gov.in",
        "reviewedDate": "2026-12-28"
      }
    ],
    "publishedAt": "2026-12-29",
    "updatedAt": "2026-12-29",
    "author": {
      "name": "ARP Enterprises Editorial Team",
      "role": "Property & Land Advisory"
    }
  },
  {
    "id": "ARP-INS-002",
    "slug": "boundary-area-vs-recorded-land-area",
    "title": "Boundary Area vs Recorded Land Area: Understanding the Difference",
    "summary": "Why agricultural and estate listings often list two separate land figures, what causes discrepancies, and how buyers and sellers should verify survey records.",
    "category": "property-documentation",
    "status": "published",
    "requiresExpertReview": false,
    "coverImage": {
      "src": "/images/insights/land-documentation.webp",
      "alt": "Blank architectural land parcel sketch map with brass magnifying glass and measuring tape on a wooden desk (illustrative)",
      "width": 1280,
      "height": 800,
      "caption": "Illustrative documentation imagery — contains no real survey or personal records."
    },
    "relatedSlugs": [
      "practical-checklist-buying-agricultural-land-karnataka",
      "what-to-know-before-buying-a-coffee-estate-in-karnataka",
      "how-to-prepare-your-property-for-sale"
    ],
    "relatedServiceHref": "/services#inspection",
    "relatedServiceLabel": "Enquire About Property Inspection",
    "content": [
      {
        "type": "paragraph",
        "text": "When browsing plantation and agricultural land listings across Karnataka, you will often encounter two distinct area measurements: 'total boundary area' and 'recorded land area.' Understanding what each figure represents — and never assuming they are interchangeable — is essential to fair pricing and clean ownership."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "defining-both-areas",
        "text": "What Each Measurement Means"
      },
      {
        "type": "list",
        "style": "bullet",
        "items": [
          "Recorded land area (revenue extent) refers to the acreage documented in official revenue records such as the RTC (Pahani), registered sale deeds, and mutation registers.",
          "Boundary area refers to the physical land enclosed within fences, stone walls, hedges, streams, or survey markers currently in possession."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "why-differences-occur",
        "text": "Why Discrepancies Are Common"
      },
      {
        "type": "paragraph",
        "text": "Differences between boundary and recorded extents can arise from decades-old manual survey measurements, uneven steep terrain, natural stream-course shifts, historical informal occupation of adjacent land, or un-regularized land parcels. In some cases, extra area inside a boundary may include government kharab land, gomala land, or forest buffer zones that carry restricted ownership or usage rights."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "pricing-and-legal-impact",
        "text": "Why the Distinction Affects Pricing and Title"
      },
      {
        "type": "paragraph",
        "text": "When a seller quotes a per-acre asking price, both sides must clarify explicitly whether that rate applies to recorded acres, tax-paid acres, or total boundary area. Calculating a total offer without confirming the area basis can create very large valuation gaps on multi-acre estates."
      },
      {
        "type": "paragraph",
        "text": "From a legal perspective, a buyer generally obtains registered title only to the extent validly owned and recorded in the seller's title chain — not automatically to every square foot inside a physical fence."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "how-to-verify",
        "text": "Practical Steps to Verify Area Before Purchase"
      },
      {
        "type": "list",
        "style": "ordered",
        "items": [
          "Pull the latest RTC / i-RTC and mutation history through Karnataka's Bhoomi portal.",
          "Cross-check registered sale deed schedules and Encumbrance Certificates via Kaveri 2.0.",
          "Request certified revenue survey sketches (Akarband, Tippani, or Phodi records where applicable).",
          "Use tools like KSRSAC's Dishaank app strictly as a field orientation reference — never as a substitute for a licensed physical survey.",
          "Engage a qualified surveyor and independent property advocate to confirm boundaries, access rights, and any adjacent forest or government land."
        ]
      },
      {
        "type": "note",
        "title": "General educational information",
        "text": "This article provides general educational context only and does not replace a licensed physical survey or independent legal review of title, boundaries, and pricing basis."
      }
    ],
    "sources": [
      {
        "label": "Bhoomi — Land Records Portal",
        "publisher": "Government of Karnataka",
        "url": "https://landrecords.karnataka.gov.in",
        "reviewedDate": "2026-12-29"
      },
      {
        "label": "Kaveri 2.0 — Stamps & Registration Portal",
        "publisher": "Government of Karnataka",
        "url": "https://kaveri.karnataka.gov.in",
        "reviewedDate": "2026-12-29"
      }
    ],
    "publishedAt": "2026-12-29",
    "updatedAt": "2026-12-29",
    "author": {
      "name": "ARP Enterprises Editorial Team",
      "role": "Property & Land Advisory"
    }
  },
  {
    "id": "ARP-INS-003",
    "slug": "practical-checklist-buying-agricultural-land-karnataka",
    "title": "A Practical Checklist for Buying Agricultural Land in Karnataka",
    "summary": "Key records, eligibility rules, site-inspection items, and due-diligence steps to review before purchasing agricultural land in Karnataka.",
    "category": "property-documentation",
    "status": "published",
    "requiresExpertReview": false,
    "coverImage": {
      "src": "/images/insights/agricultural-aerial.webp",
      "alt": "Aerial view of terraced green plantations meeting golden fallow plots and an estate track in Karnataka (illustrative)",
      "width": 1280,
      "height": 800,
      "caption": "Illustrative agricultural land imagery — not an active listing."
    },
    "relatedSlugs": [
      "boundary-area-vs-recorded-land-area",
      "what-to-know-before-buying-a-coffee-estate-in-karnataka",
      "how-to-prepare-your-property-for-sale"
    ],
    "relatedServiceHref": "/properties/category/estates-agricultural",
    "relatedServiceLabel": "Explore Agricultural Properties",
    "content": [
      {
        "type": "paragraph",
        "text": "Karnataka has modernized many land-record workflows through digital portals, yet purchasing agricultural or plantation land still requires careful document checks paired with thorough physical inspection. This checklist summarizes the core items to review with qualified professionals."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "eligibility-and-reforms",
        "text": "1. Understand Eligibility Under Current State Law"
      },
      {
        "type": "paragraph",
        "text": "Under the Karnataka Land Reforms (Amendment) Act, 2020 (effective via ordinance from July 13, 2020), Sections 79A, 79B, and 79C of the Karnataka Land Reforms Act, 1961 were omitted, removing prior restrictions that barred non-agriculturists and certain income brackets or entities from acquiring agricultural land. Other statutory conditions — including already concluded proceedings under savings clauses, land-holding ceilings, and parcel-specific grant or transfer restrictions — still apply and must be confirmed individually with a qualified property advocate."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "core-revenue-records",
        "text": "2. Core Documents to Inspect"
      },
      {
        "type": "list",
        "style": "bullet",
        "items": [
          "Title chain and registered sale deeds covering an adequate historical search period.",
          "Current RTC (Pahani) and mutation register (MR) extracts from Bhoomi confirming owner name, extent, crop entries, and liabilities.",
          "Encumbrance Certificate (EC) from Kaveri 2.0 checking mortgages, charges, or prior registered transactions.",
          "Certified survey sketch / Tippani / Akarband matching physical boundaries.",
          "Up-to-date land tax receipts and, if applicable, family tree or release deeds addressing co-ownership."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "site-and-access-checks",
        "text": "3. Physical Site Inspection"
      },
      {
        "type": "paragraph",
        "text": "Verify direct legal road access (not merely an informal shortcut across a neighbour's plot), water reliability across seasons, overhead power availability, drainage, soil suitability, and proximity to reserved forest or water-body buffer zones. Speak to neighbouring landowners only as supplementary context alongside official records."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "registration-and-mutation",
        "text": "4. Registration and Post-Purchase Mutation"
      },
      {
        "type": "paragraph",
        "text": "Once independent legal opinion clears the title, execute the sale agreement and final sale deed registration through Kaveri 2.0 / the jurisdictional Sub-Registrar's Office, followed by tracking mutation entry in Bhoomi so revenue records reflect the new owner promptly."
      },
      {
        "type": "note",
        "title": "General educational checklist",
        "text": "This overview is general educational information only and does not constitute legal advice or certify buyer eligibility or title for any specific transaction. Always verify current rules and parcel records with a qualified advocate."
      }
    ],
    "sources": [
      {
        "label": "Bhoomi — Land Records Portal",
        "publisher": "Government of Karnataka",
        "url": "https://landrecords.karnataka.gov.in",
        "reviewedDate": "2026-12-29"
      },
      {
        "label": "Kaveri 2.0 — Stamps & Registration Portal",
        "publisher": "Government of Karnataka",
        "url": "https://kaveri.karnataka.gov.in",
        "reviewedDate": "2026-12-29"
      }
    ],
    "publishedAt": "2026-12-29",
    "updatedAt": "2026-12-29",
    "author": {
      "name": "ARP Enterprises Editorial Team",
      "role": "Property & Land Advisory"
    }
  },
  {
    "id": "ARP-INS-004",
    "slug": "planning-homestay-or-resort-western-ghats",
    "title": "Planning a Homestay or Resort in the Western Ghats",
    "summary": "Practical considerations covering location, access, utilities, environmental sensitivity, Karnataka Tourism homestay guidelines, and statutory approvals before building.",
    "category": "construction-development",
    "status": "published",
    "requiresExpertReview": false,
    "coverImage": {
      "src": "/images/insights/western-ghats-homestay.webp",
      "alt": "Modest timber-and-stone heritage cottages with Mangalore clay-tiled roofs along a garden pathway in the misty Western Ghats of Karnataka (illustrative)",
      "width": 1280,
      "height": 800,
      "caption": "Illustrative Western Ghats hospitality imagery — not an ARP project or listing."
    },
    "relatedSlugs": [
      "what-to-know-before-buying-a-coffee-estate-in-karnataka",
      "practical-checklist-buying-agricultural-land-karnataka",
      "how-to-prepare-your-property-for-sale"
    ],
    "relatedServiceHref": "/contact?intent=construction",
    "relatedServiceLabel": "Discuss Your Development Requirements",
    "content": [
      {
        "type": "paragraph",
        "text": "Developing a homestay, farmhouse retreat, or resort in the Western Ghats combines hospitality planning with hillside construction and environmental responsibility. Treating approvals, access, and utilities as afterthoughts often creates costly delays."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "homestay-vs-resort",
        "text": "1. Understand the Difference Between Homestays and Resorts"
      },
      {
        "type": "paragraph",
        "text": "Under Karnataka's homestay registration framework administered through the Department of Tourism, a registered homestay generally applies to a privately owned residence (including farmhouses or plantation homes) where the owner or immediate family resides, with strict room and bed limits. Larger standalone resorts, multi-cottage retreats, or leased commercial hospitality operations follow distinct commercial conversion, local-body licensing, and pollution-control compliance paths."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "site-access-and-utilities",
        "text": "2. Assess Access, Monsoon Readiness, and Utilities"
      },
      {
        "type": "list",
        "style": "bullet",
        "items": [
          "Ensure reliable year-round road access suitable for guest vehicles, emergency services, and material delivery trucks.",
          "Plan dependable power backup, water storage, and responsible greywater/sewage management — especially during heavy monsoon months.",
          "Factor slope stability, retaining walls, rainwater drainage, and local craft availability into construction budgets."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "environmental-considerations",
        "text": "3. Check Forest, River-Buffer, and Environmental Rules"
      },
      {
        "type": "paragraph",
        "text": "Many scenic hillside parcels sit near streams, wildlife corridors, deemed forests, or eco-sensitive zones. Verify local panchayat/town-planning rules, land-use conversion applicability, Karnataka State Pollution Control Board (KSPCB) requirements where triggered, and forest setbacks before finalizing site layouts or construction contracts."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "operational-planning",
        "text": "4. Plan Operations Early"
      },
      {
        "type": "paragraph",
        "text": "Long-term guest satisfaction depends as much on staffing, maintenance, housekeeping, security, and local supply logistics as on architecture. Scope maintenance workflows and parking layouts alongside the building brief rather than after handover."
      },
      {
        "type": "note",
        "title": "General planning guidance",
        "text": "This article offers general educational planning guidance only. Always verify current homestay registration rules, room limits, zoning conversion, and environmental approvals directly with the Department of Tourism and local district authorities."
      }
    ],
    "sources": [
      {
        "label": "Karnataka Tourism — Official Portal",
        "publisher": "Department of Tourism, Government of Karnataka",
        "url": "https://karnatakatourism.org",
        "reviewedDate": "2026-12-29"
      },
      {
        "label": "Karnataka Tourism — Service Provider Registration Portal",
        "publisher": "Department of Tourism, Government of Karnataka",
        "url": "https://portal.karnatakatourism.org",
        "reviewedDate": "2026-12-29"
      }
    ],
    "publishedAt": "2026-12-29",
    "updatedAt": "2026-12-29",
    "author": {
      "name": "ARP Enterprises Editorial Team",
      "role": "Property & Land Advisory"
    }
  },
  {
    "id": "ARP-INS-005",
    "slug": "how-to-prepare-your-property-for-sale",
    "title": "How to Prepare Your Property for Sale",
    "summary": "A clear seller's checklist covering organized documentation, realistic pricing discussions, authentic photography, buyer enquiries, and productive site visits.",
    "category": "buying-selling",
    "status": "published",
    "requiresExpertReview": false,
    "coverImage": {
      "src": "/images/insights/seller-consultation.webp",
      "alt": "Property advisor speaking with homeowners across a sunlit wooden consultation table (illustrative)",
      "width": 1280,
      "height": 800,
      "caption": "Illustrative consultation imagery — individuals are not ARP employees."
    },
    "relatedSlugs": [
      "boundary-area-vs-recorded-land-area",
      "practical-checklist-buying-agricultural-land-karnataka",
      "what-to-know-before-buying-a-coffee-estate-in-karnataka"
    ],
    "relatedServiceHref": "/sell-property",
    "relatedServiceLabel": "Sell Your Property",
    "content": [
      {
        "type": "paragraph",
        "text": "Serious buyers decide quickly whether a property feels transparent and well-prepared. Organizing factual documents, confirming area and pricing details, and presenting honest visuals dramatically reduce friction during enquiries and site visits."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "organize-documents",
        "text": "1. Organize Core Information First"
      },
      {
        "type": "paragraph",
        "text": "Before listing, prepare a clean summary folder containing non-sensitive basics (survey numbers, recorded vs. boundary area, tax status, crop or building details) and keep confidential original deeds ready to share only with genuinely qualified buyers through authorized channels. Never send Aadhaar numbers, bank details, or private ownership documents over casual public forms."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "realistic-pricing",
        "text": "2. Align on Transparent Pricing Basis"
      },
      {
        "type": "paragraph",
        "text": "State clearly whether your asking price is a total amount or a per-acre rate, and confirm whether per-acre pricing applies to recorded land or total boundary area. Clear pricing avoids misunderstandings and builds trust early in discussions."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "authentic-presentation",
        "text": "3. Capture Honest, High-Quality Visuals"
      },
      {
        "type": "list",
        "style": "bullet",
        "items": [
          "Photograph approach roads, boundaries, water sources, plantation condition, and existing buildings in natural daylight.",
          "Tidy overgrown entrance paths and clear immediate clutter around houses or drying yards where practical.",
          "Avoid heavily edited images, AI-generated renders, or misleading angles — buyers inspect the real site eventually."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "site-visits-and-enquiries",
        "text": "4. Prepare for Enquiries and Site Visits"
      },
      {
        "type": "paragraph",
        "text": "Share accurate directions, estimated travel time from the nearest town, and road suitability for standard cars versus higher-clearance vehicles. Keep an honest log of key questions buyers ask about water, electricity, labour, and past yields so discussions stay consistent and factual."
      }
    ],
    "publishedAt": "2026-12-29",
    "updatedAt": "2026-12-29",
    "author": {
      "name": "ARP Enterprises Editorial Team",
      "role": "Property & Land Advisory"
    }
  }
];

export function getInsightCategoryBySlug(
  slug: string,
): InsightCategoryInfo | undefined {
  return INSIGHT_CATEGORIES.find((cat) => cat.slug === slug);
}

export function isValidInsightCategory(
  value: string,
): value is InsightCategorySlug {
  return INSIGHT_CATEGORIES.some((cat) => cat.slug === value);
}
