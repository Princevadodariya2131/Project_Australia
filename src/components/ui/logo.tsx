import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="AURELIA Luxury Resort & Retreat — home"
      className={cn(
        "group inline-flex flex-col leading-none transition-colors duration-500",
        tone === "light" ? "text-ivory" : "text-forest",
        className,
      )}
    >
      <span className="font-serif text-[1.6rem] tracking-[0.3em] transition-colors duration-500 group-hover:text-champagne sm:text-[1.85rem]">
        AURELIA
      </span>
      <span className="mt-1.5 text-[0.44rem] font-medium uppercase tracking-[0.34em] opacity-70 sm:text-[0.48rem]">
        Luxury Resort &amp; Retreat
      </span>
    </Link>
  );
}
