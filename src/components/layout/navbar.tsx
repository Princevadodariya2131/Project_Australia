"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../ui/button";
import { Logo } from "../ui/logo";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled
            ? "bg-ivory/95 text-forest shadow-[0_1px_0_rgba(23,61,50,0.12)] backdrop-blur-md"
            : "bg-transparent text-ivory",
        )}
      >
        <div
          className={cn(
            "overflow-hidden border-b border-ivory/15 transition-[max-height,opacity] duration-500",
            scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
          )}
        >
          <div className="container-lux flex h-10 items-center justify-between gap-6 text-[0.55rem] font-medium uppercase tracking-[0.26em]">
            <span className="hidden sm:block">
              {siteConfig.location} · {siteConfig.country}
            </span>
            <span className="hidden items-center gap-2.5 md:flex">
              <span className="h-1 w-1 rounded-full bg-champagne" />
              {siteConfig.tagline}
            </span>
            <a
              href={siteConfig.phone.href}
              className="transition-colors duration-300 hover:text-champagne"
            >
              Reservations · {siteConfig.phone.display}
            </a>
          </div>
        </div>

        <div className="container-lux">
          <div
            className={cn(
              "relative flex items-center justify-between transition-[height] duration-500",
              scrolled ? "h-16 lg:h-[4.75rem]" : "h-20 lg:h-24",
            )}
          >
            <Logo tone={scrolled ? "dark" : "light"} />

            <nav
              aria-label="Main navigation"
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-9"
            >
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative py-2 text-[0.6rem] font-medium uppercase tracking-[0.23em] transition-colors duration-300 hover:text-champagne",
                      active && "text-champagne",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-500",
                        active ? "w-full" : "w-0 group-hover:w-full",
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <ButtonLink
                href="/booking"
                variant={scrolled ? "forest" : "outlineLight"}
                size="sm"
                className="hidden sm:inline-flex"
              >
                Enquire Now
              </ButtonLink>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={cn(
                  "flex h-11 w-11 items-center justify-center border transition-colors duration-300 lg:hidden",
                  scrolled
                    ? "border-forest/20 hover:border-forest"
                    : "border-ivory/30 hover:border-ivory",
                )}
              >
                <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
