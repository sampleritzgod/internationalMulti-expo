import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { assertAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Block anyone who is not the allowlisted admin email.
  await assertAdminPage();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9] md:flex-row">
      <AdminSidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
    </div>
  );
}
