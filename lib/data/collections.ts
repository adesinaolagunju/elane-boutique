export type CollectionCategoryId = "clothing" | "accessories" | "lifestyle";

export interface CollectionCategory {
  id: CollectionCategoryId;
  label: string;
}

export interface Collection {
  slug: string;
  name: string;
  description: string;
  category: CollectionCategoryId;
  priceFromNaira?: number;
  imageSrc: string;
  imageAlt: string;
}

export const collectionCategories: CollectionCategory[] = [
  { id: "clothing", label: "Clothing" },
  { id: "accessories", label: "Accessories & Jewellery" },
  { id: "lifestyle", label: "Fragrance & Home" },
];

const featuredCollections: Collection[] = [
  {
    slug: "occasion-wear",
    name: "Occasion Wear",
    description: "Statement pieces for weddings, galas and grand entrances.",
    category: "clothing",
    priceFromNaira: 145000,
    imageSrc: "/collections/Occasion-Wear.jpeg",
    imageAlt: "Pieces from the Occasion Wear collection",
  },
  {
    slug: "silk-edit",
    name: "The Silk Edit",
    description: "Slip dresses, blouses and scarves in washable mulberry silk.",
    category: "clothing",
    priceFromNaira: 85000,
    imageSrc: "/collections/The-Silk-Edit.jpeg",
    imageAlt: "Pieces from the Silk Edit collection",
  },
  {
    slug: "sharp-tailoring",
    name: "Sharp Tailoring",
    description: "Trousers and blazers cut to move from boardroom to bar.",
    category: "clothing",
    priceFromNaira: 120000,
    imageSrc: "/collections/Sharp-Tailoring.avif",
    imageAlt: "Pieces from the Sharp Tailoring collection",
  },
  {
    slug: "accessories",
    name: "Accessories",
    description: "Bags, belts and eyewear that finish every sentence.",
    category: "accessories",
    priceFromNaira: 45000,
    imageSrc: "/collections/Accessories.jpg",
    imageAlt: "Pieces from the Accessories collection",
  },
  {
    slug: "fine-jewellery",
    name: "Fine Jewellery",
    description: "Gold vermeil pieces designed to be layered, then left on.",
    category: "accessories",
    priceFromNaira: 65000,
    imageSrc: "/collections/Fine-Jewellery.jpeg",
    imageAlt: "Pieces from the Fine Jewellery collection",
  },
  {
    slug: "fragrance-home",
    name: "Fragrance & Home",
    description: "Candles and scents that make a room remember you.",
    category: "lifestyle",
    imageSrc: "/collections/Fragrance-Home.jpeg",
    imageAlt: "Pieces from the Fragrance & Home collection",
  },
];

export async function getAllCollections(): Promise<Collection[]> {
  return featuredCollections;
}

export async function getCollectionBySlug(slug: string): Promise<Collection | undefined> {
  return featuredCollections.find((collection) => collection.slug === slug);
}

export async function getCollectionsByCategory(
  categoryId: CollectionCategoryId,
): Promise<Collection[]> {
  return featuredCollections.filter((collection) => collection.category === categoryId);
}
