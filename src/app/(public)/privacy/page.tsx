import type { Metadata } from "next";
import { Container } from "@/components/shared/container";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.shortName}.`,
};

export default function PrivacyPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="prose prose-neutral max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Last updated: July 2026. This policy explains how {SITE.shortName} collects and
          uses information submitted through this website.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Information we collect</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          When you submit the contact or exhibitor registration forms, we collect details
          such as your name, company, email address, phone number and message content.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">How we use information</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          We use submitted information to respond to enquiries, process exhibitor
          registrations, improve event operations and communicate relevant updates about
          the expo.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Data retention</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Registration and contact records are retained for event administration and follow-up.
          You may request correction or deletion by emailing {SITE.email}.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Contact</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          For privacy questions, contact us at {SITE.email}.
        </p>
      </Container>
    </section>
  );
}
