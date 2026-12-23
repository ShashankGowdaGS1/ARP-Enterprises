import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PropertyDiscoverySection } from "@/components/sections/PropertyDiscoverySection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "ARP Enterprises — Real Estate & Property Services in Karnataka",
  absoluteTitle: true,
  description:
    "Discover estates, agricultural land, residential, hospitality, commercial, development, construction, and property management services across Karnataka.",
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
