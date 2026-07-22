import Link from "next/link";
import { Download } from "lucide-react";
import { SITE } from "@/lib/constants";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="border-b border-border bg-white">
      <Container className="py-20 sm:py-28 lg:py-32">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium tracking-wide text-primary uppercase">
            {SITE.dates} · {SITE.location}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {SITE.name}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            {SITE.tagline}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/become-exhibitor"
              className={cn(buttonVariants({ size: "lg" }), "min-w-[200px]")}
            >
              Register as Exhibitor
            </Link>
            <a
              href="/brochure.pdf"
              download
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "min-w-[200px]"
              )}
            >
              <Download className="mr-1.5 h-4 w-4" aria-hidden />
              Download Brochure
            </a>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
