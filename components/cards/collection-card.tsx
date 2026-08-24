import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import type { Collection } from "@/lib/data/collections";
import { buildWhatsAppEnquiryLink, contactDetails } from "@/lib/data/site-config";
import { formatNaira } from "@/lib/utils";

export interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const enquiryHref = buildWhatsAppEnquiryLink(
    contactDetails.whatsappNumber,
    `the ${collection.name} collection`,
  );

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-surface shadow-soft transition-[transform,box-shadow] duration-200 ease-out focus-within:shadow-lift hover:-translate-y-1 hover:shadow-lift">
      <Link
        href={`/collections/${collection.slug}`}
        aria-label={`${collection.name} — view collection`}
        data-track="collection_card_click"
        data-track-label={collection.slug}
        className="relative block aspect-[4/5] overflow-hidden bg-support/5 focus-visible:outline-none"
      >
        <Image
          src={collection.imageSrc}
          alt={collection.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary-dark/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg tracking-tight text-text">
            <Link
              href={`/collections/${collection.slug}`}
              data-track="collection_card_click"
              data-track-label={collection.slug}
              className="rounded-sm transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              {collection.name}
            </Link>
          </h3>
          <ArrowUpRight
            className="mt-1 size-5 shrink-0 text-secondary-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
        <p className="mt-1 text-sm leading-relaxed text-support/70">{collection.description}</p>

        <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-secondary-dark uppercase">
          {collection.priceFromNaira !== undefined
            ? `From ${formatNaira(collection.priceFromNaira)}`
            : "Enquire for price"}
        </p>

        <Button
          href={enquiryHref}
          variant="secondary"
          size="sm"
          className="mt-4 w-full sm:w-auto"
          data-track="whatsapp_click"
          data-track-label={`collection-enquiry:${collection.slug}`}
        >
          <WhatsAppIcon className="size-4" aria-hidden="true" />
          Ask on WhatsApp
        </Button>
      </div>
    </div>
  );
}
