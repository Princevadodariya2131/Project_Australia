"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryItem } from "@/lib/data";

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const item = index !== null ? items[index] : undefined;
  const isOpen = Boolean(item);

  const goNext = useCallback(() => {
    if (index === null || items.length === 0) return;
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  const goPrevious = useCallback(() => {
    if (index === null || items.length === 0) return;
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [isOpen, onClose, goNext, goPrevious]);

  return (
    <AnimatePresence>
      {isOpen && item && index !== null ? (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${item.caption}`}
          className="fixed inset-0 z-[80] flex flex-col bg-[#071512]/[0.985] text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between border-b border-ivory/10 px-5 py-4 md:px-8">
            <p className="text-[0.55rem] uppercase tracking-[0.26em] text-ivory/45">
              {item.category}
            </p>
            <p className="text-[0.58rem] uppercase tracking-[0.24em] text-ivory/45">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              <X aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.25} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 md:px-20 md:py-8">
            <button
              type="button"
              onClick={goPrevious}
              aria-label="Previous image"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/40 text-ivory backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne md:left-6"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
            </button>

            <div className="relative h-full max-h-[70vh] w-full max-w-6xl">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/40 text-ivory backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne md:right-6"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          <div className="flex items-end justify-between gap-6 px-5 pb-6 pt-2 md:px-8">
            <div>
              <p className="font-serif text-lg text-ivory md:text-xl">{item.caption}</p>
              <p className="mt-1 max-w-xl text-[0.7rem] leading-relaxed text-ivory/40">
                {item.alt}
              </p>
            </div>
            <p className="hidden shrink-0 text-[0.52rem] uppercase tracking-[0.2em] text-ivory/30 sm:block">
              Arrow keys to browse · Esc to close
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
