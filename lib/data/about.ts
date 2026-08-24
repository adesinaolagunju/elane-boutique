import { placeholderImage } from "@/lib/data/images";

export interface StudioImage {
  src: string;
  alt: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

const studioImages: StudioImage[] = [
  {
    src: placeholderImage("studio-rail", 800, 800),
    alt: "Placeholder photo of a styled rail of garments in warm boutique light",
  },
  {
    src: placeholderImage("studio-steaming", 800, 800),
    alt: "Placeholder photo of a garment being steamed before a fitting",
  },
  {
    src: placeholderImage("studio-swatches", 800, 800),
    alt: "Placeholder photo of fabric swatches and buttons arranged on a table",
  },
  {
    src: placeholderImage("studio-fitting", 800, 800),
    alt: "Placeholder photo of a client being fitted by a stylist",
  },
  {
    src: placeholderImage("studio-packaging", 800, 800),
    alt: "Placeholder photo of a purchase being wrapped in tissue paper",
  },
  {
    src: placeholderImage("studio-detail", 800, 800),
    alt: "Placeholder photo of hand-finished stitching detail on a garment",
  },
  {
    src: placeholderImage("studio-mirror", 800, 800),
    alt: "Placeholder photo of a full-length mirror beside an armchair",
  },
  {
    src: placeholderImage("studio-frontage", 800, 800),
    alt: "Placeholder photo of the boutique entrance at golden hour",
  },
];

export const studioGalleryImages = studioImages;

export const brandMilestones: Milestone[] = [
  {
    year: "2021",
    title: "A suitcase of samples",
    description:
      "We began by styling friends for their big days — one suitcase, a steamer, and a stubborn belief that getting dressed should feel like a treat, not a chore.",
  },
  {
    year: "2022",
    title: "The first rail",
    description:
      "A small studio opened its doors with thirty-two pieces, each one chosen because we would have worn it ourselves. Twenty-nine sold in the first month.",
  },
  {
    year: "2026",
    title: "The boutique floor",
    description:
      "Today our rail holds hundreds of pieces and our fitting room has heard a thousand stories — but every piece still passes the same test: would we keep it?",
  },
];
