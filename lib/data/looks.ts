import { placeholderImage } from "@/lib/data/images";

export type LookTag = "New" | "Signature" | "Limited";

export interface Look {
  slug: string;
  name: string;
  tagline: string;
  tag: LookTag;
  collectionSlug: string;
  imageSrc: string;
  imageAlt: string;
}

const signatureLooks: Look[] = [
  {
    slug: "lagos-evening",
    name: "The Lagos Evening",
    tagline: "Silk slip dress · gold heels · minaudière",
    tag: "Signature",
    collectionSlug: "occasion-wear",
    imageSrc: placeholderImage("look-lagos-evening", 600, 800),
    imageAlt: "Placeholder photo of the Lagos Evening look",
  },
  {
    slug: "black-tie-rare",
    name: "Black Tie, Rarely",
    tagline: "Floor-length gown · opera gloves · crystal ear cuffs",
    tag: "Limited",
    collectionSlug: "occasion-wear",
    imageSrc: placeholderImage("look-black-tie", 600, 800),
    imageAlt: "Placeholder photo of the Black Tie, Rarely look",
  },
  {
    slug: "garden-hour",
    name: "Garden Hour",
    tagline: "Tea-length dress · woven bag · pearl drops",
    tag: "New",
    collectionSlug: "silk-edit",
    imageSrc: placeholderImage("look-garden-hour", 600, 800),
    imageAlt: "Placeholder photo of the Garden Hour look",
  },
  {
    slug: "first-date-soft",
    name: "First Date, Soft",
    tagline: "Bias-cut midi · cardigan coat · slingbacks",
    tag: "New",
    collectionSlug: "silk-edit",
    imageSrc: placeholderImage("look-first-date", 600, 800),
    imageAlt: "Placeholder photo of the First Date, Soft look",
  },
  {
    slug: "boardroom-poise",
    name: "Boardroom Poise",
    tagline: "Tailored trouser · silk blouse · sculpted belt",
    tag: "Signature",
    collectionSlug: "sharp-tailoring",
    imageSrc: placeholderImage("look-boardroom", 600, 800),
    imageAlt: "Placeholder photo of the Boardroom Poise look",
  },
  {
    slug: "weekend-atelier",
    name: "Weekend Atelier",
    tagline: "Knit set · leather slides · oversized sunnies",
    tag: "New",
    collectionSlug: "sharp-tailoring",
    imageSrc: placeholderImage("look-weekend", 600, 800),
    imageAlt: "Placeholder photo of the Weekend Atelier look",
  },
];

export async function getAllLooks(): Promise<Look[]> {
  return signatureLooks;
}

export async function getLooksByCollection(collectionSlug: string): Promise<Look[]> {
  return signatureLooks.filter((look) => look.collectionSlug === collectionSlug);
}
