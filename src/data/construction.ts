export interface ConstructionCapability {
  id: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  wide?: boolean;
}

export interface ConstructionStage {
  id: string;
  step: string;
  title: string;
  description: string;
}

export const CONSTRUCTION_HERO_MEDIA = {
  src: "/images/construction/construction-hero.webp",
  alt: "Contemporary South Indian courtyard pavilion built with board-formed concrete, dressed granite, and oiled teak beside a reflective water strip surrounded by Karnataka hillside greenery",
  width: 1344,
  height: 756,
} as const;

/**
 * Distinct illustrative architectural photographs representing each capability.
 * None of these images represent completed ARP projects.
 */
export const CONSTRUCTION_CAPABILITIES: readonly ConstructionCapability[] = [
  {
    id: "residential",
    title: "Residential",
    description: "Residential houses, villas and farmhouses.",
    wide: true,
    image: {
      src: "/images/properties/residential-hospitality.webp",
      alt: "Illustrative contemporary tropical villa with natural stone walls, tiled roof, timber verandah, and landscaped garden",
      width: 627,
      height: 627,
    },
  },
  {
    id: "hospitality",
    title: "Hospitality",
    description: "Homestays, resorts and hospitality developments.",
    image: {
      src: "/images/hero/western-ghats-estate.webp",
      alt: "Illustrative stone, timber, and glass estate retreat nestled in misty Western Ghats hills",
      width: 1152,
      height: 864,
    },
  },
  {
    id: "commercial",
    title: "Commercial",
    description: "Commercial buildings and business spaces.",
    image: {
      src: "/images/properties/commercial-properties.webp",
      alt: "Illustrative stone-clad contemporary commercial building with wide glazing and landscaped plaza",
      width: 627,
      height: 627,
    },
  },
  {
    id: "estate-infrastructure",
    title: "Estate Infrastructure",
    description: "Land development, estate infrastructure and renovation.",
    wide: true,
    image: {
      src: "/images/services/property-expertise.webp",
      alt: "Illustrative Karnataka hillside estate development with granite retaining walls, terraced lawns, stone-and-timber pavilions, and a timber frame under construction",
      width: 1344,
      height: 756,
    },
  },
] as const;

export const CONSTRUCTION_STAGES: readonly ConstructionStage[] = [
  {
    id: "requirements",
    step: "01",
    title: "Understand project requirements",
    description:
      "Clarify goals, site context, space requirements and intended use before planning begins.",
  },
  {
    id: "planning",
    step: "02",
    title: "Planning and development coordination",
    description:
      "Coordinate layouts, technical inputs, approvals workflow and execution scope with relevant contractors, engineers and professionals.",
  },
  {
    id: "execution",
    step: "03",
    title: "Construction execution support",
    description:
      "Support ongoing site coordination, progress reviews and alignment with agreed project specifications.",
  },
  {
    id: "handover",
    step: "04",
    title: "Completion and handover",
    description:
      "Conduct final walkthroughs, review completion items and support an orderly handover.",
  },
] as const;

export const CONSTRUCTION_ENQUIRY_HREF = "/contact?intent=construction";
