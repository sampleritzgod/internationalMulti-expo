import type { Metadata } from "next";
import Link from "next/link";
import { Users, Mail, Images, HelpCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Overview",
};

async function getStats() {
  try {
    const [exhibitors, unreadMessages, gallery, faqs] = await Promise.all([
      prisma.exhibitor.count(),
      prisma.contact.count({ where: { read: false } }),
      prisma.galleryImage.count(),
      prisma.faq.count(),
    ]);
    return { exhibitors, unreadMessages, gallery, faqs };
  } catch {
    return { exhibitors: 0, unreadMessages: 0, gallery: 0, faqs: 0 };
  }
}

export default async function AdminPage() {
  const stats = await getStats();

  const cards = [
    {
      label: "Exhibitor registrations",
      value: stats.exhibitors,
      href: "/admin/exhibitors",
      icon: Users,
    },
    {
      label: "Unread messages",
      value: stats.unreadMessages,
      href: "/admin/messages",
      icon: Mail,
    },
    {
      label: "Gallery images",
      value: stats.gallery,
      href: "/admin/gallery",
      icon: Images,
    },
    {
      label: "FAQ entries",
      value: stats.faqs,
      href: "/admin/faq",
      icon: HelpCircle,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage exhibitor registrations, messages, gallery and FAQs.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-lg border border-border bg-white p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <Icon className="h-4 w-4 text-primary" aria-hidden />
              </div>
              <p className="mt-3 text-3xl font-semibold text-foreground">
                {card.value}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/admin/exhibitors" className={cn(buttonVariants())}>
          Review exhibitors
        </Link>
        <Link
          href="/admin/messages"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Open messages
        </Link>
      </div>
    </div>
  );
}
