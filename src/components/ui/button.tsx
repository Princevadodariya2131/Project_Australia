import { cn } from "@/lib/utils";
import {
  ArrowRight,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant =
  | "forest"
  | "ivory"
  | "outline"
  | "outlineLight"
  | "gold"
  | "sand";

type Size = "sm" | "md";

const base =
  "group inline-flex items-center justify-center gap-3 font-sans text-[0.66rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  forest: "bg-forest text-ivory hover:bg-forest-deep",
  ivory: "bg-ivory text-forest hover:bg-champagne hover:text-forest-deep",
  outline:
    "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  outlineLight:
    "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
  gold: "bg-champagne text-forest-deep hover:bg-ivory",
  sand: "bg-sand text-forest hover:bg-forest hover:text-ivory",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-3.5",
  md: "px-7 py-4.5",
};

type SharedProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  icon?: LucideIcon;
};

type ButtonLinkProps = SharedProps & {
  href: string;
  external?: boolean;
  ariaLabel?: string;
};

type ButtonProps = SharedProps &
  Omit<ComponentPropsWithoutRef<"button">, "children" | "className">;

function content(
  children: ReactNode,
  withArrow: boolean,
  Icon?: LucideIcon,
) {
  return (
    <>
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-0.5"
        />
      ) : null}
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
        />
      ) : null}
    </>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "forest",
  size = "md",
  className,
  withArrow = false,
  icon,
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {content(children, withArrow, icon)}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content(children, withArrow, icon)}
    </Link>
  );
}

export function Button({
  children,
  variant = "forest",
  size = "md",
  className,
  withArrow = false,
  icon,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {content(children, withArrow, icon)}
    </button>
  );
}

export function TextLink({
  href,
  children,
  tone = "forest",
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  tone?: "forest" | "ivory" | "champagne";
  className?: string;
  external?: boolean;
}) {
  const toneClass =
    tone === "ivory"
      ? "text-ivory"
      : tone === "champagne"
        ? "text-champagne"
        : "text-forest";

  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </>
  );

  const classes = cn(
    "link-underline group font-sans text-[0.66rem] font-medium uppercase tracking-[0.24em]",
    toneClass,
    className,
  );

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
