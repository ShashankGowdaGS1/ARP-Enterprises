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
  ogTitle: "ARP ENTERPRISES - Coffee Estate | Tea Estate | Agricultural Land",
  description:
    "Explore coffee estates, tea estates and agricultural land across Karnataka with ARP Properties. Contact us for property details and site visits.",
  ogDescription:
    "Explore coffee estates, tea estates and agricultural land across Karnataka with ARP Properties. Contact us for property details and site visits.",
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
