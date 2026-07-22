"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  LayoutDashboard,
  Users,
  Mail,
  Images,
  HelpCircle,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/exhibitors", label: "Exhibitors", icon: Users },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/faq", label: "FAQ", icon: HelpCircle },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col border-b border-border bg-white md:w-64 md:border-r md:border-b-0">
      <div className="flex items-center justify-between border-b border-border px-4 py-4">
        <div>
          <p className="text-sm font-semibold text-foreground">Admin</p>
          <p className="text-xs text-muted-foreground">Expo Ghazipur 2026</p>
        </div>
        <UserButton />
      </div>
      <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col" aria-label="Admin">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                active
                  ? "bg-[#E8F5EE] text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-border p-3">
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "w-full justify-start"
          )}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden />
          Back to site
        </Link>
      </div>
    </aside>
  );
}
