import type { Metadata } from "next";
import { StallPricingCards } from "@/components/sections/stall-pricing-cards";
import { CtaSection } from "@/components/sections/cta";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Stall Pricing",
  description:
    "Standard, Premium and Custom Pavilion stall packages for Expo Ghazipur 2026.",
};

export default function StallPricingPage() {
  return (
    <>
      <section className="border-b border-border bg-white pt-16 sm:pt-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Stall Pricing"
              title="Packages designed for every scale of brand"
              description="Compare facilities and pick the stall that matches your exhibition goals."
            />
          </FadeIn>
        </Container>
      </section>
      <StallPricingCards showHeading={false} />
      <CtaSection />
    </>
  );
}
