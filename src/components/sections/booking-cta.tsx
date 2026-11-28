import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { ButtonLink, TextLink } from "../ui/button";
import { Reveal } from "../ui/reveal";

export function BookingCta() {
  return (
    <section className="relative flex min-h-[66vh] items-center overflow-hidden bg-forest-deep text-ivory md:min-h-[74vh]">
      <Image
        src="/images/cta.jpg"
        alt="AURELIA's infinity pool at twilight, with lanterns and palms silhouetted against the sky"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/60 to-forest-deep/35"
      />

      <div className="container-lux relative z-10 py-24 md:py-28">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-9 bg-champagne" />
            <p className="eyebrow text-champagne">Reservations</p>
          </div>
          <h2 className="serif-display mt-6 text-[clamp(2.2rem,5vw,4.2rem)]">
            Your Extraordinary
            <br />
            <span className="italic">Escape Awaits.</span>
          </h2>
          <p className="mt-6 max-w-lg text-[0.95rem] leading-[1.9] text-ivory/70">
            Let us help you plan a stay that stays with you. Share your dates
            and we will do the rest.
          </p>
          <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <ButtonLink href="/booking" variant="gold" withArrow>
              Plan Your Stay
            </ButtonLink>
            <TextLink
              href={siteConfig.whatsapp.href}
              external
              tone="ivory"
            >
              Or message us on WhatsApp
            </TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
