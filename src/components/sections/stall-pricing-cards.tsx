import Link from "next/link";
import { Check } from "lucide-react";
import { STALL_PLANS } from "@/lib/constants";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

export function StallPricingCards({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        {showHeading ? (
          <FadeIn>
            <SectionHeading
              eyebrow="Stall Pricing"
              title="Choose the right presence for your brand"
              description="Transparent packages with clear facilities. Custom pavilion quotes available on request."
              className="mb-12"
            />
          </FadeIn>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-3">
          {STALL_PLANS.map((plan, index) => (
            <FadeIn key={plan.id} delay={index * 0.06}>
              <article
                className={cn(
                  "flex h-full flex-col rounded-lg border bg-white p-6 sm:p-8",
                  plan.featured
                    ? "border-primary shadow-sm"
                    : "border-border"
                )}
              >
                {plan.featured ? (
                  <p className="mb-3 text-xs font-semibold tracking-wide text-primary uppercase">
                    Most popular
                  </p>
                ) : (
                  <div className="mb-3 h-4" aria-hidden />
                )}
                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                  {plan.price}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Size: {plan.size}</p>

                <div className="mt-6">
                  <p className="text-sm font-medium text-foreground">Facilities</p>
                  <ul className="mt-3 space-y-2.5">
                    {plan.facilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Suitable for: </span>
                  {plan.suitableFor}
                </p>

                <Link
                  href={`/become-exhibitor?stall=${plan.id}`}
                  className={cn(
                    buttonVariants({
                      variant: plan.featured ? "default" : "outline",
                      size: "lg",
                    }),
                    "mt-8 w-full"
                  )}
                >
                  Register
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
