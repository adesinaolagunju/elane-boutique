import { placeholderImage } from "@/lib/data/images";

export type SocialPlatform = "Instagram" | "Google" | "WhatsApp" | "TikTok";

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  rating: number;
  social?: SocialPlatform;
  avatarSrc?: string;
}

const avatars = {
  amaka: placeholderImage("avatar-amaka", 160, 160),
  funke: placeholderImage("avatar-funke", 160, 160),
} as const;

export const testimonials: Testimonial[] = [
  {
    id: "amaka-o",
    quote:
      "I walked in stressed about a wedding on Saturday and left with three options, altered to fit, by Thursday. The stylists genuinely care how you feel in the piece — not just how it looks on the hanger.",
    author: "Amaka O.",
    context: "Occasion wear client",
    rating: 5,
    social: "Instagram",
    avatarSrc: avatars.amaka,
  },
  {
    id: "teni-a",
    quote:
      "Every rack in this shop feels edited. Nothing is filler, nothing is fast fashion. I've bought four pieces over six months and they all still look brand new.",
    author: "Teni A.",
    context: "Regular since 2024",
    rating: 5,
  },
  {
    id: "zainab-b",
    quote:
      "The WhatsApp service is unreal. I sent my measurements and a photo of the event invite; they pulled two looks, held them for me and had them pressed before I arrived.",
    author: "Zainab B.",
    context: "WhatsApp styling client",
    rating: 5,
    social: "WhatsApp",
  },
  {
    id: "funke-e",
    quote:
      "Bought my first 'proper' blazer here and now it's the piece people ask about. They remembered my size on my second visit — that's when a shop becomes your shop.",
    author: "Funke E.",
    context: "Workwear client",
    rating: 5,
    social: "Google",
    avatarSrc: avatars.funke,
  },
  {
    id: "chioma-a",
    quote:
      "They styled my whole bridal weekend — ceremony, reception, even the send-off brunch. One rail, one point of view, zero panic. My photographer asked where everything came from.",
    author: "Chioma A.",
    context: "Bridal client",
    rating: 5,
    social: "TikTok",
  },
  {
    id: "ifeoma-n",
    quote:
      "Asked for something 'elegant but not boring' for an award night. What they pulled was exactly that — and nobody else in the room had it.",
    author: "Ifeoma N.",
    context: "Occasion wear client",
    rating: 5,
    social: "WhatsApp",
  },
];
