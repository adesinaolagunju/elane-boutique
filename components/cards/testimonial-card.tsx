import { Star } from "lucide-react";
import Image from "next/image";

import type { Testimonial } from "@/lib/data/testimonials";

function initialsFromName(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-primary/10 bg-surface p-6 shadow-soft">
      <span
        aria-hidden="true"
        className="font-display text-5xl leading-none text-secondary-dark select-none"
      >
        “
      </span>
      <div
        className="mt-3 flex items-center gap-1"
        role="img"
        aria-label={`Rated ${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star key={index} className="size-4 fill-secondary text-secondary" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-support/85">
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-primary/10 pt-4">
        <div className="flex min-w-0 items-center gap-3">
          {testimonial.avatarSrc ? (
            <span className="relative size-10 shrink-0 overflow-hidden rounded-full">
              <Image
                src={testimonial.avatarSrc}
                alt=""
                fill
                sizes="40px"
                className="object-cover"
              />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-xs font-semibold text-primary-dark"
            >
              {initialsFromName(testimonial.author)}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text">{testimonial.author}</p>
            <p className="truncate text-xs text-support/70">{testimonial.context}</p>
          </div>
        </div>
        {testimonial.social ? (
          <span className="shrink-0 rounded-full border border-primary/15 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-support/70 uppercase">
            {testimonial.social}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
