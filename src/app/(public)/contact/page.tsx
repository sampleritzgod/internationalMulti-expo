import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Expo Ghazipur 2026 organising team.",
};

export default function ContactPage() {
  const mapUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ??
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57450.0!2d83.56!3d25.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991f5f5f5f5f5f5%3A0x0!2sGhazipur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1";

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title="Get in touch with the organising team"
            description="Reach out for stall bookings, partnerships, media or general enquiries."
            className="mb-12"
          />
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn className="space-y-8">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-primary">Phone</p>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-lg text-foreground hover:text-primary"
                >
                  {SITE.phone}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-primary">Email</p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-1 block text-lg text-foreground hover:text-primary"
                >
                  {SITE.email}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-primary">Location</p>
                <p className="mt-1 text-lg leading-relaxed text-foreground">
                  {SITE.address}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-border">
              <iframe
                title="Expo location map — Ghazipur"
                src={mapUrl}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.06}>
            <div className="rounded-lg border border-border p-6 sm:p-8">
              <h2 className="mb-6 text-xl font-semibold text-foreground">
                Send a message
              </h2>
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
