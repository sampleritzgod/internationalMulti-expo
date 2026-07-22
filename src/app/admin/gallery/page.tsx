import type { Metadata } from "next";
import { GalleryAdmin } from "@/components/admin/gallery-admin";

export const metadata: Metadata = {
  title: "Manage Gallery",
};

export default function AdminGalleryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Gallery</h1>
        <p className="mt-1 text-muted-foreground">
          Add or remove gallery images shown on the public gallery page.
        </p>
      </div>
      <GalleryAdmin />
    </div>
  );
}
