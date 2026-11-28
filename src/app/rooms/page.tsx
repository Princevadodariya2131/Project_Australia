import {
  Check,
  Coffee,
  ConciergeBell,
  Sparkles,
  Waves,
  Wifi,
} from "lucide-react";
import Image from "next/image";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { rooms } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { cn, formatPrice } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Rooms & Suites",
  description:
    "Garden suites, private pool villas, and the Presidential Retreat at AURELIA — with indicative rates, amenities, and direct enquiry.",
  path: "/rooms",
  image: "/images/room-presidential.jpg",
  imageAlt: "The Presidential Retreat living room at AURELIA",
});

const inclusions = [
  {
    icon: Coffee,
    title: "Breakfast, daily",
    body: "Served on the terrace or in your suite, from first light until late morning.",
  },
  {
    icon: Sparkles,
    title: "Twice-daily care",
    body: "Housekeeping in the morning, a quiet turndown in the evening.",
  },
  {
    icon: Wifi,
    title: "Fibre throughout",
    body: "Fast, reliable Wi-Fi across the estate — if you must, you can.",
  },
  {
    icon: Waves,
    title: "Pools & gardens",
    body: "The infinity pool, the spa plunge pool, and twelve acres to wander.",
  },
  {
    icon: ConciergeBell,
    title: "A real concierge",
    body: "Transfers, tables, treatments, and boats arranged by a person who knows.",
  },
];

export default function RoomsPage() {
  return (
    <>
      <PageHero
        image="/images/room-presidential.jpg"
        alt="The Presidential Retreat living room with cream plaster, dark timber, and garden windows"
        eyebrow="Rooms & Suites"
        title={
          <>
            Spaces Shaped
            <br />
            <span className="italic">for Stillness.</span>
          </>
        }
        description="Forty-eight keys across the estate, each with garden or sea light and the space to properly arrive. Three categories, one standard of care."
      />

      <section className="bg-ivory pb-6 pt-20 md:pb-10 md:pt-28">
        <div className="container-lux grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-forest/50">A note on staying</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.45] text-forest">
              Every key at AURELIA opens onto green. No room faces a corridor,
              no balcony overlooks another, and nothing has been designed to
              impress more than it comforts.
            </p>
            <p className="mt-6 max-w-2xl text-[0.9rem] leading-[1.9] text-charcoal/60">
              Choose a garden suite for quiet, a pool villa for privacy, or the
              Presidential Retreat when the whole family is travelling. Rates
              below are indicative and include breakfast; your reservations host
              will confirm availability and a personal quote.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-ivory">
        {rooms.map((room, index) => {
          const imageFirst = index % 2 === 0;
          return (
            <section
              key={room.slug}
              id={room.slug}
              aria-labelledby={`${room.slug}-title`}
              className="scroll-mt-24 border-t border-forest/12 py-16 md:py-24"
            >
              <div className="container-lux grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                <Reveal
                  className={cn(
                    "lg:col-span-7",
                    !imageFirst && "lg:order-2",
                  )}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand md:aspect-[3/2]">
                    <Image
                      src={room.image}
                      alt={room.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                    <span className="absolute left-0 top-0 bg-ivory/90 px-4 py-2 text-[0.52rem] uppercase tracking-[0.2em] text-forest">
                      0{index + 1} / 03
                    </span>
                  </div>
                </Reveal>

                <div
                  className={cn(
                    "lg:col-span-5",
                    !imageFirst && "lg:order-1",
                  )}
                >
                  <Reveal delay={0.08}>
                    <p className="eyebrow text-[0.54rem] text-champagne">
                      {room.tag}
                    </p>
                    <h2
                      id={`${room.slug}-title`}
                      className="serif-display mt-3 text-[clamp(1.95rem,3.5vw,2.8rem)] text-forest"
                    >
                      {room.name}
                    </h2>
                    <p className="mt-4 flex items-baseline gap-2 text-charcoal/50">
                      <span className="font-sans text-xl tracking-wide text-forest">
                        {formatPrice(room.price)}
                      </span>
                      <span className="text-[0.7rem] uppercase tracking-[0.16em]">
                        from / night
                      </span>
                    </p>

                    <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-forest/10 py-5">
                      {[
                        ["Size", room.size],
                        ["Occupancy", room.capacity],
                        ["Bed", room.bed],
                        ["Outlook", room.view],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt className="text-[0.48rem] uppercase tracking-[0.2em] text-forest/40">
                            {label}
                          </dt>
                          <dd className="mt-1.5 text-[0.82rem] text-charcoal/70">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {room.longDescription.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="mt-4 text-[0.85rem] leading-[1.9] text-charcoal/60"
                      >
                        {paragraph}
                      </p>
                    ))}

                    <ul className="mt-6 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-start gap-2.5 text-[0.72rem] leading-relaxed text-charcoal/60"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-3 w-3 shrink-0 text-champagne"
                            strokeWidth={1.6}
                          />
                          {amenity}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                      <ButtonLink
                        href={`/booking?room=${room.slug}`}
                        variant="forest"
                        size="sm"
                      >
                        Enquire About This Suite
                      </ButtonLink>
                      <TextLink href="/contact">Ask a Question</TextLink>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-sand/45 py-20 md:py-24">
        <div className="container-lux">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="In Every Stay"
                title="The essentials, quietly included."
                description="No resort fees, no surprises — just the things that should always come as standard."
              />
            </div>
            <div className="grid gap-x-10 gap-y-9 pt-2 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
              {inclusions.map(({ icon: Icon, title, body }, index) => (
                <Reveal key={title} delay={index * 0.05}>
                  <div className="border-t border-forest/15 pt-5">
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 text-champagne"
                      strokeWidth={1.2}
                    />
                    <h3 className="mt-4 font-serif text-xl text-forest">
                      {title}
                    </h3>
                    <p className="mt-2 text-[0.8rem] leading-[1.8] text-charcoal/55">
                      {body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <p className="mt-12 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal/35">
            Rates, inclusions, and room details are illustrative demonstration
            content.
          </p>
        </div>
      </section>

      <EnquiryBand
        title="Not sure which suite suits you?"
        description="Tell us who is travelling and how you like to spend your days. We will make a considered recommendation — no pressure, no upselling."
        label="Start an Enquiry"
      />
    </>
  );
}
