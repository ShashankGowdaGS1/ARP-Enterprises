import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PropertyDiscoverySection } from "@/components/sections/PropertyDiscoverySection";
import {
  buildPageMetadata,
  DEFAULT_SOCIAL_DESCRIPTION,
  DEFAULT_SOCIAL_TITLE,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: DEFAULT_SOCIAL_TITLE,
  absoluteTitle: true,
  description: DEFAULT_SOCIAL_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-ivory">
      <HeroSection />
      <PropertyDiscoverySection />
      <ExpertiseSection />
      <AboutSection />
    </main>
  );
}
