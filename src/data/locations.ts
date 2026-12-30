/**
 * Centralized location registry for ARP Enterprises.
 *
 * Strictly separates:
 * - "active-inventory": locations with published property listings today
 * - "service-area-only": verified operating coverage without published inventory yet
 * - "pending-inventory": target SEO locations with zero confirmed inventory
 * - "state": parent regional geography
 *
 * Alternate spellings (e.g. Chikmagalur / Chikkamagaluru, Coorg / Kodagu) map
 * to a single canonical entity and MUST NEVER be represented as duplicate pages
 * or separate geographical locations.
 */

export type LocationInventoryTier =
  | "active-inventory"
  | "service-area-only"
  | "pending-inventory"
  | "state";

export interface LocationDefinition {
  slug: string;
  canonicalName: string;
  aliases: readonly string[];
  tier: LocationInventoryTier;
  isServiceArea: boolean;
  notes: string;
}

export const KARNATAKA_LOCATIONS: readonly LocationDefinition[] = [
  {
    slug: "chikkamagaluru",
    canonicalName: "Chikkamagaluru",
    aliases: ["chikkamagaluru", "chikmagalur", "chikamagalur"],
    tier: "active-inventory",
    isServiceArea: true,
    notes:
      "Primary active market (10 published listings tagged in Chikkamagaluru District). Official spelling Chikkamagaluru is canonical; Chikmagalur is supported as a search alias.",
  },
  {
    slug: "balehonnur",
    canonicalName: "Balehonnur",
    aliases: ["balehonnur"],
    tier: "active-inventory",
    isServiceArea: true,
    notes:
      "5 published listings located near Balehonnur or along Balehonnur approach roads (ARP-PROP-002, 005, 009, 013, 016).",
  },
  {
    slug: "sakleshpur",
    canonicalName: "Sakleshpur",
    aliases: ["sakleshpur", "sakaleshpur"],
    tier: "active-inventory",
    isServiceArea: true,
    notes:
      "5 published listings near Sakleshpur (ARP-PROP-004, 006, 014, 017, 018). Source records list region as Karnataka pending formal district verification.",
  },
  {
    slug: "mudigere",
    canonicalName: "Mudigere",
    aliases: ["mudigere"],
    tier: "active-inventory",
    isServiceArea: true,
    notes:
      "Head office city (street address pending publication) and 2 published listings (ARP-PROP-012 near Mudigere, ARP-PROP-018 between Mudigere and Sakleshpur).",
  },
  {
    slug: "jayapura",
    canonicalName: "Jayapura",
    aliases: ["jayapura"],
    tier: "active-inventory",
    isServiceArea: false,
    notes:
      "Referenced in ARP-PROP-013 (Balehonnur–Jayapura Road) and ARP-PROP-016 (near Balehonnur and Jayapura).",
  },
  {
    slug: "hassan",
    canonicalName: "Hassan",
    aliases: ["hassan"],
    tier: "service-area-only",
    isServiceArea: true,
    notes:
      "Approved service area; zero listings explicitly carry Hassan District verification yet (Sakleshpur records remain tagged Karnataka pending verification).",
  },
  {
    slug: "coorg-kodagu",
    canonicalName: "Coorg (Kodagu)",
    aliases: ["coorg", "kodagu", "madikeri"],
    tier: "service-area-only",
    isServiceArea: true,
    notes:
      "Single canonical region covering Coorg / Kodagu / Madikeri. Approved service coverage; zero published listings today.",
  },
  {
    slug: "bengaluru",
    canonicalName: "Bengaluru",
    aliases: ["bengaluru", "bangalore"],
    tier: "service-area-only",
    isServiceArea: true,
    notes:
      "Branch office city (street address pending publication). Zero published commercial listings (ARP-PROP-010 held due to missing mandate).",
  },
  {
    slug: "sringeri",
    canonicalName: "Sringeri",
    aliases: ["sringeri"],
    tier: "pending-inventory",
    isServiceArea: false,
    notes:
      "Referenced only as a road corridor on ARP-PROP-009 (Balehonnur–Sringeri Road). No coffee estate inventory in Sringeri.",
  },
  {
    slug: "koppa",
    canonicalName: "Koppa",
    aliases: ["koppa"],
    tier: "pending-inventory",
    isServiceArea: false,
    notes: "Target keyword location; zero verified listings.",
  },
  {
    slug: "aldur",
    canonicalName: "Aldur",
    aliases: ["aldur"],
    tier: "pending-inventory",
    isServiceArea: false,
    notes: "Target keyword location; zero verified listings.",
  },
  {
    slug: "kalasa",
    canonicalName: "Kalasa",
    aliases: ["kalasa"],
    tier: "pending-inventory",
    isServiceArea: false,
    notes: "Target keyword location; zero verified listings.",
  },
  {
    slug: "hanbal",
    canonicalName: "Hanbal",
    aliases: ["hanbal"],
    tier: "pending-inventory",
    isServiceArea: false,
    notes: "Target keyword location; zero verified listings.",
  },
  {
    slug: "belur",
    canonicalName: "Belur",
    aliases: ["belur"],
    tier: "pending-inventory",
    isServiceArea: false,
    notes: "Target keyword location; zero verified listings.",
  },
  {
    slug: "karnataka",
    canonicalName: "Karnataka",
    aliases: ["karnataka"],
    tier: "state",
    isServiceArea: true,
    notes: "State-wide operating footprint covering all 17 published listings.",
  },
] as const;

const ALIAS_TO_GROUP: ReadonlyMap<string, readonly string[]> = (() => {
  const map = new Map<string, readonly string[]>();
  for (const loc of KARNATAKA_LOCATIONS) {
    for (const alias of loc.aliases) {
      map.set(alias.toLowerCase(), loc.aliases);
    }
  }
  return map;
})();

/**
 * Stop-words stripped during natural-language property searches so phrases
 * such as "Coffee estate near Sakleshpur" match genuine property records.
 */
export const SEARCH_STOP_WORDS: ReadonlySet<string> = new Set([
  "a",
  "an",
  "and",
  "at",
  "by",
  "for",
  "from",
  "in",
  "near",
  "of",
  "on",
  "or",
  "sale",
  "the",
  "to",
  "with",
]);

/**
 * Expands a location filter or search token to include canonical & alternate
 * spellings (e.g. "chikmagalur" -> ["chikkamagaluru", "chikmagalur", "chikamagalur"]).
 */
export function expandLocationAliases(term: string): readonly string[] {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return [];
  return ALIAS_TO_GROUP.get(normalized) ?? [normalized];
}

const KEYWORD_SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ["estate", "estates", "plantation", "plantations"],
  ["homestay", "homestays"],
  ["resort", "resorts"],
];

/**
 * Expands a free-text search token with canonical location aliases and
 * narrow, factual property-noun synonyms (e.g. "plantation" <-> "estate").
 */
export function expandSearchToken(term: string): readonly string[] {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return [];
  const locGroup = ALIAS_TO_GROUP.get(normalized);
  if (locGroup) return locGroup;
  const synGroup = KEYWORD_SYNONYM_GROUPS.find((g) => g.includes(normalized));
  if (synGroup) return synGroup;
  return [normalized];
}

/**
 * Normalizes known spelling variants to a canonical slug when matching
 * structured filter selections (returns lowercased input if unmapped).
 */
export function normalizeLocationSlug(term: string): string {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return "";
  for (const loc of KARNATAKA_LOCATIONS) {
    if (loc.aliases.includes(normalized)) return loc.slug;
  }
  return normalized;
}
