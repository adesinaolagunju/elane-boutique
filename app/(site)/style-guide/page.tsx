import type { Metadata } from "next";

import {
  Badge,
  Button,
  Card,
  Container,
  SectionHeading,
  Skeleton,
  type ButtonVariant,
} from "@/components/ui";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "Style Guide",
  path: "/style-guide",
});

const palette = [
  { name: "Primary", hex: "#7A2946", className: "bg-primary" },
  { name: "Secondary", hex: "#C9A66B", className: "bg-secondary" },
  { name: "Background", hex: "#F8F3EE", className: "bg-background" },
  { name: "Text", hex: "#232323", className: "bg-text" },
  { name: "Support", hex: "#1F2937", className: "bg-support" },
  { name: "Surface", hex: "#FFFFFF", className: "bg-surface border border-primary/10" },
] as const;

const buttonRows: Array<{ label: string; variant: ButtonVariant }> = [
  { label: "Primary", variant: "primary" },
  { label: "Secondary", variant: "secondary" },
  { label: "Gold", variant: "gold" },
  { label: "Inverse", variant: "inverse" },
  { label: "Ghost", variant: "ghost" },
];

export default function StyleGuidePage() {
  return (
    <main className="pb-24">
      <Container className="pt-16 pb-4">
        <SectionHeading
          eyebrow="Foundations"
          title="Style Guide"
          description="Internal reference for the boutique design system. Every primitive below consumes the shared brand tokens."
        />
      </Container>

      <Container as="section" id="colors" className="scroll-mt-24 pt-12">
        <h3 className="font-display text-2xl text-text">Color tokens</h3>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {palette.map((swatch) => (
            <div key={swatch.name}>
              <div className={`h-20 rounded-lg shadow-soft ${swatch.className}`} />
              <p className="mt-2 text-sm font-medium text-text">{swatch.name}</p>
              <p className="text-xs tracking-wide text-support/70 uppercase">{swatch.hex}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container as="section" id="buttons" className="scroll-mt-24 pt-16">
        <h3 className="font-display text-2xl text-text">Buttons</h3>
        <div className="mt-6 space-y-8">
          {buttonRows.map((row) => (
            <div key={row.label}>
              <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
                {row.label}
              </p>
              <div
                className={cn(
                  "mt-3 flex flex-wrap items-center gap-4 rounded-xl",
                  row.variant === "inverse" && "bg-support p-4",
                )}
              >
                <Button size="sm" variant={row.variant}>
                  Small
                </Button>
                <Button size="md" variant={row.variant}>
                  Medium
                </Button>
                <Button size="lg" variant={row.variant}>
                  Large
                </Button>
                <Button size="md" variant={row.variant} disabled>
                  Disabled
                </Button>
              </div>
            </div>
          ))}
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
              Rendered as Next.js Link
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Button href="#buttons" variant="primary">
                Browse the edit
              </Button>
              <Button href="#buttons" variant="secondary" size="lg">
                Book an appointment
              </Button>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
              Full width
            </p>
            <Button fullWidth size="md" variant="secondary" className="mt-3">
              Join the waiting list
            </Button>
          </div>
        </div>
      </Container>

      <Container as="section" id="badges" className="scroll-mt-24 pt-16">
        <h3 className="font-display text-2xl text-text">Badges</h3>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge>New</Badge>
          <Badge>Bestseller</Badge>
          <Badge>Silk Collection</Badge>
          <Badge>Limited · 12 left</Badge>
        </div>
      </Container>

      <Container as="section" id="section-headings" className="scroll-mt-24 pt-16">
        <h3 className="font-display text-2xl text-text">Section headings</h3>
        <div className="mt-6 space-y-10 rounded-xl bg-surface p-8 shadow-soft">
          <SectionHeading
            eyebrow="The Autumn Edit"
            title="Left aligned heading"
            description="An optional supporting paragraph in the sans-serif face, kept at a comfortable reading measure for editorial copy."
          />
          <SectionHeading
            align="center"
            eyebrow="Atelier Notes"
            title="Centered heading"
            description="The same primitive with the centered alignment prop applied."
          />
        </div>
      </Container>

      <Container as="section" id="cards" className="scroll-mt-24 pt-16">
        <h3 className="font-display text-2xl text-text">Cards</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <Badge>Base</Badge>
            <h4 className="mt-4 font-display text-xl text-text">Quiet surface</h4>
            <p className="mt-2 text-sm leading-relaxed text-support/75">
              The base card: white surface, soft shadow, generous corners. Other cards extend this
              primitive.
            </p>
          </Card>
          <Card interactive>
            <Badge>Interactive</Badge>
            <h4 className="mt-4 font-display text-xl text-text">Lifts on hover</h4>
            <p className="mt-2 text-sm leading-relaxed text-support/75">
              Hover or focus this card. It rises four pixels over 200ms and the shadow deepens —
              subtle, quick, confident.
            </p>
            <Button
              size="sm"
              variant="ghost"
              className="mt-4 px-0 hover:bg-transparent hover:text-primary-dark"
            >
              View piece →
            </Button>
          </Card>
        </div>
      </Container>

      <Container as="section" id="skeletons" className="scroll-mt-24 pt-16">
        <h3 className="font-display text-2xl text-text">Skeletons</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-support/70">
          Pulsing placeholders for async content. The pulse respects reduced motion preferences and
          collapses to a static block.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <Skeleton className="h-40 w-full rounded-lg" />
            <Skeleton className="mt-4 h-5 w-2/3" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-4/5" />
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <Skeleton className="size-14 rounded-full" />
              <div className="flex-1">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="mt-2 h-3 w-1/3" />
              </div>
            </div>
            <Skeleton className="mt-6 h-24 w-full rounded-lg" />
          </Card>
        </div>
      </Container>
    </main>
  );
}
