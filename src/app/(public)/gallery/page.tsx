import type { Metadata } from "next";
import { DEFAULT_GALLERY } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/shared/container";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and moments from Expo Ghazipur events and preparations.",
};

export const revalidate = 60;

async function getGalleryImages() {
  try {
    const images = await prisma.galleryImage.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    if (images.length > 0) {
      return images.map((img) => ({
        title: img.title,
        url: img.url,
        alt: img.alt,
      }));
    }
  } catch {
    // Fall back to defaults when DB is unavailable
  }
  return [...DEFAULT_GALLERY];
}

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Gallery"
            title="Moments from the expo ecosystem"
            description="A visual look at networking, showcases and the energy of multi-field trade events."
            className="mb-12"
          />
        </FadeIn>
        <GalleryGrid images={images} />
      </Container>
    </section>
  );
}
