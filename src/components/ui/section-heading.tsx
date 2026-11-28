import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
  as: Heading = "h2",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  const light = tone === "light";

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-4",
          align === "center" && "justify-center",
        )}
      >
        <span aria-hidden="true" className="h-px w-9 bg-champagne" />
        <p className={cn("eyebrow", light ? "text-champagne" : "text-forest/65")}>
          {eyebrow}
        </p>
      </div>
      <Heading
        id={id}
        className={cn(
          "serif-display mt-5 text-[clamp(1.95rem,4vw,3.4rem)]",
          light ? "text-ivory" : "text-forest",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "mt-6 text-[0.93rem] leading-[1.9]",
            light ? "text-ivory/60" : "text-charcoal/65",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
