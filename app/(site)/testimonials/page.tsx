import type { Metadata } from "next";

import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data/testimonials";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Kind Words",
  description: "What our clients say — unedited notes from the women who dress with us.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <main className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Kind Words"
            title="Notes from the women who make this boutique."
            description="Every note below is from a real client — some came for one occasion and stayed for the rail. We have not changed a word."
            id="testimonials-title"
            as="h1"
          />
        </Reveal>

        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.id}
              delay={(index % 3) * 0.06}
              className="mb-6 break-inside-avoid"
            >
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-primary/10 pt-12 text-center">
            <h2 className="mx-auto max-w-xl font-display text-2xl tracking-tight text-balance text-primary-dark sm:text-3xl">
              Ready to write your own note?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-support/75">
              Browse the collections and find the piece that starts it.
            </p>
            <Button
              href="/collections"
              size="lg"
              className="mt-6"
              data-track="cta_click"
              data-track-label="testimonials-browse-collections"
            >
              Browse Collections
            </Button>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
