import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { placeholderImage } from "@/lib/data/images";

export function LookbookTeaser() {
  return (
    <section
      aria-labelledby="lookbook-teaser-title"
      className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-support py-16 md:py-24"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="The Lookbook"
            title={<span className="text-surface">See how it all comes together.</span>}
            description={
              <span className="text-surface/80">
                Every look photographed in full — styled head to toe by our team, so you can shop
                complete outfits rather than single items.
              </span>
            }
            id="lookbook-teaser-title"
          />
          <Button href="/lookbook" variant="gold" className="mt-8">
            Explore The Lookbook
          </Button>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lift">
              <Image
                src={placeholderImage("lookbook-teaser-main", 900, 675)}
                alt="Placeholder photo of a styled boutique lookbook shoot"
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-3 hidden w-36 -rotate-5 overflow-hidden rounded-lg border-4 border-surface shadow-lift sm:block lg:-left-8 lg:w-44">
              <div className="relative aspect-[3/4]">
                <Image
                  src={placeholderImage("lookbook-teaser-detail", 400, 533)}
                  alt="Placeholder detail photo from the lookbook shoot"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
