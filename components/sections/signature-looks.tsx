import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { LookCard } from "@/components/cards/look-card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAllLooks } from "@/lib/data/looks";

export async function SignatureLooks() {
  const looks = await getAllLooks();

  return (
    <section aria-labelledby="signature-looks-title" className="overflow-hidden py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Fresh From The Atelier"
            title="Signature Looks"
            description="Complete outfits styled head to toe by our team — scroll through and note your favourites."
            id="signature-looks-title"
          />
        </Reveal>
      </Container>

      <Reveal className="mt-10">
        <div
          role="region"
          aria-label="Signature looks"
          tabIndex={0}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto rounded-xl px-5 pb-2 focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:px-6 lg:px-8"
        >
          {looks.map((look) => (
            <LookCard
              key={look.slug}
              look={look}
              href="/lookbook"
              className="w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-[300px]"
            />
          ))}
          <Link
            href="/lookbook"
            className="group flex w-[72vw] max-w-[300px] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-primary/30 bg-surface p-6 text-center transition-colors duration-150 hover:border-primary hover:bg-primary/5 focus-visible:border-primary focus-visible:outline-none sm:w-[300px]"
          >
            <span className="font-display text-xl tracking-tight text-text transition-colors duration-150 group-hover:text-primary">
              View the full lookbook
            </span>
            <ArrowRight
              className="size-5 text-primary transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
