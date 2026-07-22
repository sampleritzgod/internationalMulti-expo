import Link from "next/link";
import { ABOUT } from "@/lib/constants";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

export function AboutPreview() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <SectionHeading
              eyebrow="About the Expo"
              title="A platform for trade, innovation and growth"
              description={ABOUT.summary}
            />
            <Link
              href="/about"
              className={cn(buttonVariants({ variant: "outline" }), "mt-8")}
            >
              Learn more about the expo
            </Link>
          </FadeIn>

          <FadeIn delay={0.1} className="space-y-8">
            <div className="space-y-2 border-l-2 border-primary pl-5">
              <h3 className="text-lg font-semibold text-foreground">Mission</h3>
              <p className="text-muted-foreground leading-relaxed">{ABOUT.mission}</p>
            </div>
            <div className="space-y-2 border-l-2 border-primary pl-5">
              <h3 className="text-lg font-semibold text-foreground">Vision</h3>
              <p className="text-muted-foreground leading-relaxed">{ABOUT.vision}</p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
