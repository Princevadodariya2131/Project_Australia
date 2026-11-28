import { BookingCta } from "@/components/sections/booking-cta";
import { ExperiencesSection } from "@/components/sections/experiences-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { Hero } from "@/components/sections/hero";
import { Introduction } from "@/components/sections/introduction";
import { RoomsSection } from "@/components/sections/rooms-section";
import { Testimonials } from "@/components/sections/testimonials";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Luxury Resort & Retreat in Alibaug, India",
  description:
    "AURELIA is an imagined luxury resort on the Konkan coast: garden suites, private pool villas, restorative wellness, and considered dining. Explore the concept.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <RoomsSection />
      <ExperiencesSection />
      <GallerySection />
      <Testimonials />
      <BookingCta />
    </>
  );
}
