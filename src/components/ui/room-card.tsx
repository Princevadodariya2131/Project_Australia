import { ArrowUpRight, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { ButtonLink, TextLink } from "./button";

export function RoomCard({ room, index }: { room: Room; index: number }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/rooms#${room.slug}`}
        className="relative block overflow-hidden bg-sand"
        aria-label={`View details for the ${room.name}`}
      >
        <div className="relative aspect-[4/5]">
          <Image
            src={room.image}
            alt={room.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-forest-deep/5 to-transparent"
          />
        </div>

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 text-ivory">
          <span className="border border-ivory/25 bg-forest-deep/25 px-3 py-1.5 font-sans text-[0.55rem] uppercase tracking-[0.2em] backdrop-blur-sm">
            From {formatPrice(room.price)}
          </span>
          <span className="font-serif text-sm italic text-ivory/70">
            0{index + 1}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-ivory">
          <span className="flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.18em] text-ivory/85">
            <Users aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.25} />
            {room.capacity}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 text-ivory/70 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col pt-6">
        <p className="eyebrow text-[0.54rem] text-champagne">{room.tag}</p>
        <h3 className="mt-2 font-serif text-2xl leading-tight text-forest md:text-[1.75rem]">
          <Link href={`/rooms#${room.slug}`} className="transition-colors hover:text-forest/70">
            {room.name}
          </Link>
        </h3>
        <p className="mt-3 text-[0.84rem] leading-[1.8] text-charcoal/60">
          {room.description}
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-forest/10 pt-5">
          {room.amenities.slice(0, 3).map((amenity) => (
            <li
              key={amenity}
              className="flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.16em] text-charcoal/55"
            >
              <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-champagne" />
              {amenity}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
          <ButtonLink href={`/booking?room=${room.slug}`} size="sm">
            Enquire Now
          </ButtonLink>
          <TextLink href={`/rooms#${room.slug}`}>View Details</TextLink>
        </div>
      </div>
    </article>
  );
}
