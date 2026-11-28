import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/lib/data";

export function ExperienceCard({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  return (
    <Link
      href={`/experiences#${experience.slug}`}
      className="group block focus-visible:outline-offset-4"
    >
      <div className="relative overflow-hidden bg-forest-deep">
        <div className="relative aspect-[3/4]">
          <Image
            src={experience.image}
            alt={experience.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.06]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/10 to-forest-deep/20"
          />
        </div>

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
          <span className="font-serif text-sm italic text-ivory/60">
            0{index + 1}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-8 bg-champagne/70 transition-all duration-500 group-hover:w-14"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <p className="eyebrow text-[0.5rem] text-champagne">{experience.eyebrow}</p>
          <h3 className="mt-2 font-serif text-[1.55rem] leading-tight text-ivory md:text-[1.7rem]">
            {experience.title}
          </h3>
        </div>
      </div>

      <p className="mt-5 text-[0.82rem] leading-[1.8] text-ivory/55">
        {experience.summary}
      </p>
      <span className="mt-5 inline-flex items-center gap-2.5 text-[0.56rem] font-medium uppercase tracking-[0.24em] text-champagne">
        Discover
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
