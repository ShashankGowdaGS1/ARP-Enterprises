import {
  expandLocationAliases,
  expandSearchToken,
  SEARCH_STOP_WORDS,
} from "@/data/locations";
import {
  getCategoryBySlug,
  getLocationLabel,
  getPropertyTypeLabel,
  PROPERTY_TYPE_OPTIONS,
} from "@/data/properties";
import type {
  PropertyAreaUnit,
  PropertyCategoryGroup,
  PropertyPriceBasis,
  PropertyRecord,
} from "@/types/property";

export type PropertySortOption = "newest" | "price-asc" | "price-desc";

export interface PropertyQueryState {
  q: string;
  category: PropertyCategoryGroup | "";
  type: string;
  location: string;
  sort: PropertySortOption;
  priceBasis: Exclude<PropertyPriceBasis, "on-request"> | "";
  minPrice: number | null;
  maxPrice: number | null;
  areaUnit: PropertyAreaUnit | "";
  minArea: number | null;
  maxArea: number | null;
  page: number;
}

export interface RawSearchParams {
  [key: string]: string | string[] | undefined;
}

export interface ActiveFilterChip {
  key: keyof PropertyQueryState | "priceRange" | "areaRange";
  label: string;
  value: string;
  removeParams: Partial<Record<keyof PropertyQueryState, string>>;
}

export interface InventoryCapabilities {
  totalPublished: number;
  availableCategories: PropertyCategoryGroup[];
  availableTypes: string[];
  availableLocations: string[];
  comparablePriceBases: Exclude<PropertyPriceBasis, "on-request">[];
  availableAreaUnits: PropertyAreaUnit[];
}

export interface PropertyQueryResult {
  items: PropertyRecord[];
  totalCount: number;
  totalPublished: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasActiveFilters: boolean;
  priceSortEnabled: boolean;
  activePriceBasis: Exclude<PropertyPriceBasis, "on-request"> | null;
  activeChips: ActiveFilterChip[];
  capabilities: InventoryCapabilities;
}

export const PROPERTIES_PAGE_SIZE = 12;

export const PRICE_BASIS_LABELS: Record<PropertyPriceBasis, string> = {
  total: "Total price",
  "per-acre": "Per acre",
  "per-gunta": "Per gunta",
  "per-sq-ft": "Per sq ft",
  "on-request": "On request",
};

export const PRICE_BASIS_SHORT: Record<
  Exclude<PropertyPriceBasis, "on-request">,
  string
> = {
  total: "total",
  "per-acre": "/ acre",
  "per-gunta": "/ gunta",
  "per-sq-ft": "/ sq ft",
};

export const AREA_UNIT_LABELS: Record<PropertyAreaUnit, string> = {
  acre: "Acres",
  gunta: "Gunta",
  "sq-ft": "Sq ft",
  "sq-m": "Sq m",
};

export const SORT_OPTION_LABELS: Record<PropertySortOption, string> = {
  newest: "Newest updated",
  "price-asc": "Price: Low to high",
  "price-desc": "Price: High to low",
};

function readStringParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function readNumberParam(value: string | string[] | undefined): number | null {
  const raw = readStringParam(value);
  if (!raw) return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return parsed;
}

function isValidPriceBasis(
  value: string,
): value is Exclude<PropertyPriceBasis, "on-request"> {
  return (
    value === "total" ||
    value === "per-acre" ||
    value === "per-gunta" ||
    value === "per-sq-ft"
  );
}

function isValidAreaUnit(value: string): value is PropertyAreaUnit {
  return (
    value === "acre" ||
    value === "gunta" ||
    value === "sq-ft" ||
    value === "sq-m"
  );
}

function isValidSort(value: string): value is PropertySortOption {
  return value === "newest" || value === "price-asc" || value === "price-desc";
}

const LEGACY_CATEGORY_ALIASES: Readonly<Record<string, PropertyCategoryGroup>> = {
  "estates-agricultural": "coffee-estate",
  "development-investment": "agricultural-land",
};

export function parsePropertyQuery(
  raw: RawSearchParams,
  lockedCategory?: PropertyCategoryGroup,
): PropertyQueryState {
  const q = readStringParam(raw.q);
  const rawCategory = readStringParam(raw.category);
  const mappedCategory = LEGACY_CATEGORY_ALIASES[rawCategory] ?? rawCategory;
  const validCategory = getCategoryBySlug(mappedCategory)?.slug ?? "";
  const category = lockedCategory ?? validCategory;

  const rawType = readStringParam(raw.type);
  const typeEntry = PROPERTY_TYPE_OPTIONS.find((opt) => opt.value === rawType);
  const type =
    typeEntry && (!lockedCategory || typeEntry.category === lockedCategory)
      ? typeEntry.value
      : "";

  const location = readStringParam(raw.location).toLowerCase();

  const rawSort = readStringParam(raw.sort);
  const sort: PropertySortOption = isValidSort(rawSort) ? rawSort : "newest";

  const rawBasis = readStringParam(raw.priceBasis);
  const priceBasis = isValidPriceBasis(rawBasis) ? rawBasis : "";

  const minPrice = readNumberParam(raw.minPrice);
  const maxPrice = readNumberParam(raw.maxPrice);

  const rawAreaUnit = readStringParam(raw.areaUnit);
  const areaUnit = isValidAreaUnit(rawAreaUnit) ? rawAreaUnit : "";

  const minArea = readNumberParam(raw.minArea);
  const maxArea = readNumberParam(raw.maxArea);

  const rawPage = readNumberParam(raw.page);
  const page = rawPage && rawPage >= 1 ? Math.floor(rawPage) : 1;

  return {
    q,
    category,
    type,
    location,
    sort,
    priceBasis,
    minPrice,
    maxPrice,
    areaUnit,
    minArea,
    maxArea,
    page,
  };
}

export function buildPropertyQueryString(
  state: Partial<PropertyQueryState>,
  options?: { omitCategory?: boolean },
): string {
  const params = new URLSearchParams();

  if (state.q?.trim()) params.set("q", state.q.trim());
  if (!options?.omitCategory && state.category) {
    params.set("category", state.category);
  }
  if (state.type) params.set("type", state.type);
  if (state.location) params.set("location", state.location);
  if (state.priceBasis) params.set("priceBasis", state.priceBasis);
  if (state.minPrice !== null && state.minPrice !== undefined) {
    params.set("minPrice", String(state.minPrice));
  }
  if (state.maxPrice !== null && state.maxPrice !== undefined) {
    params.set("maxPrice", String(state.maxPrice));
  }
  if (state.areaUnit) params.set("areaUnit", state.areaUnit);
  if (state.minArea !== null && state.minArea !== undefined) {
    params.set("minArea", String(state.minArea));
  }
  if (state.maxArea !== null && state.maxArea !== undefined) {
    params.set("maxArea", String(state.maxArea));
  }
  if (state.sort && state.sort !== "newest") {
    params.set("sort", state.sort);
  }
  if (state.page && state.page > 1) {
    params.set("page", String(state.page));
  }

  return params.toString();
}

export function buildPropertyHref(
  basePath: string,
  current: PropertyQueryState,
  overrides: Partial<Record<keyof PropertyQueryState, string>>,
  options?: { omitCategory?: boolean },
): string {
  const merged: Record<string, string | number | null | undefined> = {
    q: current.q,
    category: current.category,
    type: current.type,
    location: current.location,
    sort: current.sort,
    priceBasis: current.priceBasis,
    minPrice: current.minPrice,
    maxPrice: current.maxPrice,
    areaUnit: current.areaUnit,
    minArea: current.minArea,
    maxArea: current.maxArea,
    page: current.page,
    ...overrides,
  };

  const params = new URLSearchParams();
  const entries: Array<[keyof PropertyQueryState, string | number | null | undefined]> = [
    ["q", merged.q],
    ["category", options?.omitCategory ? "" : merged.category],
    ["type", merged.type],
    ["location", merged.location],
    ["priceBasis", merged.priceBasis],
    ["minPrice", merged.minPrice],
    ["maxPrice", merged.maxPrice],
    ["areaUnit", merged.areaUnit],
    ["minArea", merged.minArea],
    ["maxArea", merged.maxArea],
    ["sort", merged.sort === "newest" ? "" : merged.sort],
    ["page", merged.page === 1 || merged.page === "1" ? "" : merged.page],
  ];

  for (const [key, value] of entries) {
    if (value !== null && value !== undefined && String(value).trim() !== "") {
      params.set(key, String(value).trim());
    }
  }

  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function getPublishedInventory(
  inventory: readonly PropertyRecord[],
): PropertyRecord[] {
  return inventory.filter(
    (record) => record.published && record.availability !== "withdrawn",
  );
}

/**
 * Returns up to `limit` published, active properties explicitly flagged as
 * featured, deterministically ordered by `featuredOrder` ascending and then
 * `updatedAt` descending.
 */
export function getFeaturedProperties(
  inventory: readonly PropertyRecord[],
  limit = 3,
): PropertyRecord[] {
  if (limit <= 0) return [];
  return getPublishedInventory(inventory)
    .filter((record) => record.featured === true)
    .sort((a, b) => {
      const orderA =
        typeof a.featuredOrder === "number" && Number.isFinite(a.featuredOrder)
          ? a.featuredOrder
          : Number.MAX_SAFE_INTEGER;
      const orderB =
        typeof b.featuredOrder === "number" && Number.isFinite(b.featuredOrder)
          ? b.featuredOrder
          : Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) return orderA - orderB;
      return b.updatedAt.localeCompare(a.updatedAt);
    })
    .slice(0, limit);
}

export function matchesPropertyCategory(
  record: PropertyRecord,
  category: PropertyCategoryGroup,
): boolean {
  return (
    record.category === category ||
    (record.secondaryCategories?.includes(category) ?? false)
  );
}

export function computeInventoryCapabilities(
  published: readonly PropertyRecord[],
): InventoryCapabilities {
  const categories = new Set<PropertyCategoryGroup>();
  const types = new Set<string>();
  const locations = new Set<string>();
  const priceBases = new Set<Exclude<PropertyPriceBasis, "on-request">>();
  const areaUnits = new Set<PropertyAreaUnit>();

  for (const record of published) {
    categories.add(record.category);
    if (record.secondaryCategories) {
      for (const secondary of record.secondaryCategories) {
        categories.add(secondary);
      }
    }
    types.add(record.propertyType);
    locations.add(record.locality.toLowerCase());
    locations.add(record.region.toLowerCase());
    if (
      record.price.basis !== "on-request" &&
      typeof record.price.amount === "number" &&
      Number.isFinite(record.price.amount)
    ) {
      priceBases.add(record.price.basis);
    }
    if (
      typeof record.extent.amount === "number" &&
      Number.isFinite(record.extent.amount)
    ) {
      areaUnits.add(record.extent.unit);
    }
  }

  return {
    totalPublished: published.length,
    availableCategories: Array.from(categories),
    availableTypes: Array.from(types),
    availableLocations: Array.from(locations),
    comparablePriceBases: Array.from(priceBases),
    availableAreaUnits: Array.from(areaUnits),
  };
}

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return "";
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, "")} Cr`;
  }
  if (amount >= 100000) {
    const lakh = amount / 100000;
    return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(2).replace(/\.?0+$/, "")} L`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPropertyPrice(record: PropertyRecord): {
  primary: string;
  basisLabel: string | null;
} {
  if (
    record.price.basis === "on-request" ||
    typeof record.price.amount !== "number" ||
    !Number.isFinite(record.price.amount)
  ) {
    return { primary: "Price on request", basisLabel: null };
  }

  return {
    primary: formatINR(record.price.amount),
    basisLabel: PRICE_BASIS_SHORT[record.price.basis],
  };
}

export function formatPropertyExtent(extent: PropertyRecord["extent"]): string {
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(extent.amount);

  switch (extent.unit) {
    case "acre":
      return `${formatted} ${extent.amount === 1 ? "acre" : "acres"}`;
    case "gunta":
      return `${formatted} gunta`;
    case "sq-ft":
      return `${formatted} sq ft`;
    case "sq-m":
      return `${formatted} sq m`;
  }
}

export function formatPropertyLocation(record: PropertyRecord): string {
  if (record.permittedLocationLabel) {
    return record.permittedLocationLabel;
  }
  if (record.locality && record.region && record.locality !== record.region) {
    return `${record.locality}, ${record.region}`;
  }
  return record.locality || record.region;
}

export function buildActiveFilterChips(
  state: PropertyQueryState,
  lockedCategory?: PropertyCategoryGroup,
): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];

  if (state.q) {
    chips.push({
      key: "q",
      label: "Keyword",
      value: state.q,
      removeParams: { q: "", page: "1" },
    });
  }

  if (!lockedCategory && state.category) {
    chips.push({
      key: "category",
      label: "Category",
      value: getCategoryBySlug(state.category)?.label ?? state.category,
      removeParams: { category: "", page: "1" },
    });
  }

  if (state.type) {
    chips.push({
      key: "type",
      label: "Property type",
      value: getPropertyTypeLabel(state.type) ?? state.type,
      removeParams: { type: "", page: "1" },
    });
  }

  if (state.location) {
    chips.push({
      key: "location",
      label: "Location",
      value: getLocationLabel(state.location) ?? state.location,
      removeParams: { location: "", page: "1" },
    });
  }

  if (state.priceBasis) {
    const basisText = PRICE_BASIS_LABELS[state.priceBasis];
    if (state.minPrice !== null || state.maxPrice !== null) {
      const minStr = state.minPrice !== null ? formatINR(state.minPrice) : "Any";
      const maxStr = state.maxPrice !== null ? formatINR(state.maxPrice) : "Any";
      chips.push({
        key: "priceRange",
        label: `Budget (${basisText})`,
        value: `${minStr} – ${maxStr}`,
        removeParams: {
          priceBasis: "",
          minPrice: "",
          maxPrice: "",
          sort: state.sort === "newest" ? "newest" : "newest",
          page: "1",
        },
      });
    } else {
      chips.push({
        key: "priceBasis",
        label: "Price basis",
        value: basisText,
        removeParams: { priceBasis: "", sort: "newest", page: "1" },
      });
    }
  }

  if (state.areaUnit && (state.minArea !== null || state.maxArea !== null)) {
    const unitLabel = AREA_UNIT_LABELS[state.areaUnit].toLowerCase();
    const minStr = state.minArea !== null ? String(state.minArea) : "Any";
    const maxStr = state.maxArea !== null ? String(state.maxArea) : "Any";
    chips.push({
      key: "areaRange",
      label: "Extent",
      value: `${minStr} – ${maxStr} ${unitLabel}`,
      removeParams: { areaUnit: "", minArea: "", maxArea: "", page: "1" },
    });
  }

  return chips;
}

export function queryProperties(
  inventory: readonly PropertyRecord[],
  state: PropertyQueryState,
  lockedCategory?: PropertyCategoryGroup,
  pageSize: number = PROPERTIES_PAGE_SIZE,
): PropertyQueryResult {
  const published = getPublishedInventory(inventory);
  const capabilities = computeInventoryCapabilities(published);

  // Scoped base slice respects locked category page first (primary or secondary classification)
  const scoped = lockedCategory
    ? published.filter((record) => matchesPropertyCategory(record, lockedCategory))
    : published;

  const normalizedQuery = state.q.trim().toLowerCase();

  let filtered = scoped.filter((record) => {
    if (
      !lockedCategory &&
      state.category &&
      !matchesPropertyCategory(record, state.category)
    ) {
      return false;
    }

    if (state.type && record.propertyType !== state.type) {
      return false;
    }

    if (state.location) {
      const targetTerms = expandLocationAliases(state.location);
      const locationHaystack = [
        record.locality,
        record.region,
        record.permittedLocationLabel ?? "",
        record.locationDetails?.district ?? "",
        ...(record.locationDetails?.nearbyTowns ?? []),
      ]
        .join(" ")
        .toLowerCase();
      const locMatches = targetTerms.some((term) =>
        locationHaystack.includes(term),
      );
      if (!locMatches) return false;
    }

    if (normalizedQuery) {
      const isExactId = record.id.toLowerCase() === normalizedQuery;
      if (!isExactId) {
        const haystack = [
          record.id,
          record.title,
          record.description,
          record.locality,
          record.region,
          record.permittedLocationLabel ?? "",
          record.locationDetails?.district ?? "",
          ...(record.locationDetails?.nearbyTowns ?? []),
          record.propertyType,
          getPropertyTypeLabel(record.propertyType) ?? "",
          getCategoryBySlug(record.category)?.label ?? "",
          ...(record.secondaryCategories ?? []).map(
            (cat) => getCategoryBySlug(cat)?.label ?? cat,
          ),
          ...(record.attributes ?? []),
          record.siteDetails?.cropsOrInfrastructure ?? "",
          record.siteDetails?.roadAccess ?? "",
          record.siteDetails?.water ?? "",
          record.siteDetails?.buildings ?? "",
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(normalizedQuery)) {
          const tokens = normalizedQuery
            .split(/[\s,–—-]+/)
            .map((t) => t.trim())
            .filter((t) => t.length > 0 && !SEARCH_STOP_WORDS.has(t));

          if (tokens.length === 0) return false;

          const allTokensMatch = tokens.every((token) => {
            const variants = expandSearchToken(token);
            return variants.some((variant) => haystack.includes(variant));
          });
          if (!allTokensMatch) return false;
        }
      }
    }

    // Strict price-basis filtering: never compare mixed price bases or treat unknown as 0
    if (state.priceBasis) {
      if (record.price.basis !== state.priceBasis) return false;
      if (
        typeof record.price.amount !== "number" ||
        !Number.isFinite(record.price.amount)
      ) {
        return false;
      }
      if (state.minPrice !== null && record.price.amount < state.minPrice) {
        return false;
      }
      if (state.maxPrice !== null && record.price.amount > state.maxPrice) {
        return false;
      }
    }

    // Strict unit-matching extent filtering: never compare mixed area units or treat unknown as 0
    if (state.areaUnit && (state.minArea !== null || state.maxArea !== null)) {
      if (record.extent.unit !== state.areaUnit) return false;
      if (
        typeof record.extent.amount !== "number" ||
        !Number.isFinite(record.extent.amount)
      ) {
        return false;
      }
      if (state.minArea !== null && record.extent.amount < state.minArea) {
        return false;
      }
      if (state.maxArea !== null && record.extent.amount > state.maxArea) {
        return false;
      }
    }

    return true;
  });

  // Determine whether comparable price sorting is validly available
  const activePriceBasis: Exclude<PropertyPriceBasis, "on-request"> | null =
    state.priceBasis ||
    (capabilities.comparablePriceBases.length === 1
      ? capabilities.comparablePriceBases[0]
      : null);

  const comparableCount = activePriceBasis
    ? filtered.filter(
        (r) =>
          r.price.basis === activePriceBasis &&
          typeof r.price.amount === "number" &&
          Number.isFinite(r.price.amount),
      ).length
    : 0;

  const priceSortEnabled = Boolean(activePriceBasis && comparableCount >= 2);

  if (normalizedQuery) {
    // Pin exact Property ID matches ahead of fuzzy keyword matches
    filtered = [...filtered].sort((a, b) => {
      const aExact = a.id.toLowerCase() === normalizedQuery ? 1 : 0;
      const bExact = b.id.toLowerCase() === normalizedQuery ? 1 : 0;
      if (aExact !== bExact) return bExact - aExact;
      if (
        priceSortEnabled &&
        activePriceBasis &&
        (state.sort === "price-asc" || state.sort === "price-desc")
      ) {
        const dir = state.sort === "price-asc" ? 1 : -1;
        const aComparable =
          a.price.basis === activePriceBasis &&
          typeof a.price.amount === "number";
        const bComparable =
          b.price.basis === activePriceBasis &&
          typeof b.price.amount === "number";
        if (aComparable && !bComparable) return -1;
        if (!aComparable && bComparable) return 1;
        if (aComparable && bComparable) {
          return ((a.price.amount ?? 0) - (b.price.amount ?? 0)) * dir;
        }
      }
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  } else if (
    priceSortEnabled &&
    activePriceBasis &&
    (state.sort === "price-asc" || state.sort === "price-desc")
  ) {
    const dir = state.sort === "price-asc" ? 1 : -1;
    filtered = [...filtered].sort((a, b) => {
      const aComparable =
        a.price.basis === activePriceBasis &&
        typeof a.price.amount === "number";
      const bComparable =
        b.price.basis === activePriceBasis &&
        typeof b.price.amount === "number";
      if (aComparable && !bComparable) return -1;
      if (!aComparable && bComparable) return 1;
      if (aComparable && bComparable) {
        return ((a.price.amount ?? 0) - (b.price.amount ?? 0)) * dir;
      }
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  } else {
    filtered = [...filtered].sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    );
  }

  const totalCount = filtered.length;
  const totalPages = totalCount > 0 ? Math.ceil(totalCount / pageSize) : 0;
  const safePage = totalPages > 0 ? Math.min(state.page, totalPages) : 1;
  const start = (safePage - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);
  const activeChips = buildActiveFilterChips(state, lockedCategory);

  return {
    items,
    totalCount,
    totalPublished: published.length,
    page: safePage,
    pageSize,
    totalPages,
    hasActiveFilters: activeChips.length > 0,
    priceSortEnabled,
    activePriceBasis,
    activeChips,
    capabilities,
  };
}

export const AVAILABILITY_LABELS: Record<
  PropertyRecord["availability"],
  string
> = {
  available: "Available",
  "under-review": "Under review",
  sold: "Sold",
  withdrawn: "Currently unavailable",
};

export const REVIEW_STATUS_LABELS: Record<
  "completed" | "in-progress" | "pending" | "not-performed",
  string
> = {
  completed: "Review recorded",
  "in-progress": "In progress",
  pending: "Pending",
  "not-performed": "Not performed",
};

export interface PropertyLookupResult {
  record: PropertyRecord;
  isCanonicalSlug: boolean;
  isUnavailable: boolean;
}

/**
 * Resolves a published property by canonical slug or property ID.
 * Unpublished records are treated as not found.
 * Withdrawn records return `isUnavailable: true` so the page can display an
 * explicit unavailable state instead of pretending the record never existed.
 */
export function findPropertyBySlugOrId(
  inventory: readonly PropertyRecord[],
  slugOrId: string,
): PropertyLookupResult | null {
  const needle = slugOrId.trim().toLowerCase();
  if (!needle) return null;

  const record = inventory.find(
    (item) =>
      item.published &&
      (item.slug.toLowerCase() === needle || item.id.toLowerCase() === needle),
  );

  if (!record) return null;

  return {
    record,
    isCanonicalSlug: record.slug === slugOrId,
    isUnavailable: record.availability === "withdrawn",
  };
}

/**
 * Returns related published, active listings from the same category.
 * Returns an empty array when no other approved listings exist.
 */
export function getRelatedProperties(
  inventory: readonly PropertyRecord[],
  current: PropertyRecord,
  limit = 3,
): PropertyRecord[] {
  return getPublishedInventory(inventory)
    .filter(
      (item) =>
        item.id !== current.id &&
        matchesPropertyCategory(item, current.category) &&
        item.availability !== "sold",
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function buildPropertyEnquiryHref(
  property: PropertyRecord,
  intent: "enquiry" | "site-visit",
): string {
  const params = new URLSearchParams();
  params.set("intent", intent);
  params.set("propertyId", property.id);
  params.set("propertyTitle", property.title);
  return `/contact?${params.toString()}`;
}

