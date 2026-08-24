export interface NavItem {
  label: string;
  href: string;
}

export interface ContactChannel {
  label: string;
  href: string;
}

export interface ContactDetails {
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  emailHref: string;
  addressLines: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface OpeningHours {
  days: string;
  hours: string;
}

export const siteIdentity = {
  name: "Élané Boutique",
  valueProp: "Considered fashion, curated with warmth",
  blurb: "A boutique for considered, premium pieces — curated with care and presented with warmth.",
} as const;

export const primaryNav: NavItem[] = [
  { label: "Collections", href: "/collections" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export const contactDetails: ContactDetails = {
  phoneDisplay: "+234 800 000 0000",
  phoneHref: "tel:+2348000000000",
  whatsappNumber: "2348000000000",
  email: "hello@boutique.example",
  emailHref: "mailto:hello@boutique.example",
  addressLines: ["12 Placeholder Lane", "Victoria Island, Lagos"],
};

export const whatsappEnquiryMessage =
  "Hello, I found your boutique website and I would like to enquire about [item/collection]. Please share availability and details.";

export function buildEnquiryMessage(subject: string) {
  return `Hello, I found your boutique website and I would like to enquire about ${subject}. Please share availability and details.`;
}

export function buildWhatsAppLink(phoneNumber: string, message: string) {
  return `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppEnquiryLink(phoneNumber: string, subject: string) {
  return buildWhatsAppLink(phoneNumber, buildEnquiryMessage(subject));
}

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/boutique" },
  { label: "TikTok", href: "https://tiktok.com/@boutique" },
];

export const openingHours: OpeningHours[] = [
  { days: "Monday – Saturday", hours: "10:00 – 19:00" },
  { days: "Sunday", hours: "Closed" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
