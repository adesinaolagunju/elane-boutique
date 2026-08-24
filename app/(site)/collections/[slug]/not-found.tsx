import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";

export default function CollectionNotFound() {
  return (
    <main className="flex min-h-[60vh] items-center">
      <Container className="text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-secondary-dark uppercase">
          Page Not Found
        </p>
        <h1 className="mx-auto mt-4 max-w-xl font-display text-4xl tracking-tight text-text sm:text-5xl">
          This collection has wandered off the rail.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-support/70">
          The page you are looking for may have been renamed, retired or never existed. The full
          boutique is still one click away.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/collections"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Browse all collections
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full border border-primary/30 px-6 text-sm font-medium text-primary transition-colors duration-150 hover:bg-secondary/15 focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            Back to home
          </Link>
        </div>
      </Container>
    </main>
  );
}
