import { PrismaClient } from "@prisma/client";
import { DEFAULT_FAQS, DEFAULT_GALLERY } from "../src/lib/constants";

const prisma = new PrismaClient();

async function main() {
  const faqCount = await prisma.faq.count();
  if (faqCount === 0) {
    await prisma.faq.createMany({
      data: DEFAULT_FAQS.map((item, index) => ({
        question: item.question,
        answer: item.answer,
        order: index,
      })),
    });
    console.log(`Seeded ${DEFAULT_FAQS.length} FAQs`);
  }

  const galleryCount = await prisma.galleryImage.count();
  if (galleryCount === 0) {
    await prisma.galleryImage.createMany({
      data: DEFAULT_GALLERY.map((item, index) => ({
        title: item.title,
        url: item.url,
        alt: item.alt,
        order: index,
      })),
    });
    console.log(`Seeded ${DEFAULT_GALLERY.length} gallery images`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
