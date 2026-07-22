import type { Metadata } from "next";
import { ABOUT } from "@/lib/constants";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaSection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "About Expo",
  description:
    "Mission, vision and objectives of International & Multi-Field Expo Ghazipur 2026.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-white py-16 sm:py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="About Expo"
              title="International & Multi-Field Expo Ghazipur 2026"
              description={ABOUT.summary}
            />
          </FadeIn>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn className="space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-foreground">Mission</h2>
                <p className="leading-relaxed text-muted-foreground">{ABOUT.mission}</p>
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-foreground">Vision</h2>
                <p className="leading-relaxed text-muted-foreground">{ABOUT.vision}</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h2 className="text-2xl font-semibold text-foreground">Objectives</h2>
              <ul className="mt-6 space-y-4">
                {ABOUT.objectives.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-l-2 border-primary pl-4 text-muted-foreground leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
