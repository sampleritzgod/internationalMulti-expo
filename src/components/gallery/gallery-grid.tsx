"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export type GalleryItem = {
  title: string;
  url: string;
  alt: string;
};

export function GalleryGrid({ images }: { images: GalleryItem[] }) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <FadeIn key={`${image.url}-${index}`} delay={index * 0.03}>
            <button
              type="button"
              onClick={() => setActive(image)}
              className={cn(
                "group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted text-left",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              )}
              aria-label={`View ${image.title}`}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-opacity group-hover:opacity-90"
                loading="lazy"
              />
              <span className="absolute inset-x-0 bottom-0 bg-black/50 px-3 py-2 text-sm font-medium text-white">
                {image.title}
              </span>
            </button>
          </FadeIn>
        ))}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 rounded-md bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            onClick={() => setActive(null)}
            aria-label="Close preview"
            autoFocus
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative h-[70vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.url}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
            <p className="absolute inset-x-0 bottom-0 bg-black/60 px-4 py-3 text-center text-sm text-white">
              {active.title}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
