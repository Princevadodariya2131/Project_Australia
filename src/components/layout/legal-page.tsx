export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: Array<{ heading: string; body: string[] }>;
}) {
  return (
    <article className="bg-ivory pb-24 pt-36 md:pb-32 md:pt-44">
      <div className="container-lux">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-9 bg-champagne" />
            <p className="eyebrow text-forest/55">{eyebrow}</p>
          </div>
          <h1 className="serif-display mt-6 text-[clamp(2.4rem,5vw,4rem)] text-forest">
            {title}
          </h1>
          <p className="mt-4 text-[0.58rem] uppercase tracking-[0.22em] text-charcoal/35">
            Last updated {updated}
          </p>

          <div className="mt-9 border-y border-forest/12 py-6">
            <p className="text-[0.9rem] leading-[1.9] text-charcoal/65">{intro}</p>
          </div>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl text-forest">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 28)}
                    className="mt-3 text-[0.86rem] leading-[1.9] text-charcoal/60"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <p className="mt-12 border border-champagne/35 bg-champagne/5 px-5 py-4 text-[0.75rem] leading-relaxed text-forest/70">
            This is demonstration website content for a fictional resort brand.
            It is not legal advice, and it does not describe an operating
            business. Replace these pages with reviewed policies before any real
            deployment.
          </p>
        </div>
      </div>
    </article>
  );
}
