import { NextResponse } from "next/server";
import {
  buildEmailHtml,
  deliverInquiry,
  type DeliveryMode,
  type StoredInquiry,
} from "@/lib/inquiry-store";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { validateContact, type ContactValues } from "@/lib/validation";

const successMessages: Record<DeliveryMode, string> = {
  email:
    "Your message has been sent to our reservations team. We reply within one business day.",
  webhook:
    "Your message has reached our reservations team. We reply within one business day.",
  database:
    "Your message has been saved to the site database. This demonstration does not send email notifications.",
  local:
    "Your message has been saved to this demonstration's local inbox. No email has been sent — connect an email provider before using this form for real guests.",
};

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`, 5);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We have received several messages from this connection. Please wait a few minutes or reach us on WhatsApp.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The message could not be read. Please try again." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "The message could not be read. Please try again." },
      { status: 400 },
    );
  }

  const payload = body as Record<string, unknown>;

  if (asString(payload.company) !== "") {
    return NextResponse.json(
      { ok: false, message: "This submission could not be processed." },
      { status: 400 },
    );
  }

  const elapsedMs = Number(payload.elapsedMs);
  if (!Number.isFinite(elapsedMs) || elapsedMs < 2000) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please take a moment to complete the form, then try again.",
      },
      { status: 400 },
    );
  }

  const values: ContactValues = {
    name: asString(payload.name),
    email: asString(payload.email),
    phone: asString(payload.phone),
    message: asString(payload.message),
  };

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors,
      },
      { status: 422 },
    );
  }

  const reference = `AUR-M-${new Date().getUTCFullYear()}-${crypto
    .randomUUID()
    .slice(0, 6)
    .toUpperCase()}`;

  const record: StoredInquiry = {
    reference,
    kind: "contact",
    receivedAt: new Date().toISOString(),
    payload: { ...values },
  };

  const rows: Array<[string, string]> = [
    ["Reference", reference],
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", values.phone || "Not provided"],
    ["Message", values.message],
  ];

  const subject = `Website message — ${values.name}`;
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = buildEmailHtml(
    "New website message",
    rows,
    `Received ${new Date().toUTCString()} · Reference ${reference}`,
  );

  try {
    const delivery = await deliverInquiry({ record, subject, text, html });
    return NextResponse.json(
      {
        ok: true,
        reference,
        delivery: delivery.mode,
        message: successMessages[delivery.mode],
        ...(delivery.warning ? { warning: delivery.warning } : {}),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[contact] delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't deliver your message just now. Please try again in a moment, or message us on WhatsApp.",
      },
      { status: 502 },
    );
  }
}
