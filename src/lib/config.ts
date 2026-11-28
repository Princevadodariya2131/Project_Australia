/**
 * Central site configuration.
 *
 * Everything a resort operator would plausibly edit lives here. Contact
 * details are intentionally fictional and use the reserved `.example` domain
 * so they can never be mistaken for a live resort.
 */

const fallbackWhatsAppNumber = "919909400841";

const rawWhatsAppNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? fallbackWhatsAppNumber;

const whatsappNumber =
  rawWhatsAppNumber.replace(/\D/g, "") || fallbackWhatsAppNumber;

const whatsappMessage =
  "Hello AURELIA, I would like to enquire about a stay. Could you share availability and rates for my preferred dates?";

export const siteConfig = {
  name: "AURELIA",
  fullName: "AURELIA Luxury Resort & Retreat",
  tagline: "Where Nature Meets Timeless Luxury.",
  description:
    "AURELIA is a fictional luxury resort and retreat on the Konkan coast of India, imagined as an editorial hospitality experience. Discover suites, villas, and restorative experiences.",
  shortDescription:
    "A serene coastal estate of suites, private villas, and considered experiences.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.APP_ORIGIN ??
    "https://aurelia-luxury-resort-amp-retreat-uu5ra0.freebuff.site"
  ).replace(/\/$/, ""),
  locale: "en_IN",
  currency: "INR",
  founded: 2012,
  location: "Alibaug, Maharashtra",
  country: "India",
  phone: {
    display: "+91 99094 00841",
    href: "tel:+919909400841",
  },
  whatsapp: {
    number: whatsappNumber,
    display: "+91 99094 00841",
    message: whatsappMessage,
    href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  },
  email: "reservations@aurelia.example",
  reservationsHours: "Daily · 08:00 – 22:00 IST",
  address: {
    short: "Alibaug, Maharashtra · India",
    lines: [
      "AURELIA Luxury Resort & Retreat",
      "Post Bag No. 7, Awas Road",
      "Alibaug, Maharashtra 402201",
      "India",
    ],
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  demoNotice:
    "AURELIA is a fictional resort brand created for a web design demonstration. The property, guest stories, photography, address, and email address are illustrative and do not describe an operating business. The WhatsApp and phone number above belong to the site owner, who runs this demonstration.",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Experiences", href: "/experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Rooms & Suites", href: "/rooms" },
    { label: "Experiences", href: "/experiences" },
    { label: "Gallery", href: "/gallery" },
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  stay: [
    { label: "Booking Enquiry", href: "/booking" },
    { label: "Deluxe Garden Suite", href: "/rooms#deluxe-garden-suite" },
    { label: "Premium Pool Villa", href: "/rooms#premium-pool-villa" },
    { label: "Presidential Retreat", href: "/rooms#presidential-retreat" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
} as const;

/** The number below is a placeholder and must be replaced before launch. */
export const whatsappIsPlaceholder =
  whatsappNumber === fallbackWhatsAppNumber;
