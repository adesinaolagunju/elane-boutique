import type { MetadataRoute } from "next";

import { getAllCollections } from "@/lib/data/collections";
import { siteConfig } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/collections",
    "/lookbook",
    "/about",
    "/testimonials",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];

  const collections = await getAllCollections();
  const collectionRoutes = collections.map((collection) => `/collections/${collection.slug}`);

  const lastModified = new Date();

  return [...staticRoutes, ...collectionRoutes].map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route.split("/").length - 1 === 1 ? 0.8 : 0.6,
  }));
}
