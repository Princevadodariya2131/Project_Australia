"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  galleryCategories,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Lightbox } from "./lightbox";

const mosaicSpans = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
];

const aspectByOrientation = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
} as const;

export function GalleryView({
  items,
  mode = "masonry",
  showFilters = false,
  className,
}: {
  items: GalleryItem[];
  mode?: "mosaic" | "masonry";
  showFilters?: boolean;
  className?: string;
}) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "All">(
    "All",
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = useMemo(() => {
    if (mode === "mosaic") return items.slice(0, 6);
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, mode, activeCategory]);

  if (mode === "mosaic") {
    return (
      <div className={className}>
        <div className="grid auto-rows-[128px] grid-cols-2 gap-2.5 sm:auto-rows-[164px] md:grid-cols-4 md:gap-3 lg:auto-rows-[188px]">
          {visible.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open image: ${item.caption}`}
              className={cn(
                "group relative overflow-hidden bg-sand text-left focus-visible:outline-offset-4",
                mosaicSpans[index],
              )}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.06]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-[0.56rem] uppercase tracking-[0.2em] text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
        <Lightbox
          items={visible}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      </div>
    );
  }

  return (
    <div className={className}>
      {showFilters ? (
        <div
          className="flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-forest/12 py-4"
          role="group"
          aria-label="Filter gallery by category"
        >
          {galleryCategories.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(category);
                  setActiveIndex(null);
                }}
                className={cn(
                  "relative pb-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300",
                  active
                    ? "text-forest"
                    : "text-charcoal/45 hover:text-forest",
                )}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px bg-champagne transition-transform duration-500",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
          <span className="ml-auto text-[0.55rem] uppercase tracking-[0.2em] text-charcoal/35">
            {visible.length} images
          </span>
        </div>
      ) : null}

      <div className="mt-8 columns-1 gap-3 sm:columns-2 md:gap-4 lg:columns-3">
        {visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open image: ${item.caption}`}
            className={cn(
              "group relative mb-3 block w-full overflow-hidden bg-sand text-left focus-visible:outline-offset-4 md:mb-4",
              aspectByOrientation[item.orientation],
            )}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.04]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <span className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="block text-[0.5rem] uppercase tracking-[0.24em] text-champagne">
                {item.category}
              </span>
              <span className="mt-1.5 block font-serif text-lg text-ivory">
                {item.caption}
              </span>
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        items={visible}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  );
}
