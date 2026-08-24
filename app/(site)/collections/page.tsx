import type { Metadata } from "next";

import { CollectionsBrowser } from "@/components/sections/collections-browser";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { collectionCategories, getAllCollections } from "@/lib/data/collections";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Collections",
  description: "Browse every boutique edit — occasion wear, silk, tailoring, accessories and more.",
  path: "/collections",
});

export default async function CollectionsPage() {
  const collections = await getAllCollections();

  return (
    <main className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The Boutique"
            title="Collections"
            description="Six tightly edited rails — no overcrowded racks, no filler. Filter by what you are shopping for and take your time."
            id="collections-title"
            as="h1"
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <CollectionsBrowser
            collections={collections}
            categories={[{ id: "all", label: "All" }, ...collectionCategories]}
          />
        </Reveal>
      </Container>
    </main>
  );
}
