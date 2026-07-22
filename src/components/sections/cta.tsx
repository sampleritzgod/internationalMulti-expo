import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export function CtaSection() {
  return (
    <section className="border-t border-border bg-[#F8FAF9] py-20 sm:py-24">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Ready to exhibit in Ghazipur?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Secure your stall and connect with buyers, investors and partners across
            eleven industries.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/become-exhibitor"
              className={cn(buttonVariants({ size: "lg" }), "min-w-[180px]")}
            >
              Become an Exhibitor
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "min-w-[180px]"
              )}
            >
              Contact Us
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
