import type { Metadata } from "next";

import { siteIdentity } from "@/lib/data/site-config";

export const siteConfig = {
  name: siteIdentity.name,
  valueProp: siteIdentity.valueProp,
  description: siteIdentity.blurb,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImagePath: "/images/og-default.jpg",
} as const;

export interface CreateMetadataOptions {
  /** Page segment rendered as "[Page] | Élané Boutique — [value prop]". */
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

function composeTitle(page?: string): string {
  const base = `${siteConfig.name} — ${siteConfig.valueProp}`;
  return page ? `${page} | ${base}` : base;
}

export function createMetadata(options: CreateMetadataOptions = {}): Metadata {
  const title = composeTitle(options.title);
  const description = options.description ?? siteConfig.description;
  const path = options.path ?? "/";
  const url = new URL(path, siteConfig.url).toString();

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: options.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: siteConfig.ogImagePath,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.valueProp}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImagePath],
    },
  };
}
