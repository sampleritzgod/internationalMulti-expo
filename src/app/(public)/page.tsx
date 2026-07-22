import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero";
import { AboutPreview } from "@/components/sections/about-preview";
import { HighlightsSection } from "@/components/sections/highlights";
import { EventJsonLd } from "@/components/shared/event-json-ld";

const IndustriesGrid = dynamic(() =>
  import("@/components/sections/industries-grid").then((m) => m.IndustriesGrid)
);
const StallPricingCards = dynamic(() =>
  import("@/components/sections/stall-pricing-cards").then((m) => m.StallPricingCards)
);
const CtaSection = dynamic(() =>
  import("@/components/sections/cta").then((m) => m.CtaSection)
);

export default function HomePage() {
  return (
    <>
      <EventJsonLd />
      <HeroSection />
      <AboutPreview />
      <HighlightsSection />
      <IndustriesGrid limit={6} />
      <StallPricingCards />
      <CtaSection />
    </>
  );
}
