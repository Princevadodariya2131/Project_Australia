import Link from "next/link";
import { footerLinks, siteConfig } from "@/lib/config";
import { Logo } from "../ui/logo";
import { NewsletterForm } from "../ui/newsletter-form";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "../ui/social-icons";

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
} as const;

// Kept static so the footer stays prerenderable; update with each new season.
const copyrightYear = 2026;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-ivory">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-lux relative">
        <div className="grid gap-10 border-b border-ivory/12 py-14 lg:grid-cols-2 lg:items-end lg:gap-20 lg:py-16">
          <div>
            <p className="eyebrow text-champagne">Letters from AURELIA</p>
            <h2 className="serif-display mt-4 text-[clamp(1.9rem,3.4vw,2.9rem)]">
              A quieter kind of correspondence.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/55">
              Seasonal notes from the estate, new suites, and private offers
              shared with a small list. No more than four letters a year.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-[1.9] text-ivory/55">
              {siteConfig.shortDescription} A fictional coastal estate in
              Alibaug, imagined for this design demonstration.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {siteConfig.socials.map((social) => {
                const Icon =
                  socialIcons[social.label as keyof typeof socialIcons];
                if (!Icon) return null;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (external, demonstration link)`}
                    className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <p className="eyebrow text-ivory/40">Explore</p>
            <ul className="mt-5 space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/65 transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-ivory/40">Stay</p>
            <ul className="mt-5 space-y-3">
              {footerLinks.stay.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/65 transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-ivory/40">Reservations</p>
            <address className="mt-5 space-y-1 text-sm not-italic leading-relaxed text-ivory/65">
              {siteConfig.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href={siteConfig.phone.href}
                className="block text-ivory/70 transition-colors hover:text-champagne"
              >
                {siteConfig.phone.display}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="block break-all text-ivory/70 transition-colors hover:text-champagne"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-champagne transition-colors hover:text-ivory"
              >
                WhatsApp reservations
              </a>
            </div>
            <p className="mt-4 text-[0.62rem] uppercase tracking-[0.18em] text-ivory/30">
              {siteConfig.reservationsHours}
            </p>
          </div>
        </div>

        <div className="border-t border-ivory/12 py-6">
          <p className="max-w-4xl text-[0.68rem] leading-relaxed text-ivory/35">
            {siteConfig.demoNotice}
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/12 py-6 text-[0.62rem] uppercase tracking-[0.16em] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {copyrightYear} AURELIA. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-champagne">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-champagne">
              Terms &amp; Conditions
            </Link>
            <Link href="/booking" className="transition-colors hover:text-champagne">
              Booking Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
