import { NextResponse } from "next/server";
import { roomOptions } from "@/lib/data";
import {
  buildEmailHtml,
  deliverInquiry,
  type DeliveryMode,
  type StoredInquiry,
} from "@/lib/inquiry-store";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { nightsBetween } from "@/lib/utils";
import { validateInquiry, type InquiryValues } from "@/lib/validation";

const roomLabels = new Map(
  roomOptions.map((option) => [option.value, option.label]),
);

const successMessages: Record<DeliveryMode, string> = {
  email:
    "Your enquiry has been sent to our reservations team. A host will reply within one business day.",
  webhook:
    "Your enquiry has reached our reservations team. A host will reply within one business day.",
  database:
    "Your enquiry has been received and saved to the reservations database. This demonstration does not send email notifications.",
  local:
    "Your enquiry has been saved to this demonstration's local inbox. No email has been sent — connect an email provider before using this form for real guests.",
};

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const limit = rateLimit(`inquiries:${clientIp(request)}`, 5);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We have received several enquiries from this connection. Please wait a few minutes or message us on WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The enquiry could not be read. Please try again." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "The enquiry could not be read. Please try again." },
      { status: 400 },
    );
  }

  const payload = body as Record<string, unknown>;

  // Honeypot: hidden from people, irresistible to bots.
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
        message:
          "Please take a moment to complete the form, then send your enquiry again.",
      },
      { status: 400 },
    );
  }

  const values: InquiryValues = {
    fullName: asString(payload.fullName),
    email: asString(payload.email),
    phone: asString(payload.phone),
    country: asString(payload.country),
    checkIn: asString(payload.checkIn),
    checkOut: asString(payload.checkOut),
    adults: asString(payload.adults),
    children: asString(payload.children),
    room: asString(payload.room),
    specialRequests: asString(payload.specialRequests),
  };

  const errors = validateInquiry(values);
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

  const reference = `AUR-${new Date().getUTCFullYear()}-${crypto
    .randomUUID()
    .slice(0, 6)
    .toUpperCase()}`;

  const roomLabel = roomLabels.get(values.room) ?? values.room;
  const nights = nightsBetween(values.checkIn, values.checkOut);

  const record: StoredInquiry = {
    reference,
    kind: "stay",
    receivedAt: new Date().toISOString(),
    payload: {
      ...values,
      roomLabel,
      nights,
    },
  };

  const rows: Array<[string, string]> = [
    ["Reference", reference],
    ["Guest", values.fullName],
    ["Email", values.email],
    ["Phone", values.phone],
    ["Country", values.country],
    ["Arrival", values.checkIn],
    ["Departure", values.checkOut],
    ["Nights", String(nights)],
    ["Adults", values.adults],
    ["Children", values.children],
    ["Suite", roomLabel],
    ["Requests", values.specialRequests || "None"],
  ];

  const subject = `Stay enquiry — ${values.fullName} · ${values.checkIn} to ${values.checkOut}`;
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = buildEmailHtml(
    "New stay enquiry",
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
    console.error("[inquiries] delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't deliver your enquiry just now. Please try again in a moment, or message us on WhatsApp so we don't lose your dates.",
      },
      { status: 502 },
    );
  }
}
