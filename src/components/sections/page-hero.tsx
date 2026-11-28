import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  description,
  compact = false,
  children,
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={cn(
        "relative flex items-end overflow-hidden bg-forest-deep text-ivory",
        compact ? "min-h-[52vh]" : "min-h-[64vh] md:min-h-[72vh]",
      )}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority
        loading="eager"
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/35 to-forest-deep/45"
      />
      <div className="container-lux relative z-10 pb-14 pt-36 md:pb-20 md:pt-44">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-9 bg-champagne" />
          <p className="eyebrow text-champagne">{eyebrow}</p>
        </div>
        <h1 className="serif-display mt-6 max-w-4xl text-[clamp(2.6rem,6vw,5rem)] text-ivory">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-xl text-[0.95rem] leading-[1.9] text-ivory/70">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
