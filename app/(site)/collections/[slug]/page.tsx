import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LookCard } from "@/components/cards/look-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  collectionCategories,
  getAllCollections,
  getCollectionBySlug,
} from "@/lib/data/collections";
import { getLooksByCollection } from "@/lib/data/looks";
import { createMetadata } from "@/lib/seo";
import { formatNaira } from "@/lib/utils";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const collections = await getAllCollections();
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);

  if (!collection) {
    return createMetadata({
      title: "Collection Not Found",
      path: `/collections/${slug}`,
    });
  }

  return createMetadata({
    title: collection.name,
    description: collection.description,
    path: `/collections/${collection.slug}`,
  });
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const [collection, looks] = await Promise.all([
    getCollectionBySlug(slug),
    getLooksByCollection(slug),
  ]);

  if (!collection) {
    notFound();
  }

  const categoryLabel =
    collectionCategories.find((category) => category.id === collection.category)?.label ??
    "Collection";

  return (
    <main>
      <section
        aria-labelledby="collection-title"
        className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-support"
      >
        <Container className="py-16 md:py-24">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-surface/70 transition-colors duration-150 hover:text-secondary focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All collections
          </Link>

          <Reveal className="mt-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-secondary uppercase">
              Collection
            </p>
            <h1
              id="collection-title"
              className="mt-3 font-display text-4xl tracking-tight text-surface sm:text-5xl"
            >
              {collection.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-surface/85">
              {collection.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Badge>{categoryLabel}</Badge>
              <span className="text-xs font-semibold tracking-[0.14em] text-surface/75 uppercase">
                {collection.priceFromNaira !== undefined
                  ? `From ${formatNaira(collection.priceFromNaira)}`
                  : "Enquire for price"}
              </span>
              <span className="text-xs font-semibold tracking-[0.14em] text-surface/75 uppercase">
                {looks.length} {looks.length === 1 ? "look" : "looks"} styled
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="collection-looks-title" className="py-16 md:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Shop The Edit"
              title="Looks in this collection"
              description="Complete outfits styled by our team. Enquire about any look and we will confirm availability, sizing and pricing on WhatsApp."
              id="collection-looks-title"
            />
          </Reveal>

          {looks.length > 0 ? (
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {looks.map((look, index) => (
                <Reveal key={look.slug} delay={(index % 3) * 0.06}>
                  <LookCard look={look} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              title="This edit is still being curated."
              description="Our stylists are finishing the looks for this collection. Message us on WhatsApp and we will happily preview pieces before they land online."
              className="mt-10"
              action={
                <Button href="/contact" variant="primary" size="md">
                  Contact the Boutique
                </Button>
              }
            />
          )}
        </Container>
      </section>
    </main>
  );
}
