"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { placeholderImage } from "@/lib/data/images";
import { buildWhatsAppLink, contactDetails, whatsappEnquiryMessage } from "@/lib/data/site-config";

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export function HeroSection() {
  return (
    <section
      aria-label="Welcome"
      className="relative flex min-h-[560px] items-end overflow-hidden md:min-h-[82svh]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-support"
      />
      <Image
        src={placeholderImage("boutique-hero-editorial", 1600, 2000)}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-35 grayscale"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-transparent to-primary-dark/25"
      />

      <Container className="relative z-10 pt-32 pb-14 md:pb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold tracking-[0.22em] text-secondary uppercase"
          >
            The Autumn Edit — Now In Store
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="mt-4 font-display text-4xl leading-tight tracking-tight text-surface sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Dress like every room is yours.
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-surface/85 sm:text-lg"
          >
            A tightly edited boutique of occasion wear, silk and statement accessories — chosen for
            women who arrive quietly and leave an impression.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              href="/collections"
              variant="gold"
              size="lg"
              data-track="cta_click"
              data-track-label="hero-shop-collections"
            >
              Shop Collections
            </Button>
            <Button
              href={buildWhatsAppLink(contactDetails.whatsappNumber, whatsappEnquiryMessage)}
              variant="inverse"
              size="lg"
              data-track="whatsapp_click"
              data-track-label="hero-chat-whatsapp"
            >
              <WhatsAppIcon className="size-4.5" aria-hidden="true" />
              Chat on WhatsApp
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
