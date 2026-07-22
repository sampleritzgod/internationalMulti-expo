"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";
import { faqSchema, type FaqFormValues } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type Faq = FaqFormValues & { id: string };

export function FaqAdmin() {
  const [items, setItems] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FaqFormValues>({
    resolver: zodResolver(faqSchema),
    defaultValues: { question: "", answer: "", order: 0 },
  });

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/faq");
      if (!res.ok) throw new Error();
      setItems(await res.json());
    } catch {
      toast.error("Could not load FAQs");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(values: FaqFormValues) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed");
      }
      toast.success("FAQ added");
      reset();
      load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to add FAQ");
    } finally {
      setSubmitting(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this FAQ?")) return;
    try {
      const res = await fetch(`/api/admin/faq?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Failed to delete");
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-lg border border-border p-5"
      >
        <div className="space-y-2">
          <Label htmlFor="question">Question</Label>
          <Input id="question" className="h-10" {...register("question")} />
          {errors.question ? (
            <p className="text-sm text-destructive">{errors.question.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="answer">Answer</Label>
          <Textarea id="answer" rows={4} {...register("answer")} />
          {errors.answer ? (
            <p className="text-sm text-destructive">{errors.answer.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="faq-order">Order</Label>
          <Input
            id="faq-order"
            type="number"
            className="h-10 max-w-[160px]"
            {...register("order", { valueAsNumber: true })}
          />
        </div>
        <Button type="submit" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving…
            </>
          ) : (
            "Add FAQ"
          )}
        </Button>
      </form>

      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      ) : items.length === 0 ? (
        <p className="text-muted-foreground">
          No FAQs in the database yet. Public FAQ page falls back to defaults.
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-lg border border-border p-4"
            >
              <div>
                <p className="font-medium">{item.question}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.answer}</p>
              </div>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => remove(item.id)}
                aria-label="Delete FAQ"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
