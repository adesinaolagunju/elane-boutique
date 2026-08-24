import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data/testimonials";

export function TestimonialsPreview() {
  return (
    <section aria-labelledby="testimonials-title" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Kind Words"
            title="Loved by our clients"
            description="A few notes from the women who make this boutique what it is."
            id="testimonials-title"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.06} className="h-full">
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 text-center">
            <Button href="/testimonials" variant="secondary">
              Read All Kind Words
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
