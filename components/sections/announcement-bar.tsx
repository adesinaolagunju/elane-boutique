"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <AnimatePresence initial={false}>
      {!dismissed ? (
        <motion.div
          role="region"
          aria-label="Announcement"
          className="relative overflow-hidden bg-primary text-background"
          initial={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <p className="px-12 py-2 text-center text-xs font-medium tracking-wide">
            Now booking styling appointments for the season.{" "}
            <Link
              href="/contact"
              className="text-secondary underline decoration-secondary/60 underline-offset-4 transition-colors duration-150 hover:text-surface focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none"
            >
              Reserve yours
            </Link>
          </p>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1.5 text-background/80 transition-colors duration-150 hover:bg-white/10 hover:text-surface focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
