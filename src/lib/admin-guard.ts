import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

/**
 * Server guard for all admin pages.
 * Non-admins are signed out of the admin experience.
 */
export async function assertAdminPage() {
  const result = await requireAdmin();
  if (!result.ok) {
    if (result.status === 401) {
      redirect("/sign-in");
    }
    redirect("/unauthorized");
  }
  return result;
}
