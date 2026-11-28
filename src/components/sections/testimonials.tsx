import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-sand/45 py-24 md:py-32"
    >
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Guest Stories"
            title={
              <>
                Stories From
                <br className="hidden sm:block" /> Our Guests.
              </>
            }
            description="The details guests tend to remember: the quiet, the garden at eight in the morning, and the feeling of being genuinely looked after."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08}>
              <figure className="flex h-full flex-col border border-forest/12 bg-ivory p-7 md:p-8">
                <div
                  className="flex items-center gap-1 text-champagne"
                  aria-label={`${testimonial.rating} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      fill={starIndex < testimonial.rating ? "currentColor" : "none"}
                      strokeWidth={1}
                    />
                  ))}
                </div>

                <blockquote className="mt-6 font-serif text-[1.16rem] leading-[1.6] text-forest">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-auto border-t border-forest/10 pt-6">
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-forest">
                    {testimonial.name}
                  </p>
                  <p className="mt-1.5 text-[0.68rem] text-charcoal/45">
                    {testimonial.location} · {testimonial.stay}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-8 text-[0.64rem] uppercase tracking-[0.16em] text-charcoal/35">
            Illustrative guest stories created for this demonstration — not
            verified reviews.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
