import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { buildWhatsAppLink, contactDetails, whatsappEnquiryMessage } from "@/lib/data/site-config";

export function CTASection() {
  return (
    <section
      aria-labelledby="cta-title"
      className="bg-[linear-gradient(140deg,var(--color-primary)_0%,var(--color-primary-dark)_55%,var(--color-support)_135%)] py-20 md:py-28"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-secondary uppercase">
            Visit Us
          </p>
          <h2
            id="cta-title"
            className="mt-3 font-display text-3xl tracking-tight text-surface sm:text-4xl md:text-5xl"
          >
            Your next favourite outfit is already here.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface/85">
            Message us on WhatsApp and we will pull pieces for you — or come by the shop and we will
            put the kettle on.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={buildWhatsAppLink(contactDetails.whatsappNumber, whatsappEnquiryMessage)}
              variant="gold"
              size="lg"
              data-track="whatsapp_click"
              data-track-label="cta-band-chat"
            >
              <WhatsAppIcon className="size-4.5" aria-hidden="true" />
              Chat on WhatsApp
            </Button>
            <Button
              href="/contact"
              variant="inverse"
              size="lg"
              data-track="cta_click"
              data-track-label="cta-band-plan-visit"
            >
              Plan Your Visit
            </Button>
          </div>
          <p className="mt-8 text-sm text-surface/60">
            {contactDetails.addressLines.join(", ")} · {contactDetails.phoneDisplay}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
