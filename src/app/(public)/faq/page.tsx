import type { Metadata } from "next";
import { DEFAULT_FAQS } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { CtaSection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Expo Ghazipur 2026.",
};

export const revalidate = 60;

async function getFaqs() {
  try {
    const faqs = await prisma.faq.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    if (faqs.length > 0) {
      return faqs.map((f) => ({ question: f.question, answer: f.answer }));
    }
  } catch {
    // Fall back to defaults when DB is unavailable
  }
  return [...DEFAULT_FAQS];
}

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="FAQ"
              title="Answers to common questions"
              description="Everything you need to know about dates, registration and participation."
              className="mb-12"
            />
          </FadeIn>
          <FadeIn delay={0.05} className="mx-auto max-w-3xl">
            <FaqAccordion items={faqs} />
          </FadeIn>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
