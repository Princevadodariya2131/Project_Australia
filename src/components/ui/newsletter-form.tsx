"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { isValidEmail } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setMessage(
          data?.message ??
            "We couldn't add you to the list just now. Please try again.",
        );
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "You have been added to the demonstration list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("The subscription service is unreachable. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <div className="flex items-center border-b border-ivory/25 transition-colors focus-within:border-champagne">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") {
              setStatus("idle");
              setMessage("");
            }
          }}
          placeholder="Your email address"
          aria-invalid={status === "error"}
          aria-describedby="newsletter-message"
          className="w-full bg-transparent py-3.5 text-sm font-light text-ivory placeholder:text-ivory/35 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="flex shrink-0 items-center gap-2.5 py-3.5 pl-5 text-[0.58rem] font-medium uppercase tracking-[0.24em] text-champagne transition-colors hover:text-ivory disabled:opacity-60"
        >
          {status === "loading" ? "Adding" : status === "success" ? "Added" : "Subscribe"}
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>
      <div
        id="newsletter-message"
        aria-live="polite"
        className="mt-3 min-h-5 text-[0.7rem] leading-relaxed"
      >
        {message ? (
          <p className={status === "error" ? "text-[#e6b3a6]" : "text-ivory/55"}>
            {message}
          </p>
        ) : (
          <p className="text-ivory/30">
            Demonstration form. No marketing email is sent.
          </p>
        )}
      </div>
    </form>
  );
}
