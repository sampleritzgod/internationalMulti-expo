import type { Metadata } from "next";
import { MessagesAdmin } from "@/components/admin/messages-admin";

export const metadata: Metadata = {
  title: "Manage Messages",
};

export default function AdminMessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
        <p className="mt-1 text-muted-foreground">
          Contact form submissions from the public website.
        </p>
      </div>
      <MessagesAdmin />
    </div>
  );
}
