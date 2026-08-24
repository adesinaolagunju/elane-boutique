import type { Metadata } from "next";

import { CTASection } from "@/components/sections/cta-section";
import { FeaturedCollections } from "@/components/sections/featured-collections";
import { HeroSection } from "@/components/sections/hero-section";
import { InstagramStrip } from "@/components/sections/instagram-strip";
import { LookbookTeaser } from "@/components/sections/lookbook-teaser";
import { SignatureLooks } from "@/components/sections/signature-looks";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";
import { WhyShopWithUs } from "@/components/sections/why-shop-with-us";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Home",
  description:
    "Occasion wear, tailoring and everyday pieces — curated in small runs, styled with care, and ready when you are.",
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedCollections />
      <SignatureLooks />
      <WhyShopWithUs />
      <LookbookTeaser />
      <TestimonialsPreview />
      <InstagramStrip />
      <CTASection />
    </main>
  );
}
