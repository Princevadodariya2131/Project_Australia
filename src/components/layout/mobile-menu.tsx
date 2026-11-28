"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { navLinks, siteConfig } from "@/lib/config";
import { ButtonLink } from "../ui/button";
import { Logo } from "../ui/logo";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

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

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] overflow-y-auto bg-forest text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="container-lux relative flex min-h-[100svh] flex-col py-6">
            <div className="flex items-center justify-between">
              <Logo tone="light" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center border border-ivory/30 text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-10 flex flex-col border-t border-ivory/15">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06 + index * 0.05,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between gap-4 border-b border-ivory/15 py-[0.95rem]"
                  >
                    <span className="font-serif text-[1.9rem] leading-none tracking-tight transition-colors group-hover:text-champagne sm:text-[2.15rem]">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-3 text-[0.55rem] uppercase tracking-[0.25em] text-ivory/40">
                      0{index + 1}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-champagne opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto pt-12">
              <ButtonLink
                href="/booking"
                variant="gold"
                size="sm"
                className="w-full"
                withArrow
              >
                Enquire Now
              </ButtonLink>

              <div className="mt-8 grid gap-3 text-sm text-ivory/70 sm:grid-cols-2">
                <a
                  href={siteConfig.phone.href}
                  className="transition-colors hover:text-champagne"
                >
                  {siteConfig.phone.display}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-champagne"
                >
                  {siteConfig.email}
                </a>
              </div>
              <p className="mt-5 text-[0.58rem] uppercase tracking-[0.24em] text-ivory/35">
                {siteConfig.address.short}
              </p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
