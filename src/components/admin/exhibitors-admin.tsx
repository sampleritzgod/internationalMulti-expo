"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Exhibitor = {
  id: string;
  company: string;
  owner: string;
  email: string;
  phone: string;
  industry: string;
  stallType: string;
  status: string;
  createdAt: string;
};

export function ExhibitorsAdmin() {
  const [items, setItems] = useState<Exhibitor[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/exhibitors");
      if (!res.ok) throw new Error("Failed to load exhibitors");
      setItems(await res.json());
    } catch {
      toast.error("Could not load exhibitors");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch("/api/admin/exhibitors", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error();
      toast.success("Status updated");
      load();
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this registration?")) return;
    try {
      const res = await fetch(`/api/admin/exhibitors?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Failed to delete");
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading…
      </div>
    );
  }

  if (!items.length) {
    return <p className="text-muted-foreground">No exhibitor registrations yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[800px] text-left text-sm">
        <thead className="border-b border-border bg-[#F8FAF9]">
          <tr>
            <th className="px-4 py-3 font-medium">Company</th>
            <th className="px-4 py-3 font-medium">Contact</th>
            <th className="px-4 py-3 font-medium">Industry</th>
            <th className="px-4 py-3 font-medium">Stall</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3">
                <p className="font-medium">{item.company}</p>
                <p className="text-xs text-muted-foreground">{item.owner}</p>
              </td>
              <td className="px-4 py-3">
                <p>{item.email}</p>
                <p className="text-xs text-muted-foreground">{item.phone}</p>
              </td>
              <td className="px-4 py-3">{item.industry}</td>
              <td className="px-4 py-3 capitalize">{item.stallType}</td>
              <td className="px-4 py-3">
                <Badge
                  variant={
                    item.status === "approved"
                      ? "default"
                      : item.status === "rejected"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {item.status}
                </Badge>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {format(new Date(item.createdAt), "dd MMM yyyy")}
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(item.id, "approved")}
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(item.id, "rejected")}
                  >
                    Reject
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => remove(item.id)}
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
