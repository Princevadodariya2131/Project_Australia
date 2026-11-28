import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "@/components/ui/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact AURELIA's reservations team by phone, email, or WhatsApp. Address and contact details are fictional demonstration content.",
  path: "/contact",
  image: "/images/architecture.jpg",
  imageAlt: "The stone colonnade at AURELIA",
});

const contactDetails = [
  {
    icon: MapPin,
    label: "The estate",
    value: siteConfig.address.lines.slice(1).join(", "),
  },
  {
    icon: Phone,
    label: "Reservations",
    value: siteConfig.phone.display,
    href: siteConfig.phone.href,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    label: "Reservations hours",
    value: siteConfig.reservationsHours,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/architecture.jpg"
        alt="The stone colonnade at AURELIA in afternoon light"
        eyebrow="Contact"
        title={
          <>
            We&apos;re Here,
            <br />
            <span className="italic">Quietly.</span>
          </>
        }
        description="A real person answers every enquiry. Call, write, or message us on WhatsApp — whichever suits the way you like to plan."
        compact
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Reservations"
              title="Speak with a host."
              description="Our team is small and answers personally. We reply to written enquiries within one business day."
            />

            <dl className="mt-9 divide-y divide-forest/10 border-y border-forest/12">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="grid grid-cols-[auto_1fr] gap-4 py-5">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 text-champagne"
                    strokeWidth={1.3}
                  />
                  <div>
                    <dt className="text-[0.5rem] uppercase tracking-[0.22em] text-forest/40">
                      {label}
                    </dt>
                    <dd className="mt-1.5 text-[0.85rem] leading-relaxed text-charcoal/65">
                      {href ? (
                        <a
                          href={href}
                          className="transition-colors hover:text-forest"
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <ButtonLink
                href={siteConfig.whatsapp.href}
                external
                variant="forest"
                size="sm"
                icon={MessageCircle}
              >
                WhatsApp Reservations
              </ButtonLink>
            </div>

            <div className="relative mt-8 aspect-[16/10] overflow-hidden border border-forest/12 bg-sand/40">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#173D32_1px,transparent_1px),linear-gradient(to_bottom,#173D32_1px,transparent_1px)] [background-size:44px_44px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_52%_46%,rgba(198,166,107,0.28),transparent_46%)]"
              />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-forest text-ivory">
                  <MapPin aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.3} />
                </span>
                <p className="mt-3 font-serif text-lg text-forest">
                  {siteConfig.location}
                </p>
                <p className="mt-1 text-[0.5rem] uppercase tracking-[0.2em] text-charcoal/40">
                  Map placeholder · not a live location
                </p>
              </div>
              <span className="absolute bottom-3.5 left-4 text-[0.5rem] uppercase tracking-[0.18em] text-forest/35">
                18.6414° N · 72.8722° E
              </span>
            </div>

            <p className="mt-4 text-[0.62rem] leading-relaxed uppercase tracking-[0.12em] text-charcoal/35">
              Contact details, address, and map are fictional demonstration
              content for a non-operating resort concept.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-forest/12 bg-[#fffdf8] p-7 md:p-9">
              <p className="eyebrow text-champagne">Send a message</p>
              <h2 className="serif-display mt-4 text-[clamp(1.8rem,3.2vw,2.4rem)] text-forest">
                Tell us what you have in mind.
              </h2>
              <p className="mt-3 max-w-md text-[0.85rem] leading-relaxed text-charcoal/55">
                A stay, a celebration, a question we have not thought of yet.
                Start here and we will take it from there.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <p className="mt-4 text-[0.65rem] leading-relaxed text-charcoal/40">
              This form is connected to a working server endpoint. Without an
              email provider configured, messages are saved to a local demo
              inbox and the confirmation says so.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
