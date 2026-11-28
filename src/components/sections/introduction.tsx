import Image from "next/image";
import { TextLink } from "../ui/button";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";
import { estateStats } from "@/lib/data";

export function Introduction() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-ivory py-24 md:py-32 lg:py-36"
    >
      <div className="container-lux grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 hidden h-full w-full border border-champagne/45 md:block"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/detail.jpg"
                alt="A shaded stone courtyard at AURELIA with a water basin and tropical foliage"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-7 right-4 bg-forest px-6 py-5 text-ivory shadow-xl md:-right-8">
              <p className="font-serif text-3xl leading-none">2012</p>
              <p className="mt-2 text-[0.5rem] uppercase tracking-[0.24em] text-ivory/50">
                The estate opens
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <SectionHeading
              eyebrow="The Aurelia Experience"
              title={
                <>
                  A Sanctuary
                  <br />
                  Designed Around You.
                </>
              }
              description="At AURELIA, every detail is thoughtfully designed to create a memorable escape. From beautifully appointed suites to exceptional dining and restorative experiences, discover hospitality that feels personal."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-[0.9rem] leading-[1.9] text-charcoal/55">
              Set across twelve acres of garden on the Konkan coast, the estate
              was built slowly and with intent: local stone, old teak, and
              rooms that open to green. There are forty-eight keys, two
              kitchens, and a team who remember how you take your tea.
            </p>

            <div className="mt-8">
              <TextLink href="/about">Discover Our Story</TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-forest/15 pt-7">
              {estateStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-serif text-[2.1rem] leading-none text-forest">
                      {stat.value}
                    </span>
                    <span className="mt-2.5 block text-[0.53rem] uppercase leading-relaxed tracking-[0.18em] text-charcoal/45">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
