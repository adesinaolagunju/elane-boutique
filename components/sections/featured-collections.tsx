import { CollectionCard } from "@/components/cards/collection-card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAllCollections } from "@/lib/data/collections";

export async function FeaturedCollections() {
  const featured = await getAllCollections();

  return (
    <section aria-labelledby="featured-collections-title" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Curated For You"
            title="Featured Collections"
            description="Six edits we are loving this season — every piece hand-picked by our stylists."
            id="featured-collections-title"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((collection, index) => (
            <Reveal key={collection.slug} delay={(index % 3) * 0.06}>
              <CollectionCard collection={collection} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Button href="/collections" variant="secondary">
            View All Collections
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
