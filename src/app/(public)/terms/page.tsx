import type { Metadata } from "next";
import { Container } from "@/components/shared/container";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE.shortName}.`,
};

export default function TermsPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Terms of Use
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Last updated: July 2026. By using this website you agree to the following terms.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Website use</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Content on this site is provided for information about {SITE.name}. Stall pricing
          and availability are subject to confirmation by the organising team.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Registrations</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Submitting an exhibitor form does not guarantee a stall until confirmed in writing
          and payment terms are completed as communicated by the organisers.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Liability</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          While we aim to keep information accurate, schedule or venue details may change.
          Organisers are not liable for decisions made solely on provisional website content.
        </p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Contact</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Questions about these terms can be sent to {SITE.email}.
        </p>
      </Container>
    </section>
  );
}
