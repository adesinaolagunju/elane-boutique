import { Gem, HeartHandshake, MessageCircleHeart, Scissors } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandMilestones, studioGalleryImages } from "@/lib/data/about";
import { placeholderImage } from "@/lib/data/images";
import { buildWhatsAppLink, contactDetails, whatsappEnquiryMessage } from "@/lib/data/site-config";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Our Story",
  description:
    "How a suitcase of samples became the boutique women trust with their biggest days — and what we stand for.",
  path: "/about",
});

const heroImage = placeholderImage("about-hero", 1600, 700);
const founderImage = placeholderImage("about-founder", 800, 1000);

const values = [
  {
    icon: Scissors,
    title: "Curated, never crowded",
    description:
      "We buy small and choose slowly. Every piece earns its hanger — if we would not keep it, it never reaches the rail.",
  },
  {
    icon: Gem,
    title: "Quality you keep",
    description:
      "Fabrics with weight, seams that lie flat, linings that behave. Our test is simple: will she still love this in five years?",
  },
  {
    icon: HeartHandshake,
    title: "Service that remembers",
    description:
      "Your size, your events, the dress that worked. We remember so you never have to start from zero with us.",
  },
  {
    icon: MessageCircleHeart,
    title: "Warmth in every exchange",
    description:
      "On WhatsApp or across the counter, you get honest advice — including when the answer is 'that one isn't for you.'",
  },
];

const promises = [
  "Every garment steamed, checked and wrapped by hand before it leaves us.",
  "Honest guidance on fit — including sending you elsewhere if we must.",
  "If a piece disappoints within its first wear, we make it right.",
];

export default function AboutPage() {
  return (
    <main>
      <section aria-labelledby="about-title" className="py-16 md:py-24">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
              Our Story
            </p>
            <h1
              id="about-title"
              className="mt-4 font-display text-4xl leading-[1.1] tracking-tight text-text sm:text-5xl md:text-6xl"
            >
              A boutique built on a feeling, not just a rail.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-support/75 md:text-lg">
              We believe the right outfit does something quietly powerful — it changes how you walk
              into a room. Everything we do begins there.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl shadow-lift sm:aspect-[21/9]">
              <Image
                src={heroImage}
                alt="Placeholder photo of the warm, softly lit interior of the boutique"
                fill
                priority
                sizes="(min-width: 80rem) 80rem, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="founder-title" className="bg-surface py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl shadow-lift lg:max-w-none">
                <Image
                  src={founderImage}
                  alt="Placeholder portrait of the founder in the boutique"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 24rem, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeading
                  align="left"
                  eyebrow="The Founder"
                  title="It started with one perfect blazer."
                  id="founder-title"
                />
                <p className="mt-6 text-base leading-relaxed text-support/75">
                  Years ago, our founder was handed her mother’s blazer — boxy, dated, but cut from
                  cloth you could feel was special. Taken in two inches and worn to her first big
                  interview, it did more than fit; it carried her. That blazer is still in the
                  archive today, unwearable and completely priceless.
                </p>
                <p className="mt-4 text-base leading-relaxed text-support/75">
                  The lesson never left: clothes are not really about clothes. They are about the
                  rooms you are about to walk into. This boutique exists for those moments — the
                  interviews, the weddings, the ordinary Tuesdays that deserve better.
                </p>
                <p className="mt-6 font-display text-lg tracking-tight text-primary-dark italic">
                  — [Founder Name], Founder
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.05}>
            <blockquote className="mx-auto mt-16 max-w-3xl text-center md:mt-20">
              <p className="font-display text-2xl leading-snug tracking-tight text-primary-dark italic sm:text-3xl md:text-4xl">
                “Get dressed once, properly, and let the outfit do half the breathing for you.”
              </p>
            </blockquote>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="origin-title" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="How We Began"
              title="From a suitcase of samples to a rail worth browsing."
              description="Three chapters, one stubborn point of view."
              id="origin-title"
            />
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {brandMilestones.map((milestone, index) => (
              <li key={milestone.year}>
                <Reveal delay={index * 0.08} className="h-full">
                  <p
                    aria-hidden="true"
                    className="font-display text-5xl leading-none text-secondary-dark select-none"
                  >
                    {milestone.year}
                  </p>
                  <h3 className="mt-3 font-display text-xl tracking-tight text-text">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-support/75">
                    {milestone.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="bg-surface py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="What We Stand For"
              title="Four things we refuse to compromise on."
              id="values-title"
            />
          </Reveal>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {values.map((value, index) => (
              <li key={value.title}>
                <Reveal delay={index * 0.06}>
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-lg bg-primary/5 text-primary"
                  >
                    <value.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg tracking-tight text-text">
                    {value.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-support/75">
                    {value.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="promise-title"
        className="bg-[linear-gradient(140deg,var(--color-primary)_0%,var(--color-primary-dark)_55%,var(--color-support)_135%)] py-16 md:py-20"
      >
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-secondary uppercase">
              Our Promise
            </p>
            <h2
              id="promise-title"
              className="mt-3 font-display text-3xl tracking-tight text-surface sm:text-4xl"
            >
              If it isn’t beautiful and built to last, it doesn’t make the rail.
            </h2>
          </Reveal>
          <ul className="mx-auto mt-10 max-w-xl space-y-4">
            {promises.map((promise, index) => (
              <li key={promise}>
                <Reveal delay={index * 0.06}>
                  <span className="flex items-start gap-3 rounded-xl bg-white/5 px-5 py-4 ring-1 ring-white/10 ring-inset">
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-secondary"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm leading-relaxed text-surface/90">{promise}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="studio-title" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Behind The Scenes"
              title="Where the magic gets steamed."
              description="A glimpse of the studio — fittings in progress, swatches on the table, rails being edited by hand."
              id="studio-title"
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {studioGalleryImages.map((image, index) => (
              <Reveal key={image.src} delay={(index % 4) * 0.05}>
                <div className="relative aspect-square overflow-hidden rounded-lg border border-primary/10 bg-surface shadow-soft">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="visit-title"
        className="bg-[linear-gradient(140deg,var(--color-primary)_0%,var(--color-primary-dark)_55%,var(--color-support)_135%)] py-20 md:py-28"
      >
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-secondary uppercase">
              Say Hello
            </p>
            <h2
              id="visit-title"
              className="mt-3 font-display text-3xl tracking-tight text-surface sm:text-4xl md:text-5xl"
            >
              The kettle is always on.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-surface/85">
              Come browse at your own pace, or message us first and we will have a rail waiting with
              your name on it.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                href="/contact"
                variant="gold"
                size="lg"
                data-track="cta_click"
                data-track-label="about-visit-boutique"
              >
                Visit the Boutique
              </Button>
              <Button
                href={buildWhatsAppLink(contactDetails.whatsappNumber, whatsappEnquiryMessage)}
                variant="inverse"
                size="lg"
                data-track="whatsapp_click"
                data-track-label="about-get-in-touch"
              >
                <WhatsAppIcon className="size-4.5" aria-hidden="true" />
                Get in Touch
              </Button>
            </div>
            <p className="mt-8 text-sm text-surface/60">
              {contactDetails.addressLines.join(", ")} · {contactDetails.phoneDisplay}
            </p>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
