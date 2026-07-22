import Link from "next/link";
import { INDUSTRIES } from "@/lib/constants";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

export function IndustriesGrid({
  limit,
  showCta = true,
}: {
  limit?: number;
  showCta?: boolean;
}) {
  const items = limit ? INDUSTRIES.slice(0, limit) : INDUSTRIES;

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Industries"
            title="Sectors represented at the expo"
            description="Eleven focus industries spanning production, services, trade and innovation."
            className="mb-12"
          />
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <FadeIn key={industry.name} delay={index * 0.03}>
                <article className="h-full rounded-lg border border-border p-6 transition-colors hover:border-primary/40">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#E8F5EE] text-primary">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {industry.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>

        {showCta && limit ? (
          <div className="mt-10 text-center">
            <Link
              href="/industries"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              View all industries
            </Link>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
