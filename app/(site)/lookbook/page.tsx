import type { Metadata } from "next";

import { LookbookGallery } from "@/components/gallery/lookbook-gallery";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryOccasions, getGalleryImages } from "@/lib/data/gallery";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Lookbook",
  description:
    "Past looks styled by our team — browse the archive and enquire about any outfit on WhatsApp.",
  path: "/lookbook",
});

export default async function LookbookPage() {
  const images = await getGalleryImages();

  return (
    <main className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The Archive"
            title="The Lookbook"
            description="Every look we have styled, photographed in full. Tap any image to see the styling notes — or enquire straight from the gallery."
            id="lookbook-title"
            as="h1"
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <LookbookGallery images={images} occasions={galleryOccasions} />
        </Reveal>
      </Container>
    </main>
  );
}
