"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  emptyContact,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/validation";
import { Button } from "./button";
import { FieldShell, controlClass, describedBy } from "./form-controls";

type Status = "idle" | "submitting" | "success" | "error";

type ContactResponse = {
  reference: string;
  delivery: "email" | "webhook" | "database" | "local";
  message: string;
};

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [response, setResponse] = useState<ContactResponse | null>(null);

  const startedAt = useRef(0);
  const companyRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function update<K extends keyof ContactValues>(key: K, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setFormError("");
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const clientErrors = validateContact(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const first = (["name", "email", "phone", "message"] as const).find(
        (field) => clientErrors[field],
      );
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company: companyRef.current?.value ?? "",
          elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | {
            ok?: boolean;
            reference?: string;
            delivery?: ContactResponse["delivery"];
            message?: string;
            errors?: ContactErrors;
          }
        | null;

      if (res.status === 422 && data?.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }

      if (!res.ok || !data?.ok || !data.reference || !data.delivery) {
        setFormError(
          data?.message ??
            "We couldn't send your message. Please try again or contact us on WhatsApp.",
        );
        setStatus("error");
        return;
      }

      setResponse({
        reference: data.reference,
        delivery: data.delivery,
        message:
          data.message ??
          "Your message has reached our reservations team.",
      });
      setStatus("success");
    } catch {
      setFormError(
        "We couldn't reach the reservations service. Please check your connection or message us on WhatsApp.",
      );
      setStatus("error");
    }
  }

  if (status === "success" && response) {
    return (
      <div className="border border-forest/15 bg-[#fffdf8] p-7 md:p-9">
        <span className="flex h-11 w-11 items-center justify-center border border-champagne text-champagne">
          <Check aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.5} />
        </span>
        <p className="eyebrow mt-7 text-forest/45">
          Message {response.reference}
        </p>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="serif-display mt-3 text-3xl text-forest focus:outline-none"
        >
          Thank you, {values.name.split(" ")[0]}.
        </h2>
        <p className="mt-4 text-[0.88rem] leading-[1.9] text-charcoal/65">
          {response.message}
        </p>
        {response.delivery === "local" ? (
          <p className="mt-5 border border-champagne/40 bg-champagne/10 px-4 py-3 text-[0.75rem] leading-relaxed text-forest/75">
            Demonstration mode: this message was saved locally and has not been
            delivered to a real inbox.
          </p>
        ) : null}
        <Button
          variant="forest"
          size="sm"
          className="mt-7"
          onClick={() => {
            setValues(emptyContact);
            setResponse(null);
            setErrors({});
            setStatus("idle");
            startedAt.current = Date.now();
          }}
          withArrow
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={status === "submitting"}>
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FieldShell
            id="contact-name"
            label="Name"
            required
            error={errors.name}
          >
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="Aditi Sharma"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("contact-name", errors.name)}
              className={controlClass}
            />
          </FieldShell>

          <FieldShell
            id="contact-email"
            label="Email"
            required
            error={errors.email}
          >
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("contact-email", errors.email)}
              className={controlClass}
            />
          </FieldShell>
        </div>

        <FieldShell
          id="contact-phone"
          label="Phone"
          error={errors.phone}
          hint="Optional, but helpful for quick replies."
        >
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy(
              "contact-phone",
              errors.phone,
              "Optional, but helpful for quick replies.",
            )}
            className={controlClass}
          />
        </FieldShell>

        <FieldShell
          id="contact-message"
          label="How can we help?"
          required
          error={errors.message}
        >
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={2000}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder="We are planning a week in February and would love to know about the pool villas…"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("contact-message", errors.message)}
            className={cn(controlClass, "resize-y")}
          />
        </FieldShell>
      </div>

      <div
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-company">Company</label>
        <input
          ref={companyRef}
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {formError ? (
        <p
          role="alert"
          className="mt-5 border border-[#9b3f30]/30 bg-[#9b3f30]/5 px-4 py-3 text-[0.8rem] leading-relaxed text-[#8c3a2c]"
        >
          {formError}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <Button
          type="submit"
          variant="forest"
          disabled={status === "submitting"}
          className="w-full sm:w-auto sm:min-w-52"
        >
          {status === "submitting" ? (
            <span className="flex items-center gap-3">
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending message
            </span>
          ) : (
            <span className="flex items-center gap-3">
              Send Message
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          )}
        </Button>
        <p className="text-[0.66rem] leading-relaxed text-charcoal/45">
          We reply within one business day.
        </p>
      </div>
    </form>
  );
}
