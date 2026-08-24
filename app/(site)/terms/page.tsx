import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { contactDetails, siteIdentity } from "@/lib/data/site-config";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description: "The terms that apply when you browse this website, place an order or shop with us.",
  path: "/terms",
});

const sections = [
  {
    heading: "1. Using This Website",
    paragraphs: [
      "This website exists to show our pieces honestly and make it easy to reach us. Content — photography included — belongs to the boutique and may not be reproduced commercially without permission. Personal sharing with credit is always welcome.",
    ],
  },
  {
    heading: "2. Products & Availability",
    paragraphs: [
      "We buy in small runs and many pieces are one-of-one. While we keep the website current, availability is only confirmed once we reply to your enquiry or order. Colours may vary slightly between screens; descriptions are written honestly and we will always flag anything you should know before buying.",
    ],
  },
  {
    heading: "3. Orders & Payment",
    paragraphs: [
      "An order becomes binding once we confirm it by message or email. Prices are shown in Nigerian Naira and include applicable taxes. Payments are processed through licensed providers; for eligible pieces, instalment plans follow the schedule confirmed at checkout.",
    ],
  },
  {
    heading: "4. Delivery & Collection",
    paragraphs: [
      "Delivery timelines shared at order confirmation are good-faith estimates. Risk passes to you on delivery or collection. Where a delivery goes astray through no fault of yours, we will replace or refund the piece.",
    ],
  },
  {
    heading: "5. Returns & Exchanges",
    paragraphs: [
      "Unworn pieces with tags attached may be returned within 7 days as described in our FAQ. Altered pieces, sale items and made-to-order bridal commissions are final sale — this keeps pricing honest for everyone.",
    ],
  },
  {
    heading: "6. Liability",
    paragraphs: [
      "We work hard to keep information accurate and the website available, but it is provided as-is. Nothing in these terms limits liability that cannot lawfully be limited.",
    ],
  },
  {
    heading: "7. Governing Law",
    paragraphs: [
      "These terms are governed by the laws of the Federal Republic of Nigeria, and disputes fall under the courts of Lagos State.",
    ],
  },
  {
    heading: "8. Contact",
    paragraphs: [
      `Questions about these terms can be sent to ${contactDetails.email} or raised in person at the boutique.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="py-16 md:py-24">
      <Container>
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl tracking-tight text-text sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-support/70">
            Last updated: August 2026 · {siteIdentity.name}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 max-w-2xl space-y-10">
            <p className="text-base leading-relaxed text-support/75">
              These terms cover browsing the site, enquiring about pieces and shopping with us —
              written to be read, not just accepted.
            </p>
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl tracking-tight text-text sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="mt-3 text-sm leading-relaxed text-support/75"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
            <p className="border-t border-primary/10 pt-6 text-xs text-support/50 italic">
              Placeholder copy pending review by our legal advisers.
            </p>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
