"use client";

import {
  ArrowRight,
  Check,
  ChevronDown,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/config";
import { roomOptions, rooms } from "@/lib/data";
import {
  addDaysIso,
  cn,
  firstName,
  formatPrice,
  formatStayDate,
  nightsBetween,
  todayIso,
} from "@/lib/utils";
import {
  emptyInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/validation";
import { Button, ButtonLink } from "./button";
import { FieldShell, controlClass, describedBy } from "./form-controls";

const adultOptions = Array.from({ length: 12 }, (_, index) => String(index + 1));
const childOptions = Array.from({ length: 11 }, (_, index) => String(index));

const fieldOrder: Array<keyof InquiryValues> = [
  "fullName",
  "email",
  "phone",
  "country",
  "checkIn",
  "checkOut",
  "adults",
  "children",
  "room",
  "specialRequests",
];

type SuccessState = {
  reference: string;
  delivery: "email" | "webhook" | "database" | "local";
  message: string;
};

type Status = "idle" | "submitting" | "success" | "error";

export function BookingForm() {
  const searchParams = useSearchParams();
  const requestedRoom = searchParams.get("room") ?? "";
  const initialRoom = roomOptions.some(
    (option) => option.value === requestedRoom,
  )
    ? requestedRoom
    : "";

  const [values, setValues] = useState<InquiryValues>({
    ...emptyInquiry,
    room: initialRoom,
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState<SuccessState | null>(null);

  const startedAt = useRef(0);
  const companyRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const checkInRef = useRef<HTMLInputElement>(null);
  const checkOutRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Set date constraints after hydration so prerendering never reads the clock.
    startedAt.current = Date.now();
    checkInRef.current?.setAttribute("min", todayIso());
    checkOutRef.current?.setAttribute("min", addDaysIso(todayIso(), 1));
  }, []);

  useEffect(() => {
    if (values.checkIn) {
      checkOutRef.current?.setAttribute(
        "min",
        addDaysIso(values.checkIn, 1),
      );
    }
  }, [values.checkIn]);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  const selectedRoom = rooms.find((room) => room.slug === values.room);
  const nights = nightsBetween(values.checkIn, values.checkOut);
  const estimate = selectedRoom ? selectedRoom.price * nights : 0;
  const isSubmitting = status === "submitting";

  function update<K extends keyof InquiryValues>(key: K, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setFormError("");
    setErrors((previous) => {
      if (!previous[key] && !previous.form) return previous;
      const next = { ...previous };
      delete next[key];
      delete next.form;
      return next;
    });
  }

  function focusFirstError(nextErrors: InquiryErrors) {
    const first = fieldOrder.find((field) => nextErrors[field]);
    if (first) {
      document.getElementById(first)?.focus();
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const clientErrors = validateInquiry(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      focusFirstError(clientErrors);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company: companyRef.current?.value ?? "",
          elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            reference?: string;
            delivery?: SuccessState["delivery"];
            message?: string;
            errors?: InquiryErrors;
          }
        | null;

      if (response.status === 422 && data?.errors) {
        setErrors(data.errors);
        setStatus("idle");
        focusFirstError(data.errors);
        return;
      }

      if (!response.ok || !data?.ok || !data.reference || !data.delivery) {
        setFormError(
          data?.message ??
            "We couldn't send your enquiry just now. Please try again, or contact us on WhatsApp.",
        );
        setStatus("error");
        return;
      }

      setSuccess({
        reference: data.reference,
        delivery: data.delivery,
        message:
          data.message ??
          "Your enquiry has been received. A reservations host will be in touch.",
      });
      setStatus("success");
    } catch {
      setFormError(
        "We couldn't reach the reservations service. Please check your connection and try again, or message us on WhatsApp.",
      );
      setStatus("error");
    }
  }

  function resetForm() {
    setValues({ ...emptyInquiry, room: initialRoom });
    setErrors({});
    setSuccess(null);
    setFormError("");
    setStatus("idle");
    startedAt.current = Date.now();
  }

  const deliveryLabel =
    success?.delivery === "local"
      ? "Recorded in demo inbox"
      : success?.delivery === "database"
        ? "Saved to reservations database"
        : "Sent to reservations";

  if (status === "success" && success) {
    return (
      <div className="border border-forest/15 bg-[#fffdf8] p-7 md:p-11">
        <span className="flex h-12 w-12 items-center justify-center border border-champagne text-champagne">
          <Check aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
        </span>

        <p className="eyebrow mt-8 text-forest/45">
          Enquiry {success.reference} · {deliveryLabel}
        </p>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="serif-display mt-3 text-[clamp(1.9rem,4vw,2.75rem)] text-forest focus:outline-none"
        >
          Thank you, {firstName(values.fullName)}.
        </h2>
        <p className="mt-5 max-w-xl text-[0.92rem] leading-[1.9] text-charcoal/65">
          {success.message}
        </p>

        {success.delivery === "local" ? (
          <p className="mt-5 border border-champagne/40 bg-champagne/10 px-4 py-3 text-[0.78rem] leading-relaxed text-forest/75">
            Demonstration mode: this deployment is not connected to an email
            provider, so no real resort has received this message. Configure
            email delivery in the environment to make this form live.
          </p>
        ) : null}

        <dl className="mt-8 grid gap-5 border-y border-forest/10 py-6 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-[0.5rem] text-forest/40">Stay</dt>
            <dd className="mt-2 font-serif text-lg text-forest">
              {selectedRoom?.name ?? "Suite to be confirmed"}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-[0.5rem] text-forest/40">Dates</dt>
            <dd className="mt-2 text-sm text-charcoal/70">
              {formatStayDate(values.checkIn)} — {formatStayDate(values.checkOut)}
              {nights > 0 ? (
                <span className="block text-[0.72rem] text-charcoal/45">
                  {nights} night{nights === 1 ? "" : "s"}
                </span>
              ) : null}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-[0.5rem] text-forest/40">Guests</dt>
            <dd className="mt-2 text-sm text-charcoal/70">
              {values.adults} adult{Number(values.adults) === 1 ? "" : "s"}
              {Number(values.children) > 0
                ? ` · ${values.children} child${Number(values.children) === 1 ? "" : "ren"}`
                : ""}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-[0.5rem] text-forest/40">Contact</dt>
            <dd className="mt-2 break-all text-sm text-charcoal/70">
              {values.email}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="forest" onClick={resetForm} withArrow>
            Make another enquiry
          </Button>
          <ButtonLink href="/rooms" variant="outline">
            Browse suites
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14 xl:gap-20">
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
        className="min-w-0"
      >
        <div className="space-y-10">
          <fieldset className="border-t border-forest/15 pt-7">
            <legend className="eyebrow mb-6 text-forest/45">
              01 — Guest details
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <FieldShell
                id="fullName"
                label="Full name"
                required
                error={errors.fullName}
              >
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(event) => update("fullName", event.target.value)}
                  placeholder="Aditi Sharma"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={describedBy("fullName", errors.fullName)}
                  className={controlClass}
                />
              </FieldShell>

              <FieldShell id="email" label="Email address" required error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(event) => update("email", event.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy("email", errors.email)}
                  className={controlClass}
                />
              </FieldShell>

              <FieldShell
                id="phone"
                label="Phone number"
                required
                error={errors.phone}
                hint="Include your country code so we can reach you on WhatsApp."
              >
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy(
                    "phone",
                    errors.phone,
                    "Include your country code so we can reach you on WhatsApp.",
                  )}
                  className={controlClass}
                />
              </FieldShell>

              <FieldShell
                id="country"
                label="Country of residence"
                required
                error={errors.country}
              >
                <input
                  id="country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  value={values.country}
                  onChange={(event) => update("country", event.target.value)}
                  placeholder="India"
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={describedBy("country", errors.country)}
                  className={controlClass}
                />
              </FieldShell>
            </div>
          </fieldset>

          <fieldset className="border-t border-forest/15 pt-7">
            <legend className="eyebrow mb-6 text-forest/45">
              02 — Your stay
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <FieldShell
                id="checkIn"
                label="Arrival"
                required
                error={errors.checkIn}
              >
                <input
                  ref={checkInRef}
                  id="checkIn"
                  name="checkIn"
                  type="date"
                  value={values.checkIn}
                  onChange={(event) => update("checkIn", event.target.value)}
                  aria-invalid={Boolean(errors.checkIn)}
                  aria-describedby={describedBy("checkIn", errors.checkIn)}
                  className={cn(
                    controlClass,
                    "[&::-webkit-calendar-picker-indicator]:opacity-60",
                  )}
                />
              </FieldShell>

              <FieldShell
                id="checkOut"
                label="Departure"
                required
                error={errors.checkOut}
              >
                <input
                  ref={checkOutRef}
                  id="checkOut"
                  name="checkOut"
                  type="date"
                  value={values.checkOut}
                  onChange={(event) => update("checkOut", event.target.value)}
                  aria-invalid={Boolean(errors.checkOut)}
                  aria-describedby={describedBy("checkOut", errors.checkOut)}
                  className={cn(
                    controlClass,
                    "[&::-webkit-calendar-picker-indicator]:opacity-60",
                  )}
                />
              </FieldShell>

              <FieldShell id="adults" label="Adults" required error={errors.adults}>
                <div className="relative">
                  <select
                    id="adults"
                    name="adults"
                    value={values.adults}
                    onChange={(event) => update("adults", event.target.value)}
                    aria-invalid={Boolean(errors.adults)}
                    aria-describedby={describedBy("adults", errors.adults)}
                    className={cn(controlClass, "cursor-pointer pr-10")}
                  >
                    {adultOptions.map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/45"
                    strokeWidth={1.25}
                  />
                </div>
              </FieldShell>

              <FieldShell
                id="children"
                label="Children"
                required
                error={errors.children}
                hint="Ages 0–12. We will confirm bedding on reply."
              >
                <div className="relative">
                  <select
                    id="children"
                    name="children"
                    value={values.children}
                    onChange={(event) => update("children", event.target.value)}
                    aria-invalid={Boolean(errors.children)}
                    aria-describedby={describedBy(
                      "children",
                      errors.children,
                      "Ages 0–12. We will confirm bedding on reply.",
                    )}
                    className={cn(controlClass, "cursor-pointer pr-10")}
                  >
                    {childOptions.map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/45"
                    strokeWidth={1.25}
                  />
                </div>
              </FieldShell>

              <FieldShell
                id="room"
                label="Preferred suite"
                required
                error={errors.room}
                className="sm:col-span-2"
              >
                <div className="relative">
                  <select
                    id="room"
                    name="room"
                    value={values.room}
                    onChange={(event) => update("room", event.target.value)}
                    aria-invalid={Boolean(errors.room)}
                    aria-describedby={describedBy("room", errors.room)}
                    className={cn(
                      controlClass,
                      "cursor-pointer pr-10",
                      !values.room && "text-charcoal/40",
                    )}
                  >
                    <option value="">Select a suite or villa</option>
                    {roomOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/45"
                    strokeWidth={1.25}
                  />
                </div>
              </FieldShell>
            </div>
          </fieldset>

          <fieldset className="border-t border-forest/15 pt-7">
            <legend className="eyebrow mb-6 text-forest/45">
              03 — Anything else
            </legend>
            <FieldShell
              id="specialRequests"
              label="Special requests"
              error={errors.specialRequests}
              hint="Celebrations, dietary needs, transfers, or the reason for your stay."
            >
              <textarea
                id="specialRequests"
                name="specialRequests"
                rows={4}
                maxLength={1000}
                value={values.specialRequests}
                onChange={(event) =>
                  update("specialRequests", event.target.value)
                }
                placeholder="We are celebrating an anniversary and would love a quiet table by the garden…"
                aria-invalid={Boolean(errors.specialRequests)}
                aria-describedby={describedBy(
                  "specialRequests",
                  errors.specialRequests,
                  "Celebrations, dietary needs, transfers, or the reason for your stay.",
                )}
                className={cn(controlClass, "resize-y")}
              />
            </FieldShell>
            <p className="mt-2 text-right text-[0.62rem] text-charcoal/35">
              {values.specialRequests.length} / 1000
            </p>
          </fieldset>
        </div>

        <div
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="company">Company</label>
          <input
            ref={companyRef}
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {formError ? (
          <p
            role="alert"
            className="mt-8 border border-[#9b3f30]/30 bg-[#9b3f30]/5 px-4 py-3 text-[0.8rem] leading-relaxed text-[#8c3a2c]"
          >
            {formError}
          </p>
        ) : null}

        <div className="mt-8 border-t border-forest/15 pt-6">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow text-[0.5rem] text-forest/40">
                Your selection
              </p>
              <p className="mt-2 font-serif text-xl text-forest">
                {selectedRoom?.name ?? "Suite to be confirmed"}
              </p>
              <p className="mt-1 text-[0.72rem] text-charcoal/50">
                {nights > 0
                  ? `${nights} night${nights === 1 ? "" : "s"} · ${formatStayDate(values.checkIn)} – ${formatStayDate(values.checkOut)}`
                  : "Choose your dates to see an indicative stay"}
              </p>
            </div>
            {estimate > 0 ? (
              <div className="text-left sm:text-right">
                <p className="eyebrow text-[0.5rem] text-forest/40">
                  Indicative stay
                </p>
                <p className="mt-2 font-sans text-xl font-normal tracking-wide text-forest">
                  {formatPrice(estimate)}
                </p>
                <p className="text-[0.62rem] text-charcoal/40">
                  before taxes · rate on enquiry
                </p>
              </div>
            ) : null}
          </div>

          <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="submit"
              variant="forest"
              size="md"
              disabled={isSubmitting}
              className="w-full sm:w-auto sm:min-w-56"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-3">
                  <Loader2
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin"
                  />
                  Sending enquiry
                </span>
              ) : (
                <span className="flex items-center gap-3">
                  Send Enquiry
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              )}
            </Button>
            <p className="max-w-xs text-[0.68rem] leading-relaxed text-charcoal/45">
              This is an enquiry, not a confirmed booking. A reservation host
              will reply with availability and a personal quote.
            </p>
          </div>

          <p className="mt-5 text-[0.62rem] leading-relaxed text-charcoal/40">
            By sending this enquiry you agree to our{" "}
            <Link href="/privacy" className="text-forest underline underline-offset-2">
              Privacy Policy
            </Link>
            . We use your details only to respond to this request.
          </p>
        </div>
      </form>

      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src={selectedRoom?.image ?? "/images/room-villa.jpg"}
            alt={selectedRoom?.imageAlt ?? "Private pool villa at AURELIA"}
            fill
            sizes="(max-width: 1024px) 100vw, 304px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
            <p className="eyebrow text-[0.48rem] text-champagne">
              {selectedRoom ? selectedRoom.tag : "Your suite"}
            </p>
            <p className="mt-1.5 font-serif text-xl">
              {selectedRoom?.name ?? "Premium Pool Villa"}
            </p>
            <p className="mt-1 font-sans text-[0.65rem] uppercase tracking-[0.16em] text-ivory/65">
              From {formatPrice(selectedRoom?.price ?? rooms[1].price)} / night
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-3.5 border-b border-forest/10 pb-6">
          {[
            "A reply from a reservations host, not a bot",
            "Direct rates and a personal quote",
            "Transfers, dining, and spa arranged",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[0.78rem] leading-relaxed text-charcoal/60"
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne"
                strokeWidth={1.5}
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 space-y-3">
          <a
            href={siteConfig.phone.href}
            className="flex items-center gap-3 text-[0.78rem] text-charcoal/65 transition-colors hover:text-forest"
          >
            <Phone aria-hidden="true" className="h-3.5 w-3.5 text-champagne" strokeWidth={1.4} />
            {siteConfig.phone.display}
          </a>
          <a
            href={siteConfig.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[0.78rem] text-charcoal/65 transition-colors hover:text-forest"
          >
            <MessageCircle
              aria-hidden="true"
              className="h-3.5 w-3.5 text-champagne"
              strokeWidth={1.4}
            />
            WhatsApp reservations
          </a>
        </div>
        <p className="mt-4 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal/35">
          {siteConfig.reservationsHours}
        </p>
      </aside>
    </div>
  );
}
