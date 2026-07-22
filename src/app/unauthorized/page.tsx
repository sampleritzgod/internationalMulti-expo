"use client";

import Link from "next/link";
import { useClerk } from "@clerk/nextjs";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function UnauthorizedPage() {
  const { signOut } = useClerk();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <h1 className="text-2xl font-semibold text-foreground">Access denied</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        This admin area is restricted to authorised organisers only. Your account is
        not on the allowlist.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
          Back to website
        </Link>
        <Button
          onClick={() => signOut({ redirectUrl: "/" })}
          type="button"
        >
          Sign out
        </Button>
      </div>
    </div>
  );
}
