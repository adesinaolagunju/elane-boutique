"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { CollectionCard } from "@/components/cards/collection-card";
import { EmptyState } from "@/components/ui/empty-state";
import type { Collection, CollectionCategoryId } from "@/lib/data/collections";
import { cn } from "@/lib/utils";

type Filter = CollectionCategoryId | "all";

const chipBase =
  "inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export interface CollectionsBrowserProps {
  collections: Collection[];
  categories: Array<{ id: Filter; label: string }>;
}

export function CollectionsBrowser({ collections, categories }: CollectionsBrowserProps) {
  const [active, setActive] = useState<Filter>("all");

  const visible =
    active === "all"
      ? collections
      : collections.filter((collection) => collection.category === active);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter collections by category"
        className="flex flex-wrap gap-2.5"
      >
        {categories.map((category) => {
          const selected = active === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(category.id)}
              className={cn(
                chipBase,
                selected
                  ? "border-transparent bg-primary text-background"
                  : "border-primary/20 text-support hover:border-primary hover:text-primary",
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-xs text-support/70">
        Showing {visible.length} of {collections.length} collections
      </p>

      <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((collection) => (
            <motion.div
              layout
              key={collection.slug}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <CollectionCard collection={collection} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <EmptyState
          title="Nothing here yet."
          description="This edit is being curated — check back soon, or ask us what is landing next."
          className="mt-10"
        />
      ) : null}
    </div>
  );
}
