import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { Container } from "@/components/ui/container";
import {
  buildWhatsAppLink,
  contactDetails,
  legalLinks,
  openingHours,
  primaryNav,
  siteIdentity,
  socialLinks,
  whatsappEnquiryMessage,
} from "@/lib/data/site-config";

const socialIcons = {
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
} as const;

const footerLinkClasses =
  "rounded-sm transition-colors duration-150 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-support";

function FooterColumnTitle({ children }: { children: string }) {
  return (
    <h3 className="text-xs font-semibold tracking-[0.22em] text-secondary uppercase">{children}</h3>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-support text-background/75">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <p className="font-display text-xl tracking-tight text-surface">{siteIdentity.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteIdentity.blurb}</p>
          <ul className="mt-6 flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.label as keyof typeof socialIcons];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteIdentity.name} on ${social.label}`}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-background/80 transition-colors duration-150 hover:border-secondary hover:text-secondary focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-support focus-visible:outline-none"
                  >
                    <Icon className="size-4.5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer">
          <FooterColumnTitle>Explore</FooterColumnTitle>
          <ul className="mt-5 space-y-3 text-sm">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLinkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <FooterColumnTitle>Contact</FooterColumnTitle>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li>
              <a href={contactDetails.phoneHref} className={footerLinkClasses}>
                <Phone
                  className="mr-2 inline size-4 align-[-2px] text-secondary"
                  aria-hidden="true"
                />
                {contactDetails.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppLink(contactDetails.whatsappNumber, whatsappEnquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLinkClasses}
              >
                <WhatsAppIcon className="mr-2 inline size-4 align-[-2px] text-secondary" />
                WhatsApp us
              </a>
            </li>
            <li>
              <a href={contactDetails.emailHref} className={footerLinkClasses}>
                <Mail
                  className="mr-2 inline size-4 align-[-2px] text-secondary"
                  aria-hidden="true"
                />
                {contactDetails.email}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden="true" />
              <span>
                {contactDetails.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <FooterColumnTitle>Opening Hours</FooterColumnTitle>
          <ul className="mt-5 space-y-3 text-sm">
            {openingHours.map((entry) => (
              <li key={entry.days} className="flex justify-between gap-4">
                <span>{entry.days}</span>
                <span className="text-surface">{entry.hours}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-background/50">
            <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            Private appointments available outside opening hours.
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            © {year} {siteIdentity.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLinkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
