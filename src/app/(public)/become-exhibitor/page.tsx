import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { ExhibitorForm } from "@/components/forms/exhibitor-form";

export const metadata: Metadata = {
  title: "Become Exhibitor",
  description:
    "Register as an exhibitor for International & Multi-Field Expo Ghazipur 2026.",
};

export default function BecomeExhibitorPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <SectionHeading
              eyebrow="Become Exhibitor"
              title="Register your company for Expo Ghazipur 2026"
              description="Submit your details and preferred stall type. Our team will confirm availability and next steps."
              className="mb-10"
            />
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="rounded-lg border border-border p-6 sm:p-8">
              <Suspense fallback={<p className="text-muted-foreground">Loading form…</p>}>
                <ExhibitorForm />
              </Suspense>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
