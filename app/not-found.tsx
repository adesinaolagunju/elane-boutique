import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Page Not Found",
  description: "The page you are looking for has moved or never existed.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center bg-background py-24">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
            Error 404
          </p>
          <h1 className="mt-4 font-display text-5xl tracking-tight text-text sm:text-6xl">
            This rail is empty.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-support/75">
            The page you were after has been moved, sold, or was never on the floor. Let us walk you
            back to something beautiful.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" size="lg">
              Back to Home
            </Button>
            <Button href="/collections" variant="secondary" size="lg">
              Browse Collections
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
