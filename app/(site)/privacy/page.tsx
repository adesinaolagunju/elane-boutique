import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { contactDetails, siteIdentity } from "@/lib/data/site-config";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "How we collect, use and protect your information when you browse or shop with us.",
  path: "/privacy",
});

const sections = [
  {
    heading: "1. Information We Collect",
    paragraphs: [
      "When you browse this website we collect only the basics needed to run it well — anonymous usage patterns such as which pages are viewed. When you contact us, place an order or send an enquiry, we collect the details you choose to share: your name, email address or phone number, and the content of your message.",
      "We never collect more than we need, and we do not buy or sell personal data of any kind.",
    ],
  },
  {
    heading: "2. How We Use Your Information",
    paragraphs: [
      "Your details are used to reply to enquiries, arrange fittings, fulfil orders and — only if you have asked us to — let you know when new pieces land. If you would like us to stop messaging you at any point, one word is enough.",
    ],
  },
  {
    heading: "3. Cookies & Analytics",
    paragraphs: [
      "This website uses lightweight, privacy-respecting analytics to understand how pages are used in aggregate. We do not use advertising trackers, and no analytics data is used to personally identify you. You can browse the entire site with cookies blocked and nothing will break.",
    ],
  },
  {
    heading: "4. How We Protect Your Data",
    paragraphs: [
      "Enquiries and orders are stored securely and seen only by team members who need them to help you. Payment card details are processed by our licensed payment provider and never touch our systems.",
    ],
  },
  {
    heading: "5. Your Rights",
    paragraphs: [
      "You may ask at any time for a copy of the information we hold about you, ask us to correct it, or ask us to delete it entirely. We will action reasonable requests promptly.",
    ],
  },
  {
    heading: "6. Contact",
    paragraphs: [
      `Questions about this policy can be sent to ${contactDetails.email} or raised in person at the boutique.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="py-16 md:py-24">
      <Container>
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl tracking-tight text-text sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-support/70">
            Last updated: August 2026 · {siteIdentity.name}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 max-w-2xl space-y-10">
            <p className="text-base leading-relaxed text-support/75">
              This policy explains, in plain language, what we collect when you visit or shop with
              us — and what we deliberately do not.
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
