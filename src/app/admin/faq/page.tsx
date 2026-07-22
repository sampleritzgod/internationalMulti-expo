import type { Metadata } from "next";
import { FaqAdmin } from "@/components/admin/faq-admin";

export const metadata: Metadata = {
  title: "Manage FAQ",
};

export default function AdminFaqPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">FAQ</h1>
        <p className="mt-1 text-muted-foreground">
          Manage frequently asked questions displayed on the FAQ page.
        </p>
      </div>
      <FaqAdmin />
    </div>
  );
}
