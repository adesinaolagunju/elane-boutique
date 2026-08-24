"use client";

import { motion, useReducedMotion } from "framer-motion";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { buildWhatsAppLink, contactDetails, whatsappEnquiryMessage } from "@/lib/data/site-config";

export function WhatsAppButton() {
  const prefersReducedMotion = useReducedMotion();
  const shouldPulse = !prefersReducedMotion;

  return (
    <motion.div
      className="group/fab fixed right-5 bottom-5 z-40 md:right-6 md:bottom-6"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 rounded-full bg-support px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-surface opacity-0 shadow-soft transition-opacity duration-150 group-focus-within/fab:opacity-100 group-hover/fab:opacity-100 sm:block"
      >
        Chat with us
      </span>
      <motion.a
        href={buildWhatsAppLink(contactDetails.whatsappNumber, whatsappEnquiryMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        data-track="whatsapp_click"
        data-track-label="floating-button"
        className="relative flex size-12 items-center justify-center rounded-full bg-primary text-surface shadow-lift focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        {shouldPulse ? (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-primary"
            animate={{ scale: [1, 1.45], opacity: [0.4, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeOut",
              repeatDelay: 0.7,
            }}
          />
        ) : null}
        <WhatsAppIcon className="relative size-6" />
      </motion.a>
    </motion.div>
  );
}
