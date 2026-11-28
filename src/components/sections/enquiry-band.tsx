import { ButtonLink } from "../ui/button";

export function EnquiryBand({
  eyebrow = "Reservations",
  title,
  description,
  href = "/booking",
  label = "Plan Your Stay",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="border-t border-ivory/10 bg-forest text-ivory">
      <div className="container-lux flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:gap-12 md:py-20">
        <div className="max-w-xl">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne">{eyebrow}</p>
          </div>
          <h2 className="serif-display mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)]">
            {title}
          </h2>
          <p className="mt-4 text-[0.88rem] leading-[1.85] text-ivory/60">
            {description}
          </p>
        </div>
        <ButtonLink href={href} variant="gold" withArrow className="shrink-0">
          {label}
        </ButtonLink>
      </div>
    </section>
  );
}
