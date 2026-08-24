import Image from "next/image";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Look } from "@/lib/data/looks";
import { buildWhatsAppEnquiryLink, contactDetails } from "@/lib/data/site-config";
import { cn } from "@/lib/utils";

export interface LookCardProps {
  look: Look;
  href?: string;
  className?: string;
}

export function LookCard({ look, href, className }: LookCardProps) {
  const enquiryHref = buildWhatsAppEnquiryLink(
    contactDetails.whatsappNumber,
    `the "${look.name}" look`,
  );

  const image = (
    <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-primary/10 bg-support/5 shadow-soft transition-shadow duration-200 group-hover:shadow-lift">
      <Image
        src={look.imageSrc}
        alt={look.imageAlt}
        fill
        sizes="(min-width: 640px) 300px, 72vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <Badge className="absolute top-3 left-3 shadow-soft backdrop-blur-sm">{look.tag}</Badge>
    </div>
  );

  return (
    <div className={cn("group flex w-full flex-col", className)}>
      {href ? (
        <Link href={href} className="relative block focus-visible:outline-none">
          {image}
        </Link>
      ) : (
        image
      )}

      <div className="mt-4 px-0.5">
        <h3 className="font-display text-base tracking-tight text-text transition-colors duration-150 group-hover:text-primary">
          {look.name}
        </h3>
        <p className="mt-0.5 text-xs text-support/70">{look.tagline}</p>
      </div>

      <Button
        href={enquiryHref}
        variant="secondary"
        size="sm"
        className="mt-3 w-full sm:w-auto"
        data-track="whatsapp_click"
        data-track-label={`look-enquiry:${look.slug}`}
      >
        <WhatsAppIcon className="size-4" aria-hidden="true" />
        Enquire About This Look
      </Button>
    </div>
  );
}
