import { rooms } from "@/lib/data";
import { TextLink } from "../ui/button";
import { Reveal } from "../ui/reveal";
import { RoomCard } from "../ui/room-card";
import { SectionHeading } from "../ui/section-heading";

export function RoomsSection() {
  return (
    <section
      aria-labelledby="rooms-heading"
      className="bg-ivory pb-24 pt-8 md:pb-32 md:pt-12 lg:pb-40"
    >
      <div className="container-lux">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="rooms-heading"
            eyebrow="Stay With Us"
            title={
              <>
                Spaces Made for
                <br className="hidden sm:block" /> Exceptional Stays.
              </>
            }
            description="Three ways to stay, each with its own rhythm — a garden suite for two, a villa with a private pool, and a residence for the whole family."
          />
          <TextLink href="/rooms" className="mb-1.5">
            View All Suites
          </TextLink>
        </Reveal>

        <div className="mt-14 grid gap-x-7 gap-y-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-9">
          {rooms.map((room, index) => (
            <Reveal
              key={room.slug}
              delay={index * 0.09}
              className={index === 1 ? "lg:translate-y-14" : undefined}
            >
              <RoomCard room={room} index={index} />
            </Reveal>
          ))}
        </div>
        <div aria-hidden="true" className="hidden lg:block lg:h-14" />
      </div>
    </section>
  );
}
