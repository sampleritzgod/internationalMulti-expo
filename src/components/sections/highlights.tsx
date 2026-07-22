import { HIGHLIGHTS } from "@/lib/constants";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";

export function HighlightsSection() {
  return (
    <section className="border-y border-border bg-[#F8FAF9] py-20 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Expo Highlights"
            title="What to expect in Ghazipur 2026"
            description="A focused three-day programme built for exhibitors, buyers, startups and investors."
            className="mb-12"
          />
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => (
            <FadeIn key={item.label} delay={index * 0.04}>
              <article className="h-full rounded-lg border border-border bg-white p-6 transition-colors hover:border-primary/40">
                <p className="text-sm font-medium text-primary">{item.label}</p>
                <p className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                  {item.value}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
