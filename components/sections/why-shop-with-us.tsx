import { Gem, HeartHandshake, MapPin, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const valueProps = [
  {
    icon: Gem,
    title: "Quality You Can Feel",
    text: "Natural fabrics and honest construction — pieces meant to be worn for years, not seasons.",
  },
  {
    icon: Sparkles,
    title: "Deliberately Curated",
    text: "Small batches and tightly edited rails. We would rather say no than stock filler.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Service",
    text: "Stylists who remember your name, your size and the event you are shopping for.",
  },
  {
    icon: MapPin,
    title: "Come Say Hello",
    text: "Try pieces in person and in full light, with a fitting room that actually fits you.",
  },
] as const;

export function WhyShopWithUs() {
  return (
    <section aria-labelledby="why-shop-with-us-title" className="bg-surface py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="The Boutique Difference"
            title="Why shop with us"
            id="why-shop-with-us-title"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {valueProps.map((prop, index) => (
            <Reveal key={prop.title} delay={index * 0.06}>
              <div className="text-center sm:text-left">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-secondary/15">
                  <prop.icon className="size-5 text-primary-dark" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg tracking-tight text-text">{prop.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-support/70">{prop.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
