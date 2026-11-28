import Image from "next/image";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { PageHero } from "@/components/sections/page-hero";
import { TextLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Experiences",
  description:
    "Wellness and spa, fine dining, slow mornings by the pool, nature walks, romance, and private celebrations at AURELIA — an imagined luxury retreat.",
  path: "/experiences",
  image: "/images/exp-spa.jpg",
  imageAlt: "The spa treatment room at AURELIA",
});

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        image="/images/exp-nature.jpg"
        alt="A timber boardwalk leading through misty rainforest at AURELIA"
        eyebrow="Experiences"
        title={
          <>
            Days That Ask
            <br />
            <span className="italic">Nothing of You.</span>
          </>
        }
        description="Wellness, food, nature, and celebration — created with care and offered without ceremony. Take what appeals; leave the rest."
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="A Considered Programme"
              title={
                <>
                  The art of doing
                  <br />
                  very little.
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <p className="text-[0.92rem] leading-[1.9] text-charcoal/65">
              There is no fixed schedule here, no clipboard of activities. Our
              team keeps a small, deliberate list of things worth doing — and
              the good sense to leave you alone when the best plan is the
              daybed.
            </p>
            <p className="mt-5 text-[0.92rem] leading-[1.9] text-charcoal/55">
              Everything below can be arranged before you arrive or over
              breakfast. Some experiences are included; others are quoted
              individually. All of it is paced to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-forest py-16 text-ivory md:py-20">
        <div className="container-lux relative z-[2]">
          <blockquote className="mx-auto max-w-3xl text-center font-serif text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.45]">
            &ldquo;Luxury here is not what is added, but what is left out:
            noise, hurry, and the feeling that you should be somewhere
            else.&rdquo;
          </blockquote>
          <p className="mt-7 text-center text-[0.55rem] uppercase tracking-[0.26em] text-champagne">
            The AURELIA hospitality philosophy
          </p>
        </div>
      </section>

      <div className="bg-ivory">
        {experiences.map((experience, index) => {
          const imageFirst = index % 2 === 0;
          return (
            <article
              key={experience.slug}
              id={experience.slug}
              className="scroll-mt-24 border-b border-forest/12 py-16 last:border-b-0 md:py-24"
            >
              <div className="container-lux grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                <Reveal
                  className={cn("lg:col-span-6", !imageFirst && "lg:order-2")}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <Image
                      src={experience.image}
                      alt={experience.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>

                <div
                  className={cn(
                    "lg:col-span-5",
                    imageFirst ? "lg:col-start-8" : "lg:order-1 lg:col-start-1",
                  )}
                >
                  <Reveal delay={0.08}>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-lg italic text-champagne">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="h-px w-8 bg-champagne/60" />
                      <p className="eyebrow text-[0.5rem] text-forest/45">
                        {experience.eyebrow}
                      </p>
                    </div>

                    <h2 className="serif-display mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] text-forest">
                      {experience.title}
                    </h2>

                    {experience.description.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="mt-4 text-[0.86rem] leading-[1.9] text-charcoal/60"
                      >
                        {paragraph}
                      </p>
                    ))}

                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
                      {experience.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.14em] text-charcoal/50"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-champagne"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <TextLink href="/contact">
                        Enquire About This Experience
                      </TextLink>
                    </div>
                  </Reveal>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <EnquiryBand
        title="Tell us how you like to spend a day."
        description="Share a few details and we will shape an itinerary around them — or leave the diary entirely blank, if that is the point."
        label="Plan Your Stay"
      />
    </>
  );
}
