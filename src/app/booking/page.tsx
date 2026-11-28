import { MessageCircle, Phone } from "lucide-react";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { BookingForm } from "@/components/ui/booking-form";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Booking Enquiry",
  description:
    "Send a booking enquiry to AURELIA. Share your dates, guests, and preferred suite; a reservations host will reply with availability and a personal quote.",
  path: "/booking",
  image: "/images/cta.jpg",
  imageAlt: "AURELIA's infinity pool at twilight",
});

export default function BookingPage() {
  return (
    <>
      <PageHero
        image="/images/cta.jpg"
        alt="AURELIA's infinity pool lit by lanterns at twilight"
        eyebrow="Reservations"
        title={
          <>
            Begin Your
            <br />
            <span className="italic">Stay.</span>
          </>
        }
        description="Tell us a little about your plans. A reservations host will reply personally with availability, rates, and a considered recommendation."
        compact
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-lux">
          <div className="grid gap-8 border-b border-forest/12 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-forest/45">Booking enquiry</p>
              <h2 className="serif-display mt-3 text-[clamp(1.8rem,3.6vw,2.75rem)] text-forest">
                A few details, then we&apos;ll take it from here.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[0.85rem] leading-[1.85] text-charcoal/55">
                This form sends an enquiry only. It does not take payment or
                confirm a reservation — your host will confirm both availability
                and the final rate with you directly.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="h-[32rem] animate-pulse border border-forest/10 bg-sand/30"
                />
              }
            >
              <BookingForm />
            </Suspense>
          </div>

          <div className="mt-14 flex flex-col gap-6 border-t border-forest/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-[0.82rem] leading-relaxed text-charcoal/55">
              Prefer to speak with someone? Our reservations team answers calls{" "}
              {siteConfig.reservationsHours.replace("Daily", "daily")}.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href={siteConfig.phone.href}
                className="flex items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.16em] text-forest transition-colors hover:text-champagne"
              >
                <Phone aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.4} />
                {siteConfig.phone.display}
              </a>
              <a
                href={siteConfig.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.16em] text-forest transition-colors hover:text-champagne"
              >
                <MessageCircle
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                  strokeWidth={1.4}
                />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
