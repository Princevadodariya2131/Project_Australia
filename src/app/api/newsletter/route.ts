import { NextResponse } from "next/server";
import {
  buildEmailHtml,
  deliverInquiry,
  type StoredInquiry,
} from "@/lib/inquiry-store";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  const limit = rateLimit(`newsletter:${clientIp(request)}`, 8);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, message: "Too many attempts. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const email =
    body && typeof body === "object"
      ? String((body as Record<string, unknown>).email ?? "").trim()
      : "";

  if (!isValidEmail(email)) {
    return NextResponse.json(
      {
        ok: false,
        errors: { email: "Please enter a valid email address." },
        message: "Please enter a valid email address.",
      },
      { status: 422 },
    );
  }

  const reference = `AUR-N-${new Date().getUTCFullYear()}-${crypto
    .randomUUID()
    .slice(0, 6)
    .toUpperCase()}`;

  const record: StoredInquiry = {
    reference,
    kind: "newsletter",
    receivedAt: new Date().toISOString(),
    payload: { email },
  };

  const rows: Array<[string, string]> = [
    ["Reference", reference],
    ["Email", email],
  ];

  try {
    const delivery = await deliverInquiry({
      record,
      subject: "New newsletter subscription",
      text: `Newsletter subscription: ${email}\nReference: ${reference}`,
      html: buildEmailHtml(
        "New newsletter subscription",
        rows,
        `Reference ${reference}`,
      ),
    });

    return NextResponse.json(
      {
        ok: true,
        reference,
        delivery: delivery.mode,
        message:
          delivery.mode === "local"
            ? "You're on the demonstration list — stored locally. No marketing email will be sent."
            : delivery.mode === "database"
              ? "You're on the demonstration list — saved to the site database. No marketing email will be sent."
              : "You're on the list. Thank you for subscribing to Letters from AURELIA.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[newsletter] delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't add you to the list just now. Please try again in a moment.",
      },
      { status: 502 },
    );
  }
}
