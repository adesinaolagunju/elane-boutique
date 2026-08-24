import { InstagramIcon } from "@/components/icons/brand-icons";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { placeholderImage } from "@/lib/data/images";

const tileCount = 6;

export function InstagramStrip() {
  return (
    <section aria-labelledby="instagram-title" className="bg-surface py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="flex-1">
            <SectionHeading
              eyebrow="@boutique"
              title="Follow along"
              description="Styling notes, new arrivals and behind-the-scenes — posted weekly."
              id="instagram-title"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Button
              href="https://instagram.com/boutique"
              variant="secondary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Follow on Instagram
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
          {Array.from({ length: tileCount }).map((_, index) => (
            <Reveal key={index} delay={(index % 3) * 0.05}>
              <a
                href={`https://instagram.com/boutique`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Instagram post ${index + 1}`}
                className="group relative block aspect-square overflow-hidden rounded-lg focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <Image
                  src={placeholderImage(`insta-${index + 1}`, 500, 500)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, 33vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-support/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <InstagramIcon className="size-5 text-surface" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
