"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import type { GalleryImage } from "@/lib/data/gallery";
import { buildWhatsAppEnquiryLink, contactDetails } from "@/lib/data/site-config";

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface GalleryLightboxProps {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function GalleryLightbox({ images, index, onClose, onNavigate }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const isOpen = index !== null;
  const count = images.length;

  const goNext = () => {
    if (index === null) return;
    onNavigate((index + 1) % count);
  };
  const goPrev = () => {
    if (index === null) return;
    onNavigate((index - 1 + count) % count);
  };

  useEffect(() => {
    if (!isOpen) return;
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <AnimatePresence>
      {index !== null ? (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${images[index].lookName} — enlarged view`}
          tabIndex={-1}
          className="fixed inset-0 z-[80] flex flex-col bg-support/95 backdrop-blur-sm focus:outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p aria-live="polite" className="text-sm text-surface/70">
              {index + 1} / {count}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="flex size-11 items-center justify-center rounded-full bg-white/10 text-surface transition-colors duration-150 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-support focus-visible:outline-none"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1 px-14 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={images[index].id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x <= -64) goNext();
                  else if (info.offset.x >= 64) goPrev();
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="relative mx-auto h-full w-full max-w-3xl cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={images[index].src}
                  alt={images[index].alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 90vw"
                  className="object-contain select-none"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous look"
              className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-surface transition-colors duration-150 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-support focus-visible:outline-none sm:left-4"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next look"
              className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-surface transition-colors duration-150 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-support focus-visible:outline-none sm:right-4"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-2xl px-4 pt-4 pb-6 text-center sm:pb-8">
            <p className="font-display text-lg tracking-tight text-surface">
              {images[index].lookName}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-surface/75">{images[index].caption}</p>
            <Button
              href={buildWhatsAppEnquiryLink(
                contactDetails.whatsappNumber,
                `the "${images[index].lookName}" look`,
              )}
              variant="gold"
              size="sm"
              className="mt-4"
              data-track="whatsapp_click"
              data-track-label="lightbox-enquiry"
            >
              <WhatsAppIcon className="size-4" aria-hidden="true" />
              Enquire About This Look
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
