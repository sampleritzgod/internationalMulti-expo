import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getAdminEmails } from "@/lib/auth";

const isAdminRoute = createRouteMatcher(["/admin(.*)", "/api/admin(.*)"]);
const isSignUpRoute = createRouteMatcher(["/sign-up(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  // Public sign-up is disabled — only the allowlisted admin may use the dashboard.
  if (isSignUpRoute(req)) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  if (!isAdminRoute(req)) {
    return NextResponse.next();
  }

  const session = await auth();
  if (!session.userId) {
    if (req.nextUrl.pathname.startsWith("/api/admin")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const signIn = new URL("/sign-in", req.url);
    signIn.searchParams.set("redirect_url", req.nextUrl.pathname);
    return NextResponse.redirect(signIn);
  }

  // Best-effort middleware allowlist when email is present in session claims.
  // Pages/APIs still enforce via requireAdmin() + currentUser().
  const claimEmail =
    (typeof session.sessionClaims?.email === "string" &&
      session.sessionClaims.email) ||
    "";

  const allowed = getAdminEmails();
  if (
    claimEmail &&
    allowed.length > 0 &&
    !allowed.includes(claimEmail.toLowerCase())
  ) {
    if (req.nextUrl.pathname.startsWith("/api/admin")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
