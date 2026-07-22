import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const ex = await prisma.exhibitor.findFirst({ orderBy: { createdAt: "desc" } });
  if (ex) {
    await prisma.exhibitor.update({
      where: { id: ex.id },
      data: { status: "approved" },
    });
    console.log("approved:", ex.company);
  }

  const msg = await prisma.contact.findFirst({ orderBy: { createdAt: "desc" } });
  if (msg) {
    await prisma.contact.update({
      where: { id: msg.id },
      data: { read: true },
    });
    console.log("marked_read:", msg.name);
  }

  await prisma.galleryImage.create({
    data: {
      title: "Admin Test Shot",
      url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
      alt: "Admin added gallery image",
      order: 99,
    },
  });

  await prisma.faq.create({
    data: {
      question: "Can I change my stall type later?",
      answer:
        "Yes. Contact the organising team and we will update your booking subject to availability.",
      order: 99,
    },
  });

  console.log({
    exhibitors: await prisma.exhibitor.count(),
    approved: await prisma.exhibitor.count({ where: { status: "approved" } }),
    contacts: await prisma.contact.count(),
    unread: await prisma.contact.count({ where: { read: false } }),
    gallery: await prisma.galleryImage.count(),
    faqs: await prisma.faq.count(),
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
