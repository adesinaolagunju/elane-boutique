import type { Metadata } from "next";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqGroups } from "@/lib/data/faqs";
import { buildWhatsAppLink, contactDetails, whatsappEnquiryMessage } from "@/lib/data/site-config";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "FAQ",
  description:
    "Sizing, reservations, delivery, returns, payments and styling — everything you might ask, answered honestly.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Good To Know"
            title="Questions, answered honestly."
            description="The things clients ask us most. If yours isn't here, a WhatsApp message gets you a real answer from a real stylist."
            id="faq-title"
            as="h1"
          />
        </Reveal>

        <div className="mt-12 space-y-10 md:mt-14">
          {faqGroups.map((group, index) => (
            <section key={group.id} aria-labelledby={`faq-${group.id}-title`}>
              <Reveal delay={(index % 2) * 0.05}>
                <h2
                  id={`faq-${group.id}-title`}
                  className="font-display text-xl tracking-tight text-text sm:text-2xl"
                >
                  {group.title}
                </h2>
                {group.description ? (
                  <p className="mt-1 text-sm text-support/70">{group.description}</p>
                ) : null}
                <div className="mt-4">
                  <FaqAccordion items={group.items} />
                </div>
              </Reveal>
            </section>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-primary/10 pt-12 text-center">
            <h2 className="mx-auto max-w-xl font-display text-2xl tracking-tight text-balance text-primary-dark sm:text-3xl">
              Still wondering about something?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-support/75">
              Ask us directly — no question is too small, and we answer like humans.
            </p>
            <Button
              href={buildWhatsAppLink(contactDetails.whatsappNumber, whatsappEnquiryMessage)}
              variant="gold"
              size="lg"
              className="mt-6"
              data-track="whatsapp_click"
              data-track-label="faq-ask-whatsapp"
            >
              <WhatsAppIcon className="size-4.5" aria-hidden="true" />
              Ask on WhatsApp
            </Button>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
