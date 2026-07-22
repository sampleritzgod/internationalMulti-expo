import { auth, currentUser } from "@clerk/nextjs/server";

/**
 * Allowed admin emails (comma-separated in ADMIN_EMAIL).
 * Only these accounts can access /admin and /api/admin/*.
 */
export function getAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAIL ?? "";
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const allowed = getAdminEmails();
  if (allowed.length === 0) return false;
  return allowed.includes(email.trim().toLowerCase());
}

/** Requires a signed-in user whose primary email is in ADMIN_EMAIL. */
export async function requireAdmin() {
  const { userId } = await auth();
  if (!userId) {
    return { ok: false as const, status: 401 as const, error: "Unauthorized" };
  }

  const user = await currentUser();
  const email =
    user?.primaryEmailAddress?.emailAddress ??
    user?.emailAddresses?.[0]?.emailAddress ??
    null;

  if (!isAllowedAdminEmail(email)) {
    return {
      ok: false as const,
      status: 403 as const,
      error: "Forbidden: this account is not an admin",
    };
  }

  return { ok: true as const, userId, email: email! };
}
