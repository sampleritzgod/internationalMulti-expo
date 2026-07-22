import type { Metadata } from "next";
import { ExhibitorsAdmin } from "@/components/admin/exhibitors-admin";

export const metadata: Metadata = {
  title: "Manage Exhibitors",
};

export default function AdminExhibitorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Exhibitors</h1>
        <p className="mt-1 text-muted-foreground">
          Review and update exhibitor registration status.
        </p>
      </div>
      <ExhibitorsAdmin />
    </div>
  );
}
