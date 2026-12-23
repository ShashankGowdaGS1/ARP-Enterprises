import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PropertyDiscoverySection } from "@/components/sections/PropertyDiscoverySection";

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
