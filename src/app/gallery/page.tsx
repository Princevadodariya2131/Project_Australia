import { EnquiryBand } from "@/components/sections/enquiry-band";
import { PageHero } from "@/components/sections/page-hero";
import { GalleryView } from "@/components/ui/gallery-view";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryItems } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "A visual record of AURELIA: architecture, suites, dining, gardens, and experiences across the estate. Concept photography for a fictional resort.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/hero.jpg"
        alt="The AURELIA infinity pool reflecting a golden evening sky"
        eyebrow="Gallery"
        title={
          <>
            The Estate,
            <br />
            <span className="italic">Frame by Frame.</span>
          </>
        }
        description="Light on stone, the garden at first light, and the quiet theatre of a table set for dinner. A visual record of the place we imagined."
      />

      <section className="bg-ivory py-20 md:py-24">
        <div className="container-lux">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="A Visual Record"
                title={
                  <>
                    Stone, green,
                    <br />
                    and evening light.
                  </>
                }
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[0.92rem] leading-[1.9] text-charcoal/65">
                Few things communicate a place better than the way it looks at
                seven in the morning and seven in the evening. Browse by
                category, or open any image to view it full screen.
              </p>
            </div>
          </div>

          <GalleryView
            items={galleryItems}
            mode="masonry"
            showFilters
            className="mt-12"
          />

          <p className="mt-10 max-w-2xl text-[0.64rem] leading-relaxed uppercase tracking-[0.14em] text-charcoal/35">
            All photography on this site is AI-generated concept imagery created
            for a fictional resort demonstration. It does not depict a real
            property.
          </p>
        </div>
      </section>

      <EnquiryBand
        title="The photographs are only a beginning."
        description="Come and see the light for yourself. Share your dates and we will take care of the rest."
        label="Plan Your Stay"
      />
    </>
  );
}
