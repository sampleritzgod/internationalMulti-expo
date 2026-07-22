"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { INDUSTRIES, STALL_PLANS } from "@/lib/constants";
import { exhibitorSchema, type ExhibitorFormValues } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ExhibitorForm() {
  const searchParams = useSearchParams();
  const stallParam = searchParams.get("stall");
  const initialStall =
    stallParam === "standard" || stallParam === "premium" || stallParam === "custom"
      ? stallParam
      : "standard";

  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ExhibitorFormValues>({
    resolver: zodResolver(exhibitorSchema),
    defaultValues: {
      company: "",
      owner: "",
      email: "",
      phone: "",
      industry: "",
      stallType: initialStall,
    },
  });

  async function onSubmit(values: ExhibitorFormValues) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/exhibitors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit registration");
      }
      toast.success("Registration submitted. Our team will contact you shortly.");
      reset({
        company: "",
        owner: "",
        email: "",
        phone: "",
        industry: "",
        stallType: "standard",
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Company *</Label>
          <Input
            id="company"
            autoComplete="organization"
            aria-invalid={!!errors.company}
            className="h-10"
            {...register("company")}
          />
          {errors.company ? (
            <p className="text-sm text-destructive">{errors.company.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="owner">Owner / Contact Person *</Label>
          <Input
            id="owner"
            autoComplete="name"
            aria-invalid={!!errors.owner}
            className="h-10"
            {...register("owner")}
          />
          {errors.owner ? (
            <p className="text-sm text-destructive">{errors.owner.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="exhibitor-email">Email *</Label>
          <Input
            id="exhibitor-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className="h-10"
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="exhibitor-phone">Phone *</Label>
          <Input
            id="exhibitor-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            className="h-10"
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="text-sm text-destructive">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="industry">Industry *</Label>
        <select
          id="industry"
          className={cn(
            "h-10 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none",
            "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
            errors.industry && "border-destructive"
          )}
          aria-invalid={!!errors.industry}
          {...register("industry")}
        >
          <option value="">Select an industry</option>
          {INDUSTRIES.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
        {errors.industry ? (
          <p className="text-sm text-destructive">{errors.industry.message}</p>
        ) : null}
      </div>

      <div className="space-y-3">
        <Label>Stall Type *</Label>
        <Controller
          name="stallType"
          control={control}
          render={({ field }) => (
            <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Stall type">
              {STALL_PLANS.map((plan) => (
                <label
                  key={plan.id}
                  className={cn(
                    "cursor-pointer rounded-lg border p-4 transition-colors hover:border-primary/50",
                    field.value === plan.id
                      ? "border-primary bg-[#E8F5EE]"
                      : "border-border"
                  )}
                >
                  <input
                    type="radio"
                    className="sr-only"
                    value={plan.id}
                    checked={field.value === plan.id}
                    onChange={() => field.onChange(plan.id)}
                  />
                  <span className="block text-sm font-semibold text-foreground">
                    {plan.name}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {plan.size}
                  </span>
                </label>
              ))}
            </div>
          )}
        />
        {errors.stallType ? (
          <p className="text-sm text-destructive">{errors.stallType.message}</p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="min-w-[180px]">
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
            Submitting…
          </>
        ) : (
          "Submit Registration"
        )}
      </Button>
    </form>
  );
}
