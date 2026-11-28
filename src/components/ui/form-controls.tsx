import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export const controlClass = "field-control";

export function FieldShell({
  id,
  label,
  required = false,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="flex items-baseline text-[0.58rem] font-medium uppercase tracking-[0.22em] text-forest/70"
      >
        <span>{label}</span>
        {required ? (
          <span aria-hidden="true" className="ml-1.5 text-champagne">
            *
          </span>
        ) : (
          <span className="ml-2 text-[0.52rem] tracking-[0.16em] text-charcoal/35">
            Optional
          </span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-[0.7rem] leading-snug text-charcoal/45">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-[0.72rem] leading-snug text-[#9b3f30]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function describedBy(
  id: string,
  error?: string,
  hint?: string,
): string | undefined {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}
