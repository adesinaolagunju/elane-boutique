"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Camera, Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";
import { EmptyState } from "@/components/ui/empty-state";
import type { GalleryImage, GalleryOccasion } from "@/lib/data/gallery";
import { cn } from "@/lib/utils";

type Filter = GalleryOccasion | "all";

const chipBase =
  "inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export interface LookbookGalleryProps {
  images: GalleryImage[];
  occasions: GalleryOccasion[];
}

export function LookbookGallery({ images, occasions }: LookbookGalleryProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<number | null>(null);

  const filters: Filter[] = ["all", ...occasions];
  const visible = filter === "all" ? images : images.filter((image) => image.occasion === filter);

  return (
    <div>
      <div role="group" aria-label="Filter looks by occasion" className="flex flex-wrap gap-2.5">
        {filters.map((occasion) => {
          const selectedChip = filter === occasion;
          return (
            <button
              key={occasion}
              type="button"
              aria-pressed={selectedChip}
              onClick={() => setFilter(occasion)}
              className={cn(
                chipBase,
                selectedChip
                  ? "border-transparent bg-primary text-background"
                  : "border-primary/20 text-support hover:border-primary hover:text-primary",
              )}
            >
              {occasion === "all" ? "All Looks" : occasion}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-xs text-support/70">
        Showing {visible.length} of {images.length} looks
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="mt-6 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4"
        >
          {visible.map((image, imageIndex) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelected(imageIndex)}
              aria-label={`Open ${image.lookName} look in gallery viewer`}
              data-track="gallery_open"
              data-track-label={image.id}
              className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-lg border border-primary/10 bg-surface text-left shadow-soft transition-shadow duration-200 hover:shadow-lift focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:mb-4"
            >
              <span
                className={cn(
                  "relative block w-full overflow-hidden bg-support/5",
                  image.ratioClass,
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-support/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <span className="text-xs font-semibold tracking-[0.14em] text-surface uppercase">
                    {image.occasion}
                  </span>
                  <Expand className="size-4 text-surface" />
                </span>
              </span>
              <span className="block px-3 py-2.5">
                <span className="block font-display text-sm tracking-tight text-text transition-colors duration-150 group-hover:text-primary">
                  {image.lookName}
                </span>
              </span>
            </button>
          ))}
        </motion.div>
      </AnimatePresence>

      {visible.length === 0 ? (
        <EmptyState
          icon={Camera}
          title="No looks match this filter yet."
          description="New shoots land every season — check another occasion or check back soon."
          className="mt-10"
        />
      ) : null}

      <GalleryLightbox
        images={visible}
        index={selected}
        onClose={() => setSelected(null)}
        onNavigate={setSelected}
      />
    </div>
  );
}
