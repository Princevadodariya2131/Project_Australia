import { galleryItems } from "@/lib/data";
import { TextLink } from "../ui/button";
import { GalleryView } from "../ui/gallery-view";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function GallerySection() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-ivory py-24 md:py-32 lg:py-36"
    >
      <div className="container-lux">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="gallery-heading"
            eyebrow="The Estate, In Frames"
            title={
              <>
                A Glimpse Into
                <br className="hidden sm:block" /> AURELIA.
              </>
            }
            description="Architecture, gardens, and the quiet moments in between. Select an image to view it full screen."
          />
          <TextLink href="/gallery" className="mb-1.5">
            View Full Gallery
          </TextLink>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <GalleryView items={galleryItems} mode="mosaic" />
        </Reveal>
      </div>
    </section>
  );
}
