"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";

export type GalleryImage = { src: string; alt: string };

export function LightboxGallery({
  images,
  columns = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  images: GalleryImage[];
  columns?: string;
}) {
  const [index, setIndex] = React.useState<number | null>(null);
  const open = index !== null;

  const goPrev = React.useCallback(() => {
    setIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const goNext = React.useCallback(() => {
    setIndex((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  React.useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, goPrev, goNext]);

  const current = index !== null ? images[index] : null;

  return (
    <>
      <div className={`grid grid-cols-1 gap-4 ${columns}`}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setIndex(i)}
            className="group relative h-56 overflow-hidden rounded-2xl focus-visible:outline-none"
            aria-label={`Agrandir l'image : ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Dialog
        open={open}
        onOpenChange={(v) => !v && setIndex(null)}
        labelledBy="lightbox-caption"
        className="bg-black"
      >
        {current && (
          <div className="relative flex h-[80vh] w-full items-center justify-center">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <button
              type="button"
              onClick={goPrev}
              aria-label="Image précédente"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Image suivante"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
            <p
              id="lightbox-caption"
              className="absolute bottom-0 inset-x-0 bg-black/60 px-4 py-3 text-center text-sm text-white"
            >
              {current.alt}
            </p>
          </div>
        )}
      </Dialog>
    </>
  );
}
