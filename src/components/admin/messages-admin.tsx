"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Message = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export function MessagesAdmin() {
  const [items, setItems] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/messages");
      if (!res.ok) throw new Error();
      setItems(await res.json());
    } catch {
      toast.error("Could not load messages");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRead(id: string, read: boolean) {
    try {
      const res = await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, read }),
      });
      if (!res.ok) throw new Error();
      load();
    } catch {
      toast.error("Failed to update message");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await fetch(`/api/admin/messages?id=${id}`, { method: "DELETE" });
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
    return <p className="text-muted-foreground">No contact messages yet.</p>;
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-lg border border-border p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                {!item.read ? <Badge>New</Badge> : null}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.company ? `${item.company} · ` : ""}
                {item.email} · {item.phone}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {format(new Date(item.createdAt), "dd MMM yyyy, HH:mm")}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => toggleRead(item.id, !item.read)}
              >
                Mark {item.read ? "unread" : "read"}
              </Button>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => remove(item.id)}
                aria-label="Delete message"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
            {item.message}
          </p>
        </article>
      ))}
    </div>
  );
}
