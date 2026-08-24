import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAllCollections } from "@/lib/data/collections";
import {
  buildWhatsAppLink,
  contactDetails,
  openingHours,
  socialLinks,
  whatsappEnquiryMessage,
} from "@/lib/data/site-config";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Message us on WhatsApp, call the boutique or send an enquiry — we reply within one business day.",
  path: "/contact",
});

const iconClasses =
  "bg-primary/5 text-primary flex size-11 shrink-0 items-center justify-center rounded-lg";

const rowCard =
  "border-primary/10 bg-surface shadow-soft hover:shadow-lift flex items-start gap-4 rounded-xl border p-5 transition-shadow duration-200";

function ExternalRow({
  href,
  label,
  value,
  icon,
  track,
  trackLabel,
}: {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  track: string;
  trackLabel: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={rowCard}
      data-track={track}
      data-track-label={trackLabel}
    >
      <span aria-hidden="true" className={iconClasses}>
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold tracking-[0.14em] text-support/70 uppercase">
          {label}
        </span>
        <span className="mt-1 block truncate text-sm font-medium text-text">{value}</span>
      </span>
    </a>
  );
}

export default async function ContactPage() {
  const collections = await getAllCollections();
  const instagram = socialLinks.find((link) => link.label === "Instagram");

  return (
    <main className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Say Hello"
            title="We would love to hear from you."
            description="Ask about a piece, book a styling hour or just say hi — a real person reads every message."
            id="contact-title"
            as="h1"
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-10 md:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="space-y-4">
            <Reveal delay={0.05}>
              <ExternalRow
                href={buildWhatsAppLink(contactDetails.whatsappNumber, whatsappEnquiryMessage)}
                label="WhatsApp"
                value={`${contactDetails.phoneDisplay} — fastest reply`}
                icon={<WhatsAppIcon className="size-5" />}
                track="whatsapp_click"
                trackLabel="contact-whatsapp-row"
              />
            </Reveal>

            <Reveal delay={0.08}>
              <ExternalRow
                href={contactDetails.phoneHref}
                label="Call the Boutique"
                value={contactDetails.phoneDisplay}
                icon={<Phone className="size-5" />}
                track="phone_call_click"
                trackLabel="contact-phone-row"
              />
            </Reveal>

            <Reveal delay={0.11}>
              <ExternalRow
                href={contactDetails.emailHref}
                label="Email"
                value={contactDetails.email}
                icon={<Mail className="size-5" />}
                track="email_click"
                trackLabel="contact-email-row"
              />
            </Reveal>

            {instagram ? (
              <Reveal delay={0.14}>
                <ExternalRow
                  href={instagram.href}
                  label="Instagram"
                  value="@boutique — new rails land here first"
                  icon={<InstagramIcon className="size-5" />}
                  track="instagram_click"
                  trackLabel="contact-instagram-row"
                />
              </Reveal>
            ) : null}

            <Reveal delay={0.17}>
              <div className={rowCard}>
                <span aria-hidden="true" className={iconClasses}>
                  <MapPin className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.14em] text-support/70 uppercase">
                    Visit Us
                  </p>
                  <address className="mt-1 text-sm leading-relaxed font-medium text-text not-italic">
                    {contactDetails.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className={cn(rowCard, "flex-col items-stretch")}>
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className={iconClasses}>
                    <Clock className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.14em] text-support/70 uppercase">
                      Opening Hours
                    </p>
                    <table className="mt-2 w-full text-sm">
                      <tbody>
                        {openingHours.map((row) => (
                          <tr key={row.days} className="[&_td]:py-1">
                            <th scope="row" className="pr-4 text-left font-normal text-support/70">
                              {row.days}
                            </th>
                            <td
                              className={cn(
                                "text-right font-medium tabular-nums",
                                row.hours === "Closed" ? "text-support/50 italic" : "text-text",
                              )}
                            >
                              {row.hours}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.23}>
              {/* Placeholder map block — swap for a Google Maps <iframe> embed later. */}
              <div
                role="img"
                aria-label={`Placeholder map showing the boutique location: ${contactDetails.addressLines.join(", ")}`}
                className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-primary/10 shadow-soft"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundColor: "#ece5da",
                    backgroundImage:
                      "linear-gradient(to right, rgba(122,41,70,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(122,41,70,0.08) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-white/40"
                />
                <div aria-hidden="true" className="absolute inset-y-0 left-1/3 w-8 bg-white/40" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                  <span className="flex size-12 items-center justify-center rounded-full rounded-br-none bg-primary text-background shadow-lift ring-4 ring-white/60">
                    <MapPin className="size-5" />
                  </span>
                </div>
                <p className="absolute bottom-3 left-3 rounded-full bg-surface/95 px-3 py-1.5 text-xs font-medium text-support shadow-soft">
                  Interactive map coming soon · {contactDetails.addressLines[0]}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <EnquiryForm interests={collections.map((collection) => collection.name)} />
          </Reveal>
        </div>
      </Container>
    </main>
  );
}
