import Link from "next/link";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className
      )}
      aria-label={`${SITE.shortName} home`}
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground"
        aria-hidden
      >
        EG
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-sm font-semibold text-foreground">Expo Ghazipur</span>
        <span className="text-xs text-muted-foreground">2026</span>
      </span>
    </Link>
  );
}
