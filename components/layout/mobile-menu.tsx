"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { Container } from "@/components/ui/container";
import { contactDetails, primaryNav, siteIdentity } from "@/lib/data/site-config";
import { cn } from "@/lib/utils";

const listVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } },
};

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] flex flex-col bg-background md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <Container className="flex h-16 shrink-0 items-center justify-between border-b border-primary/10">
            <Link
              href="/"
              onClick={onClose}
              aria-label={`${siteIdentity.name} — home`}
              className="font-display text-lg tracking-tight text-text focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              {siteIdentity.name}
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex size-11 items-center justify-center rounded-full text-support transition-colors duration-150 hover:bg-support/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </Container>

          <motion.nav
            aria-label="Mobile"
            variants={listVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex flex-1 flex-col overflow-y-auto px-5 pt-6 pb-8 sm:px-8"
          >
            <motion.ul variants={listVariants} className="divide-y divide-primary/10">
              {primaryNav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <motion.li key={item.href} variants={itemVariants}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex min-h-14 items-center justify-between py-4 font-display text-3xl tracking-tight transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                        active ? "text-primary" : "text-text hover:text-primary",
                      )}
                    >
                      {item.label}
                      <ArrowRight
                        className={cn(
                          "size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1",
                          active ? "text-secondary-dark" : "text-primary/40",
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>

            <motion.div variants={itemVariants} className="mt-auto space-y-4 pt-10">
              <Link href="/collections" onClick={onClose} className="block">
                <span className="sr-only">Shop collections</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-background transition-colors duration-150 hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  Shop Collections
                </span>
              </Link>
              <p className="text-center text-sm text-support/70">
                {contactDetails.phoneDisplay} ·{" "}
                <a
                  href={contactDetails.emailHref}
                  className="text-support/80 underline decoration-secondary underline-offset-4 transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  Email us
                </a>
              </p>
            </motion.div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
