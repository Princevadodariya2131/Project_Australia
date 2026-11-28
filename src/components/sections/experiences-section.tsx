import { experiences } from "@/lib/data";
import { TextLink } from "../ui/button";
import { ExperienceCard } from "../ui/experience-card";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function ExperiencesSection() {
  const featured = experiences.slice(0, 4);

  return (
    <section
      aria-labelledby="experiences-heading"
      className="grain relative overflow-hidden bg-forest py-24 text-ivory md:py-32 lg:py-36"
    >
      <div className="container-lux relative z-[2]">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="experiences-heading"
            eyebrow="Days, Well Spent"
            title={
              <>
                Moments Worth
                <br className="hidden sm:block" /> Remembering.
              </>
            }
            description="Wellness, food, nature, and celebration — arranged with care, and always at your own pace."
            tone="light"
          />
          <TextLink href="/experiences" tone="champagne" className="mb-1.5">
            All Experiences
          </TextLink>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((experience, index) => (
            <Reveal key={experience.slug} delay={index * 0.08}>
              <ExperienceCard experience={experience} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
