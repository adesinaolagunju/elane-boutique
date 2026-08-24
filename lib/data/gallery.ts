import { placeholderImage } from "@/lib/data/images";

export type GalleryOccasion = "Evening" | "Bridal" | "Workday" | "Weekend";

export interface GalleryImage {
  id: string;
  lookName: string;
  occasion: GalleryOccasion;
  src: string;
  alt: string;
  caption: string;
  ratioClass: string;
}

const ratios = {
  portrait: "aspect-[3/4]",
  tall: "aspect-[2/3]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
} as const;

const galleryImages: GalleryImage[] = [
  {
    id: "lb-01",
    lookName: "The Lagos Evening",
    occasion: "Evening",
    src: placeholderImage("lb-lagos-evening", 800, 1067),
    alt: "Placeholder photo of an evening look with a silk slip dress and gold heels",
    caption: "Bias-cut silk slip dress, strappy gold heels and a minaudière.",
    ratioClass: ratios.portrait,
  },
  {
    id: "lb-02",
    lookName: "Boardroom Poise",
    occasion: "Workday",
    src: placeholderImage("lb-boardroom", 800, 1200),
    alt: "Placeholder photo of a tailored trouser and silk blouse work outfit",
    caption: "Sculpted-belt tailoring softened with an ivory silk blouse.",
    ratioClass: ratios.tall,
  },
  {
    id: "lb-03",
    lookName: "Garden Hour",
    occasion: "Weekend",
    src: placeholderImage("lb-garden-hour", 800, 800),
    alt: "Placeholder photo of a tea-length garden party dress with pearls",
    caption: "Tea-length florals finished with freshwater pearl drops.",
    ratioClass: ratios.square,
  },
  {
    id: "lb-04",
    lookName: "Black Tie, Rarely",
    occasion: "Evening",
    src: placeholderImage("lb-black-tie", 800, 1200),
    alt: "Placeholder photo of a floor-length black tie gown with opera gloves",
    caption: "Floor-length crepe gown, opera gloves, crystal ear cuffs.",
    ratioClass: ratios.tall,
  },
  {
    id: "lb-05",
    lookName: "First Date, Soft",
    occasion: "Evening",
    src: placeholderImage("lb-first-date", 800, 1067),
    alt: "Placeholder photo of a soft bias-cut midi dress with a cardigan coat",
    caption: "A bias-cut midi under a knit cardigan coat — quiet, not shy.",
    ratioClass: ratios.portrait,
  },
  {
    id: "lb-06",
    lookName: "The Aisle, Considered",
    occasion: "Bridal",
    src: placeholderImage("lb-bridal-aisle", 800, 1000),
    alt: "Placeholder photo of a minimalist bridal look with a sheer veil",
    caption: "Minimal silk gown, cathedral veil, something gold at the wrist.",
    ratioClass: ratios.portrait,
  },
  {
    id: "lb-07",
    lookName: "Weekend Atelier",
    occasion: "Weekend",
    src: placeholderImage("lb-weekend-atelier", 800, 800),
    alt: "Placeholder photo of a relaxed knit set with leather slides",
    caption: "Matching knit set, leather slides, oversized sunnies.",
    ratioClass: ratios.square,
  },
  {
    id: "lb-08",
    lookName: "The Reception Shine",
    occasion: "Bridal",
    src: placeholderImage("lb-bridal-reception", 800, 1067),
    alt: "Placeholder photo of a reception look with beaded detailing",
    caption: "Hand-beaded second look for the after-party hours.",
    ratioClass: ratios.portrait,
  },
  {
    id: "lb-09",
    lookName: "Friday Presentation",
    occasion: "Workday",
    src: placeholderImage("lb-friday-presentation", 800, 600),
    alt: "Placeholder photo of a blazer over wide-leg trousers presentation outfit",
    caption: "Relaxed blazer over wide-leg trousers — authority, minus stiffness.",
    ratioClass: ratios.wide,
  },
  {
    id: "lb-10",
    lookName: "Golden Hour Drinks",
    occasion: "Weekend",
    src: placeholderImage("lb-golden-hour", 800, 1200),
    alt: "Placeholder photo of a slip skirt and camisole drinks outfit",
    caption: "Satin slip skirt, fitted camisole, barely-there sandals.",
    ratioClass: ratios.tall,
  },
  {
    id: "lb-11",
    lookName: "The Lagos Evening, Restyled",
    occasion: "Evening",
    src: placeholderImage("lb-lagos-restyled", 800, 1000),
    alt: "Placeholder photo showing the evening look restyled with a jacket",
    caption: "Same dress, new attitude — layered under a tuxedo jacket.",
    ratioClass: ratios.portrait,
  },
  {
    id: "lb-12",
    lookName: "Sunday Lunch, Polished",
    occasion: "Weekend",
    src: placeholderImage("lb-sunday-lunch", 800, 1000),
    alt: "Placeholder photo of a polished shirt dress weekend look",
    caption: "Cotton shirt dress cinched with our signature belt.",
    ratioClass: ratios.portrait,
  },
];

export const galleryOccasions: GalleryOccasion[] = ["Evening", "Bridal", "Workday", "Weekend"];

export async function getGalleryImages(): Promise<GalleryImage[]> {
  return galleryImages;
}
