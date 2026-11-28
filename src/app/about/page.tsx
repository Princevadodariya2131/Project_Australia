import Image from "next/image";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { designPrinciples, estateStats } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "The story, philosophy, and design principles behind AURELIA — a fictional luxury resort on the Konkan coast, imagined with a quietly editorial sensibility.",
  path: "/about",
  image: "/images/garden.jpg",
  imageAlt: "The gardens at AURELIA in morning light",
});

const highlights = [
  { value: "12", label: "Acres of garden and orchard" },
  { value: "48", label: "Suites, villas, and residences" },
  { value: "02", label: "Restaurants and a cellar" },
  { value: "01", label: "Spa and wellness sanctuary" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/garden.jpg"
        alt="The landscaped gardens at AURELIA in soft dawn light"
        eyebrow="Our Story"
        title={
          <>
            An Estate,
            <br />
            <span className="italic">Grown Slowly.</span>
          </>
        }
        description="AURELIA began as a private house with too many trees and not enough chairs. It became a retreat because nobody wanted to leave."
      />

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-lux grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/images/architecture.jpg"
                  alt="Cream stone arches and timber screens in the AURELIA colonnade"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 hidden h-full w-full border border-champagne/40 md:block"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <SectionHeading
                eyebrow="Since 2012"
                title="A house that became a retreat."
              />
              <div className="mt-7 space-y-5 text-[0.9rem] leading-[1.9] text-charcoal/60">
                <p>
                  The estate sits between the hills and the sea on the Konkan
                  coast, a little over two hours from Mumbai. It was bought by a
                  family who wanted a place where three generations could
                  gather without getting in one another&apos;s way. The first
                  rooms were built around the old mango trees rather than the
                  other way around.
                </p>
                <p>
                  Guests began arriving by accident — friends, then friends of
                  friends. In 2012 the house became a small hotel. In 2016 the
                  spa opened in the old water tank. The villas came later, built
                  slowly by local masons who have worked the same laterite for
                  thirty years.
                </p>
                <p>
                  AURELIA is still, in spirit, a family house with excellent
                  sheets. There are forty-eight keys, a garden that produces
                  more limes than the kitchen can use, and a team who have
                  mostly been here longer than the furniture.
                </p>
              </div>

              <blockquote className="mt-8 border-l border-champagne pl-6 font-serif text-[1.35rem] leading-[1.55] italic text-forest">
                &ldquo;We did not set out to build a hotel. We set out to make a
                place our family would never want to leave.&rdquo;
              </blockquote>
              <p className="mt-3 text-[0.6rem] uppercase tracking-[0.2em] text-charcoal/35">
                The founding family — fictional narrative
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-forest py-24 text-ivory md:py-32">
        <div className="container-lux relative z-[2]">
          <Reveal>
            <SectionHeading
              eyebrow="Hospitality Philosophy"
              title={
                <>
                  Considered,
                  <br className="hidden sm:block" /> never conspicuous.
                </>
              }
              description="We believe luxury is a feeling of ease, not a display of effort. It shows up in the small things: a room that is ready early, a table moved without a sigh, a morning left undisturbed."
              tone="light"
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {designPrinciples.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.08}>
                <div className="h-full border-t border-ivory/20 pt-6">
                  <span className="font-serif text-sm italic text-champagne">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-ivory">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-[0.84rem] leading-[1.9] text-ivory/55">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow="The Property"
              title="A quiet scale, on purpose."
              description="Small enough that the team knows your name. Large enough that you never have to share a sunset."
            />
          </Reveal>

          <dl className="mt-12 grid gap-x-8 gap-y-10 border-y border-forest/12 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-serif text-[2.75rem] leading-none text-forest">
                    {item.value}
                  </span>
                  <span className="mt-3 block text-[0.55rem] uppercase leading-relaxed tracking-[0.2em] text-charcoal/45">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand md:aspect-[16/11]">
                <Image
                  src="/images/room-garden.jpg"
                  alt="A garden suite at AURELIA with a king bed and doors open to greenery"
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08} className="md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand md:h-full md:aspect-auto">
                <Image
                  src="/images/exp-dining.jpg"
                  alt="A candlelit table beneath stone arches at AURELIA"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-2 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal/35">
            {estateStats.map((stat) => (
              <span key={stat.label}>
                {stat.value} {stat.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <EnquiryBand
        title="Come and stay a while."
        description="The estate is best understood slowly. Begin with a conversation, and we will help you plan the rest."
        label="Enquire Now"
      />
    </>
  );
}
