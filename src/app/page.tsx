import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { FeaturedPropertiesSection } from "@/components/sections/FeaturedPropertiesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PROPERTY_INVENTORY } from "@/data/properties";
import { getFeaturedProperties } from "@/lib/properties";
import {
  buildPageMetadata,
  DEFAULT_SOCIAL_TITLE,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: DEFAULT_SOCIAL_TITLE,
  absoluteTitle: true,
  description:
    "Discover coffee estates, tea estates, agricultural land, homestays, resorts, commercial properties, and development land across Karnataka with ARP Properties.",
  path: "/",
});

export default function HomePage() {
  const featuredProperties = getFeaturedProperties(PROPERTY_INVENTORY, 3);

  return (
    <main id="main-content" className="flex flex-1 flex-col bg-ivory">
      <HeroSection />
      <FeaturedPropertiesSection properties={featuredProperties} />
      <ExpertiseSection />
      <AboutSection />
    </main>
  );
}
